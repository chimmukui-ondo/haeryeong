/* 기관소개 › 공단 마스코트: 메뉴 · 프로필 · 표정 8가지 · 굿즈 · 보도자료 연결 / 저쪽 누리집에서는 이복소 */
const {B,OUT,finish}=require('./lib');
const EXPECT=R=>[[R.menu,'기관소개 메뉴에 공단 마스코트'],[R.name==='소복이'&&R.rows===9,'소복이 프로필 9줄'],[R.faces===8,'표정 8가지'],[R.goods===3,'굿즈 3가지'],[R.press,'보도자료에서 소개 페이지 안내'],[R.mname==='이복소'&&R.mfaces===4,'저쪽 누리집에서는 이복소']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const p=await (await b.newContext({viewport:{width:1366,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(B+'index.html');await p.evaluate(()=>{localStorage.clear();sessionStorage.clear();localStorage.setItem('hr-intro','1')});
await p.goto(B+'about.html#mascot');await p.waitForTimeout(1200);
Object.assign(R,await p.evaluate(()=>({menu:[...document.querySelectorAll('a')].some(a=>a.textContent.trim()==='공단 마스코트'),name:document.querySelector('.msc h3')?.textContent,rows:document.querySelectorAll('.msc-p tr').length,faces:document.querySelectorAll('.msc-f figure').length,goods:document.querySelectorAll('.msc-gi').length,press:HR.BOARD.press.some(r=>/소복이/.test(r[3])&&/공단 마스코트/.test(r[7]))})));
await p.screenshot({path:OUT+'/mascot_page.png'});
await p.evaluate(()=>{localStorage.setItem('hr-full','1');localStorage.setItem('hr-guide','off');localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:8,solved:[0,1,2,3,4,5,6,7],hints:{},miss:{},used:0,t0:Date.now(),cost:100,nb:1,open:false,bd:{0:{r:'ok'}},rad:[{id:'start',t:0,l:['x']}],rlast:Date.now()+1e9}));sessionStorage.setItem('hr-mirror','1')});
await p.goto('about:blank');await p.goto(B+'about.html#mascot');await p.waitForTimeout(1800);
Object.assign(R,await p.evaluate(()=>({mname:document.querySelector('.msc h3')?.textContent,mfaces:document.querySelectorAll('.msc-f figure').length})));
finish(R,errs,EXPECT);await b.close()})()
