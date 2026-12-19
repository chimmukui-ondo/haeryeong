const {B,OUT,ROOT,finish,findClue}=require('./lib');
const EXPECT=(R,errs)=>[...['d','m'].flatMap(t=>[[R[t+'locked'],t+' 처음엔 체험판'],[R[t+'prog']==='단서 0 / 2',t+' 체험판 단서 수'],[R[t+'f0']&&R[t+'f1'],t+' 체험판 단서 2개를 찾아 기록'],[R[t+'url']==='play.html#ending-t',t+' 체험판 끝 화면'],[String(R[t+'bad']).includes('올바르지 않은'),t+' 틀린 코드 경고'],[R[t+'afterUrl']==='index.html',t+' 코드 뒤 이어하기'],[R[t+'prog2']==='단서 2 / 23',t+' 정식판 단서 수'],[R[t+'clue3'],t+' 3번째 단서로'],[R[t+'full'],t+' 정식판 상태'],[R[t+'coverUnlocked'],t+' 표지 체험판 표시 사라짐']]),[R.grand&&R.grand[0],'이미 하던 사람은 정식판'],[R.grandEnd,'엔딩 본 사람은 정식판']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
for(const [w,h,tag] of [[1280,860,'d'],[390,844,'m']]){
const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:tag==='m'?2:1});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+p.url()));p.on('dialog',d=>d.accept());
const go=async u=>{await p.goto(B+u);await p.waitForTimeout(500)};
await go('play.html');await p.evaluate(()=>{localStorage.setItem('hr-intro','1');localStorage.setItem('hr-guide','off')});await go('play.html');
R[tag+'locked']=await p.evaluate(()=>!HR.caseFull());R[tag+'btn']=await p.textContent('#cv-start');R[tag+'coverForm']=await p.isVisible('#cvCode');
await p.screenshot({path:`${OUT}/fc_cover_${tag}.png`,fullPage:tag==='d'});
await p.click('#cv-start');await p.waitForTimeout(300);await p.click('.pro-skip');await p.waitForLoadState();await p.waitForTimeout(700);
const step=async(ans)=>{if(!(await p.isVisible('#casePanel')))await p.click('#caseTab');await p.fill('#caseIn',ans);await p.click('.case-q button[type=submit]');await p.waitForTimeout(150);const okk=await p.isVisible('.case-next');if(okk){await p.click('.case-next');await p.waitForTimeout(300)}return okk};
R[tag+'prog']=await p.textContent('#caseProg');
for(const k of [0,1]){R[tag+'f'+k]=await findClue(p,B,k);if(!(await p.isVisible('#casePanel')))await p.click('#caseTab');await p.waitForTimeout(200);if(await p.isVisible('.case-next')){await p.click('.case-next');await p.waitForTimeout(300)}}
await p.waitForTimeout(800);R[tag+'url']=p.url().split('/').pop();
await p.fill('#cvCodeEndIn','abc-12345');await p.click('#cvCodeEnd button');await p.waitForTimeout(200);R[tag+'bad']=await p.textContent('#cvCodeEnd .cv-codemsg');await p.locator('#cvCodeEnd').screenshot({path:`${OUT}/fc_bad_${tag}.png`});
await p.screenshot({path:`${OUT}/fc_end_${tag}.png`,fullPage:true});
await p.fill('#cvCodeEndIn','fog 7q4k2');await p.click('#cvCodeEnd button');await p.waitForTimeout(1600);R[tag+'afterUrl']=p.url().split('/').pop();
R[tag+'inter']=await p.isVisible('.case-inter');if(R[tag+'inter'])await p.click('.ci-go');await p.waitForTimeout(300);
R[tag+'prog2']=await p.textContent('#caseProg');R[tag+'clue3']=(await p.textContent('#caseBody')).includes('단서 3');
R[tag+'full']=await p.evaluate(()=>HR.caseFull());
await go('play.html');R[tag+'coverUnlocked']=!(await p.isVisible('#cvCode'))&&!(await p.isVisible('.cv-trial'));R[tag+'cont']=await p.isVisible('#cv-cont');
await c.close()}
// grandfather: existing save beyond ch1
const c=await b.newContext();const p=await c.newPage();await p.goto(B+'index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('hr-intro','1');localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:9,solved:[0,1,2,3,4,5,6,7,8],hints:{},miss:{},cost:300,t0:Date.now()}))});await p.reload();await p.waitForTimeout(400);R.grand=await p.evaluate(()=>[HR.caseFull(),localStorage.getItem('hr-full')]);
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('hr-intro','1');localStorage.setItem('hr-case-end','{"a":1}')});await p.reload();await p.waitForTimeout(300);R.grandEnd=await p.evaluate(()=>HR.caseFull());
finish(R,errs,EXPECT);await b.close()})()
