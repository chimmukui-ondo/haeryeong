/* 막혔을 때 소복이가 먼저 말 걸기: 4분 동안 기록도 힌트도 없으면 → "도와줘요"로 수첩 · 힌트 단추 / "괜찮아요"면 그 단서에선 다시 안 뜸 / 힌트를 보면 다시 셈 */
const {B,OUT,finish}=require('./lib');
const EXPECT=R=>[[R.early===0,'처음엔 안 뜸'],[R.shown===1,'4분 뒤 소복이가 말 걺'],[R.noNow,'"지금 할 일" 띠와 겹치지 않음'],[R.open&&R.hl===1,'도와줘요 → 수첩 열고 힌트 단추 강조'],[R.used===0,'말 걸기만으로는 물때를 안 씀'],[R.again===0,'같은 단서에선 다시 안 뜸'],[R.afterHintEarly===0&&R.afterHint===1,'힌트를 보면 다시 셈'],[R.no===0,'괜찮아요 → 닫힘']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const p=await (await b.newContext({viewport:{width:1366,height:768}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-17T14:00:00')});
await p.goto(B+'index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('hr-full','1');localStorage.setItem('hr-intro','1');localStorage.setItem('hr-guide','off');localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:1,solved:[0],hints:{},miss:{},used:0,t0:Date.now(),cost:100,nb:1,open:false,rad:[{id:'start',t:0,l:['x']}],rlast:Date.now()+1e9}))});
await p.goto(B+'notice.html');await p.clock.runFor(2000);R.early=await p.locator('.gh-nudge').count();
await p.clock.runFor(4*60*1000+15000);R.shown=await p.locator('.gh-nudge').count();R.noNow=await p.evaluate(()=>{const n=document.querySelector('.case-now');return !n||getComputedStyle(n).display==='none'});await p.screenshot({path:OUT+'/soboki_nudge.png'});
await p.click('.gh-n-go');await p.clock.runFor(500);R.open=await p.isVisible('#casePanel');R.hl=await p.locator('.gh-hl').count();R.used=await p.evaluate(()=>JSON.parse(localStorage.getItem('hr-case')).used||0);
await p.click('#caseX');await p.clock.runFor(6*60*1000);R.again=await p.locator('.gh-nudge').count();
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('hr-case'));s.hints={1:1};s.used=1;localStorage.setItem('hr-case',JSON.stringify(s))});await p.reload();await p.clock.runFor(2000);R.afterHintEarly=await p.locator('.gh-nudge').count();await p.clock.runFor(4*60*1000+15000);R.afterHint=await p.locator('.gh-nudge').count();
await p.click('.gh-n-no');await p.clock.runFor(300);R.no=await p.locator('.gh-nudge').count();
finish(R,errs,EXPECT);await b.close()})()
