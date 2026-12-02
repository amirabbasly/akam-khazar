import {Router,Request,Response,NextFunction} from 'express';
import {randomUUID} from 'crypto';
import {z} from 'zod';
import {prisma} from '../lib/prisma';
import {authRequired,AuthedRequest} from '../middleware/auth';
import {units,statuses,canTransition} from '../workflow/policy';
import {canViewWorkflow} from '../organization/policy';
const router=Router();router.use(authRequired);
const route=(fn:(req:AuthedRequest,res:Response)=>Promise<unknown>)=>(req:Request,res:Response,next:NextFunction)=>{Promise.resolve(fn(req,res)).catch(next)};
const management=(role:string)=>role==='ADMIN'||role==='CEO';
const staffRoles=['ADMIN','CEO','DEPT_MANAGER','EXPERT','CONSULTANT'];
const staff=(role:string)=>staffRoles.includes(role);
const unit=z.enum(units),status=z.enum(statuses);
const datetime=z.string().datetime().nullable().optional();
const create=z.object({title:z.string().trim().min(1).max(200),description:z.string().max(4000).default(''),originUnit:unit,destinationUnit:unit,assigneeId:z.string().min(1).max(100).nullable().optional(),priority:z.enum(['LOW','NORMAL','HIGH','URGENT']).default('NORMAL'),startsAt:datetime,dueAt:datetime}).strict().refine(v=>!v.startsAt||!v.dueAt||new Date(v.startsAt)<=new Date(v.dueAt),{message:'تاریخ مهلت باید پس از شروع باشد'});
router.get('/',route(async(req,res)=>{
 if(!staff(req.user!.role))return res.sendStatus(403);
 const q=z.object({status:status.optional(),unit:unit.optional(),q:z.string().max(100).optional(),scope:z.enum(['mine','all']).default('mine')}).safeParse(req.query);if(!q.success)return res.sendStatus(400);
 const central=management(req.user!.role);
 const memberships=central?[]:await prisma.unitMembership.findMany({where:{userId:req.user!.id,active:true,canView:true}});
 const viewUnits=memberships.map((m:{unit:string})=>m.unit);
 const managementUnits=memberships.filter((m:{position:string})=>['SUPERVISOR','MANAGER','DEPUTY'].includes(m.position)).map((m:{unit:string})=>m.unit);
 if(!central&&!viewUnits.length)return res.json([]);
 const access=central?(q.data.scope==='mine'?{assigneeId:req.user!.id}:{}):q.data.scope==='mine'?{assigneeId:req.user!.id,destinationUnit:{in:viewUnits}}:{OR:[{assigneeId:req.user!.id,destinationUnit:{in:viewUnits}},{destinationUnit:{in:managementUnits}}]};
 const where={AND:[access,...(q.data.status?[{status:q.data.status}]:[]),...(q.data.unit?[{destinationUnit:q.data.unit}]:[]),...(q.data.q?[{title:{contains:q.data.q,mode:'insensitive' as const}}]:[])]};
 return res.json(await prisma.workflowItem.findMany({where,orderBy:{updatedAt:'desc'},take:100}));
}));
router.get('/assignees',route(async(req,res)=>{if(!management(req.user!.role))return res.sendStatus(403);return res.json(await prisma.user.findMany({where:{role:{in:['ADMIN','CEO','DEPT_MANAGER','EXPERT','CONSULTANT']}},select:{id:true,name:true,role:true},orderBy:{name:'asc'},take:200}))}));
router.post('/',route(async(req,res)=>{
 if(!management(req.user!.role))return res.sendStatus(403);const p=create.safeParse(req.body);if(!p.success)return res.status(400).json({error:'اطلاعات درخواست نامعتبر است'});
 if(p.data.assigneeId){const a=await prisma.user.findUnique({where:{id:p.data.assigneeId},select:{role:true}});if(!a||!staff(a.role))return res.status(400).json({error:'مسئول سازمانی معتبر نیست'});}
 const v=p.data;const item=await prisma.$transaction(async(tx:any)=>{const i=await tx.workflowItem.create({data:{trackingCode:'AK-'+randomUUID(),title:v.title,description:v.description,originUnit:v.originUnit,destinationUnit:v.destinationUnit,creatorId:req.user!.id,assigneeId:v.assigneeId||null,priority:v.priority,startsAt:v.startsAt?new Date(v.startsAt):null,dueAt:v.dueAt?new Date(v.dueAt):null}});await tx.workflowEvent.create({data:{itemId:i.id,actorId:req.user!.id,action:'CREATE',toStatus:'NEW'}});return i});return res.status(201).json(item);
}));
router.get('/:id',route(async(req,res)=>{
 if(!staff(req.user!.role))return res.sendStatus(403);
 const item=await prisma.workflowItem.findUnique({where:{id:req.params.id}});if(!item)return res.sendStatus(404);
 const memberships=management(req.user!.role)?[]:await prisma.unitMembership.findMany({where:{userId:req.user!.id,unit:item.destinationUnit,active:true}});
 if(!canViewWorkflow(req.user!,memberships,item))return res.sendStatus(404);
 if(!management(req.user!.role))return res.json({...item,events:[]});
 return res.json(await prisma.workflowItem.findUnique({where:{id:item.id},include:{events:{orderBy:{createdAt:'asc'}}}}));
}));
const referral=z.object({destinationUnit:unit,assigneeId:z.string().min(1).max(100),version:z.number().int().nonnegative(),note:z.string().max(2000).default('')}).strict();
router.post('/:id/referral',route(async(req,res)=>{
 if(!management(req.user!.role))return res.sendStatus(403);
 const p=referral.safeParse(req.body);if(!p.success)return res.status(400).json({error:'اطلاعات ارجاع نامعتبر است'});
 const assignee=await prisma.user.findUnique({where:{id:p.data.assigneeId},select:{role:true}});if(!assignee||!staff(assignee.role))return res.status(400).json({error:'مسئول سازمانی معتبر نیست'});
 const item=await prisma.workflowItem.findUnique({where:{id:req.params.id}});if(!item)return res.sendStatus(404);
 if(['DONE','REJECTED','ARCHIVED'].includes(item.status))return res.status(400).json({error:'ارجاع پرونده بسته مجاز نیست'});
 const changed=await prisma.$transaction(async(tx:any)=>{const r=await tx.workflowItem.updateMany({where:{id:item.id,version:p.data.version,status:item.status},data:{destinationUnit:p.data.destinationUnit,assigneeId:p.data.assigneeId,version:{increment:1}}});if(!r.count)return false;await tx.workflowEvent.create({data:{itemId:item.id,actorId:req.user!.id,action:'REFERRAL',fromStatus:item.status,toStatus:item.status,note:`${item.destinationUnit} → ${p.data.destinationUnit}; ${item.assigneeId||'-'} → ${p.data.assigneeId}\n${p.data.note}`}});return true});
 if(!changed)return res.status(409).json({error:'اطلاعات تغییر کرده است؛ مجدداً بارگذاری کنید'});return res.json({ok:true});
}));
const transition=z.object({status,version:z.number().int().nonnegative(),note:z.string().max(2000).default(''),progress:z.number().int().min(0).max(100).optional(),result:z.string().max(4000).optional()}).strict();
router.post('/:id/transition',route(async(req,res)=>{
 if(!management(req.user!.role))return res.sendStatus(403);const p=transition.safeParse(req.body);if(!p.success)return res.status(400).json({error:'اطلاعات نامعتبر است'});
 const item=await prisma.workflowItem.findUnique({where:{id:req.params.id}});if(!item)return res.sendStatus(404);
 if(!canTransition(item.status,p.data.status))return res.status(400).json({error:'تغییر وضعیت مجاز نیست'});
 if(p.data.status==='REFERRED'&&!item.assigneeId)return res.status(400).json({error:'برای ارجاع، ابتدا مسئول تعیین شود'});
 if(p.data.status==='DONE' && !(p.data.result||item.result).trim())return res.status(400).json({error:'برای تکمیل، نتیجه نهایی لازم است'});
 const changed=await prisma.$transaction(async(tx:any)=>{const r=await tx.workflowItem.updateMany({where:{id:item.id,version:p.data.version,status:item.status},data:{status:p.data.status,version:{increment:1},...(p.data.progress!==undefined?{progress:p.data.progress}:{}),...(p.data.result!==undefined?{result:p.data.result}:{})}});if(!r.count)return false;await tx.workflowEvent.create({data:{itemId:item.id,actorId:req.user!.id,action:'TRANSITION',fromStatus:item.status,toStatus:p.data.status,note:p.data.note}});return true});
 if(!changed)return res.status(409).json({error:'اطلاعات تغییر کرده است؛ مجدداً بارگذاری کنید'});return res.json({ok:true});
}));
export default router;
