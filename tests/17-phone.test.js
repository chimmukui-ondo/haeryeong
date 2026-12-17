const {B,OUT,ROOT,finish}=require('./lib');
const EXPECT=(R,errs)=>[[String(R.c0343).includes('없는 번호'),'0343 처음엔 없는 번호'],[String(R.c7).includes('7번 좌석'),'숨은 번호 7'],[String(R.c0343c).includes('밤이 왔어'),'진엔딩 뒤 0343'],[String(R.ach).includes('night'),'밤이 온 도시'],[String(R.m0333).includes('저쪽'),'거울 모드 0333'],[R.cost>=400,'통화마다 3분']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const c=await b.newContext({viewport:{width:1280,height:860}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-17T14:00:00')});
const dial=async n=>{for(let i=0;i<6;i++)await p.click('#telDel');for(const k of n)await p.click(`.tel-keys [data-k="${k}"]`);await p.click('#telCall');await p.clock.runFor(25000);return (await p.textContent('#telLog')).replace(/\s+/g,' ').slice(0,150)};
const load=async()=>{await p.goto(B+'index.html');await p.evaluate(()=>{localStorage.setItem('hr-intro','1');localStorage.setItem('hr-guide','off')});await p.goto(B+'civil.html#call');await p.clock.runFor(600)};
await load();R.c0343=await dial('0343');R.c7=await dial('7');
await p.evaluate(()=>{localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:23,solved:[...Array(23).keys()],hints:{},miss:{},cost:400,t0:Date.now(),wn1:'done',end:'c'}))});
await load();R.c0343c=await dial('0343');R.c401c=await dial('401');R.c121c=await dial('121');
R.ach=await p.evaluate(()=>HR.caseAch().filter(a=>a.got).map(a=>a.id));
await p.evaluate(()=>{localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:13,solved:[...Array(13).keys()],hints:{},miss:{},cost:400,t0:Date.now(),wn1:'done'}));sessionStorage.setItem('hr-mirror','1')});
await load();R.m0333=await dial('0333');R.m0343=await dial('0343');R.cost=(await p.evaluate(()=>JSON.parse(localStorage.getItem('hr-case')))).cost;
await p.screenshot({path:OUT+'/tel_m.png'});
await p.evaluate(()=>sessionStorage.removeItem('hr-mirror'));await load();await dial('311');await p.screenshot({path:OUT+'/tel1.png'});
finish(R,errs,EXPECT);await b.close()})()
