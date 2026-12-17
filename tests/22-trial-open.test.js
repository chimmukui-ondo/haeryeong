/* 체험판 여는 길: 글꼴 서버가 느려도 바로 열리는지, 저장 공간이 막히면 알리는지, 잘못된 주소로 들어와도 빈 화면이 아닌지 */
const {B,OUT,finish}=require('./lib');
const EXPECT=R=>[[R.slowJs>=0&&R.slowJs<2500,'글꼴 8초 지연에도 2.5초 안에 버튼 작동 ('+R.slowJs+'ms)'],[R.flow,'체험판 시작 → 도입 → 누리집 수첩'],[R.trialProg==='단서 0 / 2','체험판 단서 수'],
 [R.nols,'저장 공간이 막히면 안내'],[R.noErr,'저장 공간이 막혀도 오류 없음'],
 ...['#ending-t','#side-1','#side-x','#nothing'].map(h=>[R['h'+h]==='cv-intro','처음 온 사람이 '+h+'로 들어오면 표지'])];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
{const c=await b.newContext();await c.route(/fonts\.(googleapis|gstatic)\.com/,async r=>{await new Promise(z=>setTimeout(z,8000));r.abort().catch(()=>{})});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
 const t0=Date.now();await p.goto(B+'play.html',{waitUntil:'commit'});R.slowJs=-1;for(let i=0;i<80;i++){if(await p.evaluate(()=>document.getElementById('cv-start')?.textContent==='체험판 시작').catch(()=>false)){R.slowJs=Date.now()-t0;break}await p.waitForTimeout(50)}
 await p.locator('.hr-intro .hi-go').click({timeout:4000}).catch(()=>p.keyboard.press('Escape'));await p.click('#cv-start');
 for(let i=0;i<30&&p.url().includes('play.html');i++){const bt=p.locator('#cv-pro .pro-acts button').first();if(await bt.isVisible().catch(()=>false))await bt.click().catch(()=>{});await p.waitForTimeout(200)}
 await p.waitForTimeout(800);R.flow=p.url().endsWith('index.html');R.trialProg=await p.textContent('#caseProg').catch(()=>null);await c.close()}
{const c=await b.newContext();await c.addInitScript(()=>{const t=()=>{throw new DOMException('denied','SecurityError')};Object.defineProperty(window,'localStorage',{get:t});Object.defineProperty(window,'sessionStorage',{get:t})});const p=await c.newPage();const e2=[];p.on('pageerror',e=>e2.push(e.message));
 await p.goto(B+'play.html');await p.waitForTimeout(600);R.nols=await p.isVisible('.cv-nols');await p.goto(B+'index.html');await p.waitForTimeout(600);R.noErr=!e2.length;if(e2.length)R.e2=e2;await c.close()}
for(const h of ['#ending-t','#side-1','#side-x','#nothing']){const c=await b.newContext();const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(B+'play.html'+h);await p.waitForTimeout(1200);
 R['h'+h]=await p.evaluate(()=>[...document.querySelectorAll('main > section')].filter(s=>!s.hidden&&s.offsetHeight).map(s=>s.id||s.className).join(','));await c.close()}
finish(R,errs,EXPECT);await b.close()})()
