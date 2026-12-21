const {B,OUT,ROOT,finish,findClue}=require('./lib');
let BDN=()=>0;const EXPECT=(R,errs)=>[[R.mode&&R.mode.includes('정규'),'정규 난이도로 시작'],[R.noW,'백야 난이도 없음'],[R.keep,'도입 선택'],[R.found===16,'찾기 단서 16개를 문장을 눌러 기록 ('+R.found+')'],[R.typed===7,'암호 단서 7개 입력 ('+R.typed+')'],[R.miss.length===0,'막힌 단서 없음 '+R.miss.join(',')],[R.noInput,'찾기 단서에는 입력 칸 없음'],[R.dir,'어디부터 방향 표시'],[R.c6wrong===false,'틀린 답은 거절'],[R.civNo===false,'민원 내용이 틀리면 답장 없음'],[R.ev>0,'모은 증거 목록'],[BDN()===3,'추리 보드 3장 (틀린 순서는 거절 · 맞힌 순서 인정)'],[R.climax==='climax','승강장 장면'],[R.end==='ending-c','진엔딩 도착']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];
const c=(await (async()=>{const _c=await b.newContext({viewport:{width:1280,height:860}});return _c})());const p=await c.newPage();p.on('pageerror',e=>{errs.push(e.message);console.log('STACK',e.stack.split('\n').slice(0,4).join(' | '),p.url())});p.on('dialog',d=>d.accept());
const go=async u=>{await p.goto(B+u);await p.waitForTimeout(450)};const txt=async()=>p.evaluate(()=>document.querySelector('main').innerText);
const R={};
await go('play.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-guide','off')});await go('play.html');await p.screenshot({path:OUT+'/g3_cover.png',fullPage:true});
R.noW=(await p.locator('input[name=cvMode][value=w]').count())===0;await p.click('#cv-start');await p.waitForTimeout(4600);await p.screenshot({path:OUT+'/g3_pro1.png'});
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
const next=async()=>{if(!(await p.isVisible('#casePanel')))await p.click('#caseTab');await p.waitForTimeout(150);const okk=await p.isVisible('.case-next');if(okk){await p.click('.case-next');await p.waitForTimeout(150);if(await p.isVisible('.case-inter')){if(await p.isVisible('.bd-list'))BD.push(await solveBoard());await p.screenshot({path:OUT+'/g3_inter.png'});await p.click('.ci-go')}}return okk};
const typeIt=async(ans)=>{if(!(await p.isVisible('#casePanel')))await p.click('#caseTab');await p.fill('#caseIn',ans);await p.click('.case-q button[type=submit]');await p.waitForTimeout(150)};
const FIND=await p.evaluate(()=>HR.CASE_FIND);const ANS={5:'34-0333',15:'1',16:'1991',18:'18',19:'0328',20:'15',22:'돌아올 길'};R.found=0;R.typed=0;R.miss=[];
if(!(await p.isVisible('#casePanel')))await p.click('#caseTab');R.noInput=!(await p.isVisible('#caseIn'))&&await p.isVisible('.case-find');R.dir=await p.isVisible('.case-dir');
for(let k=0;k<23;k++){let ok;
 if(FIND[k]){if(k===16){}if(k===17){await p.goto(B+'civil.html#apply');await p.waitForTimeout(900);await p.selectOption('#cType','아는 사람이 조금 달라졌어요');await p.fill('#cPlace','등대');await p.click('#cf button');R.civNo=(await p.textContent('#rec')).includes('0401')}
  ok=await findClue(p,B,k);if(ok)R.found++}
 else{if(k===18){await typeIt('12');R.c6wrong=await p.isVisible('.case-next')}if(k===16){await p.goto(B+'fog.html#now');await p.waitForTimeout(900);await p.screenshot({path:OUT+'/g3_lh.png'})}
  await typeIt(ANS[k]);ok=await p.isVisible('.case-next');if(ok)R.typed++}
 if(!ok){R.miss.push(k);break}if(k===21)R.ev=await p.evaluate(()=>[...document.querySelectorAll('.case-ev summary')].filter(x=>x.textContent.startsWith('모은 증거')).length);await next()}
await p.waitForTimeout(500);await p.evaluate(()=>sessionStorage.removeItem('hr-mirror'));await p.goto(B+'index.html');await p.waitForTimeout(800);if(!(await p.isVisible('#casePanel')))await p.click('#caseTab');await p.waitForTimeout(200);if(!(await p.locator('#caseC').count()))console.log('DIAG',JSON.stringify(await p.evaluate(()=>{const c=JSON.parse(localStorage.getItem('hr-case'));return {step:c.step,solved:c.solved.length,just:c.just,url:location.href,body:(document.getElementById('caseBody')||{}).innerText?.slice(0,160)}})));await p.fill('#caseC','03:30 구 해령역 지하도');await p.fill('#caseC2','손으로 건넨다');await p.click('.case-c button');await p.waitForTimeout(150);R.cNo=await p.textContent('#caseCMsg');
await p.fill('#caseC','03:30 구 해령역 지하도');await p.fill('#caseC2','물웅덩이 위에 내려놓는다');await p.click('.case-c button');await p.waitForLoadState();await p.waitForTimeout(600);R.climax=p.url().split('#')[1];await p.click('.cl-p.tg');await p.waitForTimeout(200);await p.click('.cl-dlg [data-e=c]');await p.waitForTimeout(500);R.end=p.url().split('#')[1];R.score=await p.textContent('#cv-end-c .cv-score');
// dark ghost
const d=await b.newContext({viewport:{width:1280,height:900},colorScheme:'dark'});const q=await d.newPage();await q.goto(B+'fog.html#rules');await q.waitForTimeout(500);await q.evaluate(()=>document.querySelector('.rlist li.ghost').scrollIntoView({block:'center'}));await q.screenshot({path:OUT+'/g3_ghost_dark.png'});
console.log(JSON.stringify(R,null,1));finish(R,errs,EXPECT);await b.close()})()
