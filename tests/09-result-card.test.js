const {B,OUT,ROOT,finish}=require('./lib');
const EXPECT=(R,errs)=>[[R.cbtn&&R.abtn&&R.bbtn&&R.dbtn,'엔딩 네 곳 버튼'],[R.modal&&R.w===1080,'1080 카드'],[R.dl==='haeryeong-ending-c.png','저장 파일 이름'],[R.closed,'Esc로 닫힘']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];const fs=require('fs');(async()=>{const b=await chromium.launch();const errs=[];const R={};
const c=await b.newContext({viewport:{width:1280,height:900},acceptDownloads:true});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(B+'index.html');
await p.evaluate(()=>{localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-case-end','{"c":1,"a":1}');localStorage.setItem('hr-case-ach','{"first":1,"true":1,"locker":1}');localStorage.setItem('hr-case-anom','{"title":1,"greet":1}');localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'w',step:23,solved:[...Array(23).keys()],hints:{},miss:{},peek:0,used:0,wrong:7,t0:Date.now()-3*3600e3-1500e3,t1:Date.now(),cost:1050,end:'c'}))});
for(const k of ['c','a','b','d']){await p.goto(B+'play.html#ending-'+k);await p.waitForTimeout(600);R[k+'btn']=await p.isVisible('#cv-end-'+k+' .cv-card');
 const url=await p.evaluate(k=>HR._card(k),k);fs.writeFileSync(`${OUT}/card_${k}.png`,Buffer.from(url.split(',')[1],'base64'))}
await p.goto(B+'play.html#ending-c');await p.waitForTimeout(600);await p.click('#cv-end-c .cv-card');await p.waitForTimeout(2500);R.modal=await p.isVisible('.rc img');R.w=await p.evaluate(()=>document.querySelector('.rc img').naturalWidth);
const [dl]=await Promise.all([p.waitForEvent('download',{timeout:5000}).catch(()=>null),p.click('.rc-save')]);R.dl=dl?dl.suggestedFilename():null;
await p.screenshot({path:OUT+'/card_modal.png'});await p.keyboard.press('Escape');R.closed=!(await p.isVisible('.rc'));
finish(R,errs,EXPECT);await b.close()})()
