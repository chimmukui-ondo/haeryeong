const {B,OUT,ROOT,finish}=require('./lib');
let BDN=()=>0;const EXPECT=(R,errs)=>[[R.mode&&R.mode.includes('백야'),'백야 난이도로 시작'],...Object.keys(R).filter(k=>/^[ab]/.test(k)&&k!=='mode').map(k=>[R[k]===true,'단서 '+k]),[R.c1&&R.c2&&R.c3&&R.c4&&R.c5&&R.c6&&R.c7,'3장 단서'],[R.c6wrong===false,'틀린 답은 거절'],[R.civYes&&!R.civNo,'민원 답장 조건'],[R.d1&&R.d2&&R.d3,'4장 단서'],[R.evHidden===0,'백야 난이도는 증거 목록 숨김'],[BDN()===3,'추리 보드 3장 (틀린 순서는 거절 · 맞힌 순서 인정)'],[R.climax==='climax','승강장 장면'],[R.end==='ending-c','진엔딩 도착']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];
const c=(await (async()=>{const _c=await b.newContext({viewport:{width:1280,height:860}});return _c})());const p=await c.newPage();p.on('pageerror',e=>{errs.push(e.message);console.log('STACK',e.stack.split('\n').slice(0,4).join(' | '),p.url())});p.on('dialog',d=>d.accept());
const go=async u=>{await p.goto(B+u);await p.waitForTimeout(450)};const txt=async()=>p.evaluate(()=>document.querySelector('main').innerText);
const R={};
await go('play.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-guide','off')});await go('play.html');await p.screenshot({path:OUT+'/g3_cover.png',fullPage:true});
await p.check('input[value=w]');await p.click('#cv-start');await p.waitForTimeout(4600);await p.screenshot({path:OUT+'/g3_pro1.png'});
await p.click('[data-go=next]');await p.waitForTimeout(3500);await p.screenshot({path:OUT+'/g3_pro2.png'});
await p.click('[data-go=keep]');await p.waitForTimeout(300);R.keep=(await p.textContent('.pro-st')).includes('위쪽으로');
await p.click('[data-go=next]');await p.waitForTimeout(3500);await p.screenshot({path:OUT+'/g3_pro_letter.png'});
await p.click('[data-go=next]');await p.waitForTimeout(300);await p.click('[data-go=next]');await p.waitForTimeout(300);R.final=await p.textContent('.pro-acts button');
await p.click('.pro-acts button');await p.waitForLoadState();await p.waitForTimeout(600);
R.mode=await p.textContent('#caseHints');
/* 추리 보드: ↑ 버튼으로 카드를 정답 순서(data-c 0..4)로 정렬하고 확인 */
const BD=[];BDN=()=>BD.filter(Boolean).length;const solveBoard=async()=>{await p.click('.bd-ok');await p.waitForTimeout(100);const wrongFirst=!(await p.isVisible('.bd.solved'));
 for(let i=0;i<5;i++){let j=await p.evaluate(i=>[...document.querySelectorAll('.bd-c')].findIndex(x=>x.dataset.c==String(i)),i);while(j>i){await p.locator('.bd-c').nth(j).locator('.bd-up').click();j--}}
 await p.click('.bd-ok');await p.waitForTimeout(200);const ok=await p.isVisible('.bd.solved');await p.screenshot({path:OUT+'/g3_board'+BD.length+'.png'});await p.click('.bd-next');await p.waitForTimeout(150);return ok&&wrongFirst};
const step=async(ans)=>{if(!(await p.isVisible('#casePanel')))await p.click('#caseTab');await p.fill('#caseIn',ans);await p.click('.case-q button[type=submit]');await p.waitForTimeout(120);const okk=await p.isVisible('.case-next');if(okk){await p.click('.case-next');await p.waitForTimeout(150);if(await p.isVisible('.case-inter')){R['inter_'+ans]=true;if(await p.isVisible('.bd-list'))BD.push(await solveBoard());await p.screenshot({path:OUT+'/g3_inter.png'});await p.click('.ci-go')}}return okk};
for(const a of ['개봉','1021-0','0333','B-12','백야','34-0333'])R['a'+a]=await step(a);
await p.evaluate(()=>sessionStorage.setItem('hr-mirror','1'));await go('index.html');
for(const a of ['1','봉투','바꾼다','0343','지하도','이름','승차권'])R['b'+a]=await step(a);
await p.evaluate(()=>sessionStorage.removeItem('hr-mirror'));await go('index.html');
R.c1=await step('R-2026-105');R.c2=await step('백로');R.c3=await step('1');
await go('fog.html#now');await p.waitForTimeout(900);await p.screenshot({path:OUT+'/g3_lh.png'});R.lamp=await p.locator('#lhLamp').count();
R.c4=await step('1991');
await go('civil.html#apply');await p.selectOption('#cType','아는 사람이 조금 달라졌어요');await p.fill('#cPlace','등대');await p.click('#cf button');R.civNo=(await p.textContent('#rec')).includes('0401');
await p.selectOption('#cType','아는 사람이 조금 달라졌어요');await p.fill('#cPlace','등대');await p.fill('#cText','1991');await p.click('#cf button');R.civYes=(await p.textContent('#rec')).includes('0401');
R.c5=await step('0401');R.c6wrong=await step('12');R.c6=await step('18');R.c7=await step('0328');
R.d1=await step('15');
await go('fog.html#rules');R.ghostLight=await p.evaluate(()=>getComputedStyle(document.querySelector('.rlist li.ghost b')).color+' on '+getComputedStyle(document.body).backgroundColor);
R.d2=await step('물 위에 올려놓기');R.d3=await step('돌아올 길');
R.evHidden=await p.evaluate(()=>[...document.querySelectorAll('.case-ev summary')].filter(x=>x.textContent.startsWith('모은 증거')).length);
await p.fill('#caseC','03:30 구 해령역 지하도');await p.fill('#caseC2','손으로 건넨다');await p.click('.case-c button');await p.waitForTimeout(150);R.cNo=await p.textContent('#caseCMsg');
await p.fill('#caseC','03:30 구 해령역 지하도');await p.fill('#caseC2','물웅덩이 위에 내려놓는다');await p.click('.case-c button');await p.waitForLoadState();await p.waitForTimeout(600);R.climax=p.url().split('#')[1];await p.click('.cl-p.tg');await p.waitForTimeout(200);await p.click('.cl-dlg [data-e=c]');await p.waitForTimeout(500);R.end=p.url().split('#')[1];R.score=await p.textContent('#cv-end-c .cv-score');
// dark ghost
const d=await b.newContext({viewport:{width:1280,height:900},colorScheme:'dark'});const q=await d.newPage();await q.goto(B+'fog.html#rules');await q.waitForTimeout(500);await q.evaluate(()=>document.querySelector('.rlist li.ghost').scrollIntoView({block:'center'}));await q.screenshot({path:OUT+'/g3_ghost_dark.png'});
console.log(JSON.stringify(R,null,1));finish(R,errs,EXPECT);await b.close()})()
