/* GitHub Pages 404 페이지(깊은 주소 포함) · 오시는 길 약도 */
const {ROOT,OUT,AXE,finish}=require('./lib');const fs=require('fs'),path=require('path');
const H='https://test.github.io/haeryeong/';
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
const EXPECT=R=>[...['short','deep'].flatMap(k=>[[R[k].h1&&R[k].h1.includes('안개 속에'),k+' 404 제목'],[R[k].css,k+' 스타일 적용'],[R[k].head,k+' 머리글·바닥글'],[R[k].assets,k+' 그림·스크립트를 사이트 첫 폴더에서 불러옴'],[R[k].home,k+' 첫 화면 링크가 사이트로']]),
 [R.menuD&&R.menuM,'전체 메뉴 보기 (PC·휴대폰)'],[R.axe404===0,'404 접근성 심각 0 ('+R.axe404+')'],
 [R.map.svg&&R.map.pins===5&&R.map.keys===5,'약도 · 표시 5개 · 범례 5줄'],[R.map.label,'약도 글 설명'],[R.axeMap===0,'오시는 길 접근성 심각 0 ('+R.axeMap+')'],[!R.ovM,'휴대폰 넘침 없음']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const serve=async c=>c.route('https://test.github.io/**',async r=>{const u=new URL(r.request().url());let rel=decodeURIComponent(u.pathname.replace(/^\/haeryeong\//,''))||'index.html';const f=path.join(ROOT,rel);
 if(u.pathname.startsWith('/haeryeong/')&&fs.existsSync(f)&&fs.statSync(f).isFile())return r.fulfill({status:200,contentType:MIME[path.extname(f)]||'application/octet-stream',body:fs.readFileSync(f)});
 return r.fulfill({status:404,contentType:'text/html',body:fs.readFileSync(path.join(ROOT,'404.html'))})});
for(const [k,u] of [['short','없는주소.html'],['deep','a/b/c/nope.html']]){const c=await b.newContext();await serve(c);const p=await c.newPage();await p.clock.setFixedTime(new Date('2026-12-17T22:00:00'));p.on('pageerror',e=>errs.push(e.message));const bad=[],good=[];p.on('response',r=>{if(r.status()<400)good.push(r.url());if(r.status()>=400&&!r.url().endsWith(u))bad.push(r.status()+' '+r.url().replace(H,''))});
 await p.goto(H+u);await p.waitForTimeout(700);R[k]=await p.evaluate(()=>({h1:document.querySelector('.nf h1')?.textContent,css:getComputedStyle(document.querySelector('.nf')).paddingTop!=='0px',head:typeof HR==='object'&&!!document.getElementById('allm')&&!!document.querySelector('.rel'),assets:getComputedStyle(document.querySelector('.nf')).backgroundImage.includes('gradient'),home:document.querySelector('.nf-acts a').href}));R[k].assets=R[k].assets&&good.some(u=>u.includes('/haeryeong/assets/common.js'));R[k].bad=bad;R[k].home=R[k].home===H+'index.html';
 if(k==='short'){await p.click('#nfMenu');await p.waitForTimeout(300);R.menuD=await p.evaluate(()=>!document.getElementById('mega').hidden);await p.keyboard.press('Escape');
  await p.addScriptTag({content:AXE()});R.axe404=await p.evaluate(async()=>(await axe.run(document,{resultTypes:['violations']})).violations.filter(v=>v.impact==='critical'||v.impact==='serious').length)}
 await c.close()}
{const c=await b.newContext({viewport:{width:390,height:844}});await serve(c);const p=await c.newPage();await p.clock.setFixedTime(new Date('2026-12-17T22:00:00'));await p.goto(H+'nope');await p.waitForTimeout(500);await p.click('#nfMenu');await p.waitForTimeout(300);R.menuM=await p.evaluate(()=>document.getElementById('drawer').classList.contains('open'));await c.close()}
for(const [w,t] of [[1280,'light'],[1280,'dark'],[390,'light']]){const c=await b.newContext({viewport:{width:w,height:900}});await serve(c);const p=await c.newPage();await p.clock.setFixedTime(new Date('2026-12-17T22:00:00'));p.on('pageerror',e=>errs.push(e.message));
 await p.goto(H+'about.html#map');await p.evaluate(t=>{localStorage.setItem('hr-intro','1');localStorage.setItem('hr-theme',t)},t);await p.reload();await p.waitForTimeout(600);
 if(w>500&&t==='light'){R.map=await p.evaluate(()=>({svg:!!document.querySelector('.hmap svg'),pins:document.querySelectorAll('.hmap .mp-pin').length,keys:document.querySelectorAll('.hmap-k li').length,label:!!document.querySelector('.hmap svg title')&&document.querySelector('.hmap svg').getAttribute('role')==='img'}));await p.locator('.hmap').screenshot({path:OUT+'/map.png'})}
 if(w>500){await p.addScriptTag({content:AXE()});const n=await p.evaluate(async()=>(await axe.run(document.querySelector('.hmap'),{resultTypes:['violations']})).violations.filter(v=>v.impact==='critical'||v.impact==='serious').length);R.axeMap=(R.axeMap||0)+n}
 else R.ovM=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);await c.close()}
finish(R,errs,EXPECT);await b.close()})()
