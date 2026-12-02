import {Router,Response,NextFunction} from 'express';
import {z} from 'zod';
import {prisma} from '../lib/prisma';
import {authRequired,requireRole,AuthedRequest} from '../middleware/auth';
const router=Router();
const key='home-intro';
// Public endpoint returns the published snapshot only; unpublished changes never leak.
router.get('/public/home-intro',async(_req,res,next)=>{try{const p=await prisma.cmsPage.findUnique({where:{key},select:{publishedTitle:true,publishedBody:true}});if(!p||p.publishedTitle===null||p.publishedBody===null)return res.status(404).json({error:'محتوای منتشرشده وجود ندارد'});return res.json({title:p.publishedTitle,body:p.publishedBody})}catch(e){return next(e)}});
router.use('/admin',authRequired,requireRole('ADMIN'));
router.get('/admin/home-intro',async(_req,res,next)=>{try{const [page,revisions]=await Promise.all([prisma.cmsPage.findUnique({where:{key}}),prisma.cmsRevision.findMany({where:{pageKey:key},orderBy:{createdAt:'desc'},take:30})]);return res.json({page,revisions})}catch(e){return next(e)}});
const content=z.object({title:z.string().trim().min(1).max(200),body:z.string().trim().min(1).max(4000)}).strict();
router.put('/admin/home-intro',async(req:AuthedRequest,res:Response,next:NextFunction)=>{const p=content.safeParse(req.body);if(!p.success)return res.status(400).json({error:'عنوان یا متن نامعتبر است'});try{const result=await prisma.$transaction(async(tx:any)=>{const page=await tx.cmsPage.upsert({where:{key},create:{key,draftTitle:p.data.title,draftBody:p.data.body},update:{draftTitle:p.data.title,draftBody:p.data.body}});await tx.cmsRevision.create({data:{pageKey:key,actorId:req.user!.id,action:'DRAFT',title:p.data.title,body:p.data.body}});return page});return res.json(result)}catch(e){return next(e)}});
router.post('/admin/home-intro/:action',async(req:AuthedRequest,res:Response,next:NextFunction)=>{const action=req.params.action;if(action!=='publish'&&action!=='archive')return res.sendStatus(404);try{const result=await prisma.$transaction(async(tx:any)=>{const page=await tx.cmsPage.findUnique({where:{key}});if(!page)return null;const updated=await tx.cmsPage.update({where:{key},data:action==='publish'?{publishedTitle:page.draftTitle,publishedBody:page.draftBody}:{publishedTitle:null,publishedBody:null}});await tx.cmsRevision.create({data:{pageKey:key,actorId:req.user!.id,action:action.toUpperCase(),title:action==='archive'?(page.publishedTitle??''):page.draftTitle,body:action==='archive'?(page.publishedBody??''):page.draftBody}});return updated});if(!result)return res.status(404).json({error:'ابتدا پیش‌نویس را ذخیره کنید'});return res.json(result)}catch(e){return next(e)}});
export default router;
