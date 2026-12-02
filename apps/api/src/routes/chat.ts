import {Router} from 'express';import rateLimit from 'express-rate-limit';import {z} from 'zod';import {AiError,completeChat,getConfig} from '../ai/service';
const router=Router();
const message=z.object({role:z.enum(['user','assistant']),content:z.string().trim().min(1).max(1500)}).strict();
const input=z.object({message:z.string().trim().min(1).max(1500),history:z.array(message).max(10).default([])}).strict().refine(v=>v.history.reduce((n,m)=>n+m.content.length,0)+v.message.length<=9000);
router.post('/',rateLimit({windowMs:60_000,limit:10,standardHeaders:true,legacyHeaders:false,message:{error:'تعداد درخواست‌ها بیش از حد مجاز است. کمی بعد دوباره تلاش کنید.'}}),async(req,res)=>{
 const parsed=input.safeParse(req.body);if(!parsed.success)return res.status(400).json({error:'متن یا تاریخچه گفتگو معتبر نیست.'});
 try {const config=getConfig(process.env);const reply=await completeChat(config,[...parsed.data.history,{role:'user',content:parsed.data.message}]);return res.json({reply});}
 catch(e){if(e instanceof AiError){const status=e.code==='NOT_CONFIGURED'||e.code==='BAD_CONFIG'||e.code==='MODEL_UNAVAILABLE'?503:e.code==='TIMEOUT'?504:502;return res.status(status).json({error:e.message,code:e.code});}return res.status(502).json({error:'دستیار در حال حاضر در دسترس نیست.'});}
});
export default router;
