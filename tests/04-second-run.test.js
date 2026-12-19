const {B,OUT,ROOT,finish}=require('./lib');
const EXPECT=(R,errs)=>[[R.sideBox,'표지 2회차 입구'],[R.mirror&&R.sideHud,'저쪽 누리집 · 2회차 수첩'],[R.hud==='단서 0 / 8','2회차 단서 수'],[R.rec090&&R.dirPre,'2회차 전용 기록 · 밤 이전 명부'],[String(R.call).includes('해령 등대'),'401 등대 전화'],...Object.keys(R).filter(k=>k.startsWith('s_')).map(k=>[R[k]===true,'2회차 '+k]),[R.final,'7번 승강장'],[R.end==='side-z'&&R.endTitle==='열세 번째 낮의 끝','2회차 진엔딩'],[String(R.ach).includes('other')&&String(R.ach).includes('dawn'),'2회차 도전 과제'],[R.mainKept==='c','본편 저장 유지'],[R.mirrorAfter===false,'끝나면 이쪽으로'],[R.afterLeave&&R.afterLeave[0]===null,'거울을 나가면 2회차 멈춤'],[R.contBtn,'이어서 하기 버튼']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const c=await b.newContext({viewport:{width:1280,height:860}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message+' @'+p.url()));p.on('dialog',d=>d.accept());
const go=async u=>{await p.goto(B+u);await p.waitForTimeout(600)};
await go('index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-case-end','{"c":1}');localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:23,solved:[...Array(23).keys()],hints:{},miss:{},cost:900,t0:Date.now(),end:'c',wn1:'done'}))});
await go('play.html');R.sideBox=await p.isVisible('.cv-side');await p.screenshot({path:OUT+'/sd_cover.png',fullPage:false});
await p.click('.cv-side .cv-side-new');await p.waitForTimeout(400);for(let i=0;i<3;i++){await p.click('.hi-next');await p.waitForTimeout(200)}await p.screenshot({path:OUT+'/sd_pro.png'});await p.click('.hi-next');await p.waitForLoadState();await p.waitForTimeout(900);
R.url=p.url().split('/').pop();R.mirror=await p.evaluate(()=>document.documentElement.classList.contains('mirror'));R.hud=await p.textContent('#caseProg');R.sideHud=await p.isVisible('.case-hud.side .case-tab');
// data checks
await go('notice.html#recovery');R.rec090=(await p.textContent('main')).includes('막차 승차권 사용 규칙');
await go('about.html#staff');R.dirPre=(await p.textContent('main')).includes('(공석)');
await go('civil.html#call');for(const k of '401')await p.click(`.tel-keys [data-k="${k}"]`);await p.click('#telCall');await p.waitForTimeout(14000);R.call=(await p.textContent('#telBody')).slice(0,90);
await go('index.html');
const step=async a=>{if(!(await p.isVisible('#casePanel')))await p.click('#caseTab');await p.fill('#caseIn',a);await p.click('.case-q button[type=submit]');await p.waitForTimeout(150);const ok=await p.isVisible('.case-next');if(ok){await p.click('.case-next');await p.waitForTimeout(200)}return ok};
{const U=['notice.html#post-2000','notice.html#post-2097','notice.html#post-2000','notice.html#post-2088','notice.html#post-2090','notice.html#post-2090','civil.html#lost','civil.html#call'];const L=['12815','1127','1114','7','건네받은 표','물 위','놋쇠 열쇠','위로'];
 for(let k=0;k<8;k++){await p.goto('about:blank');await p.goto(B+U[k]);await p.waitForTimeout(1300);if(k===7){for(const d of '401')await p.click(`.tel-keys [data-k="${d}"]`);await p.click('#telCall');await p.waitForTimeout(15000)}
  let ok=false;if(await p.locator('.clue-t:not(.clue-got)').count()){await p.locator('.clue-t:not(.clue-got)').first().evaluate(e=>e.click());await p.waitForTimeout(400);if(!(await p.isVisible('#casePanel')))await p.click('#caseTab');await p.waitForTimeout(200);ok=await p.isVisible('.case-next');if(ok){await p.click('.case-next');await p.waitForTimeout(300)}}
  R['s_'+L[k]]=ok}}
await p.screenshot({path:OUT+'/sd_note.png'});
await p.click('.case-go');await p.waitForTimeout(700);R.final=await p.isVisible('.cv-sch');await p.screenshot({path:OUT+'/sd_final.png'});
await p.click('[data-c=wait]');await p.waitForTimeout(300);await p.click('[data-c=z]');await p.waitForTimeout(800);R.end=p.url().split('#')[1];R.endTitle=await p.textContent('.cv-sidesec h1');
R.ach=await p.evaluate(()=>HR.caseAch().filter(a=>a.got).map(a=>a.id).join(','));R.sess=await p.evaluate(()=>[sessionStorage.getItem('hr-side'),sessionStorage.getItem('hr-mirror')]);
await p.screenshot({path:OUT+'/sd_end.png',fullPage:true});
R.mainKept=await p.evaluate(()=>JSON.parse(localStorage.getItem('hr-case')).end);
await go('index.html');R.mainHud=await p.textContent('#caseProg');R.mirrorAfter=await p.evaluate(()=>document.documentElement.classList.contains('mirror'));
// pause: start again, leave via mirror button
await go('play.html');await p.click('.cv-side .cv-side-new');await p.waitForTimeout(300);for(let i=0;i<4;i++){await p.click('.hi-next');await p.waitForTimeout(150)}await p.waitForLoadState();await p.waitForTimeout(800);
await p.goto('about:blank');await p.goto(B+'notice.html#post-2000');await p.waitForTimeout(1300);await p.locator('.clue-t:not(.clue-got)').first().evaluate(e=>e.click());await p.waitForTimeout(400);if(await p.isVisible('.case-next'))await p.click('.case-next');await p.waitForTimeout(300);await p.click('.mxb');await p.waitForTimeout(2500);R.afterLeave=await p.evaluate(()=>[sessionStorage.getItem('hr-side'),!!document.querySelector('.case-hud.side'),document.documentElement.classList.contains('mirror')]);
await go('play.html');R.contBtn=await p.isVisible('.cv-side-go');
finish(R,errs,EXPECT);await b.close()})()
