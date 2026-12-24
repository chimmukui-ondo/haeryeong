/* 컴퓨터 화면 크기(노트북 1366×768 · 배율 125% · 1280×720 · 1920×1080)에서 도입 장면과 승강장 CCTV가 한 화면에 들어오는지 */
const {B,OUT,finish}=require('./lib');
const SZ=[[1366,768,'노트북'],[1093,614,'노트북125%'],[1280,720,'1280x720'],[1920,1080,'큰모니터']];
const EXPECT=R=>SZ.flatMap(([,,t])=>[[R[t+'pro']==='ok',t+' 도입 장면 버튼 '+R[t+'pro']],[R[t+'cam']==='ok',t+' CCTV 다섯 화면 '+R[t+'cam']],[R[t+'dlg']==='ok',t+' 고른 뒤 선택지 '+R[t+'dlg']]]).concat([[R.cctv,'CCTV 화면 · 신호 없음 · 조명']]);
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const inView=sel=>`[...document.querySelectorAll('${sel}')].every(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight+1&&r.left>=0&&r.right<=innerWidth+1})`;
for(const [w,h,t] of SZ){const c=await b.newContext({viewport:{width:w,height:h}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.clock.install({time:new Date('2026-12-17T14:00:00')});
 const base=async(x,u)=>{await p.goto(B+u);await p.evaluate(x=>{localStorage.clear();localStorage.setItem('hr-full','1');localStorage.setItem('hr-intro','1');localStorage.setItem('hr-case-calm','1');eval(x)},x||'');await p.goto('about:blank');await p.goto(B+u);await p.clock.runFor(900)};
 await base('','play.html');await p.click('#cv-start');let bad='ok';for(let k=0;k<9;k++){await p.clock.runFor(5000);const r=await p.evaluate(`(()=>{const P=document.getElementById('cv-pro');if(!P||P.hidden)return null;return ${inView('#cv-pro .pro-acts button')}})()`).catch(()=>null);/* 누리집으로 넘어가는 중이면 끝 */if(r===null)break;if(!r){bad='장면 '+(k+1)+' 잘림';break}await p.click('#cv-pro .pro-acts button');await p.clock.runFor(300)}R[t+'pro']=bad;
 await base("localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:23,solved:[...Array(23).keys()],hints:{},miss:{},t0:Date.now(),cost:900,climax:1,wn1:'done'}))",'play.html#climax');await p.clock.runFor(600);
 R[t+'cam']=await p.evaluate(inView('.cctv .cl-p'))?'ok':'잘림 '+JSON.stringify(await p.evaluate(()=>[scrollY,innerHeight,...[...document.querySelectorAll('.cl-p')].slice(0,1).map(e=>{const r=e.getBoundingClientRect();return [r.top,r.bottom,r.left,r.right]})]));if(t==='노트북')await p.screenshot({path:OUT+'/cctv.png'});
 if(t==='노트북'){await p.click('.cl-p:not(.tg)');await p.clock.runFor(300);R.cctv=await p.evaluate(()=>document.querySelectorAll('.cctv .cl-p').length===5&&document.querySelectorAll('.cctv .cc-lamp').length===5&&getComputedStyle(document.querySelector('.cl-p.gone'),'::after').content.includes('신호 없음'))}
 await p.click('.cl-p.tg');await p.clock.runFor(400);R[t+'dlg']=await p.evaluate(inView('.cl-dlg [data-e]'))?'ok':'잘림';await c.close()}
finish(R,errs,EXPECT);await b.close()})()
