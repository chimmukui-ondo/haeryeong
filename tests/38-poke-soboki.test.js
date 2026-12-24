/* 소복이 눌러 보기: 표정이 잠깐 바뀌고 한마디 → 원래대로 / 연달아 누르면 시무룩 · 무서움 / 저쪽에서는 이복소 말투 / 마스코트 페이지 */
const {B,OUT,finish}=require('./lib');
const EXPECT=R=>[[R.pop&&R.changed,'누르면 표정이 바뀌고 한마디'],[R.restored,'1.4초 뒤 원래 얼굴로'],[/그만|왜 자꾸|무서워/.test(R.tired||''),'연달아 누르면 시무룩해짐'],[/만지지|한 번 더|이름|괜찮/.test(R.mir||''),'저쪽에서는 이복소 말투'],[!!R.msc&&!/만지지|한 번 더|이름|괜찮/.test(R.msc),'마스코트 페이지에서도 반응'],[!R.dup,'원래 얼굴과 다른 표정']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const p=await (await b.newContext({viewport:{width:1366,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));
const seed=async(step,mir)=>{await p.goto(B+'index.html');await p.evaluate(([step,mir])=>{localStorage.clear();sessionStorage.clear();localStorage.setItem('hr-full','1');localStorage.setItem('hr-intro','1');localStorage.setItem('hr-guide','off');localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step,solved:[...Array(step).keys()],hints:{[step]:2},miss:{},used:2,t0:Date.now(),cost:100,nb:1,open:true,bd:{0:{r:'ok'}},rad:[{id:'start',t:0,l:['x']}],rlast:Date.now()+1e9}));if(mir)sessionStorage.setItem('hr-mirror','1')},[step,mir]);await p.goto('about:blank');await p.goto(B+'notice.html');await p.waitForTimeout(1300);await p.evaluate(()=>document.querySelector('.case-hints').scrollIntoView({block:'center'}))};
await seed(1,0);const g=()=>p.locator('.case-hints .gh-ic svg').first();
await g().click({force:true});await p.waitForTimeout(250);R.pop=await p.locator('.gh-pop').textContent().catch(()=>'');R.changed=!(await p.evaluate(()=>!!document.querySelector('.case-hints .gh-ic svg.gh-base')));
await p.waitForTimeout(1400);R.restored=await p.evaluate(()=>!!document.querySelector('.case-hints .gh-ic svg.gh-base')&&!document.querySelector('.gh-pop'));
for(let i=0;i<6;i++){await g().click({force:true});await p.waitForTimeout(200);if(i===5)R.tired=await p.locator('.gh-pop').textContent().catch(()=>'');await p.waitForTimeout(1300)}
await seed(8,1);await g().click({force:true});await p.waitForTimeout(250);R.mir=await p.locator('.gh-pop').textContent().catch(()=>'');await p.screenshot({path:OUT+'/poke_mirror.png'});
await p.evaluate(()=>{sessionStorage.clear();localStorage.removeItem('hr-case')});await p.goto('about:blank');await p.goto(B+'about.html#mascot');await p.waitForTimeout(1200);await p.locator('.msc-big svg').click({force:true});await p.waitForTimeout(250);R.msc=await p.locator('.gh-pop').textContent().catch(()=>'');
finish(R,errs,EXPECT);await b.close()})()
