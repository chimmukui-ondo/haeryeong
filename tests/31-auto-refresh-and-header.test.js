/* 예전 버전이 캐시에 남아 있으면 저절로 최신으로 · 머리글의 사건 수첩 · 게임 설정 */
const {ROOT,OUT,finish}=require('./lib');const fs=require('fs'),path=require('path');
const H='https://test.github.io/haeryeong/';const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
const CUR=JSON.parse(fs.readFileSync(path.join(ROOT,'version.json'),'utf8')).v;
const EXPECT=R=>[[R.stale==='1.00'&&R.after===CUR&&/_v=/.test(R.url),'예전 버전 페이지 → 최신으로 다시 불러옴'],[R.noLoop,'최신이면 다시 불러오지 않음'],[R.hdb===2,'머리글에 사건 수첩 · 게임 설정'],[R.hdbNb,'머리글 사건 수첩 → 수첩 열림'],[R.hdbCfg,'머리글 게임 설정 → 설정 창'],[R.noHdbBefore,'게임 시작 전에는 머리글 단추 없음'],[R.mobile,'좁은 화면 머리글에도 수첩 단추']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const c=await b.newContext({viewport:{width:1366,height:768}});let served=0;
await c.route('https://test.github.io/**',async r=>{const u=new URL(r.request().url());const rel=decodeURIComponent(u.pathname.replace(/^\/haeryeong\//,''))||'index.html';const f=path.join(ROOT,rel);
 if(!fs.existsSync(f))return r.fulfill({status:404,body:''});let body=fs.readFileSync(f);
 if(rel==='index.html'&&!u.searchParams.get('_v')&&served++===0)body=Buffer.from(body.toString().replace(/var V='[0-9.]+'/,"var V='1.00'"));/* 첫 요청엔 캐시에 남은 예전 페이지 흉내 */
 r.fulfill({status:200,contentType:MIME[path.extname(f)]||'application/octet-stream',body})});
const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(H+'index.html');R.stale='1.00';await p.waitForTimeout(1500);R.url=p.url();R.after=await p.evaluate(()=>{const m=document.head.innerHTML.match(/var V='([0-9.]+)'/);return m&&m[1]});
let reloads=0;p.on('framenavigated',f=>{if(f===p.mainFrame())reloads++});await p.goto(H+'about.html');await p.waitForTimeout(1500);R.noLoop=reloads===1;
R.noHdbBefore=(await p.locator('.case-hdb').count())===0;
await p.evaluate(()=>{localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');localStorage.setItem('hr-guide','off');localStorage.setItem('hr-case',JSON.stringify({v:3,n:23,mode:'r',step:0,solved:[],hints:{},miss:{},t0:Date.now(),cost:0,nb:1,rad:[{id:'start',t:0,l:['x']}],rlast:Date.now()+1e9}))});
await p.goto(H+'index.html?x=1');await p.waitForTimeout(1500);R.hdb=await p.locator('.util .case-hdb').count();await p.screenshot({path:OUT+'/header_btns.png',clip:{x:0,y:0,width:1366,height:120}});
await p.click('.util .case-hdb[data-hd=nb]');await p.waitForTimeout(300);R.hdbNb=await p.isVisible('#casePanel');await p.click('#caseX');
await p.click('.util .case-hdb[data-hd=cfg]');await p.waitForTimeout(300);R.hdbCfg=await p.isVisible('.case-cfgd');await p.keyboard.press('Escape');
await p.setViewportSize({width:800,height:700});await p.waitForTimeout(300);R.mobile=await p.isVisible('.case-hdm');
await c.close();finish(R,errs,EXPECT);await b.close()})()
