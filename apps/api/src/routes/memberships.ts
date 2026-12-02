import {Router,Request,Response,NextFunction} from 'express';
import {z} from 'zod';
import {prisma} from '../lib/prisma';
import {authRequired,requireRole,AuthedRequest} from '../middleware/auth';
import {units} from '../workflow/policy';
const router=Router();router.use(authRequired,requireRole('ADMIN'));
const route=(fn:(req:AuthedRequest,res:Response)=>Promise<unknown>)=>(req:Request,res:Response,next:NextFunction)=>{Promise.resolve(fn(req,res)).catch(next)};
const schema=z.object({userId:z.string().min(1).max(100),unit:z.enum(units),position:z.enum(['EXPERT','SUPERVISOR','MANAGER','DEPUTY']),title:z.string().trim().max(150).default(''),supervisorId:z.string().min(1).max(100).nullable().default(null),canView:z.boolean().default(false),canCreate:z.boolean().default(false),canEdit:z.boolean().default(false),canRefer:z.boolean().default(false),canApprove:z.boolean().default(false),canArchive:z.boolean().default(false),active:z.boolean().default(true)}).strict();
router.get('/',route(async(req,res)=>{const p=z.object({userId:z.string().min(1).max(100)}).safeParse(req.query);if(!p.success)return res.sendStatus(400);return res.json(await prisma.unitMembership.findMany({where:{userId:p.data.userId},orderBy:{unit:'asc'}}))}));
router.get('/:id/history',route(async(req,res)=>res.json(await prisma.membershipEvent.findMany({where:{membershipId:req.params.id},orderBy:{createdAt:'desc'},take:100}))));
router.put('/',route(async(req,res)=>{
 const p=schema.safeParse(req.body);if(!p.success)return res.status(400).json({error:'اطلاعات عضویت نامعتبر است'});const v=p.data;
 if(v.supervisorId===v.userId)return res.status(400).json({error:'مسئول مستقیم نمی‌تواند خود کاربر باشد'});
 const person=await prisma.user.findUnique({where:{id:v.userId},select:{role:true}});
 if(!person||!['ADMIN','CEO','DEPT_MANAGER','EXPERT','CONSULTANT'].includes(person.role))return res.status(400).json({error:'کاربر سازمانی معتبر نیست'});
 if(v.supervisorId){const supervisor=await prisma.unitMembership.findUnique({where:{userId_unit:{userId:v.supervisorId,unit:v.unit}}});if(!supervisor?.active)return res.status(400).json({error:'مسئول مستقیم باید عضو فعال همان واحد باشد'});}
 const result=await prisma.$transaction(async(tx:any)=>{
  const before=await tx.unitMembership.findUnique({where:{userId_unit:{userId:v.userId,unit:v.unit}}});
  const item=await tx.unitMembership.upsert({where:{userId_unit:{userId:v.userId,unit:v.unit}},create:v,update:v});
  const snapshot=(m:any)=>({position:m.position,title:m.title,supervisorId:m.supervisorId,canView:m.canView,canCreate:m.canCreate,canEdit:m.canEdit,canRefer:m.canRefer,canApprove:m.canApprove,canArchive:m.canArchive,active:m.active});
  await tx.membershipEvent.create({data:{actorId:req.user!.id,membershipId:item.id,userId:v.userId,unit:v.unit,action:before?'UPDATE':'CREATE',...(before?{before:snapshot(before)}:{}),after:snapshot(item)}});return item;
 });return res.json(result);
}));
export default router;
