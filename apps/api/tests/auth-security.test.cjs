const {test}=require('node:test');
const assert=require('node:assert/strict');
const express=require('express');
const jwt=require('jsonwebtoken');

// Stub the DB boundary so these tests run without Prisma engines or a database.
const prismaPath=require.resolve('../dist/lib/prisma');
let currentUser=null;
require.cache[prismaPath]={id:prismaPath,filename:prismaPath,loaded:true,exports:{prisma:{user:{findUnique:async()=>currentUser}}}};
const {authRequired,adminOnly}=require('../dist/middleware/auth');
const {noStoreApi}=require('../dist/middleware/security');
const {signToken}=require('../dist/lib/auth');

test('protected API rejects anonymous, invalid, deleted and non-admin users and reloads roles',async()=>{
  const previousSecret=process.env.JWT_SECRET,previousExpiry=process.env.JWT_EXPIRES_IN;
  process.env.JWT_SECRET='local-test-only-secret-for-auth-tests';delete process.env.JWT_EXPIRES_IN;
  const app=express();app.use(noStoreApi);app.get('/admin',authRequired,adminOnly,(req,res)=>res.json({id:req.user.id,role:req.user.role}));
  const server=app.listen(0,'127.0.0.1');await new Promise(resolve=>server.once('listening',resolve));
  const url=`http://127.0.0.1:${server.address().port}/admin`;
  const fetchAs=token=>fetch(url,{headers:token?{Authorization:`Bearer ${token}`}:{}});
  try{
    let res=await fetchAs();assert.equal(res.status,401);assert.match(res.headers.get('cache-control'),/no-store/);assert.equal(res.headers.get('x-content-type-options'),'nosniff');
    res=await fetchAs('bad-token');assert.equal(res.status,401);
    const token=signToken({sub:'user-1',email:'test@example.invalid',role:'ADMIN'});
    const claims=jwt.decode(token);assert.equal(claims.exp-claims.iat,8*60*60);
    currentUser=null;res=await fetchAs(token);assert.equal(res.status,401);
    currentUser={id:'user-1',email:'test@example.invalid',role:'CUSTOMER'};res=await fetchAs(token);assert.equal(res.status,403);
    currentUser.role='ADMIN';res=await fetchAs(token);assert.equal(res.status,200);assert.equal((await res.json()).role,'ADMIN');
    currentUser.role='CUSTOMER';res=await fetchAs(token);assert.equal(res.status,403);
    currentUser.role='CEO';res=await fetchAs(token);assert.equal(res.status,200);
    const expired=jwt.sign({sub:'user-1',email:'test@example.invalid',role:'ADMIN'},process.env.JWT_SECRET,{expiresIn:-1});
    res=await fetchAs(expired);assert.equal(res.status,401);
  }finally{
    await new Promise(resolve=>server.close(resolve));
    if(previousSecret===undefined)delete process.env.JWT_SECRET;else process.env.JWT_SECRET=previousSecret;
    if(previousExpiry===undefined)delete process.env.JWT_EXPIRES_IN;else process.env.JWT_EXPIRES_IN=previousExpiry;
  }
});
