const {B,OUT,ROOT,finish}=require('./lib');
const EXPECT=(R,errs)=>[[R.home==='case.js'&&R.notice==='case.js'&&R.cover==='case.js','보통 페이지는 기본 코드만'],[String(R.cardClick).includes('case-card.js'),'결과 카드는 누를 때'],[String(R.lockerClick).includes('case-locker.js'),'보관함은 누를 때'],[String(R.archive).includes('case-more.js'),'보관소는 열 때']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();let req=[];p.on('request',r=>{const u=r.url();if(/case[-.]/.test(u))req.push(u.split('/').pop())});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(B+'index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-case-end','{"c":1}');localStorage.setItem('hr-case2-end','{"z":1}');localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:3,solved:[0,1,2],hints:{},miss:{},t0:Date.now()}))});
/* 페이지에 실제로 붙은 게임 스크립트를 셈 (파이어폭스는 file:// 요청 신호를 보내지 않아 요청 대신 스크립트 태그로 확인) */
const loaded=()=>p.evaluate(()=>[...document.scripts].map(s=>s.src.split('/').pop().split('?')[0]).filter(x=>/^case[-.]/.test(x)).join(','));
const visit=async(u,act)=>{await p.goto('about:blank');await p.goto(B+u);await p.waitForTimeout(700);if(act)await act();await p.waitForTimeout(700);return loaded()};
const R={};R.home=await visit('index.html');R.notice=await visit('notice.html#notice');R.cover=await visit('play.html');R.endingC=await visit('play.html#ending-c');
R.cardClick=await visit('play.html#ending-c',()=>p.click('#cv-end-c .cv-card'));R.lockerClick=await visit('civil.html#lost',()=>p.click('#lkGo'));R.archive=await visit('play.html#archive');
finish(R,errs,EXPECT);await b.close()})()
