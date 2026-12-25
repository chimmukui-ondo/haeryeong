/* 모든 기록 지우고 처음부터: 주소(?reset=1 · #reset) · 표지 버튼 · 설정 창 버튼 */
const {B,OUT,finish}=require('./lib');
const SEED={'hr-case':JSON.stringify({v:3,n:23,mode:'r',step:5,solved:[0,1,2,3,4],hints:{},miss:{},t0:1}),'hr-case-end':'{"a":1}','hr-case-ach':'{"first":1}','hr-case-memo':'메모','hr-case2':'{"v":1}','hr-intro':'1','hr-guide':'off','hr-case-goal':'off','hr-full':'1','hr-theme':'dark','hr-adm':'1'};
const EXPECT=R=>[[R.toTitle==='play.html||{"a":1}|true|true','수첩의 처음부터 다시 → 표지(타이틀)로, 엔딩 기록은 남음'],[R.url==='play.html','?reset=1 → 게임 표지로'],[R.gone,'진행 · 엔딩 · 메모 · 2회차 · 설정 지움'],[R.kept,'정식판 해제 · 테마 · 관리자는 남김'],[R.sess,'화면 상태(세션)도 지움'],[R.notice,'지웠다는 안내'],[R.intro,'게임 소개가 다시 뜸'],
 [R.hash,'#reset 주소도 동작'],[R.coverBtn,'표지 버튼 (확인 후 지움)'],[R.cancel,'취소하면 그대로'],[R.cfgBtn,'설정 창 버튼']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const c=await b.newContext({viewport:{width:1366,height:768}});const p=await c.newPage();p.on('pageerror',e=>{if(!/HR\.|CASE/.test(e.message))errs.push(e.message)});
const seed=async()=>{await p.goto(B+'index.html');await p.evaluate(S=>{localStorage.clear();for(const k in S)localStorage.setItem(k,S[k]);sessionStorage.setItem('hr-side','1')},SEED)};
const left=()=>p.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('hr-')).sort().join(','));
await seed();await p.goto(B+'index.html?reset=1');await p.waitForURL(/play\.html/);await p.waitForTimeout(900);R.url=p.url().split('/').pop().split(/[?#]/)[0];
const k=await left();R.gone=!/hr-case|hr-case-end|hr-case-ach|hr-case-memo|hr-case2|hr-guide|hr-case-goal/.test(k);R.kept=['hr-full','hr-theme','hr-adm'].every(x=>k.includes(x));
R.sess=await p.evaluate(()=>!sessionStorage.getItem('hr-side'));R.notice=await p.isVisible('.cv-wiped');R.intro=await p.isVisible('.hr-intro');await p.screenshot({path:OUT+'/wiped.png'});
await seed();await p.goto(B+'play.html#reset');await p.waitForTimeout(900);R.hash=!(await left()).includes('hr-case-end');
await seed();await p.goto(B+'play.html');await p.waitForTimeout(800);if(process.env.DBG)console.log('DBG',p.url(),await p.locator('.cv-wipe').count(),await p.evaluate(()=>[document.getElementById('cv-intro')?.hidden,location.hash]),errs);if(await p.isVisible('.hr-intro'))await p.keyboard.press('Escape');
p.once('dialog',d=>d.dismiss());await p.click('.cv-wipe');await p.waitForTimeout(300);R.cancel=(await left()).includes('hr-case-end');
p.once('dialog',d=>d.accept());await p.click('.cv-wipe');await p.waitForTimeout(900);R.coverBtn=!(await left()).includes('hr-case-end');
await seed();await p.evaluate(()=>{localStorage.setItem('hr-intro','1')});await p.goto(B+'index.html');await p.waitForTimeout(1200);await p.click('#caseCfg');p.once('dialog',d=>d.accept());await p.click('.cfg-wipe');await p.waitForTimeout(900);R.cfgBtn=!(await left()).includes('hr-case-end')&&p.url().includes('play.html');
await c.close();{const c=await b.newContext({viewport:{width:1366,height:900}});const q=await c.newPage();q.on('dialog',d=>d.accept());await q.goto(B+'index.html');await q.evaluate(()=>{localStorage.clear();localStorage.setItem('hr-full','1');localStorage.setItem('hr-intro','1');localStorage.setItem('hr-guide','off');localStorage.setItem('hr-case-end',JSON.stringify({a:1}));localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'n',step:3,solved:[0,1,2],hints:{},miss:{},t0:Date.now(),cost:100,nb:1,open:true,rad:[{id:'start',t:0,l:['x']}],rlast:Date.now()+1e9}))});
 await q.goto('about:blank');await q.goto(B+'notice.html');await q.waitForTimeout(1200);await q.click('#caseReset');await q.waitForTimeout(1500);
 R.toTitle=await q.evaluate(()=>[location.pathname.split('/').pop(),localStorage.getItem('hr-case'),localStorage.getItem('hr-case-end'),!document.getElementById('cv-intro').hidden,document.getElementById('cv-cont')?.hidden].join('|'));await c.close()}
finish(R,errs,EXPECT);await b.close()})()
