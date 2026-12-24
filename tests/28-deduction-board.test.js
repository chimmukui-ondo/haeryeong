/* 추리 보드: 끌어서 옮기기 · 키보드(Alt+↑↓) · 건너뛰기 · 다시 안 나옴 · 작은 노트북 화면 */
const {B,OUT,finish}=require('./lib');
const EXPECT=R=>[[/소복이/.test(R.interGhost||'')&&/2장도 끝났어요/.test(R.interGhost||''),'막간에 소복이 한마디'],[R.shown,'2장 끝에 보드'],[R.cards===5&&R.ev>0,'카드 5장 · 모은 기록'],[R.kbd,'Alt+↑로 카드 옮김'],[R.kbdFocus,'옮긴 카드에 초점 유지'],[R.drag,'끌어서 정렬'],[R.solved&&R.inter,'맞히면 막간으로'],[R.saved==='ok','결과 저장'],
 [R.skipShown&&R.skipInter&&R.skipSaved==='skip','건너뛰기'],[R.again===false,'한 번 한 보드는 다시 안 나옴'],[R.fit,'1093×614에서 확인 버튼까지 보임'],[R.escStays,'Esc로 보드가 닫히지 않음']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const c=await b.newContext({viewport:{width:1093,height:614}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
const seed=async(k,bd)=>{await p.goto(B+'index.html');await p.evaluate(([k,bd])=>{localStorage.clear();localStorage.setItem('hr-full','1');localStorage.setItem('hr-intro','1');localStorage.setItem('hr-guide','off');const st=[6,13,20][k];localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:st,solved:[...Array(st).keys()],hints:{},miss:{},t0:Date.now(),cost:200+k*300,pi:k,wn1:'done',bd,rad:[{id:'start',t:0,l:['x']}],rlast:Date.now()+1e9}))},[k,bd||{}]);await p.goto('about:blank');await p.goto(B+'index.html');await p.waitForTimeout(1200)};
await seed(1);R.shown=await p.isVisible('.case-inter.bd');R.cards=await p.locator('.bd-c').count();R.ev=await p.locator('.bd-ev li').count();
R.fit=await p.evaluate(()=>{const r=document.querySelector('.bd-ok').getBoundingClientRect();return r.bottom<=innerHeight&&r.top>=0});
await p.keyboard.press('Escape');R.escStays=await p.isVisible('.case-inter.bd');
const c1=await p.evaluate(()=>document.querySelectorAll('.bd-c')[1].dataset.c);await p.locator('.bd-c').nth(1).focus();await p.keyboard.press('Alt+ArrowUp');
R.kbd=await p.evaluate(c1=>document.querySelectorAll('.bd-c')[0].dataset.c===c1,c1);R.kbdFocus=await p.evaluate(c1=>document.activeElement.dataset&&document.activeElement.dataset.c===c1,c1);
for(let t=0;t<5;t++){const card=p.locator(`.bd-c[data-c="${t}"]`);const last=p.locator('.bd-c').last();const cb=await card.boundingBox(),lb=await last.boundingBox();await p.mouse.move(cb.x+80,cb.y+cb.height/2);await p.mouse.down();await p.mouse.move(lb.x+80,lb.y+lb.height-2,{steps:8});await p.mouse.up();await p.waitForTimeout(80)}
R.drag=await p.evaluate(()=>[...document.querySelectorAll('.bd-c')].map(x=>x.dataset.c).join('')==='01234');
await p.click('.bd-ok');await p.waitForTimeout(500);R.solved=await p.isVisible('.bd.solved');await p.screenshot({path:OUT+'/board_ok.png'});await p.click('.bd-next');await p.waitForTimeout(200);R.inter=await p.isVisible('.ci-go');await p.waitForTimeout(300);await p.screenshot({path:OUT+'/inter_soboki.png'});R.interGhost=await p.evaluate(()=>(document.querySelector('.ci-gh')||{}).textContent||'');
R.saved=await p.evaluate(()=>(JSON.parse(localStorage.getItem('hr-case')).bd||{})[1]?.r);
await seed(0);R.skipShown=await p.isVisible('.bd-skip');await p.click('.bd-skip');await p.waitForTimeout(200);R.skipInter=await p.isVisible('.ci-go');R.skipSaved=await p.evaluate(()=>(JSON.parse(localStorage.getItem('hr-case')).bd||{})[0]?.r);
await seed(2,{2:{r:'ok',tries:1}});R.again=await p.isVisible('.case-inter.bd');
await c.close();finish(R,errs,EXPECT);await b.close()})()
