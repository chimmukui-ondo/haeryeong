const {B,OUT,ROOT,finish}=require('./lib');
const EXPECT=(R,errs)=>[[R.x&&R.x[0]==='side-x','2회차 바꾼 이름'],[R.y&&R.y[0]==='side-y','2회차 이름 없는 승객']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
for(const [path,tag] of [[['x'],'x'],[['wait','y'],'y']]){const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(B+'index.html');await p.evaluate(()=>{localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-case-end','{"a":1}');localStorage.setItem('hr-case2',JSON.stringify({v:1,step:8,solved:[0,1,2,3,4,5,6,7],hints:{},t0:Date.now()-1800e3}))});
await p.goto(B+'play.html#side-final');await p.waitForTimeout(600);for(const ch of path){await p.click(`[data-c=${ch}]`);await p.waitForTimeout(900)}
R[tag]=[p.url().split('#')[1],await p.textContent('.cv-sidesec h1')];await p.screenshot({path:`${OUT}/sd_end_${tag}.png`,fullPage:true});await c.close()}
finish(R,errs,EXPECT);await b.close()})()
