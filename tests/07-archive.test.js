const {B,OUT,ROOT,finish}=require('./lib');
const EXPECT=(R,errs)=>[[R.dbox&&R.mbox,'표지 보관소 입구'],[R.drows===20,'연표 20줄'],[R.dhidden===4,'3회차 전에는 4줄 가림'],[R.mhidden===0,'3회차 뒤에는 모두 열림'],[String(R.dqa).includes('34-0333'),'질문과 답'],[R.locked==='열람 제한','조건 안 되면 잠김']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
for(const [w,h,tag,y3] of [[1280,900,'d',0],[390,844,'m',1]]){const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(B+'index.html');await p.evaluate(y3=>{localStorage.clear();localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-case-end','{"c":1}');localStorage.setItem('hr-case2-end','{"z":1}');if(y3)localStorage.setItem('hr-case3-end','{"go":1}')},y3);
await p.goto(B+'play.html');await p.waitForTimeout(500);R[tag+'box']=await p.isVisible('.cv-side.arch');await p.click('.cv-side.arch a');await p.waitForTimeout(600);
R[tag+'rows']=await p.locator('.arch-r').count();R[tag+'hidden']=await p.locator('.arch-r.hide').count();await p.click('.arch-q summary');R[tag+'qa']=(await p.textContent('.arch-q details[open] p')).slice(0,30);
await p.screenshot({path:`${OUT}/arch_${tag}.png`,fullPage:true});await c.close()}
const c=await b.newContext();const p=await c.newPage();await p.goto(B+'index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('hr-intro','1');localStorage.setItem('hr-case-end','{"c":1}')});await p.goto(B+'play.html#archive');await p.waitForTimeout(500);R.locked=await p.textContent('.cv-archsec h1');
finish(R,errs,EXPECT);await b.close()})()
