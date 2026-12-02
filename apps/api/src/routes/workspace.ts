import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { authRequired, adminOnly, AuthedRequest } from '../middleware/auth';

const router = Router();
router.use(authRequired, adminOnly);
const asyncRoute = (fn:(req:AuthedRequest,res:Response)=>Promise<unknown>) => (req:Request,res:Response,next:NextFunction) => { Promise.resolve(fn(req,res)).catch(next); };
const key = z.string().regex(/^[a-z0-9-]{1,60}$/);
const body = z.object({unit:key,category:key,title:z.string().trim().min(1).max(200),description:z.string().max(4000).default(''),status:z.enum(['NEW','REFERRED','REVIEW','IN_PROGRESS','REVISION','APPROVED','DONE']).default('NEW')});
router.get('/records', asyncRoute(async(req,res)=>{
  const parsed=z.object({unit:key,category:key,q:z.string().max(100).optional(),archived:z.enum(['true','false']).optional()}).safeParse(req.query);
  if(!parsed.success)return res.status(400).json({error:'فیلتر نامعتبر است'});
  const {unit,category,q,archived}=parsed.data;
  return res.json(await prisma.workspaceRecord.findMany({where:{unit,category,archived:archived==='true',...(q?{title:{contains:q,mode:'insensitive'}}:{})},orderBy:{updatedAt:'desc'},take:100}));
}));
router.post('/records', asyncRoute(async(req,res)=>{
  const p=body.safeParse(req.body);if(!p.success)return res.status(400).json({error:'اطلاعات نامعتبر است'});
  const record=await prisma.$transaction(async (tx: any)=>{const item=await tx.workspaceRecord.create({data:p.data});await tx.auditLog.create({data:{actorId:req.user!.id,action:'CREATE',targetId:item.id,details:`${item.unit}/${item.category}`}});return item});
  return res.status(201).json(record);
}));
router.patch('/records/:id',asyncRoute(async(req,res)=>{
  const p=body.pick({title:true,description:true,status:true}).partial().extend({archived:z.boolean().optional()}).strict().safeParse(req.body);
  if(!p.success || Object.keys(p.data).length===0)return res.status(400).json({error:'اطلاعات نامعتبر است'});
  const exists=await prisma.workspaceRecord.findUnique({where:{id:req.params.id}});if(!exists)return res.sendStatus(404);
  const record=await prisma.$transaction(async (tx: any)=>{const item=await tx.workspaceRecord.update({where:{id:req.params.id},data:p.data});await tx.auditLog.create({data:{actorId:req.user!.id,action:p.data.archived===true?'ARCHIVE':'UPDATE',targetId:item.id,details:`${item.unit}/${item.category}`}});return item});
  return res.json(record);
}));
router.get('/audit',asyncRoute(async(_req,res)=>res.json(await prisma.auditLog.findMany({orderBy:{createdAt:'desc'},take:100}))));
router.get('/users',asyncRoute(async(req,res)=>{
 const q=typeof req.query.q==='string'?req.query.q.slice(0,100):'';
 return res.json(await prisma.user.findMany({where:q?{OR:[{name:{contains:q,mode:'insensitive'}},{email:{contains:q,mode:'insensitive'}}]}:{},select:{id:true,name:true,email:true,role:true,createdAt:true},orderBy:{createdAt:'desc'},take:100}));
}));
// Only system administrators can change roles. Prevent self-demotion.
router.patch('/users/:id/role',asyncRoute(async(req,res)=>{
 if(req.user!.role!=='ADMIN')return res.sendStatus(403);
 const p=z.object({role:z.enum(['CUSTOMER','INVESTOR','BUILDER','CONTRACTOR','SUPPLIER','BRAND','CONSULTANT','EXPERT','DEPT_MANAGER','CEO','ADMIN'])}).strict().safeParse(req.body);
 if(!p.success)return res.sendStatus(400);
 if(req.params.id===req.user!.id)return res.status(400).json({error:'تغییر نقش حساب فعلی مجاز نیست'});
 const target=await prisma.user.findUnique({where:{id:req.params.id}});if(!target)return res.sendStatus(404);
 const user=await prisma.$transaction(async (tx: any)=>{const u=await tx.user.update({where:{id:req.params.id},data:{role:p.data.role},select:{id:true,name:true,email:true,role:true}});await tx.auditLog.create({data:{actorId:req.user!.id,action:'ROLE_CHANGE',targetId:u.id,details:`${target.role} -> ${u.role}`}});return u});
 return res.json(user);
}));
export default router;
