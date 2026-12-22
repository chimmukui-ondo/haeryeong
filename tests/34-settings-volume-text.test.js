/* 게임 설정 창: 소리 크기 · 글자 크기 · 화면 (누리집 단추와 같은 값, 수첩도 함께 커짐) */
const {B,OUT,finish}=require('./lib');
const EXPECT=R=>[[R.vol==='40'&&R.volOut==='40','소리 크기 막대가 저장됨'],[R.snd==='1'&&R.foot==='소리 켜짐','들어 보기를 누르면 소리가 켜지고 수첩 표시도 바뀜'],
 [R.fs==='120'&&R.body==='18px','글자 크기 120%가 누리집에 적용'],[R.zoom>1.15&&R.fitX,'사건 수첩 글자도 커지고 옆으로 넘치지 않음'],[R.dt==='dark'&&R.hdr==='밝은 화면','어두운 화면이 적용되고 머리띠 단추와 맞음'],
 [R.keep[0]==='dark'&&R.keep[1]==='18px','다른 페이지에서도 유지'],[R.back==='100'&&R.th2==='light','되돌리기'],[R.oneRow,'글자 크기 단추가 한 줄']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const p=await (await b.newContext({viewport:{width:1366,height:768}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(B+'index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('hr-full','1');localStorage.setItem('hr-intro','1');localStorage.setItem('hr-guide','off');localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:1,solved:[0],hints:{},miss:{},t0:Date.now(),cost:100,nb:1,open:true,rad:[{id:'start',t:0,l:['x']}],rlast:Date.now()+1e9}))});
await p.goto('about:blank');await p.goto(B+'index.html');await p.waitForTimeout(1200);
await p.locator('.case-hdb').filter({hasText:'게임 설정'}).first().click();await p.waitForTimeout(400);
await p.locator('#cfgVol').fill('40');R.vol=await p.evaluate(()=>localStorage.getItem('hr-case-vol'));R.volOut=await p.textContent('#cfgVolO');
await p.click('.cfg-try');await p.waitForTimeout(300);R.snd=await p.evaluate(()=>localStorage.getItem('hr-case-sound'));R.foot=await p.textContent('#caseSnd');
R.oneRow=await p.evaluate(()=>new Set([...document.querySelectorAll('[data-fs]')].map(x=>Math.round(x.getBoundingClientRect().top))).size===1);
await p.click('[data-fs="120"]');await p.click('[data-th="dark"]');await p.waitForTimeout(200);await p.screenshot({path:OUT+'/cfg_display.png'});
Object.assign(R,await p.evaluate(()=>({fs:localStorage.getItem('hr-fs'),dt:document.documentElement.dataset.theme,body:getComputedStyle(document.body).fontSize,hdr:document.querySelector('.thb span')?.textContent})));
await p.click('.cfg-ok');await p.waitForTimeout(300);if(!(await p.isVisible('#casePanel')))await p.click('#caseTab');await p.waitForTimeout(300);
Object.assign(R,await p.evaluate(()=>{const b=document.querySelector('.case-body');return {zoom:+getComputedStyle(b).zoom||1,fitX:b.scrollWidth<=b.clientWidth+1}}));
await p.goto(B+'about.html');await p.waitForTimeout(800);R.keep=await p.evaluate(()=>[document.documentElement.dataset.theme,getComputedStyle(document.body).fontSize]);
await p.locator('.case-hdb').filter({hasText:'게임 설정'}).first().click();await p.waitForTimeout(300);await p.click('[data-fs="100"]');await p.click('[data-th="light"]');R.back=await p.evaluate(()=>localStorage.getItem('hr-fs'));R.th2=await p.evaluate(()=>localStorage.getItem('hr-theme'));
finish(R,errs,EXPECT);await b.close()})()
