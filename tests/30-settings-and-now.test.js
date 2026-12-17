/* 게임 중 설정 창 · 지금 할 일 띠 (본편 · 2회차) */
const {B,OUT,finish}=require('./lib');
const EXPECT=R=>[[R.fixedTop&&R.fixedMid,'수첩 탭 · ⚙ · 띠가 스크롤과 상관없이 왼쪽 아래 화면 안'],[R.sideFixed,'2회차 수첩 탭도 화면 안'],[R.nowFirst&&R.nowFirst.includes('사건 수첩을 눌러'),'처음엔 수첩 열라는 안내'],[R.nowQ&&R.nowQ.includes('단서 1')&&R.nowQ.includes('둘러보고'),'단서 질문 · 사용법'],[R.nowOpens,'띠를 누르면 수첩'],[R.nowHiddenOpen,'수첩이 열려 있으면 띠 숨김'],
 [R.cfg&&R.cfgFocus==='snd','설정 창 · 첫 칸에 초점'],[R.sound==='소리 켜짐','설정에서 소리 켜면 수첩 단추도 바뀜'],[R.goalOff&&R.nowGone,'지금 할 일 끄기'],[R.calm==='1'&&R.mread,'깜짝 연출 · 거울 글씨 바로 적용'],[R.esc,'Esc로 닫고 ⚙에 초점'],[R.footer,'수첩 아래 설정 단추'],
 [R.side,'2회차 화면에도 설정'],[R.fit,'1093×614에서 띠 · ⚙ 화면 안']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const c=await b.newContext({viewport:{width:1093,height:614}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
const now=()=>p.evaluate(()=>{const n=document.getElementById('caseNow');return n.hidden?null:n.innerText});
await p.goto(B+'index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('hr-full','1');localStorage.setItem('hr-intro','1');localStorage.setItem('hr-guide','off');localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:0,solved:[],hints:{},miss:{},t0:Date.now(),cost:0,rad:[{id:'start',t:0,l:['x']}],rlast:Date.now()+1e9}))});await p.goto('about:blank');await p.goto(B+'index.html');await p.waitForTimeout(1500);
const inView=()=>p.evaluate(()=>['caseTab','caseCfg','caseNow'].map(id=>{const r=document.getElementById(id).getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight&&r.left>=0}).every(Boolean));
R.fixedTop=await inView();await p.evaluate(()=>scrollTo(0,document.body.scrollHeight/2));await p.waitForTimeout(200);R.fixedMid=await inView();await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(200);
R.nowFirst=await now();R.fit=await p.evaluate(()=>['caseNow','caseCfg'].every(id=>{const r=document.getElementById(id).getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth}));
await p.click('#caseNow');await p.waitForTimeout(300);R.nowOpens=await p.isVisible('#casePanel');R.nowHiddenOpen=(await now())===null;R.footer=await p.isVisible('#caseCfg2');
await p.click('#caseX');await p.waitForTimeout(400);R.nowQ=await now();await p.screenshot({path:OUT+'/now.png'});
await p.click('#caseCfg');await p.waitForTimeout(200);R.cfg=await p.isVisible('.case-cfgd');R.cfgFocus=await p.evaluate(()=>document.activeElement.dataset.k);
await p.click('input[data-k=snd]');await p.click('input[data-k=calm]');await p.click('input[data-k=mread]');await p.click('input[data-k=goal]');await p.screenshot({path:OUT+'/settings.png'});
R.calm=await p.evaluate(()=>localStorage.getItem('hr-case-calm'));R.mread=await p.evaluate(()=>document.documentElement.classList.contains('mread'));
await p.keyboard.press('Escape');await p.waitForTimeout(200);R.esc=!(await p.isVisible('.case-cfgd'))&&await p.evaluate(()=>document.activeElement.id==='caseCfg');
R.sound=await p.textContent('#caseSnd');R.goalOff=await p.evaluate(()=>localStorage.getItem('hr-case-goal')==='off');R.nowGone=(await now())===null;
// 2회차
await p.evaluate(()=>{localStorage.setItem('hr-case-end',JSON.stringify({a:1}));localStorage.setItem('hr-case2',JSON.stringify({v:1,step:0,solved:[],hints:{},t0:Date.now(),open:false}));sessionStorage.setItem('hr-side','1');sessionStorage.setItem('hr-mirror','1')});await p.goto('about:blank');await p.goto(B+'index.html');await p.waitForTimeout(1500);
R.sideFixed=await p.evaluate(()=>{const r=document.getElementById('caseTab').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight});await p.click('#caseCfg');await p.waitForTimeout(200);R.side=await p.isVisible('.case-cfgd');
await c.close();finish(R,errs,EXPECT);await b.close()})()
