/* 시민 행동수칙 안내판 · 하위 페이지 링크 미리보기 */
const {B,ROOT,finish}=require('./lib');const fs=require('fs'),path=require('path');
const PAGES=['about','fog','civil','notice','info','recruit','policy','english'];
const EXPECT=R=>[[R.signs===8,'수칙 안내판 8개'],[R.ghostSign===false,'숨은 9번째 수칙에는 표지 없음 (단서 유지)'],[R.ghostHidden,'숨은 수칙은 여전히 안 보임'],[R.labels,'안내판 이름 (화면 읽기)'],[R.kinds==='nnnnnmmm','금지 5 · 지시 3'],
 ...PAGES.map(f=>[R.og[f]==='ok','미리보기 '+f+' '+R.og[f]])];
const chromium=require('playwright')[process.env.BROWSER||'chromium'];(async()=>{const b=await chromium.launch();const errs=[];const R={og:{}};
const p=await b.newPage({viewport:{width:1366,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto(B+'fog.html#rules');await p.evaluate(()=>localStorage.setItem('hr-intro','1'));await p.reload();await p.waitForTimeout(600);
Object.assign(R,await p.evaluate(()=>{const g=document.querySelector('.rlist li.ghost');const gc=getComputedStyle(g.querySelector('b'));return {signs:document.querySelectorAll('.rlist .rsg').length,ghostSign:!!g.querySelector('.rsg'),ghostHidden:gc.color===getComputedStyle(document.body).backgroundColor||gc.color==='rgb(255, 255, 255)',labels:[...document.querySelectorAll('.rsg')].every(s=>/^안내판: /.test(s.getAttribute('aria-label'))),kinds:[...document.querySelectorAll('.rsg')].map(s=>s.classList.contains('rs-n')?'n':'m').join('')}}));
const jpg=f=>{const buf=fs.readFileSync(f);let i=2;while(i<buf.length){if(buf[i]!==0xFF){i++;continue}const m=buf[i+1];if(m>=0xC0&&m<=0xC2)return [buf.readUInt16BE(i+7),buf.readUInt16BE(i+5)];i+=2+buf.readUInt16BE(i+2)}return null};
for(const f of PAGES){const s=fs.readFileSync(path.join(ROOT,f+'.html'),'utf8');const g=k=>(s.match(new RegExp(`(?:property|name)="${k}" content="([^"]*)"`))||[])[1];const img=(g('og:image')||'').split('/').pop();
 const wh=img&&fs.existsSync(path.join(ROOT,img))?jpg(path.join(ROOT,img)):null;R.og[f]=!g('og:title')?'제목 없음':!g('og:description')?'설명 없음':!wh?'그림 없음 '+img:(wh[0]!==1200||wh[1]!==630)?'그림 크기 '+wh:g('twitter:card')!=='summary_large_image'?'카드 형식':'ok'}
finish(R,errs,EXPECT);await b.close()})()
