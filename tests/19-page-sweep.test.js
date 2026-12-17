const {B,OUT,finish}=require('./lib');const chromium=require('playwright')[process.env.BROWSER||'chromium'];
/* 모든 페이지 · 하위 메뉴를 여러 조합으로 열어 오류 · 옆 넘침 · 깨진 이미지 · 빈 화면 확인
   조합: PC 밝게 보통 · 휴대폰 어둡게 거울 · PC 어둡게 백야 · 휴대폰 밝게 보통 (전체 12조합은 SWEEP=all) */
const ALL=[];for(const v of [[1280,900],[390,844]])for(const t of ['light','dark'])for(const m of ['normal','mirror','wn'])ALL.push([...v,t,m]);
const COMBOS=process.env.SWEEP==='all'?ALL:[[1280,900,'light','normal'],[390,844,'dark','mirror'],[1280,900,'dark','wn'],[390,844,'light','normal']];
(async()=>{const b=await chromium.launch();const issues=[];const errs=[];
for(const [vw,vh,theme,mode] of COMBOS){const tag=`${vw}/${theme}/${mode}`;const c=await b.newContext({viewport:{width:vw,height:vh},reducedMotion:'reduce'});const p=await c.newPage();let cur='';
 p.on('pageerror',e=>errs.push(tag+' '+cur+' '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(tag+' '+cur+' '+m.text().slice(0,120))});
 await p.goto(B+'index.html');await p.evaluate(([t,m])=>{localStorage.clear();localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-guide','off');localStorage.setItem('hr-theme',t);
  localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:13,solved:[...Array(13).keys()],hints:{},miss:{},t0:Date.now(),cost:200,rad:[{id:'start',t:0,l:['x']}],rlast:Date.now()+1e9}));
  if(m==='mirror')sessionStorage.setItem('hr-mirror','1');if(m==='wn')localStorage.setItem('hr-wn-prev',String(Date.now()+3600e3))},[theme,mode]);
 const menu=await p.evaluate(()=>HR.MENU.map(m=>[m.k,m.sub.map(s=>s[0])]));
 const urls=['index.html','english.html','play.html'];for(const [k,subs] of menu)for(const s of subs)urls.push(`${k}.html#${s}`);urls.push('notice.html#post-209','notice.html#post-611');
 for(const u of urls){cur=u;await p.goto(B+u);await p.waitForTimeout(450);
  const r=await p.evaluate(()=>{const W=innerWidth,o={};o.ovf=document.documentElement.scrollWidth>W+1?document.documentElement.scrollWidth:0;
   o.badImg=[...document.images].filter(i=>i.complete&&i.naturalWidth===0&&i.getAttribute('src')).map(i=>i.getAttribute('src')).slice(0,3);
   o.empty=[...document.querySelectorAll('main section:not([hidden])')].filter(s=>s.offsetParent&&!s.textContent.trim()&&!s.querySelector('img,canvas,svg')).length;return o});
  if(r.ovf)issues.push(`${tag} ${u} 옆 넘침 ${r.ovf}px`);if(r.badImg.length)issues.push(`${tag} ${u} 깨진 이미지 ${r.badImg}`);if(r.empty)issues.push(`${tag} ${u} 빈 화면`)}
 await c.close()}
finish({issues,combos:COMBOS.length},errs,R=>[[R.issues.length===0,'문제: '+R.issues.slice(0,6).join(' / ')]]);await b.close()})()
