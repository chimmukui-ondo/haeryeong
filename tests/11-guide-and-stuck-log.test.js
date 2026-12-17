const {B,OUT,ROOT,finish}=require('./lib');
const EXPECT=(R,errs)=>[...['d','m'].flatMap(t=>[[R[t+'1']==='1',t+' 길잡이 1'],[R[t+'2']==='2',t+' 길잡이 2'],[R[t+'3']&&R[t+'3'][0]==='3',t+' 길잡이 3'],[R[t+'4']&&R[t+'4'][0]==='4',t+' 길잡이 4'],[R[t+'5']&&R[t+'5'][0]==='5',t+' 길잡이 5'],[R[t+'done']&&R[t+'done'][0]==='done',t+' 길잡이 끝'],[R[t+'log']&&R[t+'log'][0].sec===70&&R[t+'log'][0].wrong===1,t+' 막힘 기록 시간·오답'],[String(R[t+'adm']).includes('1분 10초'),t+' 관리자 표']])];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
for(const [w,h,tag] of [[1280,860,'d'],[390,844,'m']]){const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:tag==='m'?2:1});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.clock.install({time:new Date('2026-12-17T14:00:00')});
const go=async u=>{await p.goto(B+u);await p.clock.runFor(1200)};
await go('index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:0,solved:[],hints:{},miss:{},peek:0,used:0,t0:Date.now(),open:false,rad:[{id:'start',t:0,l:['x']}],rlast:Date.now()}))});
await go('index.html');R[tag+'1']=await p.evaluate(()=>document.querySelector('.gd')?.dataset.k);await p.screenshot({path:`${OUT}/gd_${tag}1.png`});
await p.click('#caseTab');await p.clock.runFor(400);R[tag+'2']=await p.evaluate(()=>document.querySelector('.gd')?.dataset.k);await p.screenshot({path:`${OUT}/gd_${tag}2.png`});
await p.click('.gd-go');await p.clock.runFor(400);R[tag+'3']=await p.evaluate(()=>[document.querySelector('.gd')?.dataset.k,document.querySelector('.gd b')?.textContent]);await p.screenshot({path:`${OUT}/gd_${tag}3.png`});
await go('notice.html#notice');R[tag+'4']=await p.evaluate(()=>[document.querySelector('.gd')?.dataset.k,document.querySelector('.gd b')?.textContent]);await p.screenshot({path:`${OUT}/gd_${tag}4.png`});
await p.click('.gd-go');await p.clock.runFor(300);
// time accrues: 70s on step 0, one wrong
await p.clock.runFor(70000);
await p.click('#caseTab');await p.clock.runFor(300);await p.fill('#caseIn','열람');await p.click('.case-q button[type=submit]');await p.clock.runFor(300);
await p.fill('#caseIn','개봉');await p.click('.case-q button[type=submit]');await p.clock.runFor(400);R[tag+'5']=await p.evaluate(()=>[document.querySelector('.gd')?.dataset.k,document.querySelector('.gd b')?.textContent]);await p.screenshot({path:`${OUT}/gd_${tag}5.png`});
await p.click('.gd-go');await p.clock.runFor(200);R[tag+'done']=await p.evaluate(()=>[localStorage.getItem('hr-guide'),!!document.querySelector('.gd')]);
R[tag+'log']=await p.evaluate(()=>HR.caseLog().cur.rows.slice(0,2));
// admin
await p.evaluate(()=>localStorage.setItem('hr-adm','1'));await go('index.html');await p.evaluate(()=>document.getElementById('admBtn').click());await p.clock.runFor(300);
R[tag+'adm']=(await p.textContent('#admLog')).slice(0,120);if(tag==='d')await p.locator('#dPanel').screenshot({path:OUT+'/gd_adm.png'});
await c.close()}
finish(R,errs,EXPECT);await b.close()})()
