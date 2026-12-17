const chromium=require('playwright')[process.env.BROWSER||'chromium'];const fs=require('fs');const {B,OUT,finish}=require('./lib');const ROOT=require('./lib').ROOT+'/';
const D=fs.readFileSync(ROOT+'assets/data.js','utf8');
const pages=['index.html','about.html','fog.html','civil.html','notice.html','info.html','recruit.html','policy.html','english.html'];
(async()=>{const b=await chromium.launch();const issues=[];const links=new Set();
const ctx=(await (async()=>{const _c=await b.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});await _c.addInitScript(()=>{try{localStorage.setItem('hr-intro','1')}catch(e){}});return _c})());const p=await ctx.newPage();
await p.clock.setFixedTime(new Date('2026-12-15T14:00:00'));
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('requestfailed',r=>{/* 바깥 글꼴 서버 요청은 페이지를 넘길 때 끊길 수 있어 제외 */if(!/fonts\.(googleapis|gstatic)\.com/.test(r.url()))errs.push('FAIL '+r.url())});
for(const pg of pages){await p.goto(B+pg);await p.waitForTimeout(250);
 const subs=await p.$$eval('.lnb a',a=>a.map(x=>x.getAttribute('href')));
 for(const h of ['',...subs]){if(h){await p.goto(B+pg+h);await p.waitForTimeout(150)}
  const r=await p.evaluate(()=>{const o={};const ids={};document.querySelectorAll('[id]').forEach(e=>ids[e.id]=(ids[e.id]||0)+1);o.dupIds=Object.keys(ids).filter(k=>ids[k]>1);
   o.noAlt=[...document.querySelectorAll('img:not([alt])')].map(i=>i.src.split('/').pop());
   o.noName=[...document.querySelectorAll('button,a[href]')].filter(e=>e.offsetParent&&!(e.textContent.trim()||e.getAttribute('aria-label')||e.querySelector('img[alt]:not([alt=""])'))).map(e=>e.outerHTML.slice(0,80));
   o.noLabel=[...document.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]),select,textarea')].filter(e=>!(e.labels&&e.labels.length)&&!e.getAttribute('aria-label')).map(e=>e.id||e.outerHTML.slice(0,60));
   o.links=[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href'));o.h1=document.querySelectorAll('h1').length;return o});
  r.links.forEach(l=>links.add(l));
  for(const k of ['dupIds','noAlt','noName','noLabel'])if(r[k].length)issues.push([pg+h,k,r[k].slice(0,4)]);
  if(r.h1!==1)issues.push([pg+h,'h1 count',r.h1]);
 }}
// link check
for(const l of links){if(/^https?:|^mailto:|^tel:/.test(l))continue;if(l==='#')continue;
 const [f,hash]=l.split('#');const file=f||null;if(file&&!fs.existsSync(ROOT+file)){issues.push(['link','missing file',l]);continue}
 if(hash&&file){if(/^post-\d+$/.test(hash)){if(!D.includes('['+hash.slice(5)+','))issues.push(['link','missing post',l])}else if(!D.includes("['"+hash+"'"))issues.push(['link','unknown hash',l])}}
// overflow
for(const w of [360,768,1024,1440]){const c2=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce'});const q=await c2.newPage();q.on('pageerror',e=>errs.push(w+' '+e.message));
 for(const pg of pages){await q.goto(B+pg);await q.waitForTimeout(120);const sw=await q.evaluate(()=>document.documentElement.scrollWidth);if(sw>w)issues.push([pg,'overflow@'+w,sw])}await c2.close()}
// menu behaviour
await p.goto(B+'notice.html');await p.hover('.menu li:nth-child(2) a');await p.waitForTimeout(200);const hovOpen=await p.evaluate(()=>!document.getElementById('mega').hidden);
await p.click('#allm');await p.waitForTimeout(200);const clickOpen=await p.evaluate(()=>!document.getElementById('mega').hidden);await p.screenshot({path:OUT+'/mega_a.png',clip:{x:0,y:100,width:1280,height:360}});
await p.mouse.click(600,800);await p.waitForTimeout(150);const outside=await p.evaluate(()=>document.getElementById('mega').hidden);
await p.click('#allm');await p.keyboard.press('Escape');const esc=await p.evaluate(()=>[document.getElementById('mega').hidden,document.activeElement.id]);
finish({hovOpen,clickOpen,closesOutside:outside,esc,issues},[...new Set(errs)],R=>[[R.issues.length===0,'구조 · 링크 문제 없음: '+JSON.stringify(R.issues).slice(0,300)],[!R.hovOpen&&R.clickOpen&&R.closesOutside,'전체메뉴는 누를 때만 열림'],[R.esc&&R.esc[0]===true,'Esc로 전체메뉴 닫힘']]);
// dark mode
const dk=await b.newContext({viewport:{width:1280,height:900},colorScheme:'dark',reducedMotion:'reduce'});const d=await dk.newPage();for(const pg of ['index.html','notice.html#post-618','civil.html#lost']){await d.goto(B+pg);await d.waitForTimeout(250);await d.screenshot({path:OUT+'/dark_'+pg.replace(/[#.]/g,'_')+'.png',fullPage:true})}
await b.close()})();
