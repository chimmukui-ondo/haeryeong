/* 회원가입 창: 회원 유형 글씨가 가림 표시(검은 막대)로 칠해지지 않는지 · 밝은/어두운 화면 · PC/휴대폰 */
const {B,OUT,finish}=require('./lib');
const EXPECT=R=>Object.entries(R).map(([k,v])=>[v.ok,k+' 회원 유형 글씨 보임 '+JSON.stringify(v.d)]);
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
for(const [w,h,t] of [[1280,860,'light'],[1280,860,'dark'],[390,844,'light'],[390,844,'dark']]){const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>errs.push(e.message));
 await p.goto(B+'index.html');await p.evaluate(t=>{localStorage.setItem('hr-intro','1');localStorage.setItem('hr-theme',t)},t);await p.reload();await p.waitForTimeout(500);
 if(w<500){await p.click('#drOpen');await p.waitForTimeout(300)}
 await p.locator('[data-m=join]:visible').first().click();await p.waitForTimeout(400);
 const d=await p.evaluate(()=>[...document.querySelectorAll('input[name=jT]')].map(i=>{const l=i.closest('label');let bg='',e=l;while(e&&e!==document.body){const c=getComputedStyle(e).backgroundColor;if(c!=='rgba(0, 0, 0, 0)'){bg=c;break}e=e.parentElement}return {t:l.textContent.trim(),c:getComputedStyle(l).color,bg,vis:!!l.offsetParent}}));
 const lum=s=>{const m=(s.match(/\d+/g)||[0,0,0]).slice(0,3).map(Number);return (m[0]*299+m[1]*587+m[2]*114)/1000};
 R[t+'-'+w]={ok:d.length===3&&d.every(x=>x.vis&&x.c!=='rgba(0, 0, 0, 0)'&&Math.abs(lum(x.c)-lum(x.bg||'rgb(255,255,255)'))>100),d:d.map(x=>[x.c,x.bg])};
 if(w>500&&t==='light')await p.locator('fieldset:has(input[name=jT])').screenshot({path:OUT+'/join_type.png'});await p.close()}
finish(R,errs,EXPECT);await b.close()})()
