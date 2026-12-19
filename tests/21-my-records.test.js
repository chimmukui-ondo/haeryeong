/* 표지의 「내 기록 한눈에 보기」 · 게임 표지 링크 미리보기 */
const {B,OUT,ROOT,finish}=require('./lib');const fs=require('fs'),path=require('path');
const EXPECT=(R,errs)=>[
 [R.fresh===true,'처음 온 사람에게는 숨김'],[R.trial===true,'체험판에서는 숨김'],
 [/진행 중 · 단서 3 \/ 23/.test(R.mid)&&/2회차잠김/.test(R.mid.replace(/\s/g,'')),'본편 진행 중 · 2회차 잠김'],[/이어서 하기/.test(R.midNext),'진행 중이면 이어서 하기 안내'],
 [/1 \/ 4/.test(R.one)&&/선택지에 보이지 않는 엔딩/.test(R.oneNext)&&/2회차 · 저쪽 34기의 수첩을 아직 시작하지/.test(R.oneNext),'엔딩 하나 · 다음 할 것'],[R.oneNextN<=3,'다음 할 것은 세 줄까지'],
 [/4 \/ 4/.test(R.all)&&/3 \/ 3/.test(R.all)&&/2 \/ 2/.test(R.all)&&/20 \/ 20/.test(R.all)&&/12 \/ 12/.test(R.all)&&/열림/.test(R.all),'전부 모은 상태의 숫자'],[/모든 이야기와 기록을 모았습니다/.test(R.all),'전부 모은 문구'],
 [R.archSeen==='1','보관소를 열면 본 것으로 기록'],[R.ov===0,'390px에서 넘침 없음'],[R.tiles===6,'칸 여섯 개'],
 [R.og.title&&R.og.desc&&R.og.img==='thumb-play.jpg'&&R.og.card==='summary_large_image','표지 미리보기 태그'],[R.imgOk,'미리보기 그림 1200×630']];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={};
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
const seed=async o=>{await p.goto(B+'play.html');await p.evaluate(o=>{localStorage.clear();localStorage.setItem('hr-intro','1');for(const [k,v] of Object.entries(o))localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v))},o);await p.reload();await p.waitForTimeout(500)};
const txt=()=>p.evaluate(()=>{const m=document.getElementById('cv-mine');return m.hidden?null:m.innerText});
const nxt=()=>p.evaluate(()=>[...document.querySelectorAll('#cv-mine ol li')].map(l=>l.textContent));
await seed({'hr-full':'1'});R.fresh=(await txt())===null;
await seed({'hr-case':{v:3,n:23,mode:'r',step:1,solved:[0],hints:{},miss:{},cost:20,t0:Date.now()}});R.trial=(await txt())===null;
await seed({'hr-full':'1','hr-case':{v:3,n:23,mode:'r',step:3,solved:[0,1,2],hints:{},miss:{},cost:80,t0:Date.now()}});R.mid=await txt();R.midNext=(await nxt()).join('|');
await seed({'hr-full':'1','hr-case-end':{a:1}});R.one=await txt();const on=await nxt();R.oneNext=on.join('|');R.oneNextN=on.length;
const ach={};['first','true','all','nohint','nopeek','board','name','untouched','curtain','clear','early','morse','operator','locker','anom','other','keeper','late','night','dawn'].forEach(k=>ach[k]=1);
const an={};['title','greet','hist','staff','fognow','rule','lost','faq','photo','mgmt','result','talent'].forEach(k=>an[k]=1);
await seed({'hr-full':'1','hr-case-end':{a:1,b:1,c:1,d:1},'hr-case2-end':{x:1,y:1,z:1},'hr-case3-end':{go:1,stay:1},'hr-case-ach':ach,'hr-case-anom':an,'hr-arch-seen':'1'});R.all=await txt();
R.tiles=await p.locator('#cv-mine .cv-mine-t li').count();R.ov=await p.evaluate(()=>{let n=0;document.querySelectorAll('#cv-mine *').forEach(e=>{const r=e.getBoundingClientRect();if(r.right>innerWidth+1)n++});return n+(document.documentElement.scrollWidth>innerWidth?1:0)});
await p.locator('#cv-mine').screenshot({path:OUT+'/mine_all.png'});
await p.evaluate(()=>localStorage.removeItem('hr-arch-seen'));await p.goto(B+'play.html#archive');await p.waitForTimeout(1200);R.archSeen=await p.evaluate(()=>localStorage.getItem('hr-arch-seen'));
R.og=await p.evaluate(()=>{const g=s=>document.querySelector(`meta[property="${s}"],meta[name="${s}"]`)?.getAttribute('content');return {title:g('og:title'),desc:g('og:description'),img:(g('og:image')||'').split('/').pop(),card:g('twitter:card')}});
const buf=fs.readFileSync(path.join(ROOT,'thumb-play.jpg'));let i=2,wh=null;while(i<buf.length){if(buf[i]!==0xFF){i++;continue}const m=buf[i+1];if(m>=0xC0&&m<=0xC2){wh=[buf.readUInt16BE(i+7),buf.readUInt16BE(i+5)];break}i+=2+buf.readUInt16BE(i+2)}R.imgOk=!!wh&&wh[0]===1200&&wh[1]===630;
await c.close();finish(R,errs,EXPECT);await b.close()})()
