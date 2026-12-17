const {B,OUT,finish}=require('./lib');const chromium=require('playwright')[process.env.BROWSER||'chromium'];
/* 마우스 없이: 백야 그림자에게 말 걸기 · B열 보관함 · 이상 현상(보조 기능) · 승강장에서 진엔딩까지 */
(async()=>{const b=await chromium.launch();const errs=[];const R={};
const c=await b.newContext({viewport:{width:1280,height:860}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
const foc=()=>p.evaluate(()=>{const a=document.activeElement;return (a.className||a.tagName)+' | '+(a.getAttribute('aria-label')||a.textContent||'').slice(0,40)});
const base=extra=>p.evaluate(x=>{localStorage.clear();localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-guide','off');eval(x)},extra||'');
await p.goto(B+'index.html');
// 1) 백야 장면
await base("localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:13,solved:[...Array(13).keys()],hints:{},miss:{},t0:Date.now(),cost:(1440+190)-(23*60+6)+1,rad:[{id:'start',t:0,l:['x']}],rlast:Date.now()+1e9}))");
await p.goto(B+'index.html');await p.keyboard.press('Tab');await p.waitForTimeout(1500);R.encOn=await p.isVisible('.case-enc');R.live=await p.evaluate(()=>document.getElementById('srLive')?.textContent||'');
await p.waitForSelector('.enc-go:not([hidden])',{timeout:20000});await p.waitForTimeout(300);R.focusTalk=await foc();await p.keyboard.press('Enter');await p.waitForTimeout(300);R.dlg=await p.isVisible('.enc-dlg');
await p.keyboard.press('Tab');await p.keyboard.press('Enter');await p.waitForTimeout(300);R.talk=await p.evaluate(()=>JSON.parse(localStorage.getItem('hr-case')).wn1talk);
// 2) 보관함
await base("localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:3,solved:[0,1,2],hints:{},miss:{},t0:Date.now(),rad:[{id:'start',t:0,l:['x']}],rlast:Date.now()+1e9}))");
await p.goto(B+'civil.html#lost');await p.waitForTimeout(700);await p.focus('#lkGo');await p.keyboard.press('Enter');await p.waitForSelector('.lk-box');await p.waitForTimeout(300);R.lkFocus=await foc();await p.keyboard.press('Enter');await p.waitForTimeout(200);R.lkFocus2=await foc();await p.keyboard.press('Enter');await p.waitForTimeout(200);R.lkRead=await p.evaluate(()=>document.querySelector('.lk-tag')?.classList.contains('read'));await p.keyboard.press('Enter');await p.keyboard.press('Escape');R.lkClosed=!(await p.isVisible('.lk'));
// 3) 이상 현상 (보조 기능)
await p.evaluate(()=>localStorage.setItem('hr-case-assist','1'));await p.goto(B+'about.html#history');await p.waitForTimeout(900);await p.keyboard.press('Tab');await p.evaluate(()=>document.querySelector('section[data-v=history] .tl .ev:nth-child(3)').scrollIntoView({block:'center'}));await p.waitForTimeout(300);await p.evaluate(()=>HR._anomShow('hist'));await p.waitForTimeout(300);
R.jump=await foc();await p.keyboard.press('Enter');await p.waitForTimeout(200);await p.keyboard.press('Enter');await p.waitForTimeout(300);R.anGot=await p.evaluate(()=>HR.caseAnom().find(a=>a.id==='hist').got);
// 4) 승강장
await base("localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:23,solved:[...Array(23).keys()],hints:{},miss:{},t0:Date.now(),wn1:'done',cost:700,open:true,rad:[{id:'start',t:0,l:['x']}],rlast:Date.now()+1e9}))");
await p.goto(B+'index.html');await p.waitForTimeout(800);await p.focus('#caseC');await p.keyboard.type('03:30 지하도');await p.keyboard.press('Tab');await p.keyboard.type('물 위에 내려놓는다');await p.keyboard.press('Enter');await p.waitForLoadState();await p.waitForTimeout(1500);
R.clFocus=await foc();let ok=false;for(let i=0;i<6;i++){if((await foc()).includes('그림자가 오른쪽')){ok=true;break}await p.keyboard.press('Tab')}R.clTarget=ok;await p.keyboard.press('Enter');await p.waitForTimeout(300);
for(let i=0;i<3;i++){if((await foc()).includes('물 위에'))break;await p.keyboard.press('Tab')}await p.keyboard.press('Enter');await p.waitForTimeout(800);R.clEnd=p.url().split('#')[1];
finish(R,errs,R=>[[R.encOn&&R.live.includes('백야'),'백야 시작 알림'],[R.focusTalk.includes('그림자에게 말 걸기'),'말 걸기 버튼으로 이동'],[R.dlg,'대화 열림'],[R.talk==='no','키보드로 수험번호 답'],[R.lkFocus.includes('B-01')&&R.lkFocus2.includes('속으로만'),'보관함 초점'],[R.lkRead&&R.lkClosed,'보관함 읽기 · Esc'],[R.jump.includes('달라진 곳으로 가기'),'이상 현상 이동 버튼'],[R.anGot,'키보드로 회수'],[R.clFocus.includes('cl-p'),'승강장 첫 사람에 초점'],[R.clTarget,'Tab으로 저쪽 34기 찾기'],[R.clEnd==='ending-c','키보드로 진엔딩']]);
await b.close()})()
