const {B,OUT,ROOT,finish}=require('./lib');
const EXPECT=(R,errs)=>[[R.url==='climax','승강장 장면'],[R.people===5,'다섯 사람'],[R.wrongGone===1,'틀린 사람은 사라짐'],[R.end_c==='ending-c','엔딩 C'],[R.end_b==='ending-b','엔딩 B'],[R.to==='ending-a','시간 초과 → 엔딩 A']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
for(const choice of ['c','b','timeout']){
const c=(await (async()=>{const _c=await b.newContext({viewport:{width:1280,height:860}});return _c})());const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.clock.install({time:new Date('2026-12-17T14:00:00')});
await p.goto(B+'index.html');
await p.evaluate(()=>{localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-case',JSON.stringify({v:3,mode:'r',step:23,solved:[...Array(23).keys()],hints:{},miss:{},used:0,wrong:0,cost:700,wn1:'done',t0:Date.now(),open:true}))});
await p.reload();await p.clock.runFor(1000);
await p.fill('#caseC','03:30 지하도');await p.fill('#caseC2','물 위에 내려놓는다');await p.click('.case-c button');await p.waitForURL(/play\.html#climax/,{timeout:15000}).catch(()=>{});await p.waitForLoadState();await p.clock.runFor(1000);
R.url=p.url().split('#')[1];R.people=await p.locator('.cl-p').count();
if(choice==='c')await p.screenshot({path:OUT+'/clim1.png'});
if(choice==='timeout'){await p.clock.runFor(80000);R.to=p.url().split('#')[1]}
else{const wrong=await p.locator('.cl-p:not(.tg)').first();await wrong.click();await p.clock.runFor(800);R.wrongGone=await p.locator('.cl-p.gone').count();
 await p.click('.cl-p.tg');await p.clock.runFor(300);if(choice==='c')await p.screenshot({path:OUT+'/clim2.png'});
 await p.click(`.cl-dlg [data-e=${choice}]`);await p.clock.runFor(1500);R['end_'+choice]=p.url().split('#')[1]}
await c.close()}
finish(R,errs,EXPECT);await b.close()})()
