const {B,OUT,ROOT,finish}=require('./lib');
const EXPECT=(R,errs)=>[...['d','m'].flatMap(t=>[[R[t+'box'],t+' 표지 3회차 입구'],[R[t+'hash']==='y1991',t+' 등실'],[R[t+'noLogInput'],t+' 등대 일지는 찾아서 기록'],[R[t+'lensLocked'],t+' 렌즈는 열쇠 뒤에'],[String(R[t+'radio']).includes('물웅덩이'),t+' 무전'],[String(R[t+'lens']).includes('표에 찍힌 숫자'),t+' 렌즈'],[R[t+'ach'],t+' 도전 과제']]),[R.dend&&R.dend[0]==='y1991-go','정사 엔딩'],[R.mend&&R.mend[0]==='y1991-stay','남는 엔딩']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
for(const [w,h,tag] of [[1280,900,'d'],[390,844,'m']]){const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:tag==='m'?2:1});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.goto(B+'index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-case-end','{"c":1}');localStorage.setItem('hr-case2-end','{"z":1}')});
await p.goto(B+'play.html');await p.waitForTimeout(600);R[tag+'box']=await p.isVisible('.cv-side.y91');
await p.click('.cv-y91-new');await p.waitForTimeout(300);for(let i=0;i<2;i++){await p.click('.hi-next');await p.waitForTimeout(200)}await p.click('.hi-next');await p.waitForTimeout(500);R[tag+'hash']=p.url().split('#')[1];
await p.click('[data-o=lens]');await p.waitForTimeout(200);R[tag+'lensLocked']=(await p.textContent('.y91-pane')).includes('잠겨');
const solve=async(o,a)=>{await p.click(`[data-o=${o}]`);await p.waitForTimeout(150);await p.fill('#y91In',a);await p.click('.y91-q button');await p.waitForTimeout(200);return (await p.textContent('.y91-pane')).slice(-40)};
await p.click('[data-o=log]');await p.waitForTimeout(300);R[tag+'noLogInput']=!(await p.isVisible('#y91In'));await p.locator('.clue-t').first().click();await p.waitForTimeout(300);R[tag+'log']=(await p.textContent('.y91-pane')).slice(-40);R[tag+'wrong']=await solve('radio','0333');R[tag+'radio']=await solve('radio','3330');R[tag+'drawer']=await solve('drawer','1906');if(tag==='d')await p.screenshot({path:OUT+'/y91_room.png',fullPage:true});
R[tag+'lens']=await solve('lens','7');if(tag==='m')await p.screenshot({path:OUT+'/y91_m.png',fullPage:true});
await p.click('.y91-final');await p.waitForTimeout(300);await p.click(`[data-c=${tag==='d'?'go':'stay'}]`);await p.waitForTimeout(500);R[tag+'end']=[p.url().split('#')[1],await p.textContent('.cv-y91sec h1')];
if(tag==='d')await p.screenshot({path:OUT+'/y91_end.png',fullPage:true});R[tag+'ach']=await p.evaluate(()=>HR.caseAch().find(a=>a.id==='keeper').got);await c.close()}
finish(R,errs,EXPECT);await b.close()})()
