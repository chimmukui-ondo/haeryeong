const {B,OUT,ROOT,finish}=require('./lib');
const EXPECT=(R,errs)=>[...['d','m'].flatMap(t=>[[R[t+'shown'],t+' 처음엔 소개'],[R[t+'h3']==='이 누리집이 수사 현장입니다',t+' 4장'],[R[t+'closed']&&!R[t+'again'],t+' 다시 안 뜸'],[R[t+'playShown']&&R[t+'esc'],t+' 표지 · Esc'],[R[t+'btn'],t+' 게임 소개 보기 버튼'],[R[t+'playLast']==='시작 준비하기'&&R[t+'playClosed'],t+' 표지 마지막 버튼']])];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
for(const [w,h,tag] of [[1280,860,'d'],[390,844,'m']]){const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(B+'index.html');await p.waitForTimeout(900);R[tag+'shown']=await p.isVisible('.hr-intro');
for(let i=0;i<4;i++){R[tag+'h'+i]=await p.textContent('.hi-body h2');if(tag==='m'||i===0||i===3)await p.screenshot({path:`${OUT}/in_${tag}${i}.png`});if(i<3)await p.click('.hi-next');await p.waitForTimeout(300)}
R[tag+'goHref']=await p.getAttribute('.hi-go','href');await p.click('.hi-look');R[tag+'closed']=!(await p.isVisible('.hr-intro'));
await p.reload();await p.waitForTimeout(900);R[tag+'again']=await p.isVisible('.hr-intro');
await p.evaluate(()=>localStorage.removeItem('hr-intro'));await p.goto(B+'play.html');R[tag+'playShown']=await p.waitForSelector('.hr-intro',{state:'visible',timeout:4000}).then(()=>true,()=>false);
await p.keyboard.press('Escape');R[tag+'esc']=!(await p.isVisible('.hr-intro'));await p.click('#cv-intro-btn');R[tag+'btn']=await p.isVisible('.hr-intro');
for(let i=0;i<3;i++)await p.click('.hi-next');R[tag+'playLast']=await p.textContent('.hi-go');await p.click('.hi-go');R[tag+'playClosed']=!(await p.isVisible('.hr-intro'));
if(tag==='d')await p.screenshot({path:OUT+'/in_cover.png'});await c.close()}
finish(R,errs,EXPECT);await b.close()})()
