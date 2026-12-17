const {B,OUT,ROOT,finish}=require('./lib');
const EXPECT=(R,errs)=>[[R.day&&R.day[1],'2회차 소리'],[R.off&&R.off[1]===false&&R.on2,'소리 끄고 켜기'],[R.y91&&R.y91[1],'3회차 소리'],[R.leave&&R.leave[1]===false,'등실 나가면 멈춤'],[R.level>0.01,'실제 출력이 있음']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const errs=[];const R={};const c=await b.newContext({viewport:{width:1280,height:900}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(B+'index.html');
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-case-sound','1');localStorage.setItem('hr-case-end','{"c":1}');localStorage.setItem('hr-case2-end','{"z":1}');localStorage.setItem('hr-case2',JSON.stringify({v:1,step:0,solved:[],hints:{},t0:Date.now(),open:false}));sessionStorage.setItem('hr-side','1');sessionStorage.setItem('hr-mirror','1')});
await p.goto(B+'index.html');await p.waitForTimeout(800);await p.mouse.click(5,400);await p.waitForTimeout(2500);
R.day=await p.evaluate(()=>[HR.SND._want,!!HR.SND._bed,HR.SND._bed&&+HR.SND._bed.g.gain.value.toFixed(2)]);await p.click('#caseTab');await p.waitForTimeout(300);R.btn=await p.textContent('#caseSnd');
await p.click('#caseSnd');await p.waitForTimeout(300);R.off=await p.evaluate(()=>[HR.SND.on(),!!HR.SND._bed]);await p.click('#caseSnd');await p.waitForTimeout(2000);R.on2=await p.evaluate(()=>!!HR.SND._bed);
await p.evaluate(()=>{sessionStorage.removeItem('hr-side');sessionStorage.removeItem('hr-mirror');localStorage.setItem('hr-case3',JSON.stringify({v:1,solved:[],hints:{},open:'radio',t0:Date.now()}))});
await p.goto(B+'play.html#y1991');await p.waitForTimeout(600);await p.mouse.click(5,400);await p.waitForTimeout(2500);R.y91=await p.evaluate(()=>[HR.SND._want,!!HR.SND._bed,HR.SND._bed&&+HR.SND._bed.g.gain.value.toFixed(2)]);
await p.fill('#y91In','3330');await p.click('.y91-q button');await p.waitForTimeout(900);
await p.evaluate(()=>location.hash='');await p.waitForTimeout(500);R.leave=await p.evaluate(()=>[HR.SND._want,!!HR.SND._bed]);
// record a short sample of output to confirm non-silence
await p.goto(B+'play.html#y1991');await p.waitForTimeout(400);await p.mouse.click(5,400);await p.waitForTimeout(2500);
R.level=await p.evaluate(async()=>{const S=HR.SND;const b=S._bed;const ctx=b.g.context;const an=ctx.createAnalyser();an.fftSize=2048;b.g.connect(an);await new Promise(r=>setTimeout(r,400));const d=new Float32Array(an.fftSize);an.getFloatTimeDomainData(d);let m=0;for(const v of d)m=Math.max(m,Math.abs(v));return +m.toFixed(3)});
finish(R,errs,EXPECT);await b.close()})()
