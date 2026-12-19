import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { prisma } from './lib/prisma';
import { signToken } from './lib/auth';
import { authRequired, adminOnly, AuthedRequest } from './middleware/auth';
import { noStoreApi } from './middleware/security';
import 'dotenv/config';
import workspace from './routes/workspace';
import overview from './routes/overview';
import cms from './routes/cms';
import workflow from './routes/workflow';
import memberships from './routes/memberships';
import chat from './routes/chat';

const app = express();
// The API is reached through the repository's Nginx reverse proxy in Docker.
app.set('trust proxy', 1);
// Forward rejected async handlers to Express error middleware.
for (const method of ['get','post','put','patch','delete'] as const) {
  const original = app[method].bind(app) as any;
  (app as any)[method] = (path: string, ...handlers: any[]) => original(path, ...handlers.map(fn => fn.length === 4 ? fn : (req: any, res: any, next: any) => Promise.resolve(fn(req,res,next)).catch(next)));
}
app.disable('x-powered-by');
app.use(cors({origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : false})); app.use(express.json({limit:'32kb'}));
app.use('/api', noStoreApi);
app.use('/api', rateLimit({windowMs: 15*60*1000, limit: 200}));
app.use('/api/admin/workspace', workspace);
app.use('/api/admin/overview', overview);
app.use('/api/cms', cms);
app.use('/api/workflow', workflow);
app.use('/api/admin/memberships', memberships);
app.use('/api/chat', chat);
app.get('/api/health', (_req,res) => res.json({status:'ok'}));
const credentials = z.object({email:z.string().email().max(255), password:z.string().min(8).max(72)});
const loginLimit = rateLimit({windowMs:15*60*1000,limit:10,standardHeaders:true,legacyHeaders:false,message:{error:'تعداد تلاش‌های ورود زیاد است. کمی بعد دوباره تلاش کنید.'}});
const registerLimit = rateLimit({windowMs:60*60*1000,limit:8,standardHeaders:true,legacyHeaders:false,message:{error:'تعداد ثبت‌نام‌ها زیاد است. کمی بعد دوباره تلاش کنید.'}});
const requestLimit = rateLimit({windowMs:15*60*1000,limit:8,standardHeaders:true,legacyHeaders:false,message:{error:'تعداد درخواست‌ها زیاد است. کمی بعد دوباره تلاش کنید.'}});
app.post('/api/auth/register', registerLimit, async (req,res) => {
  const parsed = credentials.extend({name:z.string().min(2).max(100)}).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({error:'اطلاعات وارد شده معتبر نیست'});
  try {
    const {name,email,password} = parsed.data;
    const user = await prisma.user.create({data:{name,email:email.toLowerCase(),password:await bcrypt.hash(password,12)}});
    return res.status(201).json({token:signToken({sub:user.id,email:user.email,role:user.role}),user:{id:user.id,name:user.name,email:user.email,role:user.role}});
  } catch { return res.status(409).json({error:'این ایمیل قبلاً ثبت شده یا سرویس در دسترس نیست'}); }
});
app.post('/api/auth/login', loginLimit, async (req,res) => {
  const parsed = credentials.safeParse(req.body); if(!parsed.success) return res.status(400).json({error:'اطلاعات نامعتبر است'});
  const user = await prisma.user.findUnique({where:{email:parsed.data.email.toLowerCase()}});
  if(!user || !(await bcrypt.compare(parsed.data.password,user.password))) return res.status(401).json({error:'ایمیل یا رمز عبور نادرست است'});
  return res.json({token:signToken({sub:user.id,email:user.email,role:user.role}),user:{id:user.id,name:user.name,email:user.email,role:user.role}});
});
app.get('/api/auth/me',authRequired,async (req:AuthedRequest,res)=>{const user=await prisma.user.findUnique({where:{id:req.user!.id},select:{id:true,name:true,email:true,role:true}}); if(!user)return res.sendStatus(404); return res.json(user)});
app.post('/api/requests',requestLimit,async(req,res)=>{const p=z.object({name:z.string().trim().min(2).max(100),phone:z.string().trim().min(7).max(30),subject:z.string().trim().min(2).max(200),message:z.string().trim().max(2000).optional()}).strict().safeParse(req.body);if(!p.success)return res.status(400).json({error:'لطفاً اطلاعات فرم را بررسی کنید'});const item=await prisma.serviceRequest.create({data:p.data});return res.status(201).json({id:item.id});});
app.get('/api/admin/requests',authRequired,adminOnly,async(_req,res)=>res.json(await prisma.serviceRequest.findMany({orderBy:{createdAt:'desc'},take:100})));
app.patch('/api/admin/requests/:id',authRequired,adminOnly,async(req,res)=>{const p=z.object({status:z.enum(['NEW','IN_PROGRESS','DONE'])}).safeParse(req.body);if(!p.success)return res.sendStatus(400);try{return res.json(await prisma.serviceRequest.update({where:{id:req.params.id},data:p.data}));}catch{return res.sendStatus(404)}});
app.get('/api/packages',async(_req,res)=>res.json(await prisma.package.findMany()));
app.put('/api/admin/packages/:slug',authRequired,adminOnly,async(req,res)=>{const p=z.object({name:z.string().min(1).max(100),features:z.array(z.string().min(1).max(200)).max(30)}).safeParse(req.body);if(!p.success)return res.sendStatus(400);try{return res.json(await prisma.package.update({where:{slug:req.params.slug},data:p.data}));}catch{return res.sendStatus(404)}});
app.get('/api/projects',async(_req,res)=>res.json(await prisma.project.findMany({orderBy:{createdAt:'desc'}})));
app.post('/api/admin/projects',authRequired,adminOnly,async(req,res)=>{const p=z.object({title:z.string().min(2).max(100),description:z.string().min(2).max(2000),location:z.string().max(100).optional(),isDemo:z.boolean().optional()}).safeParse(req.body);if(!p.success)return res.sendStatus(400);return res.status(201).json(await prisma.project.create({data:p.data}))});
app.use((err:Error,_req:express.Request,res:express.Response,_next:express.NextFunction)=>{console.error(err);res.status(500).json({error:'خطای سرور'});});
if(process.env.NODE_ENV==='production' && (!process.env.JWT_SECRET || process.env.JWT_SECRET.length<32 || process.env.JWT_SECRET.startsWith('change_me'))) throw new Error('Set a strong JWT_SECRET');
app.listen(Number(process.env.API_PORT)||4000,process.env.API_HOST||'0.0.0.0',()=>console.log('API listening'));
