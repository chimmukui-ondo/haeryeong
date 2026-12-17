const {B,OUT,ROOT,finish}=require('./lib');
const EXPECT=(R,errs)=>[...['d','m'].flatMap(t=>[[R[t+'open'],t+' 보관함 열림'],[R[t+'ach'],t+' B열 열람자'],[R[t+'rule2'],t+' 수칙 2 경고'],[R[t+'scare']===1&&R[t+'cost']===10,t+' 소리 내어 읽기 → 튀어나옴 · 10분'],[R[t+'b7'],t+' B-07'],[R[t+'closed'],t+' Esc로 닫힘'],[R[t+'memo']&&R[t+'memo'][1]==='caseMemo'&&String(R[t+'memo'][0]).includes('추가'),t+' 메모 입력 중 다시 그려도 유지'],[String(R[t+'memoKept']).includes('추가'),t+' 새로 고침 뒤 메모 유지']])];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
for(const [w,h,tag] of [[1280,860,'d'],[390,844,'m']]){const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.goto(B+'index.html');await p.evaluate(()=>{localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:3,solved:[0,1,2],hints:{},miss:{},peek:0,used:0,t0:Date.now(),cost:60,rad:[{id:'start',t:0,l:['x']}],rlast:Date.now()}))});
await p.goto(B+'civil.html#lost');await p.waitForTimeout(700);await p.click('#lkGo');await p.waitForTimeout(400);R[tag+'open']=await p.isVisible('.lk');
await p.screenshot({path:`${OUT}/lk_${tag}0.png`});
// open all non-knock lockers quietly
for(let k=0;k<12;k++){if(k===6)continue;await p.click(`.lk-box[data-k="${k}"]`);await p.waitForTimeout(150);if(await p.isVisible('.lk-quiet'))await p.click('.lk-quiet');await p.waitForTimeout(100);if(k===3)await p.screenshot({path:`${OUT}/lk_${tag}1.png`});await p.click('.lk-shut');await p.waitForTimeout(100)}
R[tag+'ach']=await p.evaluate(()=>HR.caseAch().find(a=>a.id==='locker').got);
// rule 2: open two
await p.click('.lk-box[data-k="0"]');await p.click('.lk-box[data-k="1"]');R[tag+'rule2']=(await p.textContent('.lk-pane')).includes('수칙 2');await p.click('.lk-shut');
// read aloud → scare + time
const c0=await p.evaluate(()=>JSON.parse(localStorage.getItem('hr-case')).cost);await p.click('.lk-box[data-k="1"]');await p.click('.lk-aloud');await p.waitForTimeout(300);R[tag+'scare']=await p.locator('.case-scare').count();const c1=await p.evaluate(()=>JSON.parse(localStorage.getItem('hr-case')).cost);R[tag+'cost']=c1-c0;
await p.waitForTimeout(1500);await p.screenshot({path:`${OUT}/lk_${tag}2.png`});await p.click('.lk-shut');
// B-07 knock
await p.click('.lk-box[data-k="6"]');R[tag+'b7']=await p.isVisible('.lk-b7');await p.click('.lk-leave');
await p.keyboard.press('Escape');R[tag+'closed']=!(await p.isVisible('.lk'));
// memo
await p.goto(B+'index.html');await p.waitForTimeout(600);if(!(await p.isVisible('#casePanel')))await p.click('#caseTab');await p.waitForTimeout(300);
await p.click('#caseMemo');await p.keyboard.type('0333 · B-12 · 4초');await p.evaluate(()=>HR.caseRedraw());await p.keyboard.type(' 추가');await p.waitForTimeout(600);
R[tag+'memo']=await p.evaluate(()=>[localStorage.getItem('hr-case-memo'),document.activeElement.id]);
await p.screenshot({path:`${OUT}/memo_${tag}.png`});
await p.reload();await p.waitForTimeout(600);if(!(await p.isVisible('#casePanel')))await p.click('#caseTab');R[tag+'memoKept']=await p.inputValue('#caseMemo');
await c.close()}
finish(R,errs,EXPECT);await b.close()})()
