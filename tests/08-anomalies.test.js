const {B,OUT,ROOT,finish}=require('./lib');
const EXPECT=(R,errs)=>[[R.got===12,'이상 현상 12개 회수'],[R.ach===true,'회수반 도전 과제']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const c=(await (async()=>{const _c=await b.newContext({viewport:{width:1280,height:900}});return _c})());const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));

await p.goto(B+'index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:3,solved:[0,1,2],hints:{},miss:{},cost:0,t0:Date.now()}))});
const L=[['title','index.html'],['greet','about.html#greeting'],['hist','about.html#history'],['staff','about.html#staff'],['fognow','fog.html#now'],['rule','fog.html#rules'],['lost','civil.html#lost'],['faq','civil.html#faq'],['photo','notice.html#post-410'],['mgmt','info.html#mgmt'],['result','recruit.html#result'],['talent','recruit.html#talent']];
for(const [id,u] of L){await p.goto(B+u);await p.waitForTimeout(700);
 const SC={lost:'#lb tr:first-child',title:'#brows',fognow:'#fw .kv',rule:'.rlist li:last-child',result:'section[data-v=result] span.box:nth-of-type(7)'};if(SC[id])await p.evaluate(s=>document.querySelector(s)?.scrollIntoView({block:'center'}),SC[id]);await p.waitForTimeout(200);
 const ok=await p.evaluate(id=>{HR._anomShow(id);const e=document.querySelector('.anom-on');if(!e){return null}e.scrollIntoView({block:'center'});return e.outerHTML.slice(0,160)},id);
 if(!ok){// may need scroll: scroll target area and retry
  R[id]='NOT SHOWN';continue}
 const e=await p.$('.anom-on');await e.scrollIntoViewIfNeeded();await p.waitForTimeout(100);if(id==='staff'||id==='photo'||id==='result')await p.screenshot({path:`${OUT}/an_${id}.png`});
 await e.click();await p.waitForTimeout(300);R[id]=[ok.replace(/\s+/g,' ').slice(0,110),await p.evaluate(()=>location.href.split('/').pop()),await p.evaluate(()=>!!document.querySelector('.anom-on'))]}
R.got=await p.evaluate(()=>HR.caseAnom().filter(a=>a.got).length);R.ach=await p.evaluate(()=>HR.caseAch().find(a=>a.id==='anom').got);
await p.goto(B+'about.html#history');await p.waitForTimeout(2500);await p.click('#caseTab');await p.waitForTimeout(300);await p.evaluate(()=>document.querySelector('.case-an').open=true);
const an=await p.$('.case-an');await an.scrollIntoViewIfNeeded();await p.screenshot({path:OUT+'/an_note.png'});R.note=(await an.textContent()).slice(0,120);
finish(R,errs,EXPECT);await b.close()})()
