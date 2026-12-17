/* 통제구역 지도 · 유실물 그림 · 새로 열린 이야기 알림 · 답 인정 범위 · 3회차 결과 카드 */
const {B,ROOT,OUT,AXE,finish}=require('./lib');const fs=require('fs'),path=require('path');
const EXPECT=R=>[[R.zones.svg&&R.zones.areas===6&&R.zones.pins===6,'통제구역 지도 6구역'],[R.zones.on===R.zones.onTable,'지도 색과 표의 "통제 중"이 같음'],[R.zones.desc,'지도 글 설명'],[R.axeZ===0,'통제구역 접근성 심각 0 ('+R.axeZ+')'],
 [R.lost===12&&R.lostF===2,'유실물 그림 12개 · 조회해도 맞게'],[!R.ovM,'휴대폰 넘침 없음'],
 [R.un1==='side'&&R.un1b===0,'2회차 열림 알림 · 확인하면 사라짐'],[R.un2==='y91,arch','3회차 · 보관소 알림'],[R.unEnd,'엔딩 화면 알림'],
 [R.ans.bad.length===0,'답 표현 '+R.ans.n+'개 인정 '+R.ans.bad.join(',')],[R.ans.wrong.length===0,'틀린 답은 계속 틀림 '+R.ans.wrong.join(',')],
 [R.card3&&R.card3.alt.includes('3회차')&&R.card3.fn==='haeryeong-1991-go.png'&&R.card3.w===1080,'3회차 결과 카드']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const c=await b.newContext({viewport:{width:1280,height:900}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
const seed=async(o,u='play.html')=>{await p.goto(B+u);await p.evaluate(o=>{localStorage.clear();localStorage.setItem('hr-intro','1');localStorage.setItem('hr-full','1');for(const k in o)localStorage.setItem(k,typeof o[k]==='string'?o[k]:JSON.stringify(o[k]))},o);await p.reload();await p.waitForTimeout(600)};
await seed({},'fog.html#zones');R.zones=await p.evaluate(()=>({svg:!!document.querySelector('.zmap svg'),areas:document.querySelectorAll('.zmap .mz').length,pins:document.querySelectorAll('.zmap .mz-pin').length,on:document.querySelectorAll('.zmap g.mz.mz-on').length,onTable:HR.ZONES.filter(z=>z[3]==='통제 중').length,desc:(document.querySelector('.zmap desc')||{}).textContent?.includes('1번')}));
await p.addScriptTag({content:AXE()});R.axeZ=await p.evaluate(async()=>(await axe.run(document.querySelector('.zmap'),{resultTypes:['violations']})).violations.filter(v=>v.impact==='critical'||v.impact==='serious').length);
await p.locator('.zmap').screenshot({path:OUT+'/zones.png'});
await seed({},'civil.html#lost');R.lost=await p.locator('.lthumb').count();await p.selectOption('#lst','주인 찾음');await p.click('#lf button');await p.waitForTimeout(200);R.lostF=await p.locator('.lthumb').count();
await seed({'hr-case-end':{a:1}});R.un1=await p.evaluate(()=>[...document.querySelectorAll('.cv-new li')].map(l=>l.dataset.k).join());await p.click('.cv-new-x');R.un1b=await p.locator('.cv-new li').count();
await seed({'hr-case-end':{a:1,c:1},'hr-case2-end':{z:1},'hr-unl':{side:1}});R.un2=await p.evaluate(()=>[...document.querySelectorAll('.cv-new li')].map(l=>l.dataset.k).join());
await seed({'hr-case-end':{a:1}},'play.html#ending-a');R.unEnd=await p.isVisible('#cv-end-a .cv-new-end');
await seed({'hr-case-end':{a:1,c:1},'hr-case2-end':{z:1},'hr-case3-end':{go:1},'hr-case3':{v:1,solved:[],hints:{},t0:Date.now()-600000,t1:Date.now(),end:'go'}},'play.html#y1991-go');await p.waitForTimeout(800);
await p.click('.cv-y91-card');await p.waitForSelector('.rc img');R.card3=await p.evaluate(async()=>{const i=document.querySelector('.rc img');await i.decode();return {alt:i.alt,fn:document.querySelector('.rc-save').getAttribute('download'),w:i.naturalWidth}});
await c.close();
/* 답 인정: 화면에서 쓰는 것과 같은 정규화로 확인 */
const src=fs.readFileSync(path.join(ROOT,'assets/case.js'),'utf8'),more=fs.readFileSync(path.join(ROOT,'assets/case-more.js'),'utf8');
const norm=eval(src.match(/const norm=(s=>[^;]*);/)[1]),z=x=>/^\d+$/.test(x)?x.replace(/^0+(?=\d)/,''):x,has=(n,...w)=>w.some(x=>n.includes(x));
const i0=src.indexOf('const STEPS=['),j0=src.indexOf('\n];',i0);const STEPS=eval('('+src.slice(i0+12,j0+3).replace(/;\s*$/,'')+')');
const okM=(i,v)=>{const a=STEPS[i].a,n=norm(v);return typeof a==='function'?a(n):a.some(x=>z(norm(x))===z(n))};
const arr=q=>{const m=more.match(new RegExp(q.replace(/[?()]/g,'\\$&')+"',a:(\\[[^\\]]*\\])"));return eval(m[1])},okA=(a,v)=>a.some(x=>z(norm(x))===z(norm(v)));
const GOOD=[[0,'개봉하지 마'],[0,'열어 보기'],[3,'B열 12번'],[3,'보관동 B-12'],[4,'백야가 올 때'],[6,'한 사람'],[9,'34-0343'],[14,'백로 씨'],[15,'60분'],[16,'1991년'],[19,'새벽 3시 28분'],[22,'돌아올 길만 기억해'],[22,'돌아오는 길']];
const GOODA=[['승차권에 찍힌 좌석 번호는?','7번 자리'],['규칙 1에 따르면, 막차에 쓸 수 있는 표는 어떤 표인가? (○○○ 표)','받은 표'],['표를 어디에 내려놓으면 누구의 자리도 바뀌지 않는가?','물웅덩이 위'],['등대지기는 표를 받거든 어느 쪽으로 가라고 했나?','위쪽으로'],['건너편 상황실 주파수는? (네 자리)','3330kHz'],['자물쇠 번호는?','1906년'],['등실을 비우면 이 등대의 빛은 몇 시간 뒤 꺼지나?','일곱 시간']];
const BAD=[[0,'열쇠'],[3,'B13'],[6,'2명'],[15,'2시간'],[16,'1990'],[19,'3시 29분'],[22,'돌아올 날']];
R.ans={n:GOOD.length+GOODA.length,bad:[...GOOD.filter(([i,v])=>!okM(i,v)).map(x=>x.join(':')),...GOODA.filter(([q,v])=>!okA(arr(q),v)).map(x=>x[1])],wrong:BAD.filter(([i,v])=>okM(i,v)).map(x=>x.join(':'))};
{const c2=await b.newContext({viewport:{width:390,height:844}});const p2=await c2.newPage();await p2.goto(B+'fog.html#zones');await p2.evaluate(()=>localStorage.setItem('hr-intro','1'));await p2.reload();await p2.waitForTimeout(500);let ov=await p2.evaluate(()=>document.documentElement.scrollWidth>innerWidth);await p2.goto(B+'civil.html#lost');await p2.waitForTimeout(500);ov=ov||await p2.evaluate(()=>document.documentElement.scrollWidth>innerWidth);R.ovM=ov;await c2.close()}
finish(R,errs,EXPECT);await b.close()})()
