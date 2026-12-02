import {Router, Response, NextFunction} from 'express';
import {prisma} from '../lib/prisma';
import {authRequired,adminOnly,AuthedRequest} from '../middleware/auth';
const router=Router();
router.use(authRequired,adminOnly);
router.get('/',async (_req:AuthedRequest,res:Response,next:NextFunction)=>{try{
 const [projects,requests,users,investors,records,audit]=await Promise.all([
  prisma.project.count({where:{status:'ACTIVE',isDemo:false}}),
  prisma.serviceRequest.count({where:{status:'NEW'}}),
  prisma.user.count(),prisma.user.count({where:{role:'INVESTOR'}}),
  prisma.workspaceRecord.groupBy({by:['unit'],where:{archived:false},_count:{_all:true}}),
  prisma.auditLog.findMany({orderBy:{createdAt:'desc'},take:10})
 ]);
 // Generic records cannot be used as task, sales or contract figures.
 const actorIds=[...new Set(audit.map((entry:{actorId:string})=>entry.actorId))] as string[];
 const actors=await prisma.user.findMany({where:{id:{in:actorIds}},select:{id:true,name:true}});
 const names=new Map<string,string>(actors.map((u:{id:string,name:string})=>[u.id,u.name]));
 res.json({projects,requests,users,investors,units:records.map((r:{unit:string;_count:{_all:number}})=>({unit:r.unit,count:r._count._all})),audit:audit.map((a:{actorId:string})=>({...a,actorName:names.get(a.actorId)||'کاربر حذف‌شده'}))});
 }catch(e){next(e)}});
export default router;
