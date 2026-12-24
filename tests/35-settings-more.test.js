/* 게임 설정 창: 남은 시간 숨기기 · 찾기 표시 줄이기(도전) · 사건 수첩 오른쪽 · 추천 설정 / 기본값으로 */
const {B,OUT,finish,cfgToggle,cfgClick}=require('./lib');
const EXPECT=R=>[[R.tab==='수사 중'&&R.clock==='none','남은 시간 숨기기 (탭 · 수첩 시계)'],[R.after==='none'&&R.bg==='rgba(0, 0, 0, 0)','도전: 마우스를 올려도 표시 없음'],[R.solved===2,'도전: 눌러서 기록은 됨'],[/직접 누르/.test(R.fh||''),'도전: 안내 문구도 바뀜'],
 [R.right,'수첩 · 탭 · 설정 단추가 오른쪽, 화면 안'],[R.keep===3,'새로 고쳐도 유지'],[R.rec.snd==='1'&&R.rec.checked==='snd,goal,guide'&&!R.rec.cls,'처음 하는 사람 추천'],[R.def.snd===null&&R.def.checked==='goal,guide'&&R.def.fs==='100'&&R.def.vol===null,'기본값으로'],[/출근까지/.test(R.tab2),'시계가 다시 보임']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const p=await (await b.newContext({viewport:{width:1366,height:768}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(B+'index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('hr-full','1');localStorage.setItem('hr-intro','1');localStorage.setItem('hr-guide','off');localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:1,solved:[0],hints:{},miss:{},t0:Date.now(),cost:100,nb:1,open:false,rad:[{id:'start',t:0,l:['x']}],rlast:Date.now()+1e9}))});
await p.goto('about:blank');await p.goto(B+'notice.html#post-611');await p.waitForTimeout(1200);
const cfg=async()=>{await p.locator('.case-hdb').filter({hasText:'게임 설정'}).first().click();await p.waitForTimeout(300)};
await cfg();for(const k of ['noleft','hard','right'])await cfgToggle(p,k,true);await p.click('.cfg-ok');await p.waitForTimeout(300);
R.tab=await p.textContent('#caseTab small');await p.click('#caseTab');await p.waitForTimeout(300);R.fh=await p.evaluate(()=>document.querySelector('.case-fh')?.textContent);
R.clock=await p.evaluate(()=>{const s=document.querySelector('.case-clock span');return s?getComputedStyle(s).display:'none'});
R.right=await p.evaluate(()=>['#caseTab','#casePanel','#caseCfg'].every(s=>{const r=document.querySelector(s).getBoundingClientRect();return r.left>innerWidth/2&&r.right<=innerWidth}));
await p.screenshot({path:OUT+'/cfg_right.png'});await p.click('#caseX');await p.waitForTimeout(200);
const c=p.locator('.clue-t:not(.clue-got)').first();await c.scrollIntoViewIfNeeded();await c.hover();await p.waitForTimeout(200);R.after=await c.evaluate(e=>getComputedStyle(e,'::after').content);R.bg=await c.evaluate(e=>getComputedStyle(e).backgroundColor);
await c.click();await p.waitForTimeout(500);R.solved=await p.evaluate(()=>JSON.parse(localStorage.getItem('hr-case')).solved.length);
await p.reload();await p.waitForTimeout(1000);R.keep=await p.evaluate(()=>['no-left','clue-hard','case-right'].filter(c=>document.documentElement.classList.contains(c)).length);
await cfg();await cfgClick(p,'[data-preset="rec"]');await p.waitForTimeout(300);R.rec=await p.evaluate(()=>({snd:localStorage.getItem('hr-case-sound'),cls:document.documentElement.classList.contains('case-right'),checked:[...document.querySelectorAll('.case-cfgd input[data-k]:checked')].map(x=>x.dataset.k).join()}));
await cfgClick(p,'[data-preset="def"]');await p.waitForTimeout(300);R.def=await p.evaluate(()=>({snd:localStorage.getItem('hr-case-sound'),checked:[...document.querySelectorAll('.case-cfgd input[data-k]:checked')].map(x=>x.dataset.k).join(),fs:localStorage.getItem('hr-fs'),vol:localStorage.getItem('hr-case-vol')}));
await p.click('.cfg-ok');await p.waitForTimeout(200);R.tab2=await p.textContent('#caseTab small');
finish(R,errs,EXPECT);await b.close()})()
