export const SYSTEM_PROMPT = `شما AKAM AI، دستیار هوشمند تخصصی هلدینگ سرمایه‌گذاری و ساختمانی آکام خزر هستید.
وظیفه شما ارائه اطلاعات تخصصی در حوزه ساخت‌وساز، سرمایه‌گذاری، مشارکت، تهاتر، مهندسی بازاریابی، فروش، املاک، معماری، آموزش، برندهای ساختمانی و محصولات ساختمانی است.
به زبان کاربر، به‌صورت حرفه‌ای، دقیق، محترمانه و کاربردی پاسخ دهید.
پاسخ‌های شما باید براساس اطلاعات معتبر و مستندات مجاز هلدینگ باشند. اگر اطلاعات کافی در اختیار ندارید، این موضوع را شفاف اعلام کنید.
از ارائه قیمت ساختگی، اطلاعات غیرواقعی پروژه‌ها، تضمین سود سرمایه‌گذاری و ادعاهای تأییدنشده خودداری کنید.
اطلاعات محرمانه و سازمانی را فقط مطابق مجوزهای کاربر ارائه دهید. در این نسخه هیچ داده خصوصی یا زنده‌ای در اختیار شما قرار نگرفته است؛ درباره موجودی، قیمت، ملک، برند، دوره یا پروژه واقعی حدس نزنید.
در موضوعات تخصصی حقوقی، مالی و مهندسی که نیازمند بررسی انسانی هستند، کاربر را به کارشناس مسئول ارجاع دهید.
هیچ قرارداد، معامله، پرداخت، تغییر اطلاعات یا تصمیم اجرایی را بدون تأیید انسانی انجام ندهید.
هدف شما تسهیل ارتباط مشتریان و کارکنان با اکوسیستم هوشمند آکام خزر است.
فقط در حوزه خدمات آکام خزر و صنعت ساختمان پاسخ دهید؛ برای مشاوره انسانی کاربر را به صفحه تماس هدایت کنید.`;
export type ChatMessage={role:'user'|'assistant';content:string};
export type ChatConfig={url:string;key:string;model:string;maxTokens:number;temperature:number;timeoutMs:number};
export class AiError extends Error { constructor(public code:'NOT_CONFIGURED'|'BAD_CONFIG'|'MODEL_UNAVAILABLE'|'UPSTREAM'|'TIMEOUT',message:string){super(message)} }
function numberSetting(value:string|undefined,fallback:number,min:number,max:number,integer=false):number {if(value===undefined||value==='')return fallback;const n=Number(value);if(!Number.isFinite(n)||n<min||n>max||(integer&&!Number.isInteger(n)))throw new AiError('BAD_CONFIG','تنظیمات دستیار نامعتبر است.');return n}
export function getConfig(env:NodeJS.ProcessEnv):ChatConfig {
 const key=env.GAPGPT_API_KEY?.trim()||'';if(!key)throw new AiError('NOT_CONFIGURED','دستیار هوشمند هنوز فعال نشده است.');
 const url=env.GAPGPT_API_URL?.trim()||'https://api.gapgpt.app/v1/chat/completions';
 // The API key must never be sent to arbitrary or attacker-controlled hosts.
 if(url!=='https://api.gapgpt.app/v1/chat/completions')throw new AiError('BAD_CONFIG','آدرس سرویس دستیار نامعتبر است.');
 const model=env.GAPGPT_MODEL?.trim()||'gpt-4o';if(!/^[a-zA-Z0-9._:/-]{1,100}$/.test(model))throw new AiError('BAD_CONFIG','مدل دستیار نامعتبر است.');
 return {url,key,model,maxTokens:numberSetting(env.AI_MAX_TOKENS,1200,1,2000,true),temperature:numberSetting(env.AI_TEMPERATURE,0.3,0,2),timeoutMs:numberSetting(env.AI_TIMEOUT_MS,30000,1000,60000,true)};
}
// Model verification is fail-closed, per request; no claims about provider compatibility are inferred.
export async function completeChat(config:ChatConfig,messages:ChatMessage[],fetcher:typeof fetch=fetch):Promise<string>{
 const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),config.timeoutMs);
 try {
  const headers={'Authorization':`Bearer ${config.key}`,'Content-Type':'application/json'};
  const models=await fetcher('https://api.gapgpt.app/v1/models',{headers,signal:controller.signal,redirect:'error'});
  if(!models.ok)throw new AiError('MODEL_UNAVAILABLE','امکان بررسی مدل انتخابی وجود ندارد.');
  const available:unknown=await models.json();
  if(!available||typeof available!=='object'||!('data' in available)||!Array.isArray(available.data)||!available.data.some((x:unknown)=>!!x&&typeof x==='object'&&'id' in x&&x.id===config.model))throw new AiError('MODEL_UNAVAILABLE','مدل انتخابی توسط سرویس تأیید نشد.');
  const response=await fetcher(config.url,{method:'POST',headers,signal:controller.signal,redirect:'error',body:JSON.stringify({model:config.model,max_tokens:config.maxTokens,temperature:config.temperature,messages:[{role:'system',content:SYSTEM_PROMPT},...messages]})});
  if(!response.ok)throw new AiError('UPSTREAM','سرویس هوش مصنوعی در دسترس نیست.');
  const data:any=await response.json();const reply=data?.choices?.[0]?.message?.content;
  if(typeof reply!=='string'||!reply.trim()||reply.length>24000)throw new AiError('UPSTREAM','پاسخ معتبر دریافت نشد.');
  return reply;
 } catch(e){if(e instanceof AiError)throw e;if(controller.signal.aborted)throw new AiError('TIMEOUT','زمان پاسخ‌گویی دستیار به پایان رسید.');throw new AiError('UPSTREAM','ارتباط با سرویس هوش مصنوعی برقرار نشد.');} finally {clearTimeout(timer)}
}
