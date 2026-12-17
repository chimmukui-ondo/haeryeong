const {B,OUT,finish,AXE}=require('./lib');const chromium=require('playwright')[process.env.BROWSER||'chromium'];
/* 접근성 자동 검사(axe-core): 주요 화면을 밝은/어두운 화면에서 검사해 심각한 문제(글자 대비 등)가 없는지 */
(async()=>{const b=await chromium.launch();const errs=[];const found=[];const axe=AXE();
for(const theme of ['light','dark']){const c=await b.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
 const setup=async x=>{await p.goto(B+'index.html');await p.evaluate(([t,x])=>{localStorage.clear();localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-theme',t);localStorage.setItem('hr-case-end','{"c":1,"a":1}');localStorage.setItem('hr-case2-end','{"z":1}');localStorage.setItem('hr-case3-end','{"go":1}');
  localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:0,solved:[],hints:{},miss:{},t0:Date.now(),open:true,rad:[{id:'start',t:0,l:['x']}],rlast:Date.now()+1e9}));if(x)eval(x)},[theme,x||'']);};
 const scan=async(name,sel)=>{await p.waitForTimeout(1400);await p.addScriptTag({content:axe});const r=await p.evaluate(async s=>{const el=s?document.querySelector(s):document;if(!el)return ['화면 요소 없음 '+s];const res=await axe.run(el,{runOnly:['wcag2aa'],resultTypes:['violations']});return res.violations.filter(v=>v.impact==='serious'||v.impact==='critical').map(v=>v.id+' x'+v.nodes.length+' '+v.nodes[0].target.join(' '))},sel);r.forEach(x=>found.push(`${theme} ${name}: ${x}`))};
 await setup("localStorage.removeItem('hr-guide')");await p.goto(B+'index.html');await scan('첫 화면 · 길잡이 · 수첩');
 await setup("localStorage.removeItem('hr-intro');localStorage.removeItem('hr-case')");await p.goto(B+'index.html');await scan('게임 소개','.hr-intro');
 for(const [n,u] of [['표지','play.html'],['보관소','play.html#archive'],['3회차 엔딩','play.html#y1991-go'],['2회차 엔딩','play.html#side-z'],['엔딩 C','play.html#ending-c'],['공지','notice.html#notice'],['전화','civil.html#call']]){await setup();await p.goto(B+u);await scan(n)}
 await setup("localStorage.setItem('hr-case3',JSON.stringify({v:1,solved:['log'],hints:{},open:'log',t0:Date.now()}))");await p.goto(B+'play.html#y1991');await scan('3회차 등실');
 await setup("localStorage.setItem('hr-case2',JSON.stringify({v:1,step:1,solved:[0],hints:{},t0:Date.now(),open:true}));sessionStorage.setItem('hr-side','1');sessionStorage.setItem('hr-mirror','1')");await p.goto(B+'index.html');await scan('2회차 수첩','.case-hud');
 await setup("localStorage.removeItem('hr-full')");await p.goto(B+'play.html#ending-t');await scan('체험판 끝');
 await setup();await p.goto(B+'civil.html#lost');await p.waitForTimeout(500);await p.click('#lkGo');await scan('B열 보관함','.lk');
 await c.close()}
finish({found},errs,R=>[[R.found.length===0,'심각한 접근성 문제: '+R.found.slice(0,6).join(' / ')]]);await b.close()})()
