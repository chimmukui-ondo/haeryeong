/* 엔딩 뒤 소복이의 수사 일지 · 진행 코드로 다른 브라우저에서 이어하기 */
const {B,OUT,finish}=require('./lib');const O=OUT+'/';
const EXPECT=R=>[[R.btn===1,'엔딩 화면에 수사 일지 단추'],[R.dy[0]==='소복이의 수사 일지'&&R.dy[1]===4&&R.dy[2]===3&&/단서 16/.test(R.dy[3]),'일지: 장 4줄 · 원문 3줄 · 가장 오래 머문 단서'],[/^HR1-/.test(R.codeHead)&&R.codeLen<3000,'진행 코드 받기'],[R.coverBtn===1,'표지에 다른 컴퓨터에서 이어하기'],[/맞지 않아요|빠졌거나/.test(R.badMsg),'틀린 코드는 거절'],[R.after[0]==='#ending-c'&&R.after[1]==='c'&&R.after[2]==='내 메모 테스트'&&R.after[3]===null,'다른 브라우저에서 그대로 이어짐 · 정식판 해제는 안 옮겨짐']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const c1=await b.newContext({viewport:{width:1366,height:900},deviceScaleFactor:1});const p=await c1.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(B+'index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('hr-full','1');localStorage.setItem('hr-intro','1');
 const lg={},hints={},miss={};for(let i=0;i<23;i++){lg[i]=60+((i*137)%900);if(i%4===1)hints[i]=1;if(i===15)hints[i]=2;if(i%5===2)miss[i]=1}lg[15]=1420;
 localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:23,solved:[...Array(23).keys()],hints,miss,used:7,lg,t0:Date.now()-3*3600e3,t1:Date.now(),end:'c',cost:100,nb:1,bd:{0:{r:'ok'},1:{r:'ok'},2:{r:'ok'}},qt:{1:{t:'2026.10.21(수) 아침 업무 시작 시 발견',s:'알림마당 › 도래물 회수 일지 · R-2026-083'},8:{t:'12.01 일기장 반쪽, 첫 글자가 기억나지 않는다',s:'저쪽 알림마당 › 도래물 회수 일지 · 역-2026-097'},14:{t:'등대과 · 등대지기 · 백로',s:'기관소개 › 직원 찾기'}},rad:[],rlast:Date.now()}));
 localStorage.setItem('hr-case-end',JSON.stringify({c:Date.now()}));localStorage.setItem('hr-case-memo','내 메모 테스트')});
await p.goto('about:blank');await p.goto(B+'play.html#ending-c');await p.waitForTimeout(1500);
R.btn=await p.locator('#cv-end-c .cv-diary').count();await p.locator('#cv-end-c .cv-diary').click();await p.waitForTimeout(400);await p.locator('.dy').screenshot({path:O+'diary.png'});
R.dy=await p.evaluate(()=>[document.querySelector('.dy h2')?.textContent,document.querySelectorAll('.dy-row').length,document.querySelectorAll('.dy-q li').length,document.querySelector('.dy-stuck b')?.textContent]);
await p.click('.dy-ok');
// export code via settings
await p.goto(B+'index.html');await p.waitForTimeout(1000);await p.locator('.case-hdb').filter({hasText:'게임 설정'}).first().click();await p.waitForTimeout(300);
await p.click('.cc-tab[data-t="3"]');await p.click('.cc-get');await p.waitForTimeout(500);const code=await p.inputValue('.cc-out');R.codeLen=code.length;R.codeHead=code.slice(0,12);await p.locator('.cfg-in').screenshot({path:O+'code_get.png'});
// import in fresh browser via cover button
const c2=await b.newContext({viewport:{width:1366,height:900}});const q=await c2.newPage();q.on('pageerror',e=>errs.push(e.message));q.on('dialog',d=>d.accept());
await q.goto(B+'play.html');await q.evaluate(()=>localStorage.setItem('hr-intro','1'));await q.reload();await q.waitForTimeout(1200);R.coverBtn=await q.locator('.cv-pcode').count();await q.click('.cv-pcode');await q.waitForTimeout(300);
await q.fill('.cc-in','HR1-XXXX-'+code.slice(10));await q.click('.cc-put');await q.waitForTimeout(400);R.badMsg=await q.textContent('.cc-cmsg');
await q.fill('.cc-in',code);await q.click('.cc-put');await q.waitForTimeout(2000);R.after=await q.evaluate(()=>[location.hash,JSON.parse(localStorage.getItem('hr-case')||'{}').end,localStorage.getItem('hr-case-memo'),localStorage.getItem('hr-full')]);
finish(R,errs,EXPECT);await b.close()})()
