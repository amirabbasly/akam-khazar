#!/usr/bin/env node
// Non-destructive PM2 deployment for this repository's apps/web + apps/api layout.
const {spawnSync} = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
function fail(message) { console.error('\nDeployment stopped: ' + message); process.exit(1); }
function run(cmd,args,cwd=root,env=process.env) {
  console.log('\n> '+cmd+' '+args.join(' '));
  const r=spawnSync(cmd,args,{cwd,env,stdio:'inherit'});
  if(r.error || r.status!==0) fail(`${cmd} failed (${r.error?.message || r.status})`);
}
function check(cmd,args){const r=spawnSync(cmd,args,{encoding:'utf8'});if(r.error||r.status!==0)fail(`${cmd} is not available or failed`);return r.stdout;}
if(!fs.existsSync(path.join(root,'apps/api/prisma/schema.prisma')) || !fs.existsSync(path.join(root,'apps/web/package.json'))) fail('This script requires the apps/api + apps/web repository, not the unrelated root Next.js project.');
if(!fs.existsSync(path.join(root,'.env'))) fail('Create .env from deploy/.env.pm2.example first.');
if(Number(process.versions.node.split('.')[0])<20)fail('Node.js 20 or newer is required; Node 22 LTS is recommended.');
check('npm',['--version']);check('pm2',['--version']);
let processes;try{processes=JSON.parse(check('pm2',['jlist']));}catch{fail('Cannot read PM2 process list.');}
for(const [name,dir,port] of [['akam-khazar-web','apps/web',3200],['akam-khazar-api','apps/api',4105]]){
 const found=processes.filter(p=>p.name===name);
 if(found.length>1)fail(`Multiple PM2 processes named ${name}; resolve manually.`);
 if(found.length && path.resolve(found[0].pm2_env.pm_cwd)!==path.join(root,dir))fail(`PM2 name ${name} belongs to a different directory; refusing to replace it.`);
 const ss=spawnSync('ss',['-H','-ltnp',`sport = :${port}`],{encoding:'utf8'});
 if(ss.error||ss.status!==0)fail('Cannot inspect ports with ss.');
 // In PM2 cluster mode, `ss` may report the PM2 God/cluster owner PID rather
 // than the worker PID from `pm2 jlist`. The exact PM2 name and cwd were
 // checked above; trust that existing managed app instead of rejecting its
 // already-live socket. Any listener without that matching PM2 app is a conflict.
 if(ss.stdout.trim() && !found.length)fail(`Port ${port} is already in use by another process.`);
}
run('npm',['ci','--include=dev','--no-audit','--no-fund'],path.join(root,'apps/api'));
run('npm',['ci','--include=dev','--no-audit','--no-fund'],path.join(root,'apps/web'));
const dotenv=require(path.join(root,'apps/api/node_modules/dotenv'));
const parsed=dotenv.parse(fs.readFileSync(path.join(root,'.env')));
if(!parsed.DATABASE_URL || !/^postgres(?:ql)?:\/\//.test(parsed.DATABASE_URL) || parsed.DATABASE_URL.includes('CHANGE_ME'))fail('Set a real dedicated DATABASE_URL in .env.');
if(!parsed.JWT_SECRET || parsed.JWT_SECRET.length<32 || parsed.JWT_SECRET.startsWith('change_me'))fail('Set a unique random JWT_SECRET of at least 32 characters.');
const apiEnv={...process.env,...parsed,NODE_ENV:'production',API_HOST:'127.0.0.1',API_PORT:'4105'};
const webEnv={...process.env,NODE_ENV:'production',API_INTERNAL_URL:'http://127.0.0.1:4105'};
run('npx',['prisma','generate'],path.join(root,'apps/api'),apiEnv);
run('npm',['run','build'],path.join(root,'apps/api'),apiEnv);
run('npm',['run','build'],path.join(root,'apps/web'),webEnv);
console.log('\nApplying migrations to the database specified in .env. Back up an existing database before running this script.');
run('npx',['prisma','migrate','deploy'],path.join(root,'apps/api'),apiEnv);
run('npx',['prisma','db','seed'],path.join(root,'apps/api'),apiEnv);
run('pm2',['startOrReload',path.join(root,'deploy/ecosystem.config.cjs'),'--update-env']);
run('pm2',['save']);
console.log('\nPM2 processes started. Configure host Nginx separately as documented in deploy/README.md.');
