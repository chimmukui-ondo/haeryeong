/* 2·3회차 막힘 기록: 단서마다 머문 시간 · 오답이 쌓이고, 관리자 막힘 기록 표에서 고를 수 있는지 */
const {B,OUT,finish}=require('./lib');
const EXPECT=R=>[[R.side,'2회차 시작'],[R.lg2>=10,'2회차 머문 시간 기록 ('+R.lg2+'초)'],[R.miss2===1,'2회차 오답 기록'],[R.cur2,'2회차 진행 중 기록 노출'],[R.opt2,'관리자 표에 2회차 항목'],[/저쪽|2회차|단서/.test(R.adm2||''),'관리자 표 내용'],
 [R.lg3>=10,'3회차 머문 시간 기록 ('+R.lg3+'초)'],[R.miss3===1,'3회차 오답 기록'],[R.run3,'3회차 끝낸 판 보관'],[R.opt3,'관리자 표에 3회차 끝낸 판']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const c=await b.newContext({viewport:{width:1280,height:900}});const p=await c.newPage();p.setDefaultTimeout(8000);const L=(...a)=>process.env.DBG&&console.log(...a);p.on('pageerror',e=>errs.push(e.message));await p.clock.install();
await p.goto(B+'play.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-guide','off');localStorage.setItem('hr-case-end',JSON.stringify({a:1,c:1}));localStorage.setItem('hr-case2-end',JSON.stringify({z:1}))});await p.reload();await p.clock.runFor(500);
await p.click('.cv-side:not(.arch):not(.y91) .cv-side-new');await p.clock.runFor(400);for(let i=0;i<6&&p.url().includes('play.html');i++){await p.locator('.hi-next, .hi-go').first().click().catch(()=>{});await p.clock.runFor(300)}
await p.waitForLoadState();await p.clock.runFor(1500);L('side page',p.url());R.side=await p.evaluate(()=>sessionStorage.getItem('hr-side')==='1');
await p.clock.runFor(16000);R.lg2=await p.evaluate(()=>(JSON.parse(localStorage.getItem('hr-case2')).lg||{})[0]||0);
if(!(await p.isVisible('#caseIn')))await p.evaluate(()=>document.querySelector('.case-tab')?.click());await p.clock.runFor(400);
await p.fill('#caseIn','틀린답');await p.press('#caseIn','Enter');await p.clock.runFor(300);R.miss2=await p.evaluate(()=>(JSON.parse(localStorage.getItem('hr-case2')).miss||{})[0]);
L('miss2',R.miss2);R.cur2=await p.evaluate(()=>!!HR.caseLog().cur2&&HR.caseLog().cur2.rows.length===8);
await p.evaluate(()=>localStorage.setItem('hr-adm','1'));await p.goto(B+'index.html');await p.clock.runFor(800);await p.evaluate(()=>document.getElementById('admBtn').click());await p.clock.runFor(300);
R.opt2=await p.evaluate(()=>[...document.querySelectorAll('#admLogSel option')].some(o=>o.value==='cur2'));await p.selectOption('#admLogSel','cur2');await p.clock.runFor(200);R.adm2=(await p.textContent('#admLog')).slice(0,200);
await p.locator('#admLog').screenshot({path:OUT+'/log2.png'}).catch(()=>{});
L('adm2',R.opt2,R.adm2&&R.adm2.slice(0,60));// 3회차
await p.evaluate(()=>{sessionStorage.removeItem('hr-side');sessionStorage.removeItem('hr-mirror')});await p.goto(B+'play.html');await p.clock.runFor(800);
await p.click('.cv-side.y91 .cv-y91-new');await p.clock.runFor(300);for(let i=0;i<3;i++){await p.click('.hi-next');await p.clock.runFor(300)}await p.clock.runFor(500);
L('y91 room',await p.isVisible('.y91-room'));const qid='log';await p.click('[data-o=log]');await p.clock.runFor(300);
await p.clock.runFor(16000);R.lg3=await p.evaluate(q=>(JSON.parse(localStorage.getItem('hr-case3')).lg||{})[q]||0,qid);
await p.fill('#y91In','틀린답');await p.press('#y91In','Enter');await p.clock.runFor(300);R.miss3=await p.evaluate(q=>(JSON.parse(localStorage.getItem('hr-case3')).miss||{})[q],qid);
await p.goto(B+'play.html#y1991');await p.clock.runFor(1200);await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('hr-case3'));s.solved=[...document.querySelectorAll('.y91-o')].map(b=>b.dataset.o);localStorage.setItem('hr-case3',JSON.stringify(s))});await p.reload();await p.clock.runFor(1200);
await p.click('.y91-final').catch(e=>errs.push('final:'+e.message.split('\n')[0]));await p.clock.runFor(400);await p.click('.cv-sch [data-c="stay"]').catch(e=>errs.push('stay:'+e.message.split('\n')[0]));await p.clock.runFor(800);
L('lg3/miss3',R.lg3,R.miss3);R.run3=await p.evaluate(()=>{const r=JSON.parse(localStorage.getItem('hr-case-runs')||'[]');return r.some(x=>x.kind==='y91'&&x.end==='stay'&&x.rows.length===4)});
await p.goto(B+'index.html');await p.clock.runFor(800);await p.evaluate(()=>document.getElementById('admBtn').click());await p.clock.runFor(300);R.opt3=await p.evaluate(()=>[...document.querySelectorAll('#admLogSel option')].some(o=>o.textContent.startsWith('3회차')));
await c.close();finish(R,errs,EXPECT);await b.close()})()
