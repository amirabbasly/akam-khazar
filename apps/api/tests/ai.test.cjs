const {test}=require('node:test');const assert=require('node:assert/strict');
const {getConfig,completeChat,AiError,SYSTEM_PROMPT}=require('../dist/ai/service');
const env={GAPGPT_API_KEY:'test-only-secret',GAPGPT_MODEL:'test-model'};
const response=(obj,ok=true)=>({ok,json:async()=>obj});
test('missing key fails closed and unsafe host is rejected',()=>{
 assert.throws(()=>getConfig({}),e=>e instanceof AiError&&e.code==='NOT_CONFIGURED');
 assert.throws(()=>getConfig({...env,GAPGPT_API_URL:'https://evil.example/v1/chat/completions'}),e=>e.code==='BAD_CONFIG');
 assert.throws(()=>getConfig({...env,AI_MAX_TOKENS:'99999'}),e=>e.code==='BAD_CONFIG');
});
test('verifies selected model before sending request with server system prompt',async()=>{
 const calls=[];const mock=async(url,opts)=>{calls.push({url,opts});return calls.length===1?response({data:[{id:'test-model'}]}):response({choices:[{message:{content:'پاسخ آزمایشی'}}]})};
 const text=await completeChat(getConfig(env),[{role:'user',content:'سلام'}],mock);assert.equal(text,'پاسخ آزمایشی');assert.equal(calls.length,2);const body=JSON.parse(calls[1].opts.body);assert.equal(body.messages[0].content,SYSTEM_PROMPT);assert.equal(body.messages[1].content,'سلام');assert.equal(body.max_tokens,1200);assert.equal(calls[1].opts.redirect,'error');
});
test('refuses to send prompt if model is unsupported or models endpoint fails',async()=>{
 let n=0;await assert.rejects(()=>completeChat(getConfig(env),[{role:'user',content:'سلام'}],async()=>{n++;return response({data:[]})}),e=>e.code==='MODEL_UNAVAILABLE');assert.equal(n,1);
 await assert.rejects(()=>completeChat(getConfig(env),[],async()=>response({},false)),e=>e.code==='MODEL_UNAVAILABLE');
});
test('provider errors never expose its body or secret',async()=>{
 let n=0;await assert.rejects(()=>completeChat(getConfig(env),[],async()=>++n===1?response({data:[{id:'test-model'}]}):response({error:'test-only-secret'},false)),e=>e.code==='UPSTREAM'&&!e.message.includes('test-only-secret'));
});
