const {B,OUT,ROOT,finish}=require('./lib');const {findClue}=require('./lib');
const EXPECT=(R,errs)=>[[R.pop&&R.dot,'첫 무전 · 초록 점'],[R.log&&!R.dotAfter,'수첩 무전 기록'],[R.gapBlocked,'무전 간격'],[String(R.nudge).includes('n2'),'막혔을 때 무전'],[String(R.mirror).includes('mirror'),'저쪽 누리집 무전'],[String(R.warn).includes('warn'),'백야 경고'],[R.trial==='start','체험판은 첫 교신만']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const c=await b.newContext({viewport:{width:1280,height:860}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.clock.install({time:new Date('2026-12-17T14:00:00')});
const go=async u=>{await p.goto(B+u);await p.clock.runFor(500)};
await go('index.html');await p.evaluate(()=>{localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:0,solved:[],hints:{},miss:{},peek:0,used:0,t0:Date.now(),open:false}))});
await go('index.html');await p.clock.runFor(6000);R.pop=await p.isVisible('.rd-pop');await p.clock.runFor(9000);R.popTxt=(await p.textContent('.rd-pop .rd-b')).slice(0,60);R.dot=await p.isVisible('.rd-dot');
await p.screenshot({path:OUT+'/rd_pop.png'});
await p.click('.rd-open');await p.clock.runFor(400);R.log=await p.isVisible('.case-rd');R.logTxt=(await p.textContent('.case-rd summary'));R.dotAfter=await p.isVisible('.rd-dot');
await p.screenshot({path:OUT+'/rd_log.png'});
// solve step 1 and 2 → r083 after gap
const step=async a=>{await p.fill('#caseIn',a);await p.click('.case-q button[type=submit]');await p.clock.runFor(200);await p.click('.case-next');await p.clock.runFor(200)};
for(const k of [0,1]){await findClue(p,B,k,true);if(!(await p.isVisible('#casePanel')))await p.click('#caseTab');await p.clock.runFor(200);await p.click('.case-next');await p.clock.runFor(200)}await p.clock.runFor(3000);R.gapBlocked=!(await p.isVisible('.rd-pop'));
await p.clock.runFor(70000);R.r083=await p.evaluate(()=>JSON.parse(localStorage.getItem('hr-case')).rad.map(r=>r.id).join(','));
// stuck nudge: sit on step 2 for 10 minutes
await p.click('#caseX').catch(()=>{});await p.clock.runFor(10*60000);R.nudge=await p.evaluate(()=>JSON.parse(localStorage.getItem('hr-case')).rad.map(r=>r.id).join(','));
// mirror
await p.evaluate(()=>sessionStorage.setItem('hr-mirror','1'));await p.clock.runFor(80000);await go('index.html');await p.clock.runFor(7000);R.mirror=await p.evaluate(()=>JSON.parse(localStorage.getItem('hr-case')).rad.map(r=>r.id).join(','));
await p.evaluate(()=>sessionStorage.removeItem('hr-mirror'));
// warn before white night
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('hr-case'));s.cost=(1440+190)-(23*60+6)-20;s.rlast=0;localStorage.setItem('hr-case',JSON.stringify(s))});await go('index.html');await p.clock.runFor(6000);R.warn=await p.evaluate(()=>JSON.parse(localStorage.getItem('hr-case')).rad.map(r=>r.id).join(','));
// 백야 mode: no nudge
await p.evaluate(()=>{localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:0,solved:[],hints:{},miss:{},peek:0,used:0,t0:Date.now(),rad:[{id:'start',t:0,l:['x']}]}))});await go('index.html');await p.clock.runFor(12*60000);R.wNo=await p.evaluate(()=>JSON.parse(localStorage.getItem('hr-case')).rad.map(r=>r.id).join(','));
// trial: only start
await p.evaluate(()=>{localStorage.removeItem('hr-full');localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:0,solved:[],hints:{},miss:{},peek:0,used:0,t0:Date.now()}))});await go('index.html');await p.clock.runFor(15*60000);R.trial=await p.evaluate(()=>JSON.parse(localStorage.getItem('hr-case')).rad.map(r=>r.id).join(','));
finish(R,errs,EXPECT);await b.close()})()
