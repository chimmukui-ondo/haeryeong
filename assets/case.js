/* 사건 파일 34-0333 · 두 번째 통지서 — 누리집 단서 찾기 게임 (2판)
   data.js 다음, common.js 앞에서 불러옵니다. 진행 상태는 이 브라우저(localStorage 'hr-case')에만 저장됩니다. */
(()=>{
/* 모든 게임 기록 지우고 처음부터: 주소에 ?reset=1 (또는 #reset) · 표지와 설정 창의 버튼. 정식판 해제 · 관리자 · 화면 테마 · 글자 크기는 남김 */
const KEEP=['hr-full','hr-adm','hr-theme','hr-fs'];
const wipeAll=()=>{try{window.name='';Object.keys(localStorage).filter(k=>k.startsWith('hr-')&&!KEEP.includes(k)).forEach(k=>localStorage.removeItem(k));Object.keys(sessionStorage).filter(k=>k.startsWith('hr-')).forEach(k=>sessionStorage.removeItem(k));sessionStorage.setItem('hr-wiped','1')}catch(e){}
 location.replace(location.pathname.replace(/[^/]*$/,'')+'play.html')};
if(/[?&]reset=1\b/.test(location.search)||location.hash==='#reset'){wipeAll();return}
/* 체험판(제1장)은 누구나, 제2장부터는 정식판 코드가 있어야 열림. 코드는 해시로만 비교 (화면 쪽 잠금이라 완전한 보안은 아님) */
const FULLK='hr-full';
const cyrb=s=>{let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return 4294967296*(2097151&h2)+(h1>>>0)};
const FULLH=[1603087207527463];
let TRIAL=(()=>{try{return localStorage.getItem(FULLK)!=='1'}catch(e){return true}})();
const KEY='hr-case',VER=3;
const MODES={n:{name:'신입',hints:12,lock:30,max:180,peek:5},r:{name:'정규',hints:6,lock:60,max:300,peek:8}};
const MD=()=>MODES[(S&&S.mode)||'r'];
/* 이야기 시계: 12월 14일 23:06 시작, 12월 15일 23:00 첫 출근 = 마감. 단서를 풀 때·힌트·오답마다 시간이 흐른다 */
const T0=23*60+6,DUE=1440+23*60,COST={solve:30,hint:{n:15,r:30,w:30},wrong:{n:5,r:10,w:15},flow:{n:1,r:2,w:3}};
const WN1=1440+3*60+10;/* 12월 15일 03:10 · 예보에 없던 백야 */
const clock=()=>T0+((S&&S.cost)||0);
const hhmm=m=>`12월 ${14+Math.floor(m/1440)}일 ${String(Math.floor(m%1440/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
const left=()=>Math.max(0,DUE-clock());
const lefts=()=>{const l=left();return `${Math.floor(l/60)}시간 ${l%60}분`};
const ENDS={a:['보통 엔딩','불빛 안에서'],b:['나쁜 엔딩','7번 자리'],c:['진엔딩','열세 번째 표'],d:['시간 초과','출근 확인']};
const ENDK='hr-case-end';const found=()=>{try{return JSON.parse(ls.get(ENDK)||'{}')}catch(e){return {}}};
const mark=e=>{const f=found();f[e]=f[e]||Date.now();ls.set(ENDK,JSON.stringify(f));achEnd(e);logArchive(e)};
/* 막힘 기록: 단서마다 화면을 보고 있던 시간 · 오답 · 힌트 (관리자 화면에서 열람) */
const RUNK='hr-case-runs';const logRows=st=>STEPS.map((s,i)=>({n:i+1,ch:s.ch+1,t:s.t,sec:((st.lg||{})[i]||0),wrong:(st.miss||{})[i]||0,hint:Math.min(2,(st.hints||{})[i]||0),peek:((st.hints||{})[i]||0)>=3,done:(st.solved||[]).includes(i)}));
function logArchive(e){if(!S)return;let r=[];try{r=JSON.parse(ls.get(RUNK)||'[]')}catch(x){}r.unshift({at:Date.now(),t0:S.t0,mode:S.mode,end:e,rows:logRows(S)});ls.set(RUNK,JSON.stringify(r.slice(0,12)))}
const GOALS=[[5,'두 번째 봉투가 어디서 왔는지 밝힌다'],[12,'봉투를 보낸 사람이 무엇을, 왜 하려는지 알아낸다'],[17,'그것을 막을 방법을 아는 사람을 찾는다'],[22,'언제, 어디서, 어떻게 할지 정한다']];
const lsOK=()=>{try{const k='hr-t';localStorage.setItem(k,'1');const ok=localStorage.getItem(k)==='1';localStorage.removeItem(k);return ok}catch(e){return false}};
/* 진행 저장: 브라우저 저장소 + 같은 탭의 창 이름(window.name)에 함께 적음.
   저장소는 다른 페이지로 넘어갈 때 늦게 반영될 수 있어서, 페이지를 바로 넘겨도 방금 한 진행을 잃지 않게 둘 중 앞선 쪽을 씀 */
const WNK=['hr-case','hr-case2','hr-case3'],WNP='hrv1:';
const wnRead=()=>{try{return window.name.startsWith(WNP)?JSON.parse(window.name.slice(WNP.length)):{}}catch(e){return {}}};
const wnWrite=o=>{try{window.name=Object.keys(o).length?WNP+JSON.stringify(o):''}catch(e){}};
const jp=v=>{try{return JSON.parse(v)}catch(e){return null}};
const fwd=(b,a)=>!!b&&!!a&&b.t0===a.t0&&((b.solved||[]).length>(a.solved||[]).length||(b.step||0)>(a.step||0)||(!!b.end&&!a.end)||(!!b.climax&&!a.climax));
const ls={get(k){let v=null;try{v=localStorage.getItem(k)}catch(e){}if(WNK.includes(k)){const w=wnRead()[k];if(w!=null&&v!=null&&fwd(jp(w),jp(v))){try{localStorage.setItem(k,w)}catch(e){}return w}}return v},
 set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}if(WNK.includes(k)){const o=wnRead();if(v==null)delete o[k];else o[k]=v;wnWrite(o)}}};
/*GHOST*/
/* 힌트 담당 공단 유령 (말랑 낙서체). face: base · worry · glow */
const GHOST=(face,sz)=>{const I='#2A2A2A',O=face==='other'||face==='other2',body=face==='glow'?'#FFF3C4':O?'#ECE4E6':'#FFFFFF';
 let s=`<svg class="gh-svg gh-${face}" width="${sz}" height="${sz}" viewBox="20 50 200 160" aria-hidden="true" focusable="false">`;
 const eyes=(ry=7.5,dx=0,dy=0)=>`<ellipse cx="${92+dx}" cy="${134+dy}" rx="6" ry="${ry}" fill="${I}"/><ellipse cx="${134+dx}" cy="${134+dy}" rx="6" ry="${ry}" fill="${I}"/>`;
 const tear=(x,y)=>`<path d="M${x} ${y}c4 7 6 10 6 13a6 6 0 0 1-12 0c0-3 2-6 6-13z" fill="#CDEFF7" stroke="#5FB6C8" stroke-width="2.5"/>`;
 const spark=(x,y,r,c)=>`<path d="M${x} ${y-r}Q${x+r*.18} ${y-r*.18} ${x+r} ${y}Q${x+r*.18} ${y+r*.18} ${x} ${y+r}Q${x-r*.18} ${y+r*.18} ${x-r} ${y}Q${x-r*.18} ${y-r*.18} ${x} ${y-r}z" fill="${c}"/>`;
 if(face==='glow')s+='<circle cx="120" cy="132" r="84" fill="#FFE7A3" opacity=".45"/>'+spark(44,84,10,'#F2B53A')+spark(200,80,8,'#F2B53A');
 if(face==='scared')s+=`<g fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"><path d="M30 120q-6 8 0 16M22 116q-8 12 0 24M210 120q6 8 0 16M218 116q8 12 0 24"/></g>`;
 if(face==='other')s+='<ellipse cx="120" cy="196" rx="70" ry="6" fill="#5a0d12" opacity=".35"/>';
 s+=`<path d="M50 176C34 172 36 158 50 156C44 112 74 70 122 69C167 68 187 104 191 141C193 157 205 162 215 158C209 180 183 190 150 192C118 196 76 195 50 176Z" fill="${body}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`;
 if(!O)s+=`<path d="M182 152c-15-3-17 10-12 15c4 3 12 3 18 0" fill="none" stroke="${I}" stroke-width="5.5" stroke-linecap="round"/><ellipse cx="76" cy="152" rx="11" ry="6.5" fill="#F6A3AE" ${face==='scared'?'opacity=".35"':''}/><ellipse cx="150" cy="152" rx="11" ry="6.5" fill="#F6A3AE" ${face==='scared'?'opacity=".35"':''}/>`;
 const M={
  base:()=>eyes()+`<path d="M104 146q4.5 6 9 0q4.5 6 9 0" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  worry:()=>eyes(7.5)+`<path d="M82 118l14-4M144 118l-14-4" stroke="${I}" stroke-width="5" stroke-linecap="round"/><path d="M105 151q4-5 8 0t8 0" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`+`<path d="M168 92c5 9 8 13 8 17a8 8 0 0 1-16 0c0-4 3-8 8-17z" fill="#EAF8FB" stroke="#5FB6C8" stroke-width="3"/>`,
  glow:()=>`<path d="M84 136q7-9 14 0M128 136q7-9 14 0" fill="none" stroke="${I}" stroke-width="5.5" stroke-linecap="round"/><path d="M104 146q9 14 18 0z" fill="${I}"/>`,
  surprise:()=>`<ellipse cx="92" cy="132" rx="7.5" ry="10" fill="${I}"/><ellipse cx="134" cy="132" rx="7.5" ry="10" fill="${I}"/><circle cx="89.5" cy="128" r="2.6" fill="#fff"/><circle cx="131.5" cy="128" r="2.6" fill="#fff"/><ellipse cx="113" cy="153" rx="6" ry="7.5" fill="${I}"/><g stroke="#E0480F" stroke-width="5" stroke-linecap="round"><path d="M176 78l-4 14M190 86l-10 10M164 74l0 12"/></g>`,
  sad:()=>`<path d="M84 136q7 6 14 0M128 136q7 6 14 0" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round"/><path d="M84 121l12 4M142 121l-12 4" stroke="${I}" stroke-width="4.5" stroke-linecap="round"/><path d="M104 154q9-9 18 0" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`+tear(92,142),
  proud:()=>`<path d="M84 135q7-8 14 0" fill="none" stroke="${I}" stroke-width="5.5" stroke-linecap="round"/><ellipse cx="134" cy="134" rx="6" ry="7.5" fill="${I}"/><path d="M103 145q10 13 20 0z" fill="${I}"/>`+spark(176,84,10,'#F2B53A')+spark(194,104,6,'#F2B53A'),
  think:()=>`<ellipse cx="96" cy="130" rx="6" ry="7.5" fill="${I}"/><ellipse cx="138" cy="130" rx="6" ry="7.5" fill="${I}"/><path d="M107 150h12" stroke="${I}" stroke-width="5" stroke-linecap="round"/><path d="M170 82q0-12 11-12t11 10q0 8-10 11v7" fill="none" stroke="#12494A" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="182" cy="110" r="3.5" fill="#12494A"/>`,
  scared:()=>`<ellipse cx="92" cy="134" rx="7" ry="8" fill="#fff" stroke="${I}" stroke-width="3.5"/><ellipse cx="134" cy="134" rx="7" ry="8" fill="#fff" stroke="${I}" stroke-width="3.5"/><circle cx="92" cy="135" r="2.8" fill="${I}"/><circle cx="134" cy="135" r="2.8" fill="${I}"/><path d="M101 152l4-4 4 4 4-4 4 4 4-4 4 4" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  other:()=>`<ellipse cx="92" cy="132" rx="9" ry="12" fill="#0E0B0C"/><ellipse cx="134" cy="132" rx="9" ry="12" fill="#0E0B0C"/><path d="M80 150q33 26 66 0" fill="#0E0B0C" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M90 153v8M100 157v10M110 159v11M120 159v11M130 157v10M140 153v8" stroke="#ECE4E6" stroke-width="3"/><path d="M92 144q-2 14 1 24" stroke="#8E1B22" stroke-width="3.5" stroke-linecap="round" fill="none"/>`,
  other2:()=>`<ellipse cx="92" cy="133" rx="9" ry="12" fill="#0E0B0C"/><path d="M127 126l14 14M141 126l-14 14" stroke="${I}" stroke-width="5" stroke-linecap="round"/><path d="M96 156h34" stroke="${I}" stroke-width="4.5" stroke-linecap="round"/><path d="M101 150v12M109 150v12M117 150v12M125 150v12" stroke="${I}" stroke-width="3.5" stroke-linecap="round"/>`};
 s+=(M[face]||M.base)();
 return s+'</svg>'};
/* 저쪽(뒤집힌 누리집)에서는 소복이 성격이 바뀜: 이름도 거꾸로, 말은 텍스트 고어 */
const GMIR=()=>document.documentElement.classList.contains('mirror');
const OFACE={base:'other',proud:'other',glow:'other',surprise:'other',think:'other2',worry:'other2',sad:'other2',scared:'other2'};
/* ~~취소~~  [[붉게 번지는 말]]  ^^떨리는 말^^ */
const fmtH=t=>esc(t).replace(/~~(.+?)~~/g,'<s class="gh-x">$1</s>').replace(/\[\[(.+?)\]\]/g,'<span class="gh-r">$1</span>').replace(/\^\^(.+?)\^\^/g,'<span class="gh-j">$1</span>');
const GSAY=(face,html)=>{const m=GMIR();const f=m?(OFACE[face]||'other'):face;return `<div class="gh-say gh-say-${f}${m?' gh-other':''}"><span class="gh-ic">${GHOST(f,46)}<small>${m?'이복소':'소복이'}</small></span><div class="gh-b">${html}</div></div>`};
HR.ghost=GHOST;HR.ghostSay=GSAY;HR.fmtH=fmtH;HR.isMir=GMIR;
/* 소복이 눌러 보기: 어디서든 소복이를 누르면 잠깐 표정이 바뀌고 한마디. 연달아 누르면 시무룩, 저쪽에서는 이복소가 섬뜩하게 */
{const POKE=[['surprise','앗! 간지러워요'],['proud','헤헤, 불렀어요?'],['glow','반가워요, 신입님!'],['think','음? 저 여기 있어요'],['scared','깜짝이야!']];
 const TIRED=[['worry','어… 왜 자꾸 눌러요?'],['sad','그만 눌러요… 힝'],['scared','으앗, 무서워요!']];
 const OTHER=[['other','만지지 마.'],['other2','한 번 더 누르면…'],['other','[[이름을 알려 주면 그만할게.]]'],['other2','~~괜찮아~~ 안 괜찮아.']];
 let n=0,lastT=0;
 document.addEventListener('click',e=>{const box=e.target.closest&&e.target.closest('.gh-ic,.gd-gh,.sbh-big,.sbh-gh,.msc-big,.msc-f figure,.cc-say,.msc-key');if(!box)return;
  const svg=box.querySelector('svg.gh-svg');if(!svg||box.dataset.poking)return;
  const now=Date.now();n=now-lastT<2500?n+1:0;lastT=now;
  const mir=GMIR()||!!box.closest('.msc-mir');
  const curF=(svg.getAttribute('class')||'').replace(/.*gh-/,'');const pool=POKE.filter(x=>x[0]!==curF);const pick=mir?OTHER[n%OTHER.length]:n>=4?TIRED[Math.min(n-4,TIRED.length-1)]:pool[Math.floor(Math.random()*pool.length)];
  const sz=+svg.getAttribute('width')||46;const keep=svg.outerHTML;box.dataset.poking='1';
  svg.outerHTML=GHOST(pick[0],sz);const nw=box.querySelector('svg.gh-svg');nw&&nw.classList.add('gh-poke');
  const say=document.createElement('span');say.className='gh-pop'+(mir?' gh-pop-o':'');say.innerHTML=fmtH(pick[1]);say.setAttribute('role','status');
  if(getComputedStyle(box).position==='static')box.style.position='relative';box.appendChild(say);
  try{const SN=HR._k&&HR._k.SND;if(SN&&SN.on())(mir?SN.wrong||SN.pen:SN.pen||SN.chime).call(SN)}catch(x){}
  setTimeout(()=>{const cur=box.querySelector('svg.gh-svg');if(cur)cur.outerHTML=keep;say.remove();delete box.dataset.poking},1400)});}
/*PROGCODE*/
/* 진행 코드: 이 브라우저의 게임 진행을 코드 한 줄로 → 다른 컴퓨터에서 넣으면 이어서. 정식판 해제 · 관리자 · 화면 설정은 넣지 않음 */
const PKEYS=['hr-case','hr-case-end','hr-case2','hr-case2-end','hr-case3','hr-case3-end','hr-case-ach','hr-case-memo','hr-case-calls','hr-case-anom','hr-arch-seen','hr-unl','hr-intro','hr-pro'];
const pHash=t=>{let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return (h2>>>0).toString(36).slice(0,4).toUpperCase()};
const b64u={to:u8=>{let s='';u8.forEach(b=>s+=String.fromCharCode(b));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},from:t=>{t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';const s=atob(t);const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u}};
const zip=async(u8,dir)=>{if(typeof CompressionStream==='undefined')return null;const st=new Blob([u8]).stream().pipeThrough(dir?new CompressionStream('deflate-raw'):new DecompressionStream('deflate-raw'));return new Uint8Array(await new Response(st).arrayBuffer())};
HR.progExport=async()=>{const o={};PKEYS.forEach(k=>{const v=ls.get(k);if(v!=null)o[k]=v});if(!o['hr-case'])return null;
 const raw=new TextEncoder().encode(JSON.stringify({v:1,o}));const z=await zip(raw,1).catch(()=>null);const body=(z?'Z':'J')+b64u.to(z||raw);return 'HR1-'+pHash(body)+'-'+body};
HR.progImport=async code=>{code=String(code||'').replace(/\s+/g,'');const m=code.match(/^HR1-([0-9A-Z]{1,4})-([ZJ])([A-Za-z0-9_-]+)$/);if(!m)return {ok:false,why:'코드 모양이 맞지 않아요. HR1- 로 시작하는 한 줄 전체를 붙여 넣어 주세요.'};
 if(pHash(m[2]+m[3])!==m[1])return {ok:false,why:'코드 일부가 빠졌거나 바뀐 것 같아요. 한 줄 전체를 다시 복사해 주세요.'};
 let d;try{let u=b64u.from(m[3]);if(m[2]==='Z'){u=await zip(u,0);if(!u)return {ok:false,why:'이 브라우저는 압축된 코드를 읽지 못해요. 크롬 · 엣지 · 파이어폭스 최신판에서 열어 주세요.'}}d=JSON.parse(new TextDecoder().decode(u))}catch(e){return {ok:false,why:'코드를 읽지 못했어요. 한 줄 전체를 다시 복사해 주세요.'}}
 if(!d||d.v!==1||!d.o||!d.o['hr-case'])return {ok:false,why:'진행 기록이 들어 있지 않은 코드예요.'};
 PKEYS.forEach(k=>ls.set(k,null));Object.entries(d.o).forEach(([k,v])=>{if(PKEYS.includes(k))ls.set(k,v)});try{window.name=''}catch(e){}
 let st=null;try{st=JSON.parse(d.o['hr-case'])}catch(e){}return {ok:true,st}};
const NOLEFT=()=>ls.get('hr-case-noleft')==='1',HARD=()=>ls.get('hr-case-hard')==='1';HR.caseHard=HARD;
const applyPrefs=()=>{const d=document.documentElement.classList;d.toggle('no-left',NOLEFT());d.toggle('clue-hard',ls.get('hr-case-hard')==='1');d.toggle('case-right',ls.get('hr-case-right')==='1')};applyPrefs();
let S=(()=>{try{return JSON.parse(ls.get(KEY)||'null')}catch(e){return null}})();
let OLD=false;if(S&&S.v!==VER){S=null;OLD=true;ls.set(KEY,null)}
/* 백야 난이도는 없앰 (v2.44): 예전 기록은 정규로 이어짐 */
if(S&&S.mode==='w'){S.mode='r';try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
/* 2.8에서 단서 12번(낮만 남은 도시)이 끼어들어 번호가 하나씩 밀림 → 그 전에 시작한 진행을 옮김 */
if(S&&!S.n){const T28=1797470037000;if((S.t0||0)<T28){const sh=i=>i>=11?i+1:i,mo=o=>{const r={};for(const k in o||{})r[sh(+k)]=o[k];return r};
 S.solved=(S.solved||[]).map(sh);S.hints=mo(S.hints);S.miss=mo(S.miss);if(S.step>=11)S.step++;if(S.just!=null)S.just=sh(S.just);
 if(S.step>11&&!S.solved.includes(11))S.step=11}S.n=23;ls.set(KEY,JSON.stringify(S))}
/* 다른 탭 · 화면이 더 진행했으면 그 진행을 따름 (예전 진행으로 덮어쓰지 않게) */
const ahead=(c,s)=>!!c&&!!s&&c.t0===s.t0&&((c.solved||[]).length>(s.solved||[]).length||(c.step||0)>(s.step||0)||(!!c.end&&!s.end)||(!!c.climax&&!s.climax));
const fresher=()=>{if(!S)return;try{const c=JSON.parse(ls.get(KEY)||'null');if(ahead(c,S))Object.assign(S,c)}catch(e){}};
const save=()=>{fresher();ls.set(KEY,S?JSON.stringify(S):null)};
addEventListener('storage',e=>{if(e.key!==KEY||!S||!e.newValue)return;try{const c=JSON.parse(e.newValue);if(ahead(c,S)){Object.assign(S,c);HR.caseRedraw?.();HR._now?.();HR._clue?.()}}catch(x){}});

/* ---------- 저쪽 누리집 데이터 바꿔 끼우기 (미러 모드일 때) ---------- */
let MIR=false;try{MIR=sessionStorage.getItem('hr-mirror')==='1'}catch(e){}
/* 2회차(저쪽 34기의 수첩) 진행 중: 저쪽 누리집에서만. 거울을 나가면 2회차는 잠시 멈춤 */
let SIDEON=false;try{SIDEON=sessionStorage.getItem('hr-side')==='1';if(SIDEON&&!MIR){SIDEON=false;sessionStorage.removeItem('hr-side')}}catch(e){}
if(MIR&&HR.MREC){HR.BOARD.recovery=HR.MREC;HR.BOARD.notice=[HR.MNOTICE,...HR.BOARD.notice];
 const cEnd=!SIDEON&&S&&S.end==='c';HR.DIR=HR.DIR.map(d=>d[1]==='등대지기'?(cEnd?['등대과','등대지기','34기 (신규 임용)','2026.12.16 등대 재점등 · 33년 만의 밤','0343']:['등대과','등대지기','(공석)','1991년 이후 공석 · 등대 소등','—']):d);if(!cEnd)HR.DIR.splice(6,0,HR.MDIR_ADD);
 if(cEnd){HR.MREC[0]=[2000,'ok','관측 종료','낮 연속 기록 종료 · 12,816일 만의 밤','2026.12.16','예보과',0,HR.MREC[0][7].replace('■ 비고','■ 종료\n2026년 12월 16일 03:43, 저쪽 34기가 등실에 올라 등대에 불을 켰다. 12,816일 만에 밤이 왔다. 사람들은 처음으로 잠들었다. 몇몇은 꿈속에서 자기 이름을 다시 들었다고 진술했다.\n\n■ 비고')]}}
if(MIR&&SIDEON&&HR.MREC&&HR.MREC_SIDE&&!HR.MREC.some(r=>r[0]===2090)){const at=HR.MREC.findIndex(r=>r[0]===2088);HR.MREC.splice(at<0?HR.MREC.length:at,0,...HR.MREC_SIDE)}
HR.onMirror=()=>setTimeout(()=>location.reload(),300);

/* ---------- 단서 ----------
   ch 장, t 제목, c 단서, q 질문, a 정답 목록 또는 판정 함수, h 힌트 2개, e 증거, u 드러나는 기록(회수 일지 번호·'d문서번호'), m 맞힌 뒤 한 줄, f 장 끝 도장 */
const CH=['젖은 봉투','저쪽 공단','등대','33분'];
const has=(n,...w)=>w.some(x=>n.includes(x));
const PRO=[
 {bg:'hero-1',t:'12월 14일 · 22:47',p:['비가 그친 지 세 시간째인데 창문의 물기가 마르지 않는다.','냉장고 문에는 나흘 전에 받은 임용 통지서가 자석으로 붙어 있다. 해령시 안개관리공단, 회수과 1팀. 첫 출근 12월 15일 23시, 제3부두 관측동.','합격 소식을 전하던 날 친구들은 웃었다. 안개 공단이 뭐 하는 곳이냐고. 당신도 잘 몰랐다. 면접에서 받은 질문은 하나뿐이었다.','“누가 당신 이름을 부르면, 대답하시겠습니까?”','현관 쪽에서 종이가 바닥을 스치는 소리가 난다.'],btn:'현관으로 간다'},
 {bg:'sub-notice',t:'22:49',p:['문틈에 봉투 하나가 끼워져 있다. 복도에는 아무도 없다. 복도 끝 창문으로 안개가 천천히 밀려든다.','봉투는 차갑다. 수신인 칸에는 「34기」. 우표도 소인도 없다. 젖어 있는데, 종이는 찢어지지 않는다.','공단 누리집에서 읽은 공지가 떠오른다.','“통지서가 두 통 도착한 경우, 늦게 도착한 쪽은 개봉하지 마십시오.”'],ch:[['연다','open'],['열지 않는다','keep']]},
 {id:'keep',bg:'sub-civil',t:'22:51',p:['당신은 봉투를 식탁 위에 내려놓고 등을 돌린다.','물을 한 잔 마시고 돌아서자, 봉투는 열려 있다. 안쪽에서 물이 한 방울 떨어진다. 식탁 위로, 아주 천천히, 위쪽으로.'],btn:'봉투 안을 본다',to:3},
 {id:'open',bg:'sub-civil',t:'22:53',letter:true,p:['안에는 임용 통지서가 들어 있다. 당신 것과 똑같다. 수험번호 칸만 물에 번져 있다.','종이 아래에 빳빳한 것이 한 장 더 있다. 꺼내려 하자 손끝이 얼어붙을 만큼 차갑다. 당신은 그것을 봉투 안에 그대로 둔다.','통지서 맨 아래에 손으로 쓴 글씨가 있다. 거꾸로 쓴 글씨다. 휴대전화 화면에 비춰 보니 읽힌다. 당신의 글씨체다.'],btn:'다음'},
 {bg:'hero-2',t:'23:03',p:['휴대전화가 울린다. 발신 번호 1588-0333.','받는다. 4초. 파도 소리만 들린다. 그리고 아주 작게, 물속에서 말하는 것 같은 목소리. 당신의 목소리다.','“…이름 부르면, 대답해 줘.”','통화가 끊긴다. 다시 걸자 안내 음성이 나온다. 지금은 상담 시간이 아닙니다. 공단 누리집을 이용해 주십시오.'],btn:'다음'},
 {bg:'hero-3',t:'23:06',p:['노트북을 연다. 화면 가장자리에 물방울이 맺힌다. 안쪽에서부터.','첫 출근까지 스물네 시간. 그 전에 알아내야 한다. 이 봉투를 누가 보냈는지, 봉투 속 차가운 종이 한 장이 무엇인지, 공단은 왜 두 번째 통지서를 열지 말라고 했는지.','봉투 속 글씨와 전화 속 목소리는 같은 말을 하고 있다. 누군가 당신의 자리를 비워 두고, 당신을 기다린다.','“내일 밤 관측동에 출근하는 사람이, 당신이 아닐 수도 있다.”','공단 누리집에는 모든 것이 적혀 있다. 다만 어떤 것은 검게 가려져 있고, 어떤 것은 거꾸로 적혀 있고, 어떤 것은 밝은 곳에서는 보이지 않는다. 그리고 시간은 기다려 주지 않는다. 기록을 하나 찾을 때마다, 헛짚을 때마다, 출근 시각은 다가온다.'],btn:'누리집에 접속한다',final:true}];
const INTER=[
 {t:'검색창',p:['회수 일지를 닫자 노트북 화면 가장자리에 물방울이 맺힌다. 안쪽에서부터.','검색창의 커서가 깜빡인다. 방금 알아낸 번호를 아직 입력하지 않았는데, 자동완성 목록에 이미 한 줄이 떠 있다.','창밖 가로등이 한 번 꺼졌다 켜진다. 휴대전화에 알림이 뜬다. 발신 번호 없음.','“문은 이쪽에서 열어야 해.”','거꾸로 된 화면에서는 글자도 거꾸로일 것이다. 당신은 손거울 하나를 노트북 옆에 세워 둔다.']},
 {t:'두 건',p:['이쪽 누리집으로 돌아오자 휴대전화가 짧게 울린다. 공단 인사과 자동 문자.','“제34기 34-0333 님, 첫 출근 등록이 완료되었습니다. (등록 2건)”','두 건. 당신이 등록한 것은 한 번뿐이다.','이제 안다. 오늘 밤 23시, 관측동 문을 먼저 여는 쪽이 34기가 된다. 표가 당신 손에 있는 한 저쪽 34기는 건너올 수 없다. 그래서 그는 표가 아니라 이름을 노린다. 백야 중에 이름을 부르고, 당신이 대답하면, 표도 자리도 이름도 그의 것이 된다.','그런데 그가 원한 것이 정말 당신의 자리였을까. 밤이 없는 도시에서 이름을 잃어 가는 사람이 원하는 것은.','이 일을 아는 사람이 이쪽에도 있을 것이다. 사진 속에서 늙지 않는 사람. 저쪽 명부에서 자리가 빈 사람.']},
 {t:'등대 빛',p:['등대 빛이 방 창문을 천천히 한 번 쓸고 지나간다. 빛이 지나간 자리의 유리에 잠깐 다른 방이 비친다. 같은 가구, 같은 봉투, 반대쪽에 앉은 같은 얼굴. 그 사람도 시계를 보고 있다. 18분 늦은 시계를.','문자가 온다. 발신 1588-0333.','“길 잃지 마. 그리고 손 내밀지 마.”','반환할 시각과 장소는 알았다. 그런데 어떻게 건네야 하는지는 아직 모른다. 공단은 시민에게 알리지 않은 수칙이 하나 있다고 했다.']}];
const STEPS=[
 {ch:0,t:'두 번째 통지서',c:'공단은 통지서가 두 통 올 수 있다는 걸 이미 알고 있었다. 그리고 늦게 온 쪽에 대해 분명히 경고했다.',
  q:'공단이 늦게 도착한 통지서에 대해 하지 말라고 한 행동은?',a:['개봉','개봉금지','개봉하기','개봉하지마','열기','열어보기','열지마','열지않기','뜯기','뜯지마','봉투개봉'],
  h:['신입님, 공단이 합격자를 발표한 글부터 찾아봐요!','알림마당 › 공지사항 · 제34기 합격자 발표 글이에요. 맨 아래 ※ 문장을 꼭 읽어 봐요.'],
  e:'공지 · 늦게 온 통지서는 개봉하지 말고 공단 사무소로 가져올 것.',m:'이미 늦었다. 같은 봉투가 공단에도 온 적이 있을까?'},
 {ch:0,t:'먼저 온 봉투',c:'공단 정문에도 같은 수신인 앞으로 봉투가 온 적이 있다. 공단은 그날을 기록해 두었다. 그날의 하늘도.',
  q:'그 봉투가 발견된 날짜와, 그날의 안개 등급을 이어 쓰면?',a:['10210'],
  h:['회수된 물건 기록을 모아 둔 게시판이 있어요. 봉투는 "서류"로 분류된대요.','알림마당 › 도래물 회수 일지 · R-2026-083 글이에요. 맨 위 표의 "발생 일시" 칸을 봐요!'],u:[611],
  e:'R-2026-083 · 10월 21일, 0등급 맑음. 채용 공고보다 열하루 먼저 왔고 무게가 매일 늘어난다.',m:'가려져 있던 발신 주소가 드러났다.'},
 {ch:0,t:'뒤집힌 주소',c:'발신 주소의 건물은 이쪽에도 똑같이 있다. 그 건물에는 밤새 꺼지지 않는 자리가 있고, 그 자리에는 번호가 있다.',
  q:'그 자리의 번호는?',a:['0333','15880333','내선0333'],
  h:['발신 주소를 누리집 맨 아래 공단 주소랑 비교해 봐요. 그리고 공단 사람들이 어디에 앉아 있는지도 찾아봐요.','기관소개 › 직원 찾기예요. 밤에 신고를 받는 곳의 내선 번호를 봐요.'],
  e:'직원 찾기 · 야간 상황실 내선 0333. 대표전화도 1588-0333.',m:'0333. 이 번호로 걸려 온 전화가 있다.'},
 {ch:0,t:'4초',c:'공단 대표번호로 4초 동안 연결된 전화가 있었다. 받은 사람은 없었다. 그 전화를 건 물건은 한동안 공단 안에 갇혀 있었다.',
  q:'그 물건이 갇혀 있던 곳은?',a:['b12','보관함b12','b열12','보관동b12','보관동b열12','보관함b열12','b열보관함12'],
  h:['그 물건은 주인 없는 물건을 모아 두는 곳에 있었어요. 물건 목록에서 먼저 찾고, 회수 기록으로 넘어가 봐요.','유실물 조회의 "휴대전화" → 회수 일지 R-2026-101이에요. 보관한 자리의 이름을 봐요.'],u:[614],
  e:'R-2026-101 · 휴대전화는 보관함 B-12에 있다가 11월 24일 03:10에 사라졌다. 통화는 11.22 04:12, 4초.',m:'B열. 그 열에는 따로 정해진 규칙이 있다.'},
 {ch:0,t:'B열의 규칙',c:'B열에 든 물건은 아무 때나 돌려줄 수 없다. 공단은 그 규칙을 누구나 볼 수 있게 공개해 두었다. 다만 메뉴 깊숙한 곳에.',
  q:'주인이 저쪽에 있는 물건을 돌려줄 수 있는 때는?',a:['백야','백야중','4','백야때','백야일때','백야가올때','백야가되면','백야동안','백야가찾아올때','백야뜰때'],
  h:['공단이 미리 공개하는 문서 목록이 있어요. 유실물을 다루는 규정을 찾아봐요!','정보공개 › 사전정보공표 · 유실물 관리 규정 "열람"을 눌러요. 제9조예요.'],u:['d6'],
  e:'유실물 관리 규정 제9조 · 저쪽 물품은 백야 중에만, 처음 발견된 장소에서, 마지막으로 가진 사람이 반환한다.',m:'규정의 가려진 줄이 드러났다. 반환은 누가 해야 하는가.'},
 {ch:0,t:'지워진 수험번호',c:'통지서의 수험번호 칸은 물에 번져 있다. 앞 두 자리는 기수. 뒤 네 자리는 이미 한 번 본 숫자다.',
  q:'통지서의 수험번호는?',a:['340333'],
  h:['열린채용 › 합격자 발표에서 번호가 어떤 모양인지 확인해 봐요.','34-○○○○ 모양이에요. 뒤 네 자리는… 밤새 꺼지지 않는 자리의 번호예요.'],
  e:'34-0333 · 합격자 명단에 있는 번호. 첫 번째 통지서를 받은 사람도 이 번호다.',m:'이 번호는 문을 여는 열쇠이기도 하다.',f:'길'},
 {ch:1,t:'문',c:'수험번호는 이쪽 명단에도, 저쪽 명단에도 있다. 누리집에서 그 번호를 찾아보라. 문이 열리면 모든 것이 반대로 보일 것이다. 저쪽 공단은 누군가를 세고 있다.',
  q:'저쪽 공단 기록에서 출근이 확인되지 않은 34기는 몇 명?',a:['1','1명','한명','하나','한사람','일명','한명뿐','1명뿐'],
  h:['통합검색에 수험번호를 넣어 봐요. 조금 무서울 수도 있어요…','화면이 뒤집히면 맨 위 알림 띠를 멈추고(❚❚) 끝까지 읽어 봐요. 저쪽 글씨가 읽기 어려우면 화면을 캡처해서 좌우로 뒤집어 봐요.'],u:[618],
  e:'저쪽 알림 띠 · 34기 신규 직원 1명 출근 확인 · 1명 미확인. 이쪽 CCTV 속 인물은 34기와 얼굴이 같다.',m:'돌아오지 말고 저쪽 누리집을 더 둘러보자. 저쪽에도 회수 일지가 있다.'},
 {ch:1,t:'열세 번째 표',c:'저쪽 공단도 회수 일지를 쓴다. 저쪽 기록에는 이쪽에서 사라진 것들의 행방이 적혀 있다. 이쪽 일지가 "12매"라고 적은 승차권은 원래 몇 장이었을까.',
  q:'저쪽에서 사라진 열세 번째 승차권은 지금 어디에 있나?',a:n=>has(n,'봉투','통지서'),
  h:['미러 모드 그대로 알림마당 › 도래물 회수 일지를 열어 봐요. 승차권 기록이 "결손"으로 남아 있어요.','역-2026-088의 "후속"이 가리키는 발송 기록, 역-2026-083을 읽어 봐요.'],
  e:'역-2026-088 · 083 · 결손된 7번 승차권은 저쪽 34기가 되찾아 12월 13일 봉투에 넣어 보냈다. 지금 당신 손에 있다.',m:'봉투가 매일 무거워지던 이유.'},
 {ch:1,t:'찢어진 일기',c:'이쪽 여객터미널의 일기장은 반쪽이다. 나머지 반쪽은 저쪽에 있고, 같은 날 반대의 문장이 적힌다. 12월 1일, 이쪽 일기는 "34기가 온다"고 했다.',
  q:'같은 날 저쪽 일기에서, 저쪽 34기는 무엇을 하겠다고 썼나?',a:n=>has(n,'바꾼','바꾸','바꿈','교대','교환'),
  h:['저쪽 회수 일지에서 일기장 반쪽 기록을 찾아봐요.','역-2026-097이에요. 12.01 문장의 마지막 단어를 봐요.'],
  e:'역-2026-097 · 12.01 "나는 가지 않는다. 바꾼다." 12.14 "7번 자리. 그림자는 반대로."',m:'바꾼다. 무엇을, 누구와.'},
 {ch:1,t:'명부의 빈칸',c:'저쪽 공단의 직원 명부는 이쪽과 거의 같다. 거의. 한 자리는 비어 있고, 한 사람은 이쪽에 없다.',
  q:'이쪽 명부에 없는 그 사람의 번호는?',a:['0343','340343','내선0343'],
  h:['미러 모드에서 기관소개 › 직원 찾기를 열어 봐요.','이쪽 명부랑 한 줄씩 비교해 봐요. "신규 직원" 줄이 수상해요.'],
  e:'저쪽 직원 찾기 · 신규 직원(34기) 내선 0343. 저쪽 등대지기 자리는 1991년부터 공석.',m:'0343. 이쪽 백야가 끝나는 시각과 같은 숫자다. 저쪽 34기는 언제 어디로 출근할까.'},
 {ch:1,t:'저쪽의 첫 출근',c:'저쪽 공단도 34기에게 첫 출근을 안내했다. 다만 저쪽의 출근지는 관측동이 아니다.',
  q:'저쪽 34기의 첫 출근 장소는?',a:n=>has(n,'지하도','해령역','b구간','승강장'),
  h:['미러 모드에서 알림마당 › 공지사항 맨 위 긴급 글을 봐요.','"장소:" 줄을 읽어 봐요.'],
  e:'저쪽 공지 · 12월 16일 03:10(저쪽 시각), 구 해령역 지하도 B구간 7번 승강장. 지참물: 승차권 1매.',m:'저쪽 34기에게 필요한 것은 하나다.'},
 {ch:1,t:'낮만 남은 도시',c:'저쪽 34기는 왜 건너오려 할까. 저쪽 공단은 자기네 도시를 날마다 기록한다. 이쪽 공단이 날씨를 적듯이. 그 기록은 저쪽 회수 일지 맨 위에 있다.',
  q:'저쪽 34기가 출근 전에 되찾으려는 것은?',a:n=>has(n,'이름'),
  h:['미러 모드에서 회수 일지 맨 위의 "상시 관측" 기록을 읽어 봐요.','"■ 34기" 항목이에요. 자기 ○○의 첫 글자를 잊었대요….'],
  e:'역-2026-000 · 1991년 11월 저쪽 등대지기가 사라진 뒤 저쪽에는 밤이 오지 않는다. 밤이 없으면 이름을 잊고, 이름을 모두 잊으면 그림자가 된다. 이름을 말해 주면 묻는 쪽의 것이 된다. 저쪽 34기는 이름을 잃어 가고 있다.',m:'“이름 부르면, 대답해 줘.” 전화 속 목소리가 원한 건 대답이 아니었다. 당신의 이름이었다.'},
 {ch:1,t:'막차',c:'저쪽 34기는 7번 승강장에서 무언가를 기다린다. 그런데 그것에 타려면 반드시 지녀야 할 것이 있고, 그것은 지금 저쪽에 없다.',
  q:'저쪽 34기가 이쪽으로 건너오는 데 꼭 필요한 것은?',a:n=>has(n,'승차권','표','티켓','좌석'),
  h:['저쪽 공지의 "지참물"을 봐요.','그리고… 그게 지금 누구 손에 있는지 생각해 봐요.'],
  e:'저쪽 34기는 7번 승차권으로 해령행 막차를 타고 건너와 이쪽 34기와 자리를 바꾸려 한다. 표는 당신에게 있다.',m:'이쪽으로 돌아가자. 이 일을 아는 사람이 이쪽에도 있다.',f:'아'},
 {ch:2,t:'회수 실패',c:'이쪽 회수 일지에는 끝내 데려오지 못한 사람의 기록이 하나 있다. 그 사람은 사진 속에서 매일 조금씩 앞으로 나온다.',
  q:'그 사건의 사건번호는?',a:['r2026105','2026105','105'],
  h:['미러 모드를 끄고, 회수 일지의 처리 상태 꼬리표를 봐요.','"회수 실패" 꼬리표가 붙은 글의 사건번호예요.'],u:[615],
  e:'R-2026-105 · 수변공원 가족사진의 네 번째 인물. 액자는 등대 등실에 보관 중.',m:'인물 신원은 비공개다. 그러나 비공개라고 청구할 수 없는 것은 아니다.'},
 {ch:2,t:'정보공개 청구',c:'공단은 시민이 기록 공개를 청구할 수 있는 창구를 열어 두었다. 사건번호와 청구 항목을 정확히 적으면, 공단은 답해야 한다.',
  q:'청구 결과로 드러난 네 번째 인물은 누구인가?',a:['백로','등대지기백로','백로씨','백로등대지기','등대지기백로씨'],
  h:['정보공개 › 정보공개 청구 아래쪽에 청구서가 있어요. 사건번호는 방금 찾은 거예요!','청구 항목은 "인물 신원"이에요. 결과에 나온 직책을 직원 찾기에서 이름으로 바꿔 봐요.'],
  e:'정보공개 청구 · R-2026-105 네 번째 인물은 1991년 부임한 등대지기 백로. 저쪽 명부의 등대지기 자리는 1991년부터 비어 있다.',m:'백로는 저쪽에서 왔다. 그리고 등대를 떠날 수 없다.'},
 {ch:2,t:'떠날 수 없는 사람',c:'등대지기가 등실을 비우면 빛은 줄어든다. 공단은 얼마나 빨리 줄어드는지 규정으로 정해 두었고, 빛이 지금 어디까지 닿는지도 발표했다.',
  q:'백로가 등대를 떠나면, 소금골이 다시 빛 밖으로 밀려나기까지 몇 시간?',a:['1','1시간','한시간','60','60분','한시간뿐'],
  h:['사전정보공표 · 등대 운영 규정의 "부재" 조항이랑, 등대 반경을 넓혔다는 보도자료를 같이 봐요.','반경은 3.6km → 4.2km로 늘면서 소금골이 처음 들어왔어요. 1시간에 0.6km씩 줄어든다면요?'],u:['d5'],
  e:'등대 운영 규정 제13조 · 보도자료 209 · 백로가 1시간만 자리를 비워도 소금골은 다시 빛 밖이 된다.',m:'그래서 백로는 직접 오지 못한다. 대신 말을 전해 줄 것이다.'},
 {ch:2,t:'등대의 신호',c:'등대지기는 말을 할 수 없다. 대신 빛으로 말한다. 오늘 밤 등대는 같은 무늬를 몇 번이고 되풀이한다. 길게, 짧게, 다시 길게.',
  q:'등대가 되풀이하는 숫자는?',a:['1991','1991년'],
  h:['등대가 지금 어떤 상태인지 알려 주는 곳은 안개 정보 안에 있어요.','실시간 안개 현황 아래 등대 점멸이에요. 긴 빛과 짧은 빛으로 된 숫자 네 개, 모스 부호예요!'],
  e:'등대 점검 신호 · .---- ----. ----. .---- = 1991. 백로가 부임한 해이자 저쪽 등대지기 자리가 빈 해.',m:'등대지기에게 말을 걸 때 이 숫자를 적으면 알아볼 것이다.'},
 {ch:2,t:'등대지기의 답장',c:'등대지기에게 닿는 길은 공단 민원 창구 하나뿐이다. "아는 사람이 조금 달라졌다"고 적어 보내라. 장소는 그가 있는 곳으로, 내용에는 그가 보낸 신호를.',
  q:'답장에 적힌 접수번호의 끝 네 자리는?',a:['0401'],
  h:['민원서비스 › 민원 신청이에요. 유형·장소·내용이 모두 맞아야 등대과로 넘어가요.','유형은 "아는 사람이 조금 달라졌어요", 장소에 "등대", 내용에 등대의 신호 네 자리를 적어 봐요.'],
  e:'민원 답장 · 해안-2026-0401 · 백로는 1991년 저쪽 등대를 버리고 7번 자리에 앉아 건너왔다. 저쪽에 밤이 오지 않는 것은 그 때문이다. "열세 번째 표는 찢지 말고. 그건 돌아올 사람 몫이야. 돌아올 길만 기억해."',m:'저쪽 34기를 그림자로 만들고 있는 건, 이쪽을 지키는 그 등대지기였다.'},
 {ch:2,t:'어긋난 시계',c:'저쪽과 이쪽의 시계는 맞지 않는다. 냉동창고의 시계가, 4초짜리 전화가, 저쪽의 기록이 모두 같은 차이를 말한다.',
  q:'두 시계는 몇 분 어긋나 있나?',a:['18','18분','십팔'],
  h:['R-2026-118의 경과를 보거나, 이쪽 R-2026-101(04:12)과 저쪽 역-2026-101(03:54)을 비교해 봐요.','어느 쪽이 늦은지도 꼭 기억해 둬요. 다음 단서에 필요해요!'],u:['d2'],
  e:'시계 차 18분 · 저쪽이 18분 늦다. (저쪽 03:54 = 이쪽 04:12)',m:'저쪽 공지의 시각은 저쪽 시계 기준이었다.'},
 {ch:2,t:'이쪽 시계로',c:'저쪽 공지는 "03:10 (이쪽 시각)"이라고 했다. 저쪽에게 "이쪽"은 저쪽이다.',
  q:'저쪽 34기가 7번 승강장에 서는 시각을 이쪽 시계로 바꾸면?',a:['0328','328','새벽328','오전328'],
  h:['저쪽 시계가 18분 늦어요. 저쪽이 03:10을 가리킬 때 이쪽은 몇 시일까요?','03:10 + 18분이에요.'],
  e:'저쪽 34기의 출근 · 이쪽 시각 03:28, 구 해령역 지하도 B구간 7번 승강장.',m:'03:28. 이쪽 백야는 03:10에 시작해 03:43에 끝난다.',f:'돌'},
 {ch:3,t:'겹치는 시간',c:'이쪽 백야는 이쪽 시계로 33분. 그런데 저쪽 34기가 승강장에 서는 건 이쪽 백야가 시작되고 한참 뒤다.',
  q:'저쪽 34기가 승강장에 선 뒤, 이쪽 백야가 끝날 때까지 남은 시간은 몇 분?',a:['15','15분','십오'],
  h:['공지사항 긴급 글에 이쪽 백야가 03:10~03:43이라고 나와요.','03:28부터 03:43까지예요.'],
  e:'겹치는 15분 · 03:28~03:43. 표를 돌려줄 수 있는 시간은 이것뿐이다.',m:'시간은 알았다. 이제 무엇을 기억해야 하는지.'},
 {ch:3,t:'아홉 번째 수칙',c:'공단은 시민에게 알리지 않은 수칙이 하나 있다고 했다. 지운 것은 아니다. 보이지 않을 뿐이다.',
  q:'그 수칙은 저쪽 사람에게 물건을 돌려줄 때 어떻게 하라고 하나?',a:n=>has(n,'물')&&has(n,'놓','내려','띄우','올려'),
  h:['수칙을 고친 기록이 사전정보공표 문서 안에 있어요. 그리고 수칙 목록은… 여덟 줄이 아니에요.','안개정보 › 시민 행동수칙 맨 아래예요. 밝은 곳에서는 안 보여요. 화면을 어둡게 하거나, 빈 곳을 드래그해 봐요.'],u:['d3'],
  e:'숨은 9번 수칙 · 손에 직접 쥐여 주지 말고 물 위에 내려놓을 것. 손이 닿으면 자리가 바뀐다.',m:'무엇을, 언제, 어디서, 어떻게. 거의 다 모였다.'},
 {ch:3,t:'세 개의 도장',c:'수첩에 찍힌 세 개의 도장, 그리고 등대지기가 마지막에 덧붙인 말. 돌아오는 사람이 기억해야 할 것은 하나다.',
  q:'돌아오는 사람이 기억해야 할 것은?',a:n=>['돌아올길','돌아올길만','돌아오는길','돌아오는길만','돌아올길만기억해','돌아올길을기억해','돌아갈길'].includes(n),
  h:['도장 세 글자로는 모자라요. 등대지기의 답장(민원 접수 결과)을 다시 읽어 봐요.','"○○○ ○만 기억해." 이 말이에요.'],
  e:'돌아올 길 · 등대지기의 말과 세 도장.',m:'마지막이다. 봉투를 어떻게 할지 정해야 한다.',f:'올'}
];
/* 찾아서 기록하는 단서: 그 단서 차례일 때 누리집의 이 문장(한 줄)을 누르면 수첩에 기록됨. 나머지(암호 · 계산)는 입력.
   p 페이지 · h 주소 # 뒤 · t 찾을 문장 · m 저쪽(미러) 누리집 */
const FIND={0:{p:'notice',h:'post-100',t:'늦게 도착한 쪽은 개봉하지 말고',g:'공단이 늦게 온 통지서에 대해 경고한 문장'},1:{p:'notice',h:'post-611',t:'2026.10.21(수) 아침 업무 시작',g:'먼저 온 봉투가 처음 발견된 때의 기록'},2:{p:'about',h:'staff',t:'야간 신고 접수',g:'뒤집힌 발신 주소가 가리키는 자리 · 밤에 신고를 받는 곳'},
 3:{p:'notice',h:'post-614',t:'유실물과 보관함 B-12 보관',g:'4초 통화가 걸려 온 휴대전화가 보관되어 있던 자리'},4:{p:'info',h:'pre',t:'제9조 (저쪽 물품의 반환)',g:'주인이 저쪽에 있는 물건을 돌려주는 규칙'},6:{p:'*',t:'1명 미확인',m:1,g:'저쪽 공단이 34기의 출근에 대해 알리는 소식'},7:{p:'notice',h:'post-2083',t:'승차권 1매 (7번 좌석',m:1,g:'사라진 열세 번째 승차권이 지금 어디에 있는지'},
 8:{p:'notice',h:'post-2097',t:'나는 가지 않는다. 바꾼다.',m:1,g:'저쪽 34기가 일기에 적은 결심'},9:{p:'about',h:'staff',t:'12월 16일 첫 출근 · 구 해령역 지하도',m:1,g:'이쪽 명부에는 없는 저쪽 사람의 자리'},10:{p:'notice',h:'post-3101',t:'장소: 구 해령역 지하도 B구간 7번 승강장',m:1,g:'저쪽 34기의 첫 출근 장소'},
 11:{p:'notice',h:'post-2000',t:'지난달부터 자기 이름의',m:1,g:'저쪽 34기가 잃어 가고 있는 것'},12:{p:'notice',h:'post-3101',t:'지참물: 승차권 1매',m:1,g:'저쪽 34기가 건너오는 데 꼭 필요한 지참물'},13:{p:'notice',h:'post-615',t:'대상 인물 회수 실패',g:'공단이 회수에 실패한 사건'},14:{p:'about',h:'staff',t:'백로',g:'청구 결과가 가리키는 네 번째 인물의 이름'},
 17:{p:'civil',h:'apply',t:'-0401',g:'등대지기가 보낸 답장의 접수 기록'},21:{p:'fog',h:'rules',t:'물 위에 내려놓으십시오',q:1,g:'목록에 없던 아홉 번째 수칙'}};
HR.CASE_FIND=FIND;
/* 다음 목표 방향(무료): 어느 메뉴부터 보면 되는지만. 어느 글 · 어느 줄인지는 직접 찾음. */
const DIRN=['알림마당 › 공지사항','알림마당 › 도래물 회수 일지','기관소개 › 직원 찾기','민원서비스 › 유실물 조회, 그다음 도래물 회수 일지','정보공개 › 사전정보공표','열린채용 › 합격자 발표',
 '통합검색 (저쪽 누리집으로 가는 길)','저쪽 누리집 › 도래물 회수 일지','저쪽 누리집 › 도래물 회수 일지','저쪽 누리집 › 기관소개 › 직원 찾기','저쪽 누리집 › 공지사항','저쪽 누리집 › 도래물 회수 일지','저쪽 누리집 › 공지사항',
 '이쪽 누리집 › 도래물 회수 일지','정보공개 › 정보공개 청구, 그다음 기관소개 › 직원 찾기','정보공개 › 사전정보공표 · 알림마당 › 보도자료','안개정보 › 실시간 안개 현황','민원서비스 › 민원 신청',
 '이쪽과 저쪽의 도래물 회수 일지를 나란히','수첩에 모은 기록 (계산)','알림마당 › 공지사항의 백야 안내 (계산)','안개정보 › 시민 행동수칙','수첩의 도장 세 개와 등대지기의 답장'];
const dirn=i=>S&&DIRN[i]?DIRN[i]:'';
const N=STEPS.length,TN=2;/* 체험판으로 열어 둘 단서 수 */let NN=TRIAL?TN:N;
/* 코드가 생기기 전에 이미 2장 이후를 하던 사람·엔딩을 본 사람은 그대로 정식판 */
if(TRIAL&&((S&&(S.end||(S.solved||[]).some(k=>k>=TN)))||Object.keys(found()).length)){TRIAL=false;NN=N;ls.set(FULLK,'1')}
HR.caseFull=()=>!TRIAL;
HR.caseUnlock=v=>{const n=String(v||'').toUpperCase().replace(/[^0-9A-Z]/g,'');if(!n||!FULLH.includes(cyrb('hr:'+n)))return false;ls.set(FULLK,'1');TRIAL=false;NN=N;if(S&&!S.end&&S.step>=TN){S.open=true;save()}return true};
const codeForm=(id)=>`<form class="cv-code" id="${id}" novalidate><label for="${id}In">정식판 코드</label><div><input id="${id}In" autocomplete="off" spellcheck="false" placeholder="예: XXX-XXXXX"><button type="submit">정식판 열기</button></div><p class="cv-codemsg" role="status" aria-live="polite"></p></form>`;
const codeBind=(f,ok)=>f&&f.addEventListener('submit',e=>{e.preventDefault();const v=f.querySelector('input').value,m=f.querySelector('.cv-codemsg');if(!v.trim()){m.textContent='코드를 입력해 주세요.';return}
 if(HR.caseUnlock(v)){m.textContent='정식판이 열렸습니다.';f.classList.add('ok');SND.chime();setTimeout(ok,700)}else{m.innerHTML=`<b class="cv-warn">올바르지 않은 코드입니다. 관리자에게 문의해 주세요.</b>${S&&!S.end&&S.step>=TN?'<small class="cv-tend">체험판이 종료되었습니다. 정식판 코드를 입력해야 이어서 플레이할 수 있습니다.</small>':''}`;f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake');SND.wrong()}});
const norm=s=>String(s||'').toLowerCase().normalize('NFC').replace(/[\s\-:.,/·~"'()“”‘’!?]/g,'').replace(/(등급|시간|시|분|월|일|번|에서|에|째)/g,'');
const z=x=>/^\d+$/.test(x)?x.replace(/^0+(?=\d)/,''):x;
const ok=(i,v)=>{const a=STEPS[i].a,n=norm(v);if(typeof a==='function')return a(n);return a.some(x=>z(norm(x))===z(n))};
/* 진엔딩 C: 언제(03:28~03:43)와 어디서(지하도)를 모두 맞혀야 함 */
const okC=v=>{const n=norm(v);const t=(n.match(/\d{3,4}/g)||[]).map(x=>+x);return t.some(x=>x>=328&&x<=343)&&has(n,'지하도','해령역','b구간','승강장')};
const okHow=v=>{const n=norm(v);return has(n,'물')&&has(n,'놓','내려','띄우','올려')};

HR.CASE={STEPS,N,state:()=>S,
 start(m){S={v:VER,n:23,mode:MODES[m]?m:'r',step:0,solved:[],hints:{},miss:{},peek:0,used:0,t0:Date.now(),open:true};save()},
 reset(){S=null;save()},
 reached:i=>!!S&&(!!S.end||S.step>=i),
 unlocked:id=>!!S&&(!!S.end||STEPS.some((s,i)=>S.solved.includes(i)&&(s.u||[]).includes(id)))};
HR.caseLog=()=>{let r=[];try{r=JSON.parse(ls.get(RUNK)||'[]')}catch(x){}const s2=rdj(S2K),s3=rdj(S3K);return {cur:S&&!S.end?{t0:S.t0,mode:S.mode,rows:logRows(S)}:null,cur2:s2&&!s2.end&&s2.lr?{t0:s2.t0,kind:'side',rows:s2.lr}:null,cur3:s3&&!s3.end&&s3.lr?{t0:s3.t0,kind:'y91',rows:s3.lr}:null,runs:r,MODES}};
HR.caseFlag=()=>!SIDEON&&S&&S.end;

/* ---------- 도윤재 팀장의 무전 ---------- */
const SV=k=>!!S&&S.solved.includes(k);
const RAD=[
 ['start',()=>true,['치직— 34기. 회수과 1팀장 도윤재다.','인사과에서 네 번호로 출근 등록이 하나 더 들어왔다길래 무전 켰다.','…그 봉투, 열었지. 됐다. 열었으면 이제 읽어. 공단 누리집에 다 적혀 있다. 우린 적는 게 일이니까.','이 채널은 열어 둔다. 내가 먼저 부른다. 너는 부르지 마.']],
 ['r083',()=>SV(1),['회수 일지까지 찾아냈나.','그 봉투, 우리 정문에도 왔었다. 열하루 먼저. 내가 들고 들어왔지.','매일 무거워진다. 들어 보면 안다. 안에서 뭐가 자라는 것처럼.'],1],
 ['r0333',()=>SV(2),['0333은 야간 상황실이다. 오늘 밤 당직도 거기 있다.','그런데 4초짜리 전화. 그건 상황실에서 건 게 아니다. 상황실은 4초 만에 끊지 않아.'],2],
 ['door',()=>SV(5),['34-0333. 네 번호 맞지.','그 번호가 열쇠라는 거, 나도 처음엔 안 믿었다.','문이 열리거든 오래 있지 마. 거기 글씨는 다 거꾸로다. 오래 읽다 보면 이쪽 글씨가 거꾸로 보이기 시작한다.'],5],
 ['mirror',()=>MIR,['치—지직— …34기? 지금 어디 있나.','무전이 거꾸로 들린다. 내 목소리가 내 목소리 같지 않아.','…아니, 대답하지 마. 내 목소리 같아도. 거기서는 누가 불러도.']],
 ['diary',()=>SV(8),['"바꾼다." 그 일기, 나도 읽었다.','이쪽 반쪽은 우리 1팀이 맡고 있었다. 말투가 꼭 나 같아서 마음에 안 들어.','저쪽에도 나 같은 놈이 있겠지. 그놈도 지금쯤 자기 신입한테 무전 치고 있을 거다.'],8],
 ['name',()=>SV(11),['이제 알겠지. 우리가 왜 이름을 안 묻는지.','오늘 밤은 누가 불러도 이름 대지 마. 엄마 목소리여도. 나한테도.','난 너를 34기라고만 부른다. 그게 내가 해 줄 수 있는 전부다.'],11],
 ['back',()=>SV(12)&&!MIR,['돌아왔나. 화면 바로 보이고?','이 일을 나보다 오래 안 사람이 이쪽에 있다. 33년째 같은 자리에 있는 사람.','난 오늘 밤 근무라 못 간다. 대신 네가 물어봐.'],12],
 ['reply',()=>SV(17),['백로 영감이 답장을 했다고.','…33년 동안 나한테는 한 번도 안 한 얘기다.','영감 말 들었으면 됐다. 돌아올 길. 그거 하나는 잊지 마라.'],17],
 ['b328',()=>SV(19),['03:28. 지하도 B구간.','1팀은 그 시각에 해안도로에 있다. 지하도엔 아무도 없다는 얘기다.','…혼자 갈 생각이면 손전등 챙겨. 거기선 휴대폰 불빛이 물에 안 비친다.'],19],
 ['warn',()=>!TRIAL&&clock()>=WN1-25&&S.wn1!=='on'&&S.wn1!=='done',['전 팀원에게. 전 팀원에게.','03:10 백야 예보 없음. 다시 말한다, 예보 없음.','그런데 바다가 밝아지고 있다.','34기, 실내에 있어. 창밖 보지 말고. 반사띠 두른 놈 말고는 아무한테도 말 걸지 마. 정 안 되면 커튼 쳐.']],
 ['after',()=>S.wn1==='done',['…34기, 살아 있나. 들리면 두 번 두드려.','……됐다. 백야 끝났다.','거리에서 뭘 봤든, 이름만 안 댔으면 된 거다. 물 한 잔 마셔.']],
 ['t3',()=>left()<=180&&SV(12),['출근 세 시간 전.','관측동 문은 22시 50분에 연다. 늦지 마라. 그 문은 먼저 오는 쪽한테 열린다.']],
 ['t1',()=>left()<=60,['한 시간 남았다.','34기, 정하지 못했으면 지금 정해. 안 정하는 것도 정하는 거다.']],
 ['last',()=>S.step>=N,['다 모았나.','마지막은 네가 정한다. 나는 어느 쪽이든 23시에 관측동 앞에 서 있겠다. 손전등 들고.','…그리고 34기. 돌아와라.']]];
/* 한 단서에 오래 머물면 (신입 5분 · 정규 9분, (예전 백야 난이도 없음)) 어디쯤 볼지만 슬쩍 */
const NUDGE=['공단은 합격자한테 할 말을 늘 같은 자리에 적는다. 그 글을 끝까지 읽어.','우린 건너온 물건을 하나도 빠짐없이 적는다. 날짜랑 날씨까지. 그 장부를 찾아.','주소를 거울에 비춰 봐. 그리고 그 건물에서 밤새 불 켜진 자리가 어디인지, 사람 명부에서 찾아.','주인 없는 물건부터 뒤져. 전화기 하나가 거기 있었다.','규정은 공단이 미리 공개해 둔 문서들 안에 있다. 유실물 쪽.','번호 형식은 합격자 명단이랑 같다. 뒤 네 자리는 네가 이미 한 번 본 숫자고.','번호는 열쇠라고 했지. 누리집에서 무언가를 찾을 때 쓰는 곳에 넣어 봐.','저쪽도 장부를 쓴다. 이쪽 장부가 몇 장이라고 적었는지, 저쪽은 뭐라고 적었는지 맞대 봐.','일기장은 둘로 찢겨 있다. 나머지 반쪽은 저쪽 장부 어딘가에.','명부 두 장을 나란히 놔 봐. 한 줄만 다르다.','저쪽도 신입한테 출근 공지를 냈을 거다. 급한 글은 늘 맨 위에 있지.','저쪽은 날씨 대신 다른 걸 매일 적는다. 장부 맨 위.','막차엔 표가 있어야 탄다. 그 표가 지금 누구 손에 있는지 생각해 봐.','이쪽으로 돌아와. 우리 장부에도 실패한 기록이 하나 있다. 꼬리표를 봐.','비공개라고 끝이 아니다. 시민이 청구하는 창구가 있다. 번호는 이미 네 손에 있고.','등대지기가 자리를 비우면 빛이 줄어든다. 얼마나 줄어드는지는 규정에, 지금 어디까지 닿는지는 보도자료에.','그 영감은 말 대신 빛으로 한다. 등대가 지금 어떤지 알려 주는 화면을 오래 봐.','등대지기한테 편지 보내는 길은 민원 창구 하나다. 받는 사람이 알아볼 숫자를 적어.','저쪽 시계는 우리랑 안 맞는다. 같은 일을 두 장부가 몇 시로 적었는지 비교해.','저쪽이 말하는 "이쪽"은 저쪽이다. 시계 차를 더해.','우리 백야가 언제 시작해서 언제 끝나는지는 공지에 있다. 겹치는 데만 남겨.','수칙은 여덟 줄이 아니다. 밝은 데서는 안 보인다는 말, 들어 봤지.','도장 세 개로는 모자란다. 영감이 마지막에 덧붙인 말을 다시 읽어.'];
/* ---------- 수첩 ---------- */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=ms=>{const m=Math.max(1,Math.round(ms/60000));return m<60?`${m}분`:`${Math.floor(m/60)}시간 ${m%60}분`};
const mmss=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
function hud(){
 if(document.body.dataset.page==='play'||!S)return;
 const w=document.createElement('div');w.className='case-hud';w.innerHTML=`<button type="button" class="case-tab" id="caseTab" aria-expanded="false" aria-controls="casePanel"><span class="case-seal" aria-hidden="true">霧</span><span><small>사건 파일 34-0333</small><b id="caseProg"></b></span></button><button type="button" class="case-cfg" id="caseCfg" aria-label="게임 설정" title="게임 설정"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></button><button type="button" class="case-now" id="caseNow" hidden></button>
<section class="case-panel" id="casePanel" role="dialog" aria-label="사건 수첩" hidden><header><div><small id="caseCh"></small><h2>사건 수첩</h2></div><button type="button" class="case-x" id="caseX" aria-label="수첩 닫기">×</button></header><div class="case-bar"><i id="caseBarI"></i></div>
<div class="case-clock" id="caseClock"></div><div class="case-meta"><span class="case-stamps" id="caseStamps"></span><span id="caseHints"></span></div><div class="case-body" id="caseBody"></div>
<footer><a href="play.html">사건 파일 표지</a><button type="button" id="caseSnd" aria-pressed="false"></button><button type="button" id="caseCfg2">설정</button><button type="button" id="caseReset">처음부터 다시</button></footer></section>`;
 document.body.appendChild(w);
 const $p=id=>w.querySelector('#'+id),tab=$p('caseTab'),pan=$p('casePanel'),body=$p('caseBody');
 const rerender=()=>dispatchEvent(new HashChangeEvent('hashchange'));
 const setOpen=o=>{pan.hidden=!o;tab.setAttribute('aria-expanded',o);S.open=o;if(o)S.nb=1;save();setTimeout(()=>HR._now?.(),30);setTimeout(()=>HR._gd?.(),60);if(o){draw();setTimeout(()=>pan.querySelector('input:not(:disabled),.case-next,.case-choice button')?.focus(),30)}};
 tab.addEventListener('click',()=>setOpen(pan.hidden));
 /* 설정 버튼 · 지금 할 일 */
 const cfgB=$p('caseCfg'),nowB=$p('caseNow');const place=()=>{const r=tab.getBoundingClientRect();if(!r.width)return;if(document.documentElement.classList.contains('case-right')&&innerWidth>760){cfgB.style.left=Math.round(r.left-48)+'px'}else cfgB.style.left=Math.round(r.right+8)+'px'};HR._place=place;
 cfgB.addEventListener('click',()=>cfgOpen(cfgB));$p('caseCfg2').addEventListener('click',e=>cfgOpen(e.currentTarget));addEventListener('resize',place);
 nowB.addEventListener('click',()=>{if(S.lock&&lockLeft()>0)return;setOpen(true)});
 const nowDraw=()=>{if(!nowB.isConnected)return;place();const off=ls.get('hr-case-goal')==='off',i=S.step,n=S.solved.length;
  if(off||S.end||ENC||!pan.hidden||document.querySelector('.gd,.case-inter,.hr-intro')){nowB.hidden=true;return}
  let k='지금 할 일',t;const g=(GOALS.find(([e])=>e>=i)||GOALS[GOALS.length-1])[1];
  if(TRIAL&&i>=TN)t='체험판이 끝났습니다. 사건 파일 표지에서 정식판 코드를 넣으면 이어집니다.';
  else if(lockLeft()>0)t=`안개가 짙어졌습니다. ${lockLeft()}초 뒤 다시 답할 수 있습니다.`;
  else if(!S.nb&&!n)t='왼쪽 아래 사건 수첩을 눌러 첫 단서를 확인하세요.';
  else if(S.just!=null)t='단서를 풀었습니다. 수첩에서 "다음 단서"를 누르세요.';
  else if(i>=N){k='마지막';t='수첩에서 무엇을 할지 고르세요.'}
  else{const q=FIND[i]?'찾을 기록 · '+FIND[i].g:String(STEPS[i].q||'').replace(/<[^>]+>/g,'');k=`제${STEPS[i].ch+1}장 목표 · ${g}`;t=`단서 ${i+1} · ${q.length>70?q.slice(0,68)+'…':q}`;if(dirn(i))t+=`\n어디부터 · ${dirn(i)}`}
  const tip=!S.end&&S.just==null&&i<N&&n<2&&S.nb&&!(TRIAL&&i>=TN)&&lockLeft()<=0?'<em>답은 공단 누리집 어딘가에 있습니다. 위쪽 메뉴와 게시판을 둘러보고, 찾으면 '+(HARD()?'그 문장을 직접 누르세요 (도전 · 표시 없음).':'그 문장에 마우스를 올려 ✎ 수첩에 적기를 누르세요.')+'</em>':'';nowB.innerHTML=`<small>${esc(k)}</small>${t.split('\n').map((x,j)=>j?`<span class="now-dir">${esc(x)}</span>`:`<span>${esc(x)}</span>`).join('')}${tip}`;nowB.setAttribute('aria-label',`${k}. ${t} 누르면 사건 수첩이 열립니다.`);nowB.hidden=false};
 /* 머리글에도 사건 수첩 · 게임 설정 (왼쪽 아래를 못 찾을 때) */
 {const u=document.querySelector('.hd .util'),m=document.querySelector('.hd .acts');
  if(u&&!u.querySelector('.case-hdb')){u.insertAdjacentHTML('afterbegin','<button type="button" class="ul case-hdb" data-hd="nb"><i aria-hidden="true">霧</i>사건 수첩</button><button type="button" class="ul case-hdb" data-hd="cfg">게임 설정</button>')}
  if(m&&!m.querySelector('.case-hdm')){m.insertAdjacentHTML('afterbegin','<button type="button" class="mbtn case-hdm" data-hd="nb" aria-label="사건 수첩 열기">霧</button>')}
  document.querySelectorAll('[data-hd]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.hd==='cfg')cfgOpen(b);else setOpen(true)}))}
 HR._now=nowDraw;addEventListener('hashchange',()=>setTimeout(nowDraw,200));setInterval(()=>{if(lockLeft()>0||!nowB.hidden)nowDraw()},2000);addEventListener('hr-cfg',()=>{sdraw?.();nowDraw();HR.caseRedraw?.();setTimeout(()=>HR._place?.(),30)});
 const sb=$p('caseSnd'),sdraw=()=>{sb.textContent=SND.on()?'소리 켜짐':'소리 꺼짐';sb.setAttribute('aria-pressed',SND.on())};sdraw();sb.addEventListener('click',()=>{SND.set(!SND.on());sdraw();if(SND.on()&&ENC)SND.amb(true)});
 $p('caseX').addEventListener('click',()=>{setOpen(false);tab.focus()});
 pan.addEventListener('keydown',e=>{if(e.key==='Escape'){setOpen(false);tab.focus()}});
 $p('caseReset').addEventListener('click',()=>{if(confirm('진행 상황을 지우고 처음부터 다시 할까요?\n사건 파일 표지(타이틀)로 돌아가요. 엔딩 · 도전 과제 기록은 남아요.')){ls.set(KEY,null);ls.set('hr-case-nudge',null);try{sessionStorage.removeItem('hr-mirror')}catch(e){}location.href=location.pathname.replace(/[^/]*$/,'')+'play.html'}});
 const MK='hr-case-memo';const memo=document.createElement('details');memo.className='case-ev case-memo';if(ls.get(MK+'-open')!=='0')memo.open=true;
 memo.innerHTML=`<summary>내 메모</summary><textarea id="caseMemo" rows="5" maxlength="3000" spellcheck="false" aria-label="내 메모" placeholder="숫자, 이름, 의심 가는 것을 적어 두세요. 이 브라우저에만 저장됩니다."></textarea><div class="memo-ft"><span class="memo-st" aria-live="polite"></span><button type="button" class="memo-clr">지우기</button></div>`;
 const ta=memo.querySelector('textarea'),mst=memo.querySelector('.memo-st');ta.value=ls.get(MK)||'';let mt=null;
 const mcount=()=>{mst.textContent=`${ta.value.length} / 3000자`};mcount();
 ta.addEventListener('input',()=>{clearTimeout(mt);mst.textContent='저장 중…';mt=setTimeout(()=>{ls.set(MK,ta.value||null);mst.textContent=`저장됨 · ${ta.value.length} / 3000자`},350)});
 ta.addEventListener('keydown',e=>e.stopPropagation());
 memo.querySelector('.memo-clr').onclick=()=>{if(!ta.value||!confirm('메모를 모두 지울까요?'))return;ta.value='';ls.set(MK,null);mcount();ta.focus()};
 memo.addEventListener('toggle',()=>ls.set(MK+'-open',memo.open?null:'0'));
 let tick=null;
 function solveIt(i){SND.stamp();setTimeout(()=>SND.chime(),180);if(i===16&&!S.hints[16])achieve('morse');if(!S.solved.includes(i)){S.solved.push(i);if(spend(COST.solve))return}S.just=i;S.streak=0;save();draw();rerender();setTimeout(()=>HR.caseRadio?.(),2500);setTimeout(()=>HR._gd?.(),80);body.querySelector('.case-next')?.focus()}
 /* 찾기 단서: 지금 차례인 단서의 문장 한 줄을 눌러 기록 */
 function clueScan(){if(!S.end||true)S.solved.forEach(k=>{const g=FIND[k];if(g&&!g.q&&(g.p==='*'||document.body.dataset.page===g.p)&&(!g.h||location.hash.slice(1)===g.h)&&(!!g.m===document.documentElement.classList.contains('mirror')))clueGot(g.t,FIND[S.step]&&!S.solved.includes(S.step)?FIND[S.step].t:'')});const i=S.step,f=FIND[i];const cur=document.querySelector('.clue-t:not(.clue-got)');
  const want=!!f&&!S.end&&!(TRIAL&&i>=TN)&&!S.solved.includes(i)&&S.just!==i&&(f.p==='*'||document.body.dataset.page===f.p)&&(!f.h||location.hash.slice(1)===f.h)&&(!!f.m===document.documentElement.classList.contains('mirror'));
  if(!want){if(cur)clueClear();return}if(cur&&cur.dataset.i==String(i)&&cur.isConnected)return;
  const nm=clueMark(f.t,f.q,i,sp=>{if(S.step!==i||S.solved.includes(i))return false;S.qt=S.qt||{};S.qt[i]=clueQuote(sp);toast('수첩에 기록했습니다 · '+STEPS[i].t);srSay('수첩에 기록했습니다. '+STEPS[i].t);SND.pen?.();solveIt(i);setOpen(true);return true});if(nm&&(S.hints[i]||0)>=3)document.querySelectorAll('.clue-t:not(.clue-got)').forEach(x=>x.classList.add('clue-glow'))}
 let csT=null;new MutationObserver(()=>{clearTimeout(csT);csT=setTimeout(clueScan,200)}).observe(document.body,{childList:true,subtree:true});addEventListener('hashchange',()=>setTimeout(clueScan,250));setTimeout(clueScan,600);HR._clue=clueScan;
 const lockLeft=()=>Math.max(0,Math.ceil(((S.lock||0)-Date.now())/1000));
 const spend=spendT;
 function draw(){
  clearInterval(tick);
  const n=S.solved.length,i=S.step;
  $p('caseProg').textContent=S.end?'사건 종결':TRIAL&&i>=TN?'체험판 끝':`단서 ${Math.min(n,NN)} / ${NN}`;$p('caseBarI').style.width=Math.min(1,n/NN)*100+'%';
  $p('caseCh').textContent=S.end?'사건 파일 34-0333 · 종결':TRIAL&&i>=TN?'사건 파일 34-0333 · 체험판':i>=N?'사건 파일 34-0333 · 마지막 선택':`제${STEPS[i].ch+1}장 · ${CH[STEPS[i].ch]}`;
  const got=STEPS.filter((s,k)=>s.f&&S.solved.includes(k)).map(s=>s.f);
  $p('caseStamps').innerHTML='<span>도장</span>'+['길','아','돌'].map(c=>`<i class="${got.includes(c)?'on':''}">${got.includes(c)?c:''}</i>`).join('');
  $p('caseHints').textContent=`${MD().name} · 물때 ${Math.max(0,MD().hints-(S.used||0))} / ${MD().hints}`;
  const L=left();const ck=$p('caseClock');ck.className='case-clock'+(L<180?' hot':L<480?' warm':'');ck.innerHTML=S.end?'':`<b>${hhmm(clock())}</b><span>첫 출근까지 ${lefts()}</span>`;
  tab.querySelector('small').textContent=S.end?'사건 파일 34-0333':NOLEFT()?'수사 중':`출근까지 ${lefts()}`;
  let h=S.end?'':`<details class="case-goal"${n<2?' open':''}><summary>수사 목표</summary><ol>${(TRIAL?GOALS.slice(0,1):GOALS).map(([k,t])=>`<li class="${S.solved.includes(k)?'ok':''}">${t}</li>`).join('')}${TRIAL?'<li>체험판은 단서 2개까지입니다. 그다음은 정식판 코드가 필요합니다.</li>':'<li>첫 출근(12월 15일 23:00) 전에 무엇을 할지 정한다. 시간이 다 되면 더는 고를 수 없다.</li>'}</ol></details>`;
  if(S.end){const E=ENDS[S.end];
   h=`<div class="case-card done"><p class="case-k">사건 종결 · ${E[0]}</p><h3>${E[1]}</h3><p>모든 회수 일지와 문서의 가림이 풀렸습니다. 누리집 몇 군데가 엔딩에 따라 달라졌습니다.</p><a class="case-go" href="play.html#ending-${S.end}">엔딩 다시 보기</a></div>`}
  else if(TRIAL&&i>=TN){h+=`<div class="case-card done"><p class="case-k">체험판 끝 · 단서 ${TN} / ${N}</p><h3>봉투는 매일 무거워진다</h3><p>여기까지가 체험판입니다. 정식판 코드를 넣으면 지금 진행 그대로 다음 단서로 이어집니다.</p><a class="case-go" href="play.html#ending-t">마무리 보기 · 정식판 코드 입력</a></div>`}
  else if(i>=N){h+=`<div class="case-card"><p class="case-k">마지막 선택</p><h3>봉투를 어떻게 할까</h3><p>${hhmm(clock())}. 첫 출근까지 ${lefts()}. 봉투 속에는 통지서, 7번 승차권, 그리고 아직 읽지 않은 마지막 장이 있다.</p>
<div class="case-choice"><button type="button" data-end="a">봉투를 등대에 맡긴다<small>등대지기의 말대로, 통째로 등실에</small></button><button type="button" data-end="b">마지막 장을 읽는다<small>저쪽이 남긴 말을 끝까지</small></button>
<form class="case-q case-c" novalidate><label for="caseC">열세 번째 표를 직접 돌려준다. <small>언제, 어디서, 어떻게?</small></label><input id="caseC" class="c1" autocomplete="off" spellcheck="false" placeholder="이쪽 시각과 장소"><div><input id="caseC2" autocomplete="off" spellcheck="false" placeholder="건네는 방법" aria-label="건네는 방법"><button type="submit">간다</button></div><p class="case-msg" id="caseCMsg" role="status" aria-live="polite"></p></form></div></div>`}
  else{const s=STEPS[i],hn=S.hints[i]||0,just=S.just===i,ms=S.miss[i]||0,canPeek=MD().peek>0&&hn>=2&&ms>=MD().peek,first=!just&&(!i||STEPS[i-1].ch!==s.ch);
   h+=`<div class="case-card${just?' solved':''}">${first?`<p class="case-chap">제${s.ch+1}장 · ${CH[s.ch]}</p>`:''}<p class="case-k">단서 ${i+1}</p><h3>${s.t}</h3><p>${esc(s.c)}</p>
${just?`<p class="case-stamp" role="status">${S.qt&&S.qt[i]?'기록':'확인'}</p>${S.qt&&S.qt[i]?`<blockquote class="case-qb"><q>${esc(S.qt[i].t)}</q><small>출처 · ${esc(S.qt[i].s)}</small></blockquote>`:''}<p class="case-after">${esc(s.m)}</p>${s.f&&s.ch<3?`<p class="case-chend">제${s.ch+1}장 끝 · 도장 「${s.f}」를 얻었습니다.</p>`:''}<button type="button" class="case-next">${TRIAL&&i+1>=TN?'체험판 마무리 →':i+1>=N?'마지막 선택 →':'다음 단서 →'}</button>`:`${FIND[i]?`<div class="case-find"><p class="case-ask"><small>찾을 기록</small>${esc(FIND[i].g||s.q)}</p>${dirn(i)?`<p class="case-dir"><small>어디부터</small>${esc(dirn(i))}</p>`:''}<p class="case-fh">누리집을 둘러보다 이 기록을 찾으면, ${HARD()?'그 문장을 직접 누르세요 (도전 · 마우스를 올려도 표시 없음).':'그 문장에 마우스를 올려 <b>✎ 수첩에 적기</b>를 누르세요.'} 맞는 기록이면 다음 이야기가 열립니다. 틀린 곳을 눌러도 아무 일도 생기지 않습니다.</p></div>`:`${dirn(i)?`<p class="case-dir"><small>어디부터</small>${esc(dirn(i))}</p>`:''}<form class="case-q" novalidate><label for="caseIn"><small class="case-code">암호</small>${esc(s.q)}</label><div><input id="caseIn" autocomplete="off" spellcheck="false" placeholder="답 입력"><button type="submit">확인</button></div><p class="case-msg" id="caseMsg" role="status" aria-live="polite"></p></form>`}
<div class="case-hints">${(GMIR()&&MHINT[i]?MHINT[i]:s.h).slice(0,hn).map((t,k)=>GSAY(k?(HFACE[i+'.'+k]||'think'):(HFACE[i+'.0']||'base'),`<p><b>힌트 ${k+1}</b> ${fmtH(t)}</p>`)).join('')}${hn<2&&(S.used||0)<MD().hints?`<button type="button" class="case-hint">힌트 ${hn+1} 보기 <small>(물때 1 · ${COST.hint[S.mode||'r']}분)</small></button>`:''}${hn<2&&(S.used||0)>=MD().hints?GSAY('sad',`<p class="case-none">${GMIR()?fmtH('물때? 다 썼잖아. [[이제 네가 직접 찾아.]] ^^나는 보고만 있을게^^.'):MD().hints?'물때를 다 써 버렸어요… 이제부터는 신입님이 직접 찾아야 해요. 저도 옆에서 응원할게요.':'이 난이도에는 힌트가 없어요.'}</p>`):''}${FIND[i]?(hn>=3?GSAY('glow',GMIR()?`<p><b>비추기</b> ${fmtH('비춰 줄게. 그 줄. [[빛나는 줄만 봐.]] 다른 줄은 ~~보지 마~~ 너를 보고 있으니까.')}</p>`:'<p><b>비추기</b> 제가 그 줄을 비춰 둘게요! 맞는 글을 열면 찾을 줄이 반짝반짝 빛나요.</p>'):hn>=2&&(S.used||0)<MD().hints?`<button type="button" class="case-glow">${GHOST(GMIR()?'other':'glow',22)} 그 줄 비추기 <small>(물때 1 · 마지막 도움)</small></button>`:''):hn>=3?`<p><b>정답</b> ${esc(typeof s.a==='function'?s.e.split(' · ')[0]:s.a[0]==='340333'?'34-0333':s.a[0])}</p>`:canPeek?'<button type="button" class="case-peek">기록 조회 (정답 보기)</button>':MD().peek&&hn>=2?`<p class="case-none">정답 보기는 이 단서에서 ${MD().peek}번 틀린 뒤에 열립니다. (${ms}/${MD().peek})</p>`:''}</div>`}</div>`}
  const RL=(S.rad||[]).filter(r=>r.l);if(RL.length){h+=`<details class="case-ev case-rd"${S.rnew?' open':''}><summary>무전 기록 ${RL.length}${S.rnew?` <em>새 무전 ${S.rnew}</em>`:''}</summary><ol class="rd-log">${RL.slice().reverse().map(r=>`<li><b>${hhmm(r.t)} · 도윤재</b>${r.l.map(esc).join('<br>')}</li>`).join('')}</ol></details>`;if(S.rnew&&!pan.hidden){S.rnew=0;save();setTimeout(()=>HR._radioBadge?.(),0)}}
  if((n||S.wnClue)&&(true))h+=`<details class="case-ev"${S.end?' open':''}><summary>모은 증거 ${n+(S.wnClue?1:0)}개</summary><ol>${S.solved.slice().sort((a,b)=>a-b).map(k=>`<li><b>${k+1}. ${STEPS[k].t}</b>${S.qt&&S.qt[k]?`<q class="case-qt">${esc(S.qt[k].t)}</q><small class="case-src">출처 · ${esc(S.qt[k].s)}</small>`:esc(STEPS[k].e)}</li>`).join('')}${S.wnClue?'<li><b>백야의 그림자</b>저쪽 34기는 손을 내밀 것이다. 잡으면 안 된다. 그의 그림자는 반대로 선다.</li>':''}</ol></details>`;
  if(!TRIAL)h+=anBox();
  if(ENC)h=`<p class="case-wnnote">예보에 없던 백야 중 · 그림자 대부분은 당신을 피합니다. 피하지 않는 하나가 있습니다.</p>`+h;
  const mf=memo.contains(document.activeElement)?[ta.selectionStart,ta.selectionEnd,ta.scrollTop]:null;
  body.innerHTML=h;
  {const g=body.querySelector('.case-goal');g?g.after(memo):body.prepend(memo);if(mf){ta.focus({preventScroll:true});ta.setSelectionRange(mf[0],mf[1]);ta.scrollTop=mf[2]}}
  const f=body.querySelector('.case-q');
  const applyLock=()=>{if(!f)return;const L=lockLeft(),inp=f.querySelector('input'),btn=f.querySelector('button'),msg=f.querySelector('.case-msg');
   if(L>0){inp.disabled=btn.disabled=true;f.classList.add('fog');msg.textContent=`안개가 짙어졌습니다. ${mmss(L)} 뒤에 다시 시도할 수 있습니다.`}
   else{if(inp.disabled){inp.disabled=btn.disabled=false;f.classList.remove('fog');msg.textContent='안개가 걷혔습니다.';inp.focus()}clearInterval(tick)}};
  if(f&&lockLeft()>0){applyLock();tick=setInterval(applyLock,1000)}
  const wrong=(msg,k)=>{SND.wrong();if(spend(COST.wrong[S.mode||'r']))return;S.streak=(S.streak||0)+1;if(k!=null)S.miss[k]=(S.miss[k]||0)+1;S.wrong=(S.wrong||0)+1;
   if(S.streak>=3){SND.fog();S.lv=(S.lv||0)+1;S.lock=Date.now()+Math.min(MD().lock*S.lv,MD().max)*1000;S.streak=0;save();draw();return}
   const W=['기록과 맞지 않습니다.','다른 기록을 다시 확인해 보세요.','그 답은 이쪽 기록에 없습니다.'];msg.textContent=`${W[S.wrong%3]} 연속 오답 ${S.streak}/3`;save();f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake');if(k!=null&&MD().peek&&S.miss[k]===MD().peek&&(S.hints[k]||0)>=2)draw()};
  if(f&&!f.classList.contains('case-c'))f.addEventListener('submit',e=>{e.preventDefault();if(lockLeft()>0)return;const v=body.querySelector('#caseIn').value,msg=body.querySelector('#caseMsg');
   if(!v.trim()){msg.textContent='답을 입력해 주세요.';return}
   if(ok(i,v))solveIt(i);else wrong(msg,i)});
  const fc=body.querySelector('.case-c');
  if(fc)fc.addEventListener('submit',e=>{e.preventDefault();if(lockLeft()>0)return;const v=body.querySelector('#caseC').value,msg=body.querySelector('#caseCMsg');if(!v.trim()){msg.textContent='언제, 어디서인지 적어 주세요.';return}
   if(okC(v)&&okHow(body.querySelector('#caseC2').value)){S.climax=1;save();location.href='play.html#climax'}else wrong(msg,null)});
  body.querySelector('.case-hint')?.addEventListener('click',()=>{if((S.used||0)>=MD().hints)return;SND.hint();S.hints[i]=(S.hints[i]||0)+1;S.used=(S.used||0)+1;if(spend(COST.hint[S.mode||'r']))return;save();draw()});
  body.querySelector('.case-glow')?.addEventListener('click',()=>{if((S.used||0)>=MD().hints)return;SND.hint();S.hints[i]=3;S.used=(S.used||0)+1;if(spend(COST.hint[S.mode||'r']))return;save();draw();HR._clue?.();setTimeout(()=>document.querySelectorAll('.clue-t:not(.clue-got)').forEach(x=>x.classList.add('clue-glow')),300)});
  body.querySelector('.case-peek')?.addEventListener('click',()=>{if(!confirm('정답을 볼까요? 엔딩 기록에 "정답 보기"가 남습니다.'))return;S.hints[i]=3;S.peek=(S.peek||0)+1;save();draw()});
  body.querySelector('.case-next')?.addEventListener('click',()=>{setTimeout(()=>HR._gd?.(),80);const s0=STEPS[i];S.just=null;let nx=i+1;while(nx<N&&S.solved.includes(nx))nx++;S.step=nx;save();if(TRIAL&&nx>=TN){S.step=TN;S.tt=S.tt||Date.now();save();location.href='play.html#ending-t';return}draw();if(s0&&s0.f&&s0.ch<3)inter(s0.ch);else setTimeout(()=>body.querySelector('input,.case-choice button')?.focus(),20)});
  body.querySelectorAll('[data-end]').forEach(b=>b.addEventListener('click',()=>{S.end=b.dataset.end;mark(S.end);S.t1=Date.now();save();location.href='play.html#ending-'+S.end}));
 }
 /* 추리 보드: 장이 끝날 때, 그 장에서 알아낸 일을 일어난 순서대로 놓음 (카드에는 날짜 없음 · 맞히면 날짜 도장) */
 const BOARD=[
  [['먼저 온 봉투가 공단 정문 우편함에 도착한다','10월 21일'],['제34기 신입 공개채용 공고가 올라온다','11월 1일'],['보관함 B-12의 휴대전화로 4초짜리 통화가 걸려 온다','11월 22일 04:12'],['휴대전화가 보관함 B-12에서 사라진다','11월 24일 03:10'],['두 번째 통지서가 당신 집 문틈에 끼워진다','12월 14일 밤']],
  [['저쪽 등대지기가 사라지고, 저쪽에 밤이 오지 않게 된다','1991년 11월'],['저쪽 34기가 일기에 “나는 가지 않는다. 바꾼다.”라고 쓴다','12월 1일'],['저쪽 34기가 되찾은 7번 승차권을 봉투에 넣어 보낸다','12월 13일'],['저쪽 34기가 일기에 “7번 자리. 그림자는 반대로.”라고 쓴다','12월 14일'],['저쪽 34기가 7번 승강장으로 첫 출근한다','12월 16일 03:10 (저쪽 시계)']],
  [['예보에 없던 백야가 찾아와 그림자들이 거리로 나온다','12월 15일 03:10'],['당신의 첫 출근 시각이 된다','12월 15일 23:00'],['이쪽에 예보된 백야가 시작된다','12월 16일 03:10'],['저쪽 34기가 7번 승강장에 선다','12월 16일 03:28 (저쪽 03:10)'],['백야가 끝나고 두 바다가 다시 갈라진다','12월 16일 03:43']]];
 function board(k,o,done){const B=BOARD[k];if(!B){done();return}S.bd=S.bd||{};if(S.bd[k]&&S.bd[k].r){done();return}
  let ord=B.map((_,i)=>i);do{ord.sort(()=>Math.random()-.5)}while(ord.every((v,i)=>v===i));
  const ev=STEPS.map((s,i)=>[s,i]).filter(([s,i])=>s.ch===k&&S.solved.includes(i));
  o.classList.add('bd');o.setAttribute('aria-label',`제${k+1}장 정리 · 추리 보드`);
  o.innerHTML=`<div class="bd-in"><p class="ci-k">제${k+1}장 끝 · 추리 보드</p><h2 class="bd-t">일어난 순서대로 놓으세요</h2><p class="bd-h">이 장에서 알아낸 일 다섯 가지입니다. 카드를 끌어서 옮기거나, ↑ ↓ 버튼(또는 카드에서 Alt + 방향키)으로 옮기세요. 날짜는 모은 기록에 있습니다.</p>
<div class="bd-wrap"><ol class="bd-list" aria-label="사건 카드 (위가 먼저)"></ol><details class="bd-ev"><summary>모은 기록 보기 (${ev.length})</summary><ul>${ev.map(([s,i])=>`<li><b>${i+1}. ${s.t}</b>${esc(s.e)}</li>`).join('')}</ul></details></div>
<p class="bd-msg" role="status" aria-live="polite"></p><div class="bd-acts"><button type="button" class="bd-ok">순서 확인</button><button type="button" class="bd-skip">건너뛰고 막간으로</button></div></div>`;
  const L=o.querySelector('.bd-list'),msg=o.querySelector('.bd-msg');
  const draw=(focusIdx)=>{L.innerHTML=ord.map((c,pos)=>`<li class="bd-c" data-c="${c}" tabindex="0" aria-label="${pos+1}번째: ${esc(B[c][0].replace(/[“”]/g,''))}"><span class="bd-n" aria-hidden="true">${pos+1}</span><span class="bd-x">${esc(B[c][0])}</span><em class="bd-d" aria-hidden="true">${esc(B[c][1])}</em><span class="bd-mv"><button type="button" class="bd-up" aria-label="위로" ${pos?'':'disabled'}>↑</button><button type="button" class="bd-dn" aria-label="아래로" ${pos<ord.length-1?'':'disabled'}>↓</button></span></li>`).join('');if(focusIdx!=null)L.children[focusIdx]?.focus()};
  const mv=(pos,d)=>{const t=pos+d;if(t<0||t>=ord.length)return;[ord[pos],ord[t]]=[ord[t],ord[pos]];draw(t);SND.click?.();o.querySelectorAll('.bd-c').forEach(x=>x.classList.remove('ok','no'));msg.textContent=''};
  draw();
  L.addEventListener('click',e=>{const b=e.target.closest('.bd-up,.bd-dn');if(!b)return;const pos=[...L.children].indexOf(b.closest('.bd-c'));mv(pos,b.classList.contains('bd-up')?-1:1)});
  L.addEventListener('keydown',e=>{const c=e.target.closest('.bd-c');if(!c||!e.altKey||!/Arrow(Up|Down)/.test(e.key))return;e.preventDefault();mv([...L.children].indexOf(c),e.key==='ArrowUp'?-1:1)});
  /* 끌어서 옮기기 */
  let drag=null;
  L.addEventListener('pointerdown',e=>{const c=e.target.closest('.bd-c');if(!c||e.target.closest('button')||e.button!==0)return;drag=c;c.classList.add('drag');c.setPointerCapture(e.pointerId);e.preventDefault()});
  L.addEventListener('pointermove',e=>{if(!drag)return;const sib=[...L.children].filter(x=>x!==drag);const nx=sib.find(x=>{const r=x.getBoundingClientRect();return e.clientY<r.top+r.height/2});L.insertBefore(drag,nx||null)});
  const drop=()=>{if(!drag)return;drag.classList.remove('drag');const c=+drag.dataset.c;drag=null;ord=[...L.children].map(x=>+x.dataset.c);draw(ord.indexOf(c));o.querySelectorAll('.bd-c').forEach(x=>x.classList.remove('ok','no'));msg.textContent=''};
  L.addEventListener('pointerup',drop);L.addEventListener('pointercancel',drop);
  const fin=(r)=>{S.bd[k]=Object.assign(S.bd[k]||{tries:0},{r});save();done()};
  o.querySelector('.bd-ok').addEventListener('click',()=>{S.bd[k]=Object.assign(S.bd[k]||{},{tries:((S.bd[k]||{}).tries||0)+1});save();const right=ord.filter((c,i)=>c===i).length;
   if(right===ord.length){if([0,1,2].every(j=>j===k?S.bd[k].tries===1:(S.bd[j]&&S.bd[j].r==='ok'&&S.bd[j].first)))achieve('board');S.bd[k].first=S.bd[k].tries===1;SND.stamp();setTimeout(()=>SND.chime(),180);o.classList.add('solved');o.querySelectorAll('.bd-c').forEach(x=>x.classList.add('ok'));msg.textContent='기록이 맞물린다. 카드마다 날짜 도장이 찍혔다.';srSay('순서가 맞았습니다. '+B.map(x=>x[1]+', '+x[0]).join('. '));
    const a=o.querySelector('.bd-acts');a.innerHTML=`<button type="button" class="bd-next">막간으로 →</button>`;a.querySelector('.bd-next').focus();a.querySelector('.bd-next').addEventListener('click',()=>fin('ok'))}
   else{SND.wrong();msg.textContent=`다섯 장 중 ${right}장이 제자리에 있다. 기록의 날짜를 다시 맞춰 보자.`;L.classList.remove('shake');void L.offsetWidth;L.classList.add('shake')}});
  o.querySelector('.bd-skip').addEventListener('click',()=>fin('skip'));
  setTimeout(()=>L.querySelector('.bd-c')?.focus(),50)}
 const MHINT={"7": ["여기선 내가 안내해. 미러 모드 그대로 알림마당 › 도래물 회수 일지를 열어. 승차권 기록이 \"결손\"으로 남아 있어. [[결손. 결손. 빠진 건 너야.]]", "역-2026-088의 \"후속\"이 가리키는 발송 기록, 역-2026-083을 읽어. ~~읽지 마~~ 읽어."], "8": ["저쪽 회수 일지에서 일기장 반쪽 기록을 찾아. 나머지 반쪽은 ^^네 쪽에 있잖아^^.", "역-2026-097. 12.01 문장의 마지막 단어. [[마지막 단어 마지막 단어 마지막]]"], "9": ["미러 모드에서 기관소개 › 직원 찾기를 열어. 거기 ~~내~~ 네 자리가 있어.", "이쪽 명부랑 한 줄씩 비교해. \"신규 직원\" 줄. 한 명이 비어. [[누구게?]]"], "10": ["미러 모드에서 알림마당 › 공지사항 맨 위 긴급 글. ^^급해. 급해. 급해.^^", "\"장소:\" 줄을 읽어. 너도 거기로 가게 될 거야. ~~농담이야~~"], "11": ["미러 모드에서 회수 일지 맨 위의 \"상시 관측\" 기록을 읽어. 여긴 밤이 안 와. 그래서 난 잠을 안 자.", "\"■ 34기\" 항목. 자기 ○○의 첫 글자를 잊었대. [[신입님 이름 첫 글자 뭐였지?]] ~~대답하지 마~~"], "12": ["저쪽 공지의 \"지참물\". 들고 와. 꼭.", "그리고… 그게 지금 누구 손에 있는지 생각해 봐. ^^손 내밀어 봐^^. ~~아니야, 내밀지 마~~"]};
 const HFACE={'6.0':'scared','15.1':'think','16.1':'surprise','19.0':'think','21.0':'surprise','21.1':'think','22.0':'think'};
 const GLINE=[['proud','1장 끝! 두 번째 통지서가 어디서 왔는지 알아냈어요. 신입님, 정말 잘하고 있어요. 다음은 저쪽 공단이래요… 저도 따라갈게요.'],
  ['scared','2장도 끝났어요. 이름을 부른다니… 저 지금 조금 떨고 있어요. 그래도 신입님 옆에 꼭 붙어 있을게요.'],
  ['worry','이제 마지막 장이에요. 첫 출근까지 얼마 안 남았어요. 대답하지 말고, 손 내밀지 말고… 우리 같이 끝까지 가요.']];
 function inter(k){SND.thud();const I=INTER[k];const o=document.createElement('div');o.className='case-inter';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',I.t);
  w.appendChild(o);board(k,o,()=>{o.classList.remove('bd','solved');o.setAttribute('aria-label',I.t);
  o.innerHTML=`<div class="ci-in"><p class="ci-k">제${k+1}장 끝 · 막간 · 첫 출근까지 ${lefts()}</p><p class="ci-t">${hhmm(clock())} · ${I.t}</p>${I.p.map(x=>x.startsWith('“')?`<q>${esc(x)}</q>`:`<p>${esc(x)}</p>`).join('')}${GSAY(GLINE[k][0],`<p>${esc(GLINE[k][1])}</p>`).replace('gh-say','gh-say ci-gh')}<button type="button" class="ci-go">제${k+2}장 · ${CH[k+1]} →</button></div>`;
  const b=o.querySelector('.ci-go');b.focus();const close=()=>{o.remove();body.querySelector('input')?.focus()};b.addEventListener('click',close);o.addEventListener('keydown',e=>{if(e.key==='Escape'&&!o.classList.contains('bd'))close()})})}
 const rsay=t=>{if(!SND.on()||!('speechSynthesis' in window)||/^\(/.test(t))return;try{const u=new SpeechSynthesisUtterance(t.replace(/^치[—지직\s]*—\s*/,''));u.lang='ko-KR';u.pitch=.55;u.rate=1.02;speechSynthesis.speak(u)}catch(e){}};
 const badge=()=>{let d=tab.querySelector('.rd-dot');if(S.rnew&&!d){d=document.createElement('i');d.className='rd-dot';d.setAttribute('aria-label','새 무전');tab.appendChild(d)}else if(!S.rnew&&d)d.remove()};
 function rdPop(lines){document.querySelector('.rd-pop')?.remove();const d=document.createElement('div');d.className='rd-pop';d.setAttribute('role','status');d.setAttribute('aria-live','polite');
  d.innerHTML=`<div class="rd-h"><i class="rd-led" aria-hidden="true"></i><b>무전 · 회수과 1팀장 도윤재</b><button type="button" class="rd-x" aria-label="무전 닫기">×</button></div><div class="rd-b"></div><button type="button" class="rd-open">수첩에서 보기</button>`;
  w.appendChild(d);SND.radio();let k=0;const b=d.querySelector('.rd-b');
  const next=()=>{if(!d.isConnected)return;if(k>=lines.length){d.classList.add('done');d._t=setTimeout(()=>d.remove(),9000);return}const p=document.createElement('p');p.textContent=lines[k];b.appendChild(p);rsay(lines[k]);k++;setTimeout(next,Math.max(1500,lines[k-1].length*75))};
  setTimeout(next,600);d.querySelector('.rd-x').onclick=()=>d.remove();d.querySelector('.rd-open').onclick=()=>{d.remove();setOpen(true);tab.blur()};
  d.addEventListener('mouseenter',()=>clearTimeout(d._t));d.addEventListener('focusin',()=>clearTimeout(d._t))}
 function radio(){if(!S||S.end||ENC||document.visibilityState!=='visible'||document.querySelector('.case-inter,.hr-intro'))return;S.rad=S.rad||[];const got=new Set(S.rad.map(r=>r.id));let pick=null,dirty=false;
  for(const r of RAD){if(got.has(r[0]))continue;if(TRIAL&&r[0]!=='start')continue;if(!r[1]())continue;if(r[3]!=null&&S.solved.some(j=>j>r[3]+2)){S.rad.push({id:r[0],skip:1});dirty=true;continue}pick=r;break}
  const i=S.step;if(!pick&&!TRIAL&&i<N&&S.sk&&S.sk.i===i&&S.sk.m>=(S.mode==='n'?5:9)&&!got.has('n'+i)&&!S.solved.includes(i))pick=['n'+i,null,['…34기, 막혔나.',NUDGE[i]]];
  if(!pick||(pick[0]!=='warn'&&Date.now()-(S.rlast||0)<70000)){if(dirty)save();return}
  S.rad.push({id:pick[0],t:clock(),l:pick[2]});S.rlast=Date.now();S.rnew=(S.rnew||0)+1;save();badge();rdPop(pick[2]);if(!pan.hidden)draw()}
 HR.caseRadio=radio;HR._radioBadge=badge;
 /* ---------- 첫 단서 길잡이 ---------- */
 const GOFF=()=>ls.get('hr-guide')==='off';let gdEl=null,gdRing=null,gdRaf=0,gdTarget=null;
 const gdClose=()=>{cancelAnimationFrame(gdRaf);gdEl?.remove();gdRing?.remove();gdEl=gdRing=gdTarget=null};
 const gdVis=el=>{if(!el)return false;const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(el).visibility!=='hidden'};
 const gdPlace=()=>{if(!gdEl||!gdTarget)return;const r=gdTarget.getBoundingClientRect(),W=innerWidth,H=innerHeight,bw=gdEl.offsetWidth,bh=gdEl.offsetHeight;
  gdRing.style.cssText=`left:${r.left-6}px;top:${r.top-6}px;width:${r.width+12}px;height:${r.height+12}px`;
  const pos=gdEl.dataset.pos||'auto';gdEl.classList.remove('up','side');
  if(pos==='side'&&W-r.right>bw+30){const top=Math.max(8,Math.min(H-bh-8,r.top+r.height/2-bh/2));gdEl.style.left=(r.right+18)+'px';gdEl.style.top=top+'px';gdEl.classList.add('side');gdEl.style.setProperty('--ay',Math.max(14,Math.min(bh-14,r.top+r.height/2-top))+'px')}
  else{const below=pos==='auto'&&(r.bottom+14+bh<H||r.top<bh+20);let top=below?r.bottom+14:r.top-14-bh;top=Math.max(8,Math.min(H-bh-8,top));let left=r.left+r.width/2-bw/2;left=Math.max(10,Math.min(W-bw-10,left));
   gdEl.style.left=left+'px';gdEl.style.top=top+'px';gdEl.classList.toggle('up',!below);gdEl.style.setProperty('--ax',Math.max(16,Math.min(bw-16,r.left+r.width/2-left))+'px')}
  gdRaf=requestAnimationFrame(gdPlace)};
 const gdShow=(target,k,title,text,btn,onBtn,pos)=>{if(gdEl&&gdEl.dataset.k===String(k)&&gdTarget===target)return;gdClose();gdTarget=target;
  gdRing=document.createElement('div');gdRing.className='gd-ring';gdRing.setAttribute('aria-hidden','true');
  gdEl=document.createElement('div');gdEl.className='gd';gdEl.dataset.k=k;gdEl.dataset.pos=pos||'auto';gdEl.setAttribute('role','status');gdEl.setAttribute('aria-live','polite');
  gdEl.innerHTML=`<div class="gd-row"><span class="gd-gh">${GHOST(['base','base','think','proud','think','glow'][k]||'base',48)}</span><div><p class="gd-k">소복이의 길잡이 · ${k} / 5</p><b>${title}</b><p>${text}</p></div></div><div class="gd-a">${btn?`<button type="button" class="gd-go">${btn}</button>`:''}<button type="button" class="gd-off">길잡이 끄기</button></div>`;
  document.body.append(gdRing,gdEl);gdEl.querySelector('.gd-off').onclick=()=>{ls.set('hr-guide','off');gdClose()};if(btn)gdEl.querySelector('.gd-go').onclick=onBtn;gdPlace()};
 function gdRun(){if(GOFF()||ls.get('hr-guide')==='done'||!S||S.end||ENC||document.querySelector('.case-inter,.hr-intro')){gdClose();return}
  const g=S.gd||0,PG=document.body.dataset.page;
  if(S.solved.length>1||S.step>1||(S.step===1&&!S.solved.includes(0))){ls.set('hr-guide','done');gdClose();return}
  if(S.solved.includes(0)){const nx=body.querySelector('.case-next');if(!pan.hidden&&gdVis(nx))gdShow(nx,5,'확인 도장을 받았어요!','잘했어요, 신입님! 이제 다음 단서로 넘어가요. 막히면 수첩의 "힌트 보기"를 눌러요. 그럼 제가 와서 알려 줄게요. 힌트는 물때를 하나씩 써요.','길잡이 끝내기',()=>{ls.set('hr-guide','done');gdClose()},'side');else gdClose();return}
  if(g<1){if(pan.hidden)gdShow(tab,1,'여기가 사건 수첩이에요','안녕하세요, 신입님! 공단 마스코트 소복이예요. 여기 사건 수첩에 지금 풀어야 할 단서가 적혀 있어요. 눌러서 열어 봐요!');else{S.gd=1;save();gdRun()}return}
  if(g<2){const q=body.querySelector('.case-card');if(!pan.hidden&&gdVis(q))gdShow(q,2,'단서는 "무엇을" 찾을지만 알려 줘요','어디에 있는지는 안 알려 줘요. 공단 누리집의 메뉴랑 게시판을 직접 뒤져서 찾아야 해요. 제가 옆에서 같이 갈게요!','어디부터 볼까요?',()=>{S.gd=2;save();setOpen(false)},'side');else if(pan.hidden)gdShow(tab,1,'여기가 사건 수첩이에요','안녕하세요, 신입님! 공단 마스코트 소복이예요. 여기 사건 수첩에 지금 풀어야 할 단서가 적혀 있어요. 눌러서 열어 봐요!');return}
  if(PG==='notice'){if(g<3){S.gd=3;save()}const b=document.querySelector('.cnt section:not([hidden]) .tw')||document.querySelector('.cnt section:not([hidden])');if(g<4&&pan.hidden&&gdVis(b)&&!/post-/.test(location.hash))gdShow(b,4,'게시판이에요','제목을 눌러 글을 열고, 끝까지 읽어 봐요. 찾는 기록이 보이면 그 문장에 마우스를 올려 ✎ 수첩에 적기를 누르면 돼요. 천천히 해도 괜찮아요.','알겠어요',()=>{S.gd=4;save();gdClose()});else gdClose();return}
  if(g<3&&pan.hidden){const desk=[...document.querySelectorAll('#gnb .menu a')].find(a=>a.textContent.trim()==='알림마당');const t=gdVis(desk)?desk:document.getElementById('drOpen');
   if(gdVis(t))gdShow(t,3,t===desk?'"알림마당"을 열어 봐요':'메뉴를 열어 "알림마당"으로',t===desk?'공단이 시민에게 알리는 글이 모여 있는 곳이에요. 첫 단서는 여기서부터 찾아봐요!':'메뉴 버튼을 눌러 "알림마당"을 찾아봐요. 공단이 시민에게 알리는 글이 모여 있어요.');return}
  gdClose()}
 addEventListener('hashchange',()=>setTimeout(gdRun,120));addEventListener('resize',()=>setTimeout(gdRun,120));HR._gd=gdRun;
 /* 막혔을 때 소복이가 먼저 말 걸기: 한 단서에서 기록도 힌트도 없이 오래 머물면 */
 const NUDGE_MS=4*60*1000,NK='hr-case-nudge';
 const nRead=()=>{try{return JSON.parse(ls.get(NK)||'null')}catch(e){return null}};
 const nSync=()=>{let n=nRead();const hn=(S.hints||{})[S.step]||0;if(!n||n.step!==S.step||n.t0!==S.t0||n.hn!==hn){n={step:S.step,t0:S.t0,hn,since:Date.now(),off:0};ls.set(NK,JSON.stringify(n))}return n};
 const nClose=()=>{document.querySelector('.gh-nudge')?.remove();document.documentElement.classList.remove('gh-nudging')};
 function nTick(){if(!S||S.end||!S.t0||S.solved.includes(S.step)||S.step>=N){nClose();return}const n=nSync();
  const busy=!pan.hidden||document.querySelector('.case-inter,.gd,.case-cfgd,.hr-intro,.rd-pop,dialog[open]');
  if(n.off||busy||Date.now()-n.since<NUDGE_MS){if(busy)nClose();return}
  if(document.querySelector('.gh-nudge'))return;
  const d=document.createElement('div');d.className='gh-nudge';d.setAttribute('role','status');d.setAttribute('aria-live','polite');
  const left=(S.used||0)<MD().hints;
  d.innerHTML=GSAY('think',`<p>${GMIR()?fmtH('막혔어? [[막혔어? 막혔어?]] 도와줄게. ~~대신 이름 하나만~~'):'신입님, 혹시 막혔어요? 제가 도와줄까요?'}</p><small>${left?'힌트를 볼 때만 물때를 써요.':'물때는 다 썼지만, 단서를 같이 다시 읽어 봐요.'}</small><div class="gh-n-a"><button type="button" class="gh-n-go">${left?'도와줘요':'수첩 열기'}</button><button type="button" class="gh-n-no">괜찮아요</button></div>`);
  w.appendChild(d);document.documentElement.classList.add('gh-nudging');
  const off=()=>{const m=nRead()||n;m.off=1;ls.set(NK,JSON.stringify(m));nClose()};
  d.querySelector('.gh-n-no').onclick=off;
  d.querySelector('.gh-n-go').onclick=()=>{off();setOpen(true);setTimeout(()=>{const b=body.querySelector('.case-hint,.case-glow')||body.querySelector('.case-hints');if(b){b.scrollIntoView({block:'center'});b.classList.add('gh-hl');setTimeout(()=>b.classList.remove('gh-hl'),2600);b.focus?.()}},120)}}
 setInterval(nTick,10000);setTimeout(nTick,1500);HR._nudge=nTick;
 HR.caseRedraw=()=>{if(!pan.hidden)draw();else{const L=left();tab.querySelector('small').textContent=S.end?'사건 파일 34-0333':NOLEFT()?'수사 중':`출근까지 ${lefts()}`}};
 draw();if(S.open&&!S.end)setOpen(true);badge();setTimeout(radio,5000);setTimeout(gdRun,900);setTimeout(nowDraw,1000);
 if(S.pi!=null&&!TRIAL){const k=S.pi;delete S.pi;save();setTimeout(()=>inter(k),300)}
}

/* ---------- 찾아서 기록: 문장 한 줄을 눌러 수첩에 적기 (본편 · 2회차 공용) ---------- */
function clueMark(t,quiet,key,onHit){const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.data.includes(t)&&!n.parentElement.closest('.case-hud,.case-panel,script,style,.clue-t,.case-now')?1:2});let n,hit=0;
 while((n=tw.nextNode())){const d=n.data,k=d.indexOf(t);let a=0,z=d.length;if(d.includes('\n')){a=d.lastIndexOf('\n',k)+1;z=d.indexOf('\n',k);if(z<0)z=d.length}
  const mid=n.splitText(a);mid.splitText(z-a);const sp=document.createElement('span');sp.className='clue-t'+(quiet?' clue-quiet':'');sp.dataset.i=key;sp.tabIndex=0;sp.setAttribute('role','button');sp.setAttribute('aria-label','수첩에 적기: '+mid.data.trim());mid.replaceWith(sp);sp.appendChild(mid);
  const go=e=>{e.preventDefault();e.stopPropagation();if(sp.classList.contains('clue-got'))return;const dl=sp.closest('dialog[open]');if(onHit(sp)===false)return;document.querySelectorAll('.clue-t').forEach(x=>x.classList.add('clue-got'));if(dl)dl.close()};
  sp.addEventListener('click',go);sp.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')go(e)});hit++;if(hit>=4)break;tw.currentNode=sp}return hit}
const clueClear=()=>document.querySelectorAll('.clue-t').forEach(x=>{if(!x.classList.contains('clue-got'))x.replaceWith(document.createTextNode(x.textContent))});
/* 이미 수첩에 적은 줄: 다시 열어도 초록 표시 (누를 수 없음) */
function clueGot(t,avoid){const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.data.includes(t)&&!(avoid&&n.data.includes(avoid))&&!n.parentElement.closest('.case-hud,.case-panel,script,style,.clue-t,.case-now')?1:2});let n,c=0;
 while((n=tw.nextNode())&&c<4){const d=n.data,k=d.indexOf(t);let a=0,z=d.length;if(d.includes('\n')){a=d.lastIndexOf('\n',k)+1;z=d.indexOf('\n',k);if(z<0)z=d.length}
  const mid=n.splitText(a);mid.splitText(z-a);const sp=document.createElement('span');sp.className='clue-t clue-got clue-old';sp.title='수첩에 적음';mid.replaceWith(sp);sp.appendChild(mid);c++;tw.currentNode=sp}}
/* 기록한 문장의 출처: 저쪽 · 메뉴 이름 · 사건번호(없으면 글 제목 · 문서 이름) */
function clueSrc(el){if(!el.closest('main,dialog'))return (document.documentElement.classList.contains('mirror')?'저쪽 누리집 · ':'')+'맨 위 알림 띠';
 const pt=document.querySelector('main h3.pt')?.textContent.trim()||'',dl=el.closest('dialog'),dt=dl?(dl.querySelector('#infoT')?.textContent.trim()||''):'';
 const no=[...document.querySelectorAll('main dt')].find(x=>x.textContent.trim()==='사건번호')?.nextElementSibling?.textContent.trim();const tt=document.querySelector('main .ph2 h4')?.textContent.trim();
 const mn=document.querySelector('main h2')?.textContent.trim()||'';return (document.documentElement.classList.contains('mirror')?'저쪽 ':'')+[mn&&pt?mn+' › '+pt:pt,dt||no||tt].filter(Boolean).join(' · ')}
const clueQuote=sp=>{let t=sp.textContent.replace(/\s+/g,' ').trim();const tr=sp.closest('tr');if(t.length<14&&tr)t=[...tr.cells].map(c=>c.textContent.replace(/\s+/g,' ').trim()).filter(Boolean).join(' · ');return {t:t.slice(0,160),s:clueSrc(sp)}};
HR.clueGot=clueGot;HR.clueQuote=clueQuote;
/* 아무 문장이나 내 메모로: 누리집에서 문장을 드래그해 고르면 "✎ 내 메모로" (게임을 시작한 뒤에만) */
{let mb=null;const hide=()=>{mb?.remove();mb=null};
 document.addEventListener('mouseup',e=>{if(e.target.closest&&e.target.closest('.memo-pick'))return;setTimeout(()=>{hide();if(!document.getElementById('caseTab'))return;const sel=getSelection();const t=(sel?sel.toString():'').replace(/\s+/g,' ').trim();if(t.length<4||t.length>400||!sel.rangeCount)return;
  const an=sel.anchorNode&&(sel.anchorNode.nodeType===1?sel.anchorNode:sel.anchorNode.parentElement);if(!an||an.closest('.case-hud,.case-panel,input,textarea,.case-cfgd,.case-inter,.hr-intro'))return;
  const r=sel.getRangeAt(0).getBoundingClientRect();if(!r.width)return;mb=document.createElement('button');mb.type='button';mb.className='memo-pick';mb.textContent='✎ 내 메모로';
  mb.style.left=Math.max(8,Math.min(innerWidth-120,r.left))+'px';mb.style.top=Math.min(innerHeight-40,r.bottom+6)+'px';document.body.appendChild(mb);
  mb.addEventListener('mousedown',x=>x.preventDefault());mb.addEventListener('click',()=>{const src=clueSrc(an);const cur=ls.get('hr-case-memo')||'';const add=`“${t}”\n  — ${src}`;const v=(cur?cur.replace(/\s+$/,'')+'\n\n':'')+add;ls.set('hr-case-memo',v.slice(-3000));
   const ta=document.getElementById('caseMemo');if(ta){ta.value=ls.get('hr-case-memo');ta.dispatchEvent(new Event('input'))}SND.pen?.();toast('내 메모에 옮겼습니다');sel.removeAllRanges();hide()})},10)});
 document.addEventListener('scroll',hide,{passive:true});document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})}
/* 관리자 "정답 위치 보기": 이 화면에 있는 찾기 단서 정답 줄을 모두 점선으로 (게임 진행과 무관, 이 창에서만) */
const ADMC=()=>{try{return sessionStorage.getItem('hr-adm-clue')==='1'}catch(e){return false}};
function admClue(){if(!ADMC())return;const mir=document.documentElement.classList.contains('mirror');const L=[];
 Object.entries(HR.CASE_FIND||{}).forEach(([k,g])=>L.push(['본편 '+(+k+1),g]));(HR.CASE_FIND2||[]).forEach((g,k)=>L.push(['2회차 '+(k+1),Object.assign({m:1},g)]));
 L.forEach(([lb,g])=>{if((g.p!=='*'&&document.body.dataset.page!==g.p)||(g.h&&location.hash.slice(1)!==g.h)||(!!g.m!==mir))return;
  const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.data.includes(g.t)&&!n.parentElement.closest('.case-hud,.case-panel,script,style,.clue-adm')?1:2});const n=tw.nextNode();if(!n)return;
  const sp=document.createElement('span');sp.className='clue-adm';sp.dataset.n=lb;const k=n.data.indexOf(g.t);const mid=n.splitText(k);mid.splitText(g.t.length);mid.replaceWith(sp);sp.appendChild(mid)})}
{let at=null;new MutationObserver(()=>{if(!ADMC())return;clearTimeout(at);at=setTimeout(admClue,300)}).observe(document.documentElement,{childList:true,subtree:true});addEventListener('DOMContentLoaded',()=>setTimeout(admClue,800))}
HR.admClue=on=>{try{on?sessionStorage.setItem('hr-adm-clue','1'):sessionStorage.removeItem('hr-adm-clue')}catch(e){}location.reload()};HR.admClueOn=ADMC;
HR.clueMark=clueMark;HR.clueClear=clueClear;

/* ---------- 게임 설정 (누리집 어디서나) ---------- */
function cfgOpen(from){document.querySelector('.case-cfgd')?.remove();const o=document.createElement('div');o.className='case-cfgd';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-labelledby','cfgT');
 const R=[['snd','소리 켜기','바람 · 속삭임 · 심장 소리 · 등대 신호음 등. 헤드폰 권장',()=>SND.on(),v=>SND.set(v)],
  ['calm','깜짝 연출 약하게','튀어나올 때 번쩍임 · 화면 흔들림 없음',CALM,v=>ls.set('hr-case-calm',v?'1':null)],
  ['assist','시각 단서를 글자로도 보기','깜빡이는 신호를 글자 기록으로, 그림자의 방향과 역할을 글자로 표시',ASSIST,v=>ls.set('hr-case-assist',v?'1':null)],
  ['mread','거울 글씨 바로 보기','뒤집힌 저쪽 누리집의 글씨를 바로 읽을 수 있게',MREAD,v=>{ls.set('hr-case-mread',v?'1':null);applyRead()}],
  ['goal','지금 할 일 표시','수첩 탭 위에 지금 목표와 단서 질문을 작게 띄움',()=>ls.get('hr-case-goal')!=='off',v=>ls.set('hr-case-goal',v?null:'off')],
  ['guide','첫 단서 길잡이','처음 하는 사람을 위해 수첩과 메뉴를 짚어 줌. 첫 단서를 풀면 저절로 끝남',()=>ls.get('hr-guide')!=='off',v=>ls.set('hr-guide',v?null:'off')],
  ['noleft','남은 시간 숨기기','"출근까지 ○시간" 시계를 숨김. 이야기와 진행에는 영향 없음',NOLEFT,v=>{ls.set('hr-case-noleft',v?'1':null);applyPrefs()}],
  ['hard','찾기 표시 줄이기 (도전)','정답 줄에 마우스를 올려도 "✎ 수첩에 적기"가 뜨지 않음. 문장을 직접 눌러야 기록됨. 2회차부터 추천',()=>ls.get('hr-case-hard')==='1',v=>{ls.set('hr-case-hard',v?'1':null);applyPrefs()}],
  ['right','사건 수첩을 오른쪽에','수첩 · 지금 할 일 · 설정 단추를 화면 오른쪽 아래로 옮김',()=>ls.get('hr-case-right')==='1',v=>{ls.set('hr-case-right',v?'1':null);applyPrefs()}]];
 const st=S||{};
 const IC={snd:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',calm:'<path d="M13 3 5 14h6l-1 7 8-11h-6z"/><path d="M3 3l18 18"/>',assist:'<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z"/><path d="M8 12h8M8 15h5"/>',guide:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',mread:'<path d="M12 3v18"/><path d="M9 7H4v10h5M15 7h5v10h-5"/>',goal:'<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',noleft:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/><path d="M3 3l18 18"/>',hard:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',right:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M14 13h5v5h-5z"/>',vol:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 8v8M20 6v12"/>',text:'<path d="M4 18 9 6l5 12M6 14h6"/><path d="M15 18l3-7 3 7M16 16h4"/>',theme:'<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>',reset:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'};
 const ic=k=>`<span class="sb-ic"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg></span>`;
 const SH={snd:'바람 · 속삭임 · 등대 신호음 같은 효과음. 헤드폰 추천',goal:'수첩 탭 위에 지금 목표를 작게 띄워요',guide:'처음 한 번, 소복이가 수첩과 메뉴를 짚어 줘요',calm:'번쩍임 · 화면 흔들림을 부드럽게. 깜빡임에 민감하면',assist:'불빛 신호 · 그림자 방향을 글자로도 알려 줘요',mread:'뒤집힌 저쪽 글씨를 바로 읽게. 푸는 재미는 조금 줄어요',right:'수첩 · 지금 할 일 · 설정 단추를 화면 오른쪽 아래로',noleft:'"출근까지 ○시간" 시계를 숨겨요. 진행엔 영향 없음',hard:'정답 줄에 "✎ 수첩에 적기" 표시가 안 떠요. 2회차부터 추천'};
 const NM={assist:'시각 단서를 글자로도'};
 const row=k=>{const r=R.find(x=>x[0]===k);return `<label class="sb-row">${ic(k)}<span class="sb-tx"><b>${NM[k]||r[1]}</b><small>${SH[k]}</small></span><input type="checkbox" role="switch" data-k="${k}"${r[3]()?' checked':''}><span class="sb-sw" aria-hidden="true"></span></label>`};
 const V=Math.round(VOL()*100);
 const TABS=[['snd','소리 · 화면','분위기가 확 살아나요. 헤드폰을 추천해요. 눈이 편한 쪽으로 골라요.',
   row('snd')+`<div class="cc-ctl">${ic('vol')}<span class="sb-tx"><b>소리 크기</b><small>작은 속삭임과 큰 소리가 함께 바뀌어요</small></span><span class="cc-vol cfg-vol"><input type="range" min="0" max="100" step="5" id="cfgVol" value="${V}" aria-label="소리 크기"><output id="cfgVolO">${V}</output><button type="button" class="cc-btn cfg-try">들어 보기</button></span></div>`
   +`<div class="cc-ctl">${ic('text')}<span class="sb-tx"><b>글자 크기</b><small>누리집과 수첩 글자가 함께 커져요</small></span><span class="cc-seg cfg-seg" role="group" aria-label="글자 크기">${[90,100,110,120,130].map(v=>`<button type="button" data-fs="${v}" aria-pressed="${(HR.fs?HR.fs.get():100)===v}">${v}%</button>`).join('')}</span></div>`
   +`<div class="cc-ctl">${ic('theme')}<span class="sb-tx"><b>화면</b><small>누리집 맨 위 단추와 같아요</small></span><span class="cc-seg cfg-seg" role="group" aria-label="화면 밝기">${[['light','밝게'],['dark','어둡게']].map(([k,n])=>`<button type="button" data-th="${k}" aria-pressed="${(HR.theme?HR.theme.get():'light')===k}">${n}</button>`).join('')}</span></div>`,4],
  ['guide','도움','처음이라면 길잡이와 할 일 표시를 켜 두세요.',['goal','guide','calm','assist','mread'].map(row).join(''),5],
  ['right','사건 수첩','수첩의 위치와 표시를 바꿔요.',['right','noleft','hard'].map(row).join(''),3],
  ['reset','한 번에 · 기록','추천 설정으로 맞추거나 처음부터 다시 시작해요.',`<div class="cc-pre cfg-p"><span>한 번에 바꾸기</span><button type="button" class="cc-btn" data-preset="rec">처음 하는 사람 추천</button><button type="button" class="cc-btn" data-preset="def">기본값으로</button></div><p class="cc-pnote">추천: 소리 · 지금 할 일 · 길잡이를 켜고 나머지는 꺼요. 기본값: 소리도 꺼요. 화면 밝기는 그대로예요.</p><div class="cc-code"><b>다른 컴퓨터에서 이어하기</b><p>진행 코드를 받아 두었다가, 다른 컴퓨터 · 다른 브라우저의 이 창에 넣으면 그대로 이어서 할 수 있어요.</p><div class="cc-code-r"><button type="button" class="cc-btn cc-get">진행 코드 받기</button><button type="button" class="cc-btn cc-copy" hidden>복사</button></div><textarea class="cc-out" readonly hidden aria-label="진행 코드"></textarea><div class="cc-code-r"><textarea class="cc-in" rows="2" placeholder="HR1- 로 시작하는 진행 코드를 붙여 넣으세요" aria-label="진행 코드 넣기"></textarea><button type="button" class="cc-btn cc-put">불러오기</button></div><p class="cc-cmsg" role="status" aria-live="polite"></p><small>정식판 코드 · 화면 설정은 들어 있지 않아요. 새 컴퓨터에서는 정식판 코드를 한 번 더 넣어 주세요.</small></div>`,0]];
 let cur=+(sessionStorage.getItem('hr-cfg-tab')||0);if(!(cur>=0&&cur<TABS.length))cur=0;
 o.innerHTML=`<div class="cfg-in cc"><div class="cc-hd"><span class="sb-led"></span><h2 id="cfgT">게임 설정</h2><span class="cc-say">${GHOST(GMIR()?'other':'base',40)}<em>${GMIR()?fmtH('바꾼 건 바로 적용돼. [[되돌릴 수는 없어.]] ~~농담이야~~'):'바꾼 건 바로 적용돼요! 잘 모르겠으면 그대로 둬도 괜찮아요.'}</em></span><button type="button" class="cfg-x cc-x" aria-label="설정 닫기">×</button></div>
<div class="cc-b"><div class="cc-tabs" role="tablist" aria-label="설정 묶음">${TABS.map((t,i)=>`<button type="button" class="cc-tab" role="tab" id="cfgTab${i}" aria-controls="cfgPane${i}" aria-selected="${i===cur}" tabindex="${i===cur?0:-1}" data-t="${i}"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[t[0]]}</svg>${t[1]}${t[4]?`<small>${t[4]}</small>`:''}</button>`).join('')}</div>
<div>${TABS.map((t,i)=>`<div class="cc-pane${i===cur?' on':''}" role="tabpanel" id="cfgPane${i}" aria-labelledby="cfgTab${i}" data-p="${i}"><h3>${t[1]}</h3><p class="cc-pd">${t[2]}</p>${t[3]}</div>`).join('')}</div></div>
<div class="cc-foot"><span class="cc-diff">${S&&S.t0?`난이도 <b>${(MODES[st.mode]||MODES.r).name} · 힌트 ${(MODES[st.mode]||MODES.r).hints}번</b><small>진행 중에는 바꿀 수 없어요 · 설정은 이 브라우저에 저장돼요</small>`:'<small>설정은 이 브라우저에 저장돼요</small>'}</span><span class="cc-links cfg-a"><button type="button" class="cfg-intro">게임 소개 다시 보기</button><a href="play.html">사건 파일 표지</a><button type="button" class="cfg-wipe cc-danger">모든 기록 지우고 처음부터</button></span><button type="button" class="cfg-ok cc-close">닫기</button></div></div>`;
 {const tabs=[...o.querySelectorAll('.cc-tab')];const go=(i,focus)=>{cur=i;try{sessionStorage.setItem('hr-cfg-tab',i)}catch(e){}tabs.forEach((x,j)=>{x.setAttribute('aria-selected',j===i);x.tabIndex=j===i?0:-1});o.querySelectorAll('.cc-pane').forEach((p,j)=>p.classList.toggle('on',j===i));if(focus)tabs[i].focus()};
  tabs.forEach((t,i)=>{t.addEventListener('click',()=>go(i));t.addEventListener('keydown',e=>{const n=tabs.length;if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();go((i+1)%n,1)}else if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();go((i+n-1)%n,1)}else if(e.key==='Home'){e.preventDefault();go(0,1)}else if(e.key==='End'){e.preventDefault();go(n-1,1)}})});
  o._tab=go}
 document.body.appendChild(o);document.documentElement.classList.add('hi-on');
 o.querySelectorAll('input[data-k]').forEach(c=>c.addEventListener('change',()=>{const r=R.find(x=>x[0]===c.dataset.k);r[4](c.checked);if(r[0]==='guide'&&c.checked&&ls.get('hr-guide')==='done')ls.set('hr-guide',null);dispatchEvent(new Event('hr-cfg'));srSay(`${r[1]} ${c.checked?'켬':'끔'}`)}));
 {const r=o.querySelector('#cfgVol'),out=o.querySelector('#cfgVolO');r.addEventListener('input',()=>{ls.set('hr-case-vol',r.value);out.textContent=r.value;SND.vol()});r.addEventListener('change',()=>srSay('소리 크기 '+r.value));
  o.querySelector('.cfg-try').addEventListener('click',()=>{if(!SND.on()){SND.set(true);const c=o.querySelector('input[data-k="snd"]');if(c)c.checked=true;dispatchEvent(new Event('hr-cfg'))}SND.vol();SND.pen();setTimeout(()=>SND.stamp(),420)});
  o.querySelectorAll('[data-fs]').forEach(b=>b.addEventListener('click',()=>{HR.fs?.set(+b.dataset.fs);o.querySelectorAll('[data-fs]').forEach(x=>x.setAttribute('aria-pressed',x===b));srSay('글자 크기 '+b.dataset.fs+'%')}));
  o.querySelectorAll('[data-th]').forEach(b=>b.addEventListener('click',()=>{HR.theme?.set(b.dataset.th);o.querySelectorAll('[data-th]').forEach(x=>x.setAttribute('aria-pressed',x===b));srSay(b.textContent)}))}
 {const out=o.querySelector('.cc-out'),cp=o.querySelector('.cc-copy'),msg=o.querySelector('.cc-cmsg');
  o.querySelector('.cc-get').onclick=async()=>{const c=await HR.progExport();if(!c){msg.textContent='아직 저장된 진행이 없어요. 수사를 시작한 뒤에 받을 수 있어요.';return}out.value=c;out.hidden=false;cp.hidden=false;out.focus();out.select();msg.textContent=`진행 코드를 만들었어요 (${c.length}자). 복사해서 메모장 · 메일 등에 보관하세요.`};
  cp.onclick=async()=>{try{await navigator.clipboard.writeText(out.value);msg.textContent='복사했어요!'}catch(e){out.select();msg.textContent='Ctrl+C로 복사해 주세요.'}};
  o.querySelector('.cc-put').onclick=async()=>{const v=o.querySelector('.cc-in').value.trim();if(!v){msg.textContent='진행 코드를 붙여 넣어 주세요.';return}
   if(ls.get('hr-case')&&!confirm('이 브라우저의 지금 진행을 코드의 진행으로 바꿀까요? 지금 진행은 사라져요.'))return;
   const r=await HR.progImport(v);if(!r.ok){msg.textContent=r.why;return}msg.textContent='불러왔어요! 이어서 시작할게요.';
   setTimeout(()=>{location.href=r.st&&r.st.end?'play.html#ending-'+r.st.end:'index.html'},600)}}
 if(from==='code'){o._tab(3);setTimeout(()=>o.querySelector('.cc-in')?.focus(),50)}
 o.querySelectorAll('[data-preset]').forEach(b=>b.addEventListener('click',()=>{const rec=b.dataset.preset==='rec';
  const want={snd:rec,calm:false,assist:false,mread:false,goal:true,guide:true,noleft:false,hard:false,right:false};
  R.forEach(r=>{if(!(r[0] in want))return;const v=want[r[0]];if(r[0]==='snd'){if(SND.on()!==v)SND.set(v)}else if(r[3]()!==v)r[4](v);if(r[0]==='guide'&&v&&ls.get('hr-guide')==='done')ls.set('hr-guide',null);const c=o.querySelector(`input[data-k="${r[0]}"]`);if(c)c.checked=v});
  ls.set('hr-case-vol',null);const vr=o.querySelector('#cfgVol');vr.value=80;o.querySelector('#cfgVolO').textContent='80';SND.vol();
  HR.fs?.set(100);o.querySelectorAll('[data-fs]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.fs==='100'));
  dispatchEvent(new Event('hr-cfg'));srSay(rec?'처음 하는 사람 추천 설정을 적용했습니다':'기본값으로 되돌렸습니다');toast(rec?'추천 설정을 적용했습니다 · 소리 켜기 · 할 일 표시 · 길잡이':'기본값으로 되돌렸습니다 (화면 밝기는 그대로)')}));
 const close=()=>{o.remove();document.documentElement.classList.remove('hi-on');(from&&from.isConnected?from:document.getElementById('caseTab')||document.querySelector('.cv-pcode'))?.focus();setTimeout(()=>{HR._now?.();HR._gd?.()},50)};
 o.querySelector('.cfg-x').onclick=close;o.querySelector('.cfg-ok').onclick=close;o.addEventListener('click',e=>{if(e.target===o)close()});o.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();close()}});
 o.querySelector('.cfg-intro').onclick=()=>{close();setTimeout(()=>intro(true),60)};o.querySelector('.cfg-wipe').onclick=()=>HR.caseWipe();
 const f=[...o.querySelectorAll('input,button,a')];o.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
 setTimeout(()=>o.querySelector('input').focus(),30)}
HR.caseSettings=cfgOpen;HR.caseWipe=()=>{if(confirm('모든 게임 기록(진행 · 엔딩 · 도전 과제 · 메모 · 2·3회차 · 설정)을 지우고 처음부터 시작할까요?\n정식판 잠금 해제는 그대로 남습니다.'))wipeAll()};

/* ---------- 표지(play.html) ---------- */
function cover(){
 if(document.body.dataset.page!=='play')return;
 const $=id=>document.getElementById(id);
 if(OLD&&$('cv-old'))$('cv-old').hidden=false;
 {const acts=$('cv-intro').querySelector('.acts');if(acts&&!acts.querySelector('.cv-wipe')){acts.insertAdjacentHTML('afterend','<p class="cv-wipe-p"><button type="button" class="cv-wipe">모든 기록 지우고 처음부터</button><span>화면이 이상하거나 처음부터 다시 하고 싶을 때. 정식판 잠금 해제는 남습니다.</span></p>');$('cv-intro').querySelector('.cv-wipe').onclick=()=>HR.caseWipe()}
  let w=null;try{w=sessionStorage.getItem('hr-wiped');sessionStorage.removeItem('hr-wiped')}catch(e){}if(w){const n=document.createElement('p');n.className='cv-old cv-wiped';n.setAttribute('role','status');n.textContent='모든 게임 기록을 지웠습니다. 아래 \'수사 시작\'으로 처음부터 시작하세요.';document.querySelector('#cv-intro h1')?.after(n)}}
 const rec=()=>{const f=found(),n=Object.keys(f).length;document.querySelectorAll('.cv-rec').forEach(el=>el.innerHTML=`<b>찾은 엔딩 ${n} / 4</b><ul>${['c','a','b','d'].map(k=>`<li class="${f[k]?'on':''}"><small>${f[k]?ENDS[k][0]:'???'}</small>${f[k]?ENDS[k][1]:'아직 찾지 못함'}</li>`).join('')}</ul>${n<4?`<p>${!f.c?'모든 것을 되돌려 놓는 엔딩이 하나 있습니다. 선택지에는 보이지 않습니다.':'아직 보지 못한 엔딩이 있습니다.'}</p>`:'<p>모든 엔딩을 찾았습니다.</p>'}`)};
 const mine=()=>{const el=$('cv-mine');if(!el)return;if(TRIAL){el.hidden=true;return}
  const f=found(),f2=found2(),f3=found3(),n1=Object.keys(f).length,n2=Object.keys(f2).length,n3=Object.keys(f3).length,ag=achGot(),na=ACH.filter(a=>ag[a[0]]).length,nn=Object.keys(anGot()).length,S2=rdj(S2K),S3=rdj(S3K),u2=n1>0,u3=!!f2.z,ua=!!(f.c&&f2.z),mid=S&&!S.end&&(S.solved.length||S.step);
  if(!S&&!n1&&!nn&&!na){el.hidden=true;return}el.hidden=false;
  const T=(k,v,o,sub)=>`<li class="${o?'':'off'}"><small>${k}</small><b>${v}</b>${sub?`<em>${sub}</em>`:''}</li>`;
  const tiles=[T('본편 엔딩',`${n1} / 4`,1,mid?`진행 중 · 단서 ${S.solved.length} / ${STEPS.length}`:f.c?'진엔딩 봄':''),
   T('2회차',u2?`${n2} / 3`:'잠김',u2,u2?(S2&&!S2.end&&(S2.solved||[]).length?`진행 중 · 단서 ${S2.solved.length} / 8`:f2.z?'진엔딩 봄':''):'엔딩을 하나 보면 열림'),
   T('3회차',u3?`${n3} / 2`:'잠김',u3,u3?(S3&&!S3.end&&(S3.solved||[]).length?`진행 중 · 단서 ${S3.solved.length} / 4`:''):'2회차 진엔딩을 보면 열림'),
   T('도전 과제',`${na} / ${ACH.length}`,1,''),T('이상 현상',`${nn} / ${ANOM.length}`,1,'수첩에 쌓임'),
   T('사건 기록 보관소',ua?'열림':'잠김',ua,ua?'':'본편·2회차 진엔딩을 모두 보면 열림')];
  const nx=[];if(mid)nx.push('본편이 진행 중입니다. 아래 ‘이어서 하기’로 이어서 할 수 있습니다.');
  if(!n1&&!mid)nx.push('먼저 본편 엔딩을 하나 보세요. 엔딩을 보면 다음 이야기가 열립니다.');
  if(n1&&!f.c)nx.push('본편에는 선택지에 보이지 않는 엔딩이 하나 있습니다.');else if(n1&&n1<4)nx.push(`본편에 아직 보지 못한 엔딩이 ${4-n1}개 있습니다.`);
  if(u2&&!n2)nx.push('2회차 · 저쪽 34기의 수첩을 아직 시작하지 않았습니다.');else if(u2&&!f2.z)nx.push('2회차에는 이름을 되찾는 결말이 따로 있습니다. 그 결말을 보면 3회차가 열립니다.');
  if(u3&&!n3)nx.push('3회차 · 1991년의 등대지기가 열려 있습니다. 10~20분이면 끝납니다.');else if(u3&&n3<2)nx.push('3회차 등대지기에게는 다른 선택이 하나 더 있습니다.');
  if(ua&&!ls.get('hr-arch-seen'))nx.push('사건 기록 보관소가 열렸습니다. 흩어진 단서가 한 줄 연표로 이어집니다.');
  if(nn<ANOM.length)nx.push(nn?`누리집 곳곳에 이상 현상이 ${ANOM.length-nn}개 더 숨어 있습니다.`:'누리집 곳곳에 잠깐 나타났다 사라지는 이상 현상이 12개 숨어 있습니다. 눌러서 회수할 수 있습니다.');
  const hid=ACH.filter(a=>a[3]&&!ag[a[0]]).length;if(hid&&n1)nx.push(`숨겨진 도전 과제가 ${hid}개 남아 있습니다.`);
  el.innerHTML=`<h2 id="cv-mine-h">내 기록 한눈에 보기</h2><ul class="cv-mine-t">${tiles.join('')}</ul>${nx.length?`<b>다음에 해 볼 것</b><ol>${nx.slice(0,3).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:'<p>모든 이야기와 기록을 모았습니다. 수고하셨습니다, 34기.</p>'}`};
 const show=()=>{if(/^#(side-|y1991|archive)/.test(location.hash)){$('cv-intro').hidden=true;['a','b','c','d','t'].forEach(k=>{if($('cv-end-'+k))$('cv-end-'+k).hidden=true});lazy('more').then(M=>{if(!M.route()){history.replaceState(null,'',location.pathname+location.search);show()}}).catch(()=>{$('cv-intro').hidden=false});return}if(HR._mods.more)HR._mods.more.route();let e=location.hash.match(TRIAL?/^#ending-(t)$/:/^#ending-([abcd])$/);if(e&&e[1]==='t'&&!(S&&S.step>=TN))e=null;rec();mine();if(location.hash==='#climax')$('cv-intro').hidden=true;
  $('cv-intro').hidden=!!e;['a','b','c','d','t'].forEach(k=>{if($('cv-end-'+k))$('cv-end-'+k).hidden=!(e&&e[1]===k)});
  if(e){const st=S||{};
   document.querySelectorAll('.cv-score').forEach(el=>el.textContent=st.t0?`${(MODES[st.mode]||MODES.r).name} 난이도 · 이야기 시각 ${hhmm(T0+(st.cost||0))} · 실제 걸린 시간 ${fmt((st.t1||Date.now())-st.t0)} · 물때 ${st.used||0}회 · 오답 ${st.wrong||0}번${st.peek?` · 정답 보기 ${st.peek}번`:''}`:'');scrollTo(0,0)}
  const has=!!(S&&(S.solved.length||S.step));$('cv-cont').hidden=!has||!!(S&&S.end);$('cv-start').textContent=has?'처음부터 다시':TRIAL?'체험판 시작':'수사 시작';if(TRIAL&&S&&S.step>=TN)$('cv-cont').hidden=true;if(e&&e[1]==='t')trialEnd()};
 addEventListener('hashchange',show);show();
 if(!TRIAL&&location.hash==='#climax'&&S&&S.climax&&!S.end)climax();
 if(TRIAL)trialCover();
 const mode=()=>(document.querySelector('input[name=cvMode]:checked')||{}).value||'r';
 const cc=$('cvCalm');if(cc){cc.checked=CALM();cc.addEventListener('change',()=>ls.set('hr-case-calm',cc.checked?'1':null))}
 const cs=$('cvSound');if(cs){cs.checked=SND.on();cs.addEventListener('change',()=>SND.set(cs.checked))}
 const cr=$('cvRead');if(cr){cr.checked=MREAD();cr.addEventListener('change',()=>{ls.set('hr-case-mread',cr.checked?'1':null);applyRead()})}
 const cg=$('cvGuide');if(cg){cg.checked=ls.get('hr-guide')!=='off';cg.addEventListener('change',()=>ls.set('hr-guide',cg.checked?null:'off'))}
 const ca=$('cvAssist');if(ca){ca.checked=ASSIST();ca.addEventListener('change',()=>ls.set('hr-case-assist',ca.checked?'1':null))}
 const achDraw=()=>{const L=HR.caseAch(),n=L.filter(a=>a.got).length,nw=(S&&S.newAch)||[];document.querySelectorAll('.cv-ach').forEach(el=>el.innerHTML=`<b>도전 과제 ${n} / ${L.length}</b><ul>${L.map(a=>`<li class="${a.got?'on':''}${nw.includes(a.id)?' new':''}"><strong>${a.got||!a.d.startsWith('숨겨진')?a.t:'???'}</strong><small>${esc(a.d)}</small>${nw.includes(a.id)?'<em>새로 달성</em>':''}</li>`).join('')}</ul>`)};achDraw();addEventListener('hashchange',achDraw);
 /* 2회차 입구 */
 if(!TRIAL&&Object.keys(found()).length){const f2=found2(),S2=rdj(S2K),mid=S2&&!S2.end&&(S2.step||(S2.solved||[]).length);
  const box=document.createElement('div');box.className='cv-side';box.innerHTML=`<b>2회차 · 저쪽 34기의 수첩</b><p>엔딩을 본 사람에게만 열리는 이야기. 이번엔 뒤집힌 저쪽 누리집에서, 이름을 잃어 가는 쪽이 됩니다. 단서 8개 · 30~60분${Object.keys(f2).length?` · 2회차 엔딩 ${Object.keys(f2).length} / 3`:''}</p><div class="acts">${mid?'<button type="button" class="b1 cv-side-go">2회차 이어서 하기</button><button type="button" class="b3 cv-side-new">처음부터</button>':'<button type="button" class="b1 cv-side-new">2회차 시작</button>'}</div>`;
  $('cv-intro').querySelector('.acts')?.after(box);
  if(found().c&&found2().z){const ab=document.createElement('div');ab.className='cv-side arch';ab.innerHTML='<b>사건 기록 보관소</b><p>1906년부터 2026년까지, 두 해령에서 일어난 일을 한 줄 연표로. 흩어진 단서가 어떻게 이어지는지 정리했습니다.</p><div class="acts"><a class="b1" href="play.html#archive">보관소 열기</a></div>';box.after(ab)}
  if(found2().z){const f3=found3(),S3=rdj(S3K),mid3=S3&&!S3.end&&(S3.solved||[]).length;const b3=document.createElement('div');b3.className='cv-side y91';b3.innerHTML=`<b>3회차 · 1991년의 등대지기</b><p>2회차 진엔딩을 본 사람에게 열리는 이야기의 시작점. 1991년 11월, 저쪽 등대지기의 등실 한 칸에서. 단서 4개 · 10~20분${Object.keys(f3).length?` · 3회차 엔딩 ${Object.keys(f3).length} / 2`:''}</p><div class="acts">${mid3?'<button type="button" class="b1 cv-y91-go">3회차 이어서 하기</button><button type="button" class="b3 cv-y91-new">처음부터</button>':'<button type="button" class="b1 cv-y91-new">3회차 시작</button>'}</div>`;box.after(b3);b3.querySelector('.cv-y91-new').onclick=()=>{if(mid3&&!confirm('3회차 진행을 지우고 처음부터 할까요?'))return;lazy('more').then(M=>M.y91Start(true))};b3.querySelector('.cv-y91-go')?.addEventListener('click',()=>{location.hash='y1991';scrollTo(0,0)})}
  ['a','b','c','d'].forEach(k=>{const a=$('cv-end-'+k)?.querySelector('.acts');if(a&&!a.querySelector('.cv-side-new'))a.insertAdjacentHTML('beforeend','<button type="button" class="b3 cv-side-new">2회차 · 저쪽 34기의 수첩 →</button>')});
  document.querySelectorAll('.cv-side-new').forEach(b=>b.addEventListener('click',()=>{if(mid&&!confirm('2회차 진행을 지우고 처음부터 할까요?'))return;lazy('more').then(M=>M.sideStart(true))}));
  document.querySelectorAll('.cv-side-go').forEach(b=>b.addEventListener('click',()=>{const t=rdj(S2K);if(t){t.open=true;ls.set(S2K,JSON.stringify(t))}lazy('more').then(M=>M.sideStart(false))}))}
 if(!lsOK()){const n=document.createElement('p');n.className='cv-old cv-nols';n.setAttribute('role','alert');n.textContent='이 창에서는 브라우저 저장 공간을 쓸 수 없어 게임을 시작해도 진행이 저장되지 않습니다. 시크릿(사생활 보호) 모드나 쿠키·사이트 데이터 차단을 끄거나, 다른 브라우저에서 열어 주세요.';$('cv-intro').querySelector('.acts')?.after(n)}
 /* 새로 열린 이야기 알림: 처음 열린 것만 표지 맨 위와 해당 칸에 표시, 누르거나 확인하면 사라짐 */
 if(!TRIAL){const UK='hr-unl',seen=rdj(UK)||{},f=found(),f2=found2();if(ls.get('hr-arch-seen'))seen.arch=1;
  const U=[['side',Object.keys(f).length>0,'2회차 · 저쪽 34기의 수첩','.cv-side:not(.arch):not(.y91)'],['y91',!!f2.z,'3회차 · 1991년의 등대지기','.cv-side.y91'],['arch',!!(f.c&&f2.z),'사건 기록 보관소','.cv-side.arch']].filter(u=>u[1]&&!seen[u[0]]);
  const see=k=>{const o=rdj(UK)||{};o[k]=1;ls.set(UK,JSON.stringify(o));document.querySelector(`.cv-new li[data-k="${k}"]`)?.remove();document.querySelectorAll(`[data-unl="${k}"]`).forEach(b=>{b.classList.remove('is-new');b.querySelector('.cv-newb')?.remove()});if(!document.querySelector('.cv-new li'))document.querySelector('.cv-new')?.remove()};
  if(U.length){const bx=document.createElement('div');bx.className='cv-new';bx.setAttribute('role','status');bx.innerHTML=`<b>새로 열린 이야기</b><ul>${U.map(u=>`<li data-k="${u[0]}"><button type="button" class="cv-new-go">${u[2]} →</button></li>`).join('')}</ul><button type="button" class="cv-new-x">확인</button>`;
   document.querySelector('#cv-intro h1')?.after(bx);
   U.forEach(u=>{const el=document.querySelector('#cv-intro '+u[3]);if(!el)return;el.dataset.unl=u[0];el.classList.add('is-new');el.querySelector('b')?.insertAdjacentHTML('afterend',' <span class="cv-newb">새로 열림</span>');el.querySelectorAll('button,a').forEach(b=>b.addEventListener('click',()=>see(u[0])))});
   bx.querySelectorAll('.cv-new-go').forEach(b=>b.addEventListener('click',()=>{const k=b.closest('li').dataset.k,el=document.querySelector(`[data-unl="${k}"]`);if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1600);el.querySelector('button,a')?.focus({preventScroll:true})}}));
   bx.querySelector('.cv-new-x').addEventListener('click',()=>U.forEach(u=>see(u[0])));
   if(U.some(u=>u[0]==='side'))['a','b','c','d'].forEach(k=>{const a=$('cv-end-'+k)?.querySelector('.acts');if(a&&!a.previousElementSibling?.classList.contains('cv-new-end'))a.insertAdjacentHTML('beforebegin','<p class="cv-new-end"><span class="cv-newb">새로 열림</span> 엔딩을 본 사람에게만 열리는 <b>2회차 · 저쪽 34기의 수첩</b>이 표지에 생겼습니다.</p>')})}}
 $('cv-start').addEventListener('click',()=>{if(S&&(S.solved.length||S.step)&&!S.end&&!confirm('진행 상황을 지우고 처음부터 시작할까요?'))return;prologue(()=>{HR.CASE.start(mode());location.href='index.html'})});
 $('cv-intro-btn')?.addEventListener('click',()=>intro(true));
 $('cv-pro-replay')?.addEventListener('click',()=>prologue(()=>{location.hash='';$('cv-pro').hidden=true;$('cv-intro').hidden=false;scrollTo(0,0)}));

 function trialCover(){document.documentElement.classList.add('trial');const ey=document.querySelector('#cv-intro .eyebrow');if(ey)ey.textContent='사건 파일 34-0333 · 체험판';
  const h=document.querySelector('#cv-intro h1');if(h&&!h.querySelector('small'))h.insertAdjacentHTML('beforeend','<small class="cv-trial">체험판</small>');
  const g=document.querySelector('#cv-intro .cv-goal');if(g)g.insertAdjacentHTML('beforebegin',`<div class="cv-tnote"><b>체험판 안내</b><p>첫 단서 2개(3~5분)까지는 누구나 플레이할 수 있습니다. 그다음부터는 <b>정식판 코드</b>가 필요합니다. 체험판 중이나 끝난 뒤에 코드를 넣으면 진행 그대로 이어집니다.</p>${codeForm('cvCode')}</div>`);
  document.querySelectorAll('#cv-intro .cv-rec,#cv-intro .cv-ach').forEach(x=>x.hidden=true);const ft=[...document.querySelectorAll('#cv-intro .how p')].pop();if(ft)ft.textContent='체험판: 단서 2개 · 3~5분 / 정식판: 4장 · 단서 23개 · 엔딩 4개 · 3~6시간';codeBind($('cvCode'),()=>{if(S&&!S.end&&S.step>=TN)location.href='index.html';else location.reload()});
  $('cv-start').textContent=S&&(S.solved.length||S.step)?'처음부터 다시':'체험판 시작';if(S&&S.step>=TN)$('cv-cont').hidden=true}
 function trialEnd(){const TEND=['10월 21일, 안개 한 점 없는 맑은 날. 공단 정문에 당신 앞으로 온 봉투가 한 통 더 있었다. 채용 공고가 나기 열하루 전이다.','회수 일지에는 한 줄이 더 적혀 있다. 무게가 매일 늘어난다.','가림이 하나 풀리고, 발신 주소가 드러난다. 처음 보는 주소인데, 어딘가 낯이 익다.','“아직 아무도 그 봉투를 열지 않았다. 당신만 빼고.”'],sec=$('cv-end-t');if(!sec)return;const st=S||{};
  sec.querySelector('.story').innerHTML=`<p class="ci-t">${hhmm(clock())} · 회수 일지 R-2026-083</p>`+TEND.map(x=>x.startsWith('“')?`<q>${esc(x)}</q>`:`<p>${esc(x)}</p>`).join('');
  sec.querySelector('.cv-score').textContent=st.t0?`${(MODES[st.mode]||MODES.r).name} 난이도 · 단서 ${Math.min(TN,(st.solved||[]).length)} / ${TN} · 실제 걸린 시간 ${fmt((st.tt||Date.now())-st.t0)} · 물때 ${st.used||0}회 · 오답 ${st.wrong||0}번`:'';
  const cf=sec.querySelector('.cv-code');if(cf&&!cf.dataset.b){cf.dataset.b=1;codeBind(cf,()=>{if(S&&!S.end&&S.step>=TN)location.href='index.html';else{location.hash='';location.reload()}})}if(!TRIAL&&cf){cf.hidden=true;sec.querySelector('.cv-tsave').textContent='정식판이 열려 있습니다.';const g=sec.querySelector('.cv-go2');if(g)g.hidden=false}sec.querySelector('.cv-treplay').onclick=()=>{if(confirm('체험판을 처음부터 다시 할까요?')){HR.CASE.reset();location.hash='';scrollTo(0,0)}}}
 function climax(){$('cv-intro').hidden=true;const C=document.createElement('section');C.className='cv-climax cctv';C.setAttribute('aria-label','야간 상황실 · 구 해령역 지하도 B구간 7번 승강장 CCTV'); C.innerHTML=`<div class="cl-top"><p class="cl-t"><span class="cc-rec" aria-hidden="true">● 녹화</span> 야간 상황실 · 지하도 B구간 7번 승강장 CCTV · 12월 16일 <b id="clT">03:28</b></p><p class="cl-s" id="clS">상황실 모니터에 승강장 카메라 다섯 대가 켜져 있다. 조명은 모두 화면 오른쪽 위에 있다. 저쪽 34기는 이 중 한 화면에 서 있다. 표를 돌려줄 수 있는 시간은 03:43까지.</p><div class="cl-bar"><i id="clBar"></i></div></div><div class="cl-stage cc-grid" id="clStage"></div><div class="cl-dlg" id="clDlg" hidden></div>`; $('main').appendChild(C);C.scrollIntoView({block:'start',behavior:'instant'});requestAnimationFrame(()=>C.scrollIntoView({block:'start',behavior:'instant'}));C.querySelector('#clS').setAttribute('aria-live','polite'); const st=C.querySelector('#clStage'),N=5,target=Math.random()*N|0,kinds=['man','woman','elder','man','woman'];let left=75,done=false,pen=0,sec=14; const ppl=[];for(let k=0;k<N;k++){const kind=k===target?'man':kinds[k];const b=document.createElement('button');b.type='button';b.className='cl-p'+(k===target?' tg':''); b.innerHTML=`<span class="cc-cam">CAM ${k+1} · B-07</span><span class="cc-lamp" aria-hidden="true"></span><span class="cc-floor" aria-hidden="true"></span><span class="cc-fig"><img src="assets/img/fig/${kind}-front.webp" alt=""><i class="sh"></i></span><span class="cc-ts">03:28:${String(sec).padStart(2,'0')}</span><span class="cc-noise" aria-hidden="true"></span>`;b.setAttribute('aria-label',`CCTV ${k+1}번 화면 · 조명은 오른쪽 위 · 그림자가 ${k===target?'오른쪽(조명 쪽)':'왼쪽'}으로 비침`);if(ASSIST())b.insertAdjacentHTML('beforeend',`<span class="cl-lb">그림자 ${k===target?'→':'←'}</span>`);st.appendChild(b);ppl.push(b); b.addEventListener('pointerenter',()=>{if(done)return;b.classList.add('glitch');setTimeout(()=>b.classList.remove('glitch'),450)}); b.addEventListener('click',()=>{if(done)return;if(k!==target){left-=10;pen++;scare(['아니야','나 말고','틀렸어'][pen%3]);b.classList.add('gone');b.disabled=true;b.setAttribute('aria-label',`CCTV ${k+1}번 화면 · 신호 없음`);$('clS').textContent=`CAM ${k+1} 화면이 잡음 속으로 꺼졌다. 그 사람이 아니었다. 시간이 흐른다.`;return}pick()})} srSay('야간 상황실 CCTV. 7번 승강장 카메라 다섯 대에 한 사람씩 서 있습니다. 조명은 모두 오른쪽 위에 있습니다. 저쪽 34기를 찾아 고르세요. 각 화면의 그림자 방향은 버튼 이름에 적혀 있습니다.');setTimeout(()=>{if(KBD)C.querySelector('.cl-p')?.focus()},400);SND.amb(true);const tick=setInterval(()=>{if(done)return;left--;if(left<=20)SND.heart();const m=28+Math.floor((75-left)/5);$('clT').textContent=`03:${String(Math.min(43,m)).padStart(2,'0')}`;sec=(sec+1)%60;C.querySelectorAll('.cc-ts').forEach(t=>t.textContent=`03:${String(Math.min(43,m)).padStart(2,'0')}:${String(sec).padStart(2,'0')}`);$('clBar').style.width=Math.max(0,left/75*100)+'%';if(left<=0)end('a')},1000);
  function pick(){done=true;clearInterval(tick);const d=$('clDlg');d.hidden=false;ppl[target].classList.add('on');
   d.innerHTML=`<p class="who">CAM ${target+1} · 반대로 선 그림자</p><p>화면 속 그 사람이 고개를 들어 카메라를 본다. 상황실 무전기에서 목소리가 흘러나온다.</p><p>“…왔네. 표, 가져왔어?”</p><p>승강장으로 내려가자, 그 사람이 물웅덩이 밖으로 손을 내민다. 손끝에서 물이 위로 떨어진다.</p><div class="ch"><button type="button" data-e="b">손에 쥐여 준다</button><button type="button" data-e="c">물 위에 내려놓는다</button><button type="button" data-e="a">표를 쥔 채 돌아선다</button></div>`;
   d.querySelector('button').focus();d.addEventListener('click',e=>{const b=e.target.closest('[data-e]');if(b){if(b.dataset.e==='b')scare('고마워');setTimeout(()=>end(b.dataset.e),b.dataset.e==='b'?700:0)}})}
  function end(k){done=true;clearInterval(tick);SND.amb(false);S.end=k;S.t1=Date.now();S.climax=0;mark(k);save();C.remove();location.hash='ending-'+k}}
 function prologue(done){const P=$('cv-pro');$('cv-intro').hidden=true;['a','b','c','d','t'].forEach(k=>{if($('cv-end-'+k))$('cv-end-'+k).hidden=true});P.hidden=false;let k=0;
  const sc=PRO;const draw=()=>{const x=sc[k];P.querySelector('.pro-bg').style.backgroundImage=`url(assets/img/${x.bg}.webp)`;
   const st=P.querySelector('.pro-st');st.innerHTML=`<p class="pro-t">${x.t}</p>${x.p.map(v=>v.startsWith('“')?`<q>${esc(v)}</q>`:`<p>${esc(v)}</p>`).join('')}${x.letter?'<div class="pro-letter" aria-hidden="true"><b>임용통지서</b><span>수험번호 34-<s>■■■■</s></span><span>배치 회수과 1팀 · 첫 출근 12월 15일 23시</span><i>네 자리는 이쪽에 비워 뒀어</i></div>':''}
<div class="pro-acts">${x.ch?x.ch.map(c=>`<button type="button" data-go="${c[1]}">${c[0]}</button>`).join(''):`<button type="button" data-go="next">${x.btn}</button>`}</div>`;
   st.classList.remove('in');void st.offsetWidth;st.classList.add('in');P.scrollIntoView({block:'start',behavior:'instant'});st.querySelector('button').focus({preventScroll:true});if(x.t==='23:03'){SND.ring();setTimeout(()=>SND.waves(),2600)}else if(x.id||x.t==='22:49')SND.rustle();
   st.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{const g=b.dataset.go;if(x.final){P.hidden=true;done();return}
    k=g==='next'?(x.to??k+1):sc.findIndex(y=>y.id===g);draw()}))};
  P.querySelector('.pro-skip').onclick=()=>{P.hidden=true;done()};draw()}
 $('cv-cont').addEventListener('click',()=>{S.open=true;save();location.href='index.html'});
 {const a=document.querySelector('#cv-intro .acts');if(a&&!a.querySelector('.cv-pcode')){a.insertAdjacentHTML('beforeend','<button type="button" class="b3 cv-pcode">다른 컴퓨터에서 이어하기</button>');a.querySelector('.cv-pcode').addEventListener('click',()=>cfgOpen('code'))}}

 /* 엔딩 뒤 소복이의 수사 일지: 내 플레이를 한 장으로 */
 function diary(k){if(!S)return;document.querySelector('.dy-bg')?.remove();const rows=logRows(S),fmt=s=>s>=3600?`${Math.floor(s/3600)}시간 ${Math.floor(s%3600/60)}분`:s>=60?`${Math.floor(s/60)}분 ${s%60}초`:`${s}초`;
  const tot=rows.reduce((a,r)=>a+r.sec,0),hints=rows.reduce((a,r)=>a+r.hint,0),wrong=rows.reduce((a,r)=>a+r.wrong,0),done=rows.filter(r=>r.done).length,peek=rows.filter(r=>r.peek).length;
  const chs=CH.map((n,i)=>{const rr=rows.filter(r=>r.ch===i+1);return {n:i+1,t:n,sec:rr.reduce((a,r)=>a+r.sec,0),hint:rr.reduce((a,r)=>a+r.hint,0),done:rr.filter(r=>r.done).length,all:rr.length}});
  const mx=Math.max(1,...chs.map(c=>c.sec));const stuck=rows.slice().sort((a,b)=>b.sec-a.sec)[0];
  const q=Object.entries(S.qt||{}).sort((a,b)=>a[0]-b[0]).map(([i,v])=>({i:+i,...v}));const qs=q.length>3?[q[0],q[Math.floor(q.length/2)],q[q.length-1]]:q;
  const E=ENDS[k]||['엔딩',''];
  const face=k==='d'?'sad':k==='b'?'worry':hints===0?'surprise':'proud';
  const say=k==='d'?'시간이 다 됐어요… 그래도 여기까지 온 건 신입님이에요. 다음엔 제가 더 빨리 도와줄게요.':k==='b'?'신입님… 무사한 거 맞죠? 다른 결말도 있대요. 한 번 더 같이 가요.':k==='c'?'열세 번째 표를 찾아냈어요! 공단 역사에 남을 수사예요, 신입님.':hints===0?'힌트 없이 끝까지!? 신입님, 혹시 저보다 공단을 잘 아는 거 아니에요?':hints<=3?'힌트도 거의 안 쓰고! 정말 잘했어요, 신입님.':'끝까지 함께해서 기뻤어요. 다음 출근 때도 제가 옆에 있을게요.';
  const o=document.createElement('div');o.className='dy-bg';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-labelledby','dyT');
  o.innerHTML=`<div class="dy"><button type="button" class="dy-x" aria-label="닫기">×</button>
<div class="dy-hd"><div class="dy-gh">${GHOST(face,120)}</div><div><p class="dy-k">해령시 안개관리공단 · 사건 파일 34-0333</p><h2 id="dyT">소복이의 수사 일지</h2><p class="dy-end"><b>${E[0]}</b> · ${esc(E[1])} <span>${(MODES[S.mode]||MODES.r).name}</span></p></div></div>
<div class="dy-say">${esc(say)}</div>
<div class="dy-stat"><div><b>${fmt(tot)}</b><small>누리집을 본 시간</small></div><div><b>${done} / ${rows.length}</b><small>푼 단서</small></div><div><b>${hints}번</b><small>힌트${peek?` · 정답 보기 ${peek}`:''}</small></div><div><b>${wrong}번</b><small>헛짚은 횟수</small></div></div>
<h3>장마다</h3><div class="dy-ch">${chs.map(c=>`<div class="dy-row"><span class="dy-cn">${c.n}장 · ${esc(c.t)}</span><span class="dy-bar"><i style="width:${Math.max(3,Math.round(c.sec/mx*100))}%"></i></span><span class="dy-cv">${fmt(c.sec)}${c.hint?` · 힌트 ${c.hint}`:''}</span></div>`).join('')}</div>
${stuck&&stuck.sec>0?`<h3>가장 오래 머문 단서</h3><p class="dy-stuck"><b>단서 ${stuck.n} · ${esc(stuck.t)}</b> ${fmt(stuck.sec)}${stuck.hint?` · 힌트 ${stuck.hint}번`:''}${stuck.wrong?` · 헛짚음 ${stuck.wrong}번`:''} <em>${stuck.sec>=600?'여기서 정말 고생했죠? 저도 같이 머리 싸맸어요.':'그래도 금방 찾아냈어요!'}</em></p>`:''}
${qs.length?`<h3>수첩에 옮겨 적은 문장</h3><ul class="dy-q">${qs.map(x=>`<li><q>${esc(x.t)}</q><small>단서 ${x.i+1} · ${esc(x.s||'')}</small></li>`).join('')}</ul>`:''}
<div class="dy-a"><button type="button" class="dy-print">인쇄 · PDF로 저장</button><button type="button" class="dy-ok">닫기</button></div></div>`;
  document.body.appendChild(o);const close=()=>{o.remove();document.querySelector('.cv-diary')?.focus()};o.querySelector('.dy-x').onclick=close;o.querySelector('.dy-ok').onclick=close;o.addEventListener('click',e=>{if(e.target===o)close()});o.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  o.querySelector('.dy-print').onclick=()=>{document.documentElement.classList.add('dy-printing');print();setTimeout(()=>document.documentElement.classList.remove('dy-printing'),500)};o.querySelector('.dy-ok').focus()}
 HR._diary=diary;
 ['a','b','c','d'].forEach(k=>{const sec=$('cv-end-'+k),acts=sec?.querySelector('.acts');if(!acts||acts.querySelector('.cv-diary'))return;acts.insertAdjacentHTML('afterbegin','<button type="button" class="b1 cv-diary">소복이의 수사 일지</button>');acts.querySelector('.cv-diary').addEventListener('click',()=>diary(k))});
 const cardOpen=(k,side)=>lazy('card').then(m=>m.open(k,side));
 ['a','b','c','d'].forEach(k=>{const sec=$('cv-end-'+k),acts=sec?.querySelector('.acts');if(!acts||acts.querySelector('.cv-card'))return;acts.insertAdjacentHTML('afterbegin','<button type="button" class="b2 cv-card">결과 카드 저장</button>');acts.querySelector('.cv-card').addEventListener('click',()=>cardOpen(k))});
 HR._card=(k,side)=>lazy('card').then(m=>m.draw(k,side)).then(c=>c.toDataURL('image/png'));HR._cardOpen=cardOpen;
 document.querySelectorAll('.cv-replay').forEach(b=>b.addEventListener('click',()=>{location.hash='';scrollTo(0,0)}));
 document.querySelectorAll('.cv-other').forEach(b=>b.addEventListener('click',()=>{if(!S)return;S.end=b.dataset.to;save();location.hash='ending-'+S.end}));
}


/* ---------- 소리 (Web Audio로 즉석 합성 · 기본 꺼짐) ---------- */
const VOL=()=>{const v=+ls.get('hr-case-vol');return ls.get('hr-case-vol')==null||isNaN(v)?.8:Math.min(1,Math.max(0,v/100))};
const SND=(()=>{let C=null,M=null,NB=null,amb=null;const on=()=>ls.get('hr-case-sound')==='1';const vol=()=>{if(M&&C)M.gain.setTargetAtTime(.55*VOL(),C.currentTime,.05)};
 const init=()=>{if(C)return C;const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;C=new A();M=C.createGain();M.gain.value=.55*VOL();M.connect(C.destination);
  NB=C.createBuffer(1,C.sampleRate*2,C.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return C};
 const ok=()=>{if(!on())return false;init();if(!C)return false;if(C.state==='suspended')C.resume();return true};
 const env=(g,t,v,a,d)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
 const tone=(f,d,type='sine',v=.15,a=.01,w=0,f2)=>{if(!ok())return;const t=C.currentTime+w,o=C.createOscillator(),g=C.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);env(g,t,v,a,d);o.connect(g).connect(M);o.start(t);o.stop(t+a+d+.05)};
 const noise=(d,v=.2,type='bandpass',fr=1000,q=1,w=0,fr2,a=.01)=>{if(!ok())return;const t=C.currentTime+w,src=C.createBufferSource(),f=C.createBiquadFilter(),g=C.createGain();src.buffer=NB;src.loop=true;f.type=type;f.frequency.setValueAtTime(fr,t);if(fr2)f.frequency.exponentialRampToValueAtTime(fr2,t+d);f.Q.value=q;env(g,t,v,a,d);src.connect(f).connect(g).connect(M);src.start(t,Math.random());src.stop(t+a+d+.05)};
 return {on,ok,vol,unlock(){if(on())ok()},
  set(v){ls.set('hr-case-sound',v?'1':null);if(v){ok();this.chime();if(this._want)this.bed(this._want)}else{this.amb(false);this.bed(null)}},
  want(k){this._want=k;this.bed(k)},
  beep:d=>tone(880,d/1000,'square',.05,.005),
  dtmf(k){const r=[697,770,852,941],c=[1209,1336,1477],i='123456789*0#'.indexOf(k);if(i<0)return;tone(r[Math.floor(i/3)],.13,'sine',.06);tone(c[i%3],.13,'sine',.06)},
  click(){noise(.05,.15,'highpass',3000,1)},
  knock(){for(let k=0;k<3;k++){tone(95,.09,'sine',.35,.003,k*.17,70);noise(.05,.12,'lowpass',300,1,k*.17)}},
  radio(){noise(.28,.16,'bandpass',1700,2.5);noise(.12,.1,'highpass',3200,1,.32);tone(1200,.06,'square',.03,.002,.05)},
  anom(){tone(1318,.5,'sine',.03,.02);tone(1976,.7,'sine',.018,.05,.12,1760)},
  stamp(){noise(.12,.5,'lowpass',400,1);tone(90,.18,'sine',.45,.005,0,55)},
  pen(){[0,80,150,240,300].forEach((d,k)=>setTimeout(()=>noise(.05,.1,'bandpass',2800+k*350,1),d))},
  chime(){tone(660,.6,'sine',.12,.01,.08);tone(990,.8,'sine',.08,.01,.2)},
  wrong(){tone(130,.3,'sawtooth',.08,.01,0,90)},
  hint(){tone(520,.4,'triangle',.07,.02,0,700)},
  fog(){noise(2.2,.25,'lowpass',300,.7,0,1400,.8)},
  scare(){noise(.7,.7,'highpass',900,.5,0,4000,.003);tone(55,.9,'sawtooth',.5,.005);tone(233,.7,'square',.12,.005);tone(247,.7,'square',.12,.005)},
  whisper(){const w=Math.random()*.2;noise(.9,.07,'bandpass',1800+Math.random()*1400,9,w,900,.15);noise(.6,.05,'bandpass',3200,12,w+.25,2000,.1)},
  gasp(){noise(.35,.15,'bandpass',1200,3,0,2600,.02)},
  heart(){tone(60,.12,'sine',.5,.005);tone(52,.14,'sine',.4,.005,.22)},
  step(){noise(.06,.18,'lowpass',500,1)},
  ring(){for(let k=0;k<2;k++){tone(440,.9,'sine',.08,.02,k*1.6);tone(480,.9,'sine',.08,.02,k*1.6)}},
  waves(){noise(3.5,.3,'lowpass',250,.6,0,900,1.4);noise(3,.2,'lowpass',400,.6,1.6,1200,1.2)},
  rustle(){for(let k=0;k<4;k++)noise(.08,.12,'highpass',2500,1,k*.07)},
  thud(){tone(70,.8,'sine',.4,.01,0,40);noise(.5,.15,'lowpass',200,1)},
  /* 회차별 배경 소리: 'day'(2회차 · 끝나지 않는 낮) · 'y91'(3회차 · 무전 잡음과 렌즈 모터) */
  bed(kind){if(this._bed){const b=this._bed;this._bed=null;try{b.g.gain.setTargetAtTime(0,C.currentTime,.5);setTimeout(()=>{b.stop.forEach(f=>{try{f()}catch(e){}});clearInterval(b.iv)},1800)}catch(e){}}
   if(!kind||!ok())return;const g=C.createGain();g.gain.value=0;g.connect(M);const stop=[];const src=(type,fr,q,v,dst)=>{const n=C.createBufferSource();n.buffer=NB;n.loop=true;n.loopStart=Math.random();const f=C.createBiquadFilter();f.type=type;f.frequency.value=fr;f.Q.value=q;const gg=C.createGain();gg.gain.value=v;n.connect(f).connect(gg).connect(dst||g);n.start();stop.push(()=>n.stop());return {n,f,gg}};
   const lfo=(fr,depth,param,type='sine')=>{const o=C.createOscillator();o.type=type;o.frequency.value=fr;const d=C.createGain();d.gain.value=depth;o.connect(d).connect(param);o.start();stop.push(()=>o.stop());return o};
   let iv=0;
   if(kind==='day'){const ci=src('bandpass',4600,6,.0);lfo(28,.05,ci.gg.gain,'square');lfo(.09,.035,ci.gg.gain);ci.gg.gain.value=.05;const ci2=src('bandpass',5400,9,.03);lfo(23,.025,ci2.gg.gain,'square');
    src('lowpass',320,.7,.35);const w=src('lowpass',700,.5,.12);lfo(.06,300,w.f.frequency);
    iv=setInterval(()=>{if(Math.random()<.35){const t=C.currentTime;for(let k=0;k<2;k++)tone(1500-k*120,.45,'triangle',.018,.06,k*.5,950)}},9000)}
   else if(kind==='y91'){const st=src('bandpass',2600,1.2,.07);lfo(.13,.025,st.gg.gain);src('highpass',5000,.7,.02);
    const o=C.createOscillator();o.type='sawtooth';o.frequency.value=46;const of=C.createBiquadFilter();of.type='lowpass';of.frequency.value=170;const og=C.createGain();og.gain.value=.22;o.connect(of).connect(og).connect(g);o.start();stop.push(()=>o.stop());lfo(.25,.12,og.gain);
    const wh=C.createOscillator();wh.frequency.value=220;const wg=C.createGain();wg.gain.value=.012;wh.connect(wg).connect(g);wh.start();stop.push(()=>wh.stop());lfo(.25,6,wh.frequency);
    iv=setInterval(()=>{if(Math.random()<.5)for(let k=0;k<3+Math.random()*4;k++)noise(.03,.08,'highpass',3500,1,k*.06+Math.random()*.05)},2600)}
   g.gain.setTargetAtTime(kind==='day'?.5:.55,C.currentTime,1.5);this._bed={g,stop,iv}},
  squelch(){noise(.18,.22,'bandpass',2200,2);tone(1650,.08,'square',.03,.002,.2);noise(.5,.1,'bandpass',2600,1.5,.28,1800)},
  amb(v){if(!v){if(amb){try{amb.g.gain.setTargetAtTime(0,C.currentTime,.4);const a=amb;setTimeout(()=>{a.n.stop();a.o.stop();a.o2.stop()},1500)}catch(e){}amb=null}return}
   if(amb||!ok())return;const g=C.createGain();g.gain.value=0;g.connect(M);const n=C.createBufferSource();n.buffer=NB;n.loop=true;const f=C.createBiquadFilter();f.type='lowpass';f.frequency.value=380;n.connect(f).connect(g);
   const o=C.createOscillator();o.frequency.value=55;const og=C.createGain();og.gain.value=.25;o.connect(og).connect(g);const o2=C.createOscillator();o2.frequency.value=82.4;const og2=C.createGain();og2.gain.value=.12;o2.connect(og2).connect(g);
   const lfo=C.createOscillator();lfo.frequency.value=.07;const lg=C.createGain();lg.gain.value=180;lfo.connect(lg).connect(f.frequency);lfo.start();
   n.start();o.start();o2.start();g.gain.setTargetAtTime(.22,C.currentTime,1.2);amb={g,n,o,o2}}}})();
HR.SND=SND;
let KBD=false;try{KBD=sessionStorage.getItem('hr-kbd')==='1'}catch(e){}const setK=v=>{KBD=v;try{v?sessionStorage.setItem('hr-kbd','1'):sessionStorage.removeItem('hr-kbd')}catch(e){}};addEventListener('keydown',e=>{if((e.key==='Tab'||e.key==='Enter'||e.key===' ')&&!KBD)setK(true)},true);addEventListener('pointerdown',e=>{if(KBD&&e.pointerType)setK(false)},true);
const srSay=t=>{let r=document.getElementById('srLive');if(!r){r=document.createElement('div');r.id='srLive';r.className='sr';r.setAttribute('aria-live','assertive');document.body.appendChild(r)}r.textContent='';setTimeout(()=>r.textContent=t,80)};
addEventListener('pointerdown',()=>SND.unlock(),{once:true,capture:true});addEventListener('keydown',()=>SND.unlock(),{once:true,capture:true});
/* ---------- 보조 기능 ---------- */
const ASSIST=()=>ls.get('hr-case-assist')==='1',MREAD=()=>ls.get('hr-case-mread')==='1';
HR.caseAssist=ASSIST;
const applyRead=()=>document.documentElement.classList.toggle('mread',MREAD());applyRead();
/* ---------- 도전 과제 ---------- */
const ACHK='hr-case-ach';const achGot=()=>{try{return JSON.parse(ls.get(ACHK)||'{}')}catch(e){return {}}};
const ACH=[
 ['first','첫 출근','아무 엔딩이나 본다'],['true','열세 번째 표','진엔딩을 본다'],['all','네 갈래의 밤','엔딩 네 개를 모두 본다'],
 ['nohint','물때 없이','힌트를 한 번도 쓰지 않고 엔딩 A·B·C 중 하나를 본다'],['nopeek','기록을 믿은 사람','정답 보기 없이 진엔딩을 본다'],['board','수사 기록관','추리 보드 세 장을 모두 한 번에 맞힌다'],
 ['name','이름을 지킨 사람','백야의 그림자에게 이름 대신 수험번호로 답한다'],['untouched','닿지 않은 사람','커튼을 치지 않고, 한 번도 잡히지 않고 백야를 버틴다'],['curtain','커튼 뒤에서','커튼을 쳐서 백야를 피한다'],
 ['clear','맑은 정신','안개 잠금에 한 번도 걸리지 않고 엔딩을 본다'],['early','일찍 나선 사람','첫 출근까지 8시간 넘게 남기고 엔딩을 본다'],['morse','등대지기의 귀','등대의 신호를 힌트 없이 푼다'],
 ['operator','교환원','상황실에서 서로 다른 내선 8곳에 전화를 건다'],['locker','B열 열람자','이름표를 소리 내어 읽지 않고, 두드리는 칸은 열지 않고, B열을 모두 열람한다'],['anom','회수반','누리집의 이상 현상 12개를 모두 회수한다'],
 ['other','저쪽의 수첩','2회차를 끝까지 마친다'],['keeper','등대지기','3회차를 끝까지 마친다'],['late','늦은 출근','???',1],['night','밤이 온 도시','???',1],['dawn','열세 번째 낮의 끝','???',1]];
function achieve(id,quiet){if(TRIAL)return;const g=achGot();if(g[id])return;g[id]=Date.now();ls.set(ACHK,JSON.stringify(g));if(S){S.newAch=[...(S.newAch||[]),id];save()}const a=ACH.find(x=>x[0]===id);if(!quiet&&a){toast(`도전 과제 달성 · ${a[1]}`);SND.chime()}}
function achEnd(e){if(!S)return;const f=found();achieve('first',1);if(e==='c')achieve('true',1);if(['a','b','c','d'].every(k=>f[k]))achieve('all',1);
 if(e!=='d'&&!(S.used))achieve('nohint',1);if(e==='c'&&!S.peek)achieve('nopeek',1);if(e!=='d'&&!S.lv)achieve('clear',1);
 if(e!=='d'&&left()>=480)achieve('early',1);if(e==='d')achieve('late',1)}
HR.caseAch=()=>{const g=achGot();return ACH.map(a=>({id:a[0],t:a[1],d:a[3]&&!g[a[0]]?'숨겨진 도전 과제':a[2],got:!!g[a[0]]}))};

/* ---------- 상황실 전화 (민원서비스 › 전화 연결) ---------- */
HR.caseCall=num=>SIDEON?(HR._mods.more?HR._mods.more.sideCall(num):{who:'연결 중',v:{pitch:.8,rate:.95},l:['(잡음 때문에 연결이 끊겼다. 잠시 뒤 다시 걸어 보세요)']}):_caseCall(num);const _caseCall=num=>{const st=S||{},sol=st.solved||[],end=st.end,R=i=>!!S&&(end||st.step>=i||sol.includes(i)),mir=document.documentElement.classList.contains('mirror');
 const g=HR.H?.[new Date().getHours()]??0,LV=HR.LV?.[g]?.n||'';const V={n:{pitch:1,rate:1},low:{pitch:.7,rate:.88},old:{pitch:.6,rate:.8},kid:{pitch:1.4,rate:1.05},me:{pitch:.8,rate:.9}};
 let r=null;const n=num.replace(/^0+(?=\d{3})/,'');
 switch(num){
  case '0333':r=mir?{who:'저쪽 야간 상황실',v:V.low,l:['…이쪽 상황실.','34기? 거기 있지. 목소리 들려.','이름 불러 줄게. 대답만 해.']}:{who:'야간 상황실',v:V.n,l:['해령시 안개관리공단 야간 상황실입니다.',`현재 안개 ${g}등급 ${LV}입니다.`,'이름을 부르는 소리, 처음 보는 물건, 조금 달라진 가족을 신고하시려면 지금 말씀해 주십시오.','(수화기 너머로 4초 동안 파도 소리만 이어진다)']};break;
  case '300':r={who:'예보과 자동 안내',v:V.n,l:['예보과 자동 안내입니다.','오늘 새벽 백야 예보, 3시 10분부터 3시 43분까지.','백야 중에는 창밖을 보지 마십시오. 33분이 지나면 다시 밤이 됩니다.']};break;
  case '311':r={who:'예보과 하이연 주임',v:{pitch:1.15,rate:1.1},l:end==='c'?['하이연이에요! 물비늘에 등대가 두 개 보였어요.','저쪽에도 불이 켜졌대요. 예보 틀린 거 처음으로 기분 좋네요.']:['하이연입니다. 지금 물비늘 보느라 전화 못 받아요.','메시지 남기시면… 아, 잠깐. 신입이에요?','왼쪽 골목으로 가지 마요. 이유는 묻지 말고.',...(R(20)||st.wnClue?['그리고 그 표, 손으로 주지 마요. 물 위에. 아시죠?']:[])]};break;
  case '120':r={who:'회수과',v:V.n,l:['회수과입니다. 출동 요청은 야간 상황실, 내선 0333으로 해 주십시오.','지금 1팀은 현장에 나가 있습니다.']};break;
  case '121':r={who:'회수과 1팀장 도윤재',v:V.low,l:end==='c'?['…수고했다.','이름은 내일 알려 줘. 오늘 밤 살아서 퇴근했으니까.']:end==='b'?['(아무도 받지 않는다. 수화기 너머에서 밧줄을 세 번 감는 소리가 난다)']:!S?['도윤재. 용건만.','신입이면 내일 23시에 보자. 이름은 아직 말하지 마.']:R(12)?['…일기장 봤구나. 그 말투, 내 거 아니야.','저쪽에도 나 같은 놈이 있겠지. 그쪽 34기를 맡고 있을 거고.','그놈도 지금쯤 신입 걱정하고 있을 거다.']:['34기? 봉투 열었으면 열었다고 해. 혼나지 않아.','대신 오늘 밤 누가 네 이름을 부르면, 대답하지 마.']};break;
  case '401':r={who:'해령 등대',v:V.old,morse:1,l:end==='c'?['(신호가 처음 듣는 무늬로 바뀌어 있다. 두 개의 빛이 번갈아 깜빡이는 소리)','…저쪽에도 불이 켜졌구나. 고맙다, 아가.']:['(신호음이 길게, 짧게 이어진다)','• ━ ━ ━ ━   ━ ━ ━ ━ •   ━ ━ ━ ━ •   • ━ ━ ━ ━',...(R(17)?['…아가니? 등실은 늘 열려 있단다. 돌아올 길만 기억하렴.']:[])]};break;
  case '140':r={who:'민원과',v:V.n,l:['민원과입니다. 상담은 내선 141, 마서진 상담관이 도와드립니다.']};break;
  case '141':r={who:'민원과 상담관 마서진',v:{pitch:1.05,rate:.95},fade:1,l:['민원과 상담관 마서진입니다. 편하게 말씀하세요.','…네. 네. 그러셨군요.','통화가 끝나면 지금 나눈 이야기가 조금 흐릿해질 수 있어요. 정상적인 절차예요.']};break;
  case '230':r={who:'유실물과',v:V.n,l:['유실물과입니다. 보관 물품 확인은 내선 231로 연결해 드립니다.']};break;
  case '231':r={who:'유실물과 계약직 모래',v:V.kid,l:['…누구야? 이쪽 사람이네.','저쪽 물건이면 백야 때만 돌려줄 수 있어. 처음 찾은 곳에서, 마지막에 가진 사람이.','나도 원래 저쪽 거였어. 쉿.']};break;
  case '160':r={who:'인사과 자동 안내',v:V.n,l:['인사과 자동 안내입니다.',`제34기 34-0333 첫 출근 등록 건수, ${sol.length>=12||end?'2건':'1건'}입니다.`,end==='c'?'저쪽 명단 등록 건수, 1건. 정상입니다.':'중복 등록은 출근 당일 먼저 출입한 쪽으로 정리됩니다.']};break;
  case '101':r={who:'이사장실',v:V.n,l:['이사장실입니다. 지금은 받을 수 없습니다.','(전화가 끊기기 직전, 낮은 목소리) …봉투는 열지 말라고 했는데.']};break;
  case '0343':case '343':if(!(mir||sol.includes(9)||end)){r={who:'안내',v:V.n,l:['없는 번호입니다. 번호를 확인하시고 다시 걸어 주십시오.','(끊기기 직전, 아주 작게) …34기?']};break}
   r=end==='c'?{who:'저쪽 34기',v:V.me,l:['…여보세요? 너구나.','여기 밤이 왔어. 사람들이 처음으로 잠들었어. 엄마가 내 이름을 불렀어.','고마워. 이제 네 이름은 네 거야.'],ach:'night'}:end==='b'?{who:'저쪽 34기',v:V.me,l:['(당신의 목소리로 녹음된 안내) 지금은 7번 자리에 있어 전화를 받을 수 없습니다.']}:{who:'저쪽 34기 · 음성 사서함',v:V.me,l:['…나야. 아니, 너야.','여기는 계속 낮이야. 밤이 안 와서 다들 이름을 잊어 가.','내일 7번 자리에서 기다릴게. 이름 부르면, 대답해 줘.']};break;
  case '7':case '07':r={who:'해령행 막차 좌석 안내',v:V.low,l:['해령행 막차 좌석 안내입니다.','7번 좌석은 예약되어 있습니다. 예약자, 34-0333.','표를 가진 분만 탑승하실 수 있습니다.']};break;
  case '1991':r={who:'등실',v:V.old,l:['(점검 신호 확인음)','등실 출입이 허가되었습니다.','…아가, 신호를 기억했구나.']};break;
  case '112':case '119':r={who:'안내',v:V.n,l:['해령시에서 안개 관련 신고는 야간 상황실이 받습니다.','내선 0333을 눌러 주십시오.']};break}
 if(!r)r=Math.random()<.15?{who:'알 수 없음',v:V.low,l:['연결할 수 없는 번호입니다.','(파도 소리 사이로 누군가 속삭인다) …34기?']}:{who:'안내',v:V.n,l:['연결할 수 없는 번호입니다. 번호를 확인하시고 다시 걸어 주십시오.']};
 const known=['0333','300','311','120','121','401','140','141','230','231','160','101','0343','7','1991'];
 if(known.includes(num)||num==='343'||num==='07'){let c=[];try{c=JSON.parse(ls.get('hr-case-calls')||'[]')}catch(e){}const k=num==='343'?'0343':num==='07'?'7':num;if(!c.includes(k)){c.push(k);ls.set('hr-case-calls',JSON.stringify(c))}if(c.length>=8)achieve('operator')}
 if(r.ach)achieve(r.ach);if(S&&!S.end&&document.body.dataset.page!=='play')spendT(3);return r};
/* ---------- 나눠 불러오는 코드 (2·3회차 · 보관소 → case-more.js, 결과 카드 → case-card.js, B열 보관함 → case-locker.js) ---------- */
const S2K='hr-case2',S3K='hr-case3',rdj=k=>{try{return JSON.parse(ls.get(k)||'null')}catch(e){return null}};
const found2=()=>rdj('hr-case2-end')||{},found3=()=>rdj('hr-case3-end')||{};
HR._mods=HR._mods||{};const LZ={};const lazy=n=>LZ[n]||(LZ[n]=new Promise((res,rej)=>{if(HR._mods[n])return res(HR._mods[n]);const sc=document.createElement('script');sc.src='assets/case-'+n+'.js?v=2.63';sc.onload=()=>HR._mods[n]?res(HR._mods[n]):rej(new Error('module '+n));sc.onerror=()=>{delete LZ[n];rej(new Error('load '+n))};document.head.appendChild(sc)}));
HR.lazy=lazy;HR.caseLocker=()=>lazy('locker').then(m=>m.open());
/* ---------- 이상 현상 (누리집 곳곳에 잠깐 나타나는 도래물) ---------- */
const ANK='hr-case-anom';const anGot=()=>{try{return JSON.parse(ls.get(ANK)||'{}')}catch(e){return {}}};
const swapT=(sel,to)=>()=>{const e=document.querySelector(sel);if(!e)return null;const dc=e.dataset.count,fin=dc?(+dc).toLocaleString()+(e.dataset.suf||''):null,o=fin||e.innerHTML;e.innerHTML=typeof to==='function'?to(fin||e.textContent):to;return {el:e,undo:()=>{e.innerHTML=o}}};
const addN=(sel,html,tag,where)=>()=>{const p=document.querySelector(sel);if(!p)return null;const n=document.createElement(tag);n.className='anom-add';n.innerHTML=html;where==='after'?p.after(n):p.appendChild(n);return {el:n,undo:()=>n.remove()}};
const oneCh=t=>{const ix=[...t].map((c,i)=>/[가-힣]/.test(c)?i:-1).filter(i=>i>=0);if(!ix.length)return esc(t);const k=ix[Math.floor(ix.length/2)],a=[...t];a[k]=a[k]==='저'?'이':'저';return esc(a.join(''))};
const ANOM=[
 ['title','한 글자 바뀐 제목','첫 화면','home','','첫 화면 게시판 제목 한가운데 글자가 잠깐 「저」로 바뀌었다. 이쪽 글을 저쪽 글자로 읽은 누군가가 있다.',swapT('#brows a:first-child b',oneCh)],
 ['greet','뒤바뀐 인사말','기관소개','about','greeting','인사말이 잠깐 “안개가 걷히지 않도록, 해령은 저쪽이 지킵니다.”로 보였다. 저쪽 이사장의 인사말이다.',swapT('section[data-v=greeting] blockquote','“안개가 걷히지 않도록,<br>해령은 저쪽이 지킵니다.”')],
 ['hist','꺼진 등대','기관소개','about','history','연혁의 1991년이 잠깐 「등대 소등」으로 적혀 있었다. 같은 해, 저쪽 등대는 꺼졌다.',swapT('section[data-v=history] .tl .ev:nth-child(3) h5','공단 설립 · 등대 소등')],
 ['staff','명부의 빈 이름','기관소개','about','staff','직원 명부 맨 위에 한 줄이 더 있었다. 회수과 34기, 이름 칸은 비어 있고 내선은 0343.',addN('section[data-v=staff] tbody tr:first-child','<td data-l="부서"><b style="font-weight:700">회수과</b></td><td data-l="직위">34기</td><td data-l="이름" style="color:var(--g5)">(이름 없음)</td><td data-l="담당 업무" style="text-align:left">저쪽에서 출근 대기</td><td data-l="전화" class="num">1588-0333 (내선 0343)</td>','tr','after')],
 ['fognow','관측 기록의 자리','안개정보','fog','now','실시간 안개 현황의 출몰 주의 장소가 잠깐 「관측동 7번 자리」였다. 지금 당신이 앉은 자리다.',swapT('#fw .kv > div:nth-child(3) dd','관측동 7번 자리')],
 ['rule','열 번째 수칙','안개정보','fog','rules','행동수칙 맨 끝에 없는 수칙이 하나 붙어 있었다. “이 수칙을 끝까지 읽은 사람은 뒤를 보십시오. …아니, 보지 마십시오.”',addN('section[data-v=rules] .rlist','<b>이 수칙을 끝까지 읽은 사람은 뒤를 보십시오</b><span>…아니, 보지 마십시오.</span>','li')],
 ['lost','주인을 찾는 수첩','민원서비스','civil','lost','유실물 목록 맨 위 물건이 잠깐 「34기 수첩 (이름 칸이 지워짐)」이었다. 보관 장소는 적혀 있지 않았다.',swapT('#lb tr:first-child td[data-l=물품명]','<b style="font-weight:500">34기 수첩</b><br><small style="color:var(--g5)">이름 칸이 지워짐. 주인이 찾는 중.</small>')],
 ['faq','잊어버린 질문','민원서비스','civil','faq','자주 묻는 질문 첫 줄이 잠깐 “제 이름이 무엇이었나요?”였다. 답은 적혀 있지 않았다.',swapT('.faq details:first-of-type summary','제 이름이 무엇이었나요?')],
 ['photo','돌아선 사람들','알림마당','notice','post','행사 사진 속 사람들이 잠깐 모두 반대쪽을 보고 서 있었다. 그림자가 반대로 서는 쪽의 사진이다.',()=>{const e=document.querySelector('section[data-v=post]:not([hidden]) .pfig img');if(!e)return null;e.classList.add('anom-flip');return {el:e,undo:()=>e.classList.remove('anom-flip')}}],
 ['mgmt','한 명 많은 정원','정보공개','info','mgmt','경영공시 정원이 잠깐 한 명 더 많았다. 아직 오지 않은 사람 몫까지 세어 둔 숫자다.',swapT('.stat > div:nth-child(2) b',t=>esc(t.replace(/\d+/,n=>+n+1)))],
 ['result','없는 합격 번호','열린채용','recruit','result','합격자 수험번호 사이에 잠깐 34-0343이 있었다. 이쪽 명단에는 없는 번호다.',swapT('section[data-v=result] span.box:nth-of-type(7)','34-0343')],
 ['talent','돌아오지 않는 사람','열린채용','recruit','talent','인재상 세 번째가 잠깐 「돌아오지 않는 사람」이었다. 저쪽 공단이 찾는 사람이다.',swapT('.talent > div:nth-child(3) b','돌아오지 않는 사람')]];
let AN=null,anT=null;
const anSub=()=>{const h=decodeURIComponent(location.hash.slice(1));if(/^post-\d+$/.test(h))return 'post';const m=(HR.MENU||[]).find(x=>x.k===document.body.dataset.page);return m?(m.sub.some(s=>s[0]===h)?h:m.sub[0][0]):''};
const anSay=t=>{let r=document.getElementById('anomSr');if(!r){r=document.createElement('div');r.id='anomSr';r.className='sr';r.setAttribute('aria-live','polite');document.body.appendChild(r)}r.textContent='';setTimeout(()=>r.textContent=t,60)};
function anOff(){if(!AN)return;AN.jb?.remove();const {r}=AN;r.el.classList.remove('anom-on','anom-hl');['tabindex','role','aria-label'].forEach(a=>r.el.removeAttribute(a));r.undo();AN=null}
function anPlan(first){clearTimeout(anT);if(TRIAL||!S||document.body.dataset.page==='play')return;const g=anGot();if(Object.keys(g).length>=ANOM.length&&!achGot().anom)achieve('anom');const pg=document.body.dataset.page,sub=anSub();
 const c=ANOM.filter(a=>!g[a[0]]&&a[3]===pg&&(a[4]===''||a[4]===sub));if(!c.length)return;
 anT=setTimeout(()=>anShow(c[Math.floor(Math.random()*c.length)]),(first?6:24)*1000+Math.random()*(first?8000:20000))}
function anShow(a){if(ENC||document.visibilityState!=='visible'||document.querySelector('.case-inter')){anT=setTimeout(()=>anShow(a),3000);return}
 const r=a[6]();if(!r){anT=setTimeout(()=>anShow(a),2500);return}const b=r.el.getBoundingClientRect();
 if(b.bottom<60||b.top>innerHeight-40||!b.width){r.undo();anT=setTimeout(()=>anShow(a),2500);return}
 const hl=ASSIST();AN={a,r};r.el.classList.add('anom-on');if(hl)r.el.classList.add('anom-hl');r.el.tabIndex=0;r.el.setAttribute('role','button');r.el.setAttribute('aria-label','이상 현상 · 눌러서 회수');
 SND.anom();if(hl){anSay('누리집 한 곳이 잠깐 달라졌습니다. 이상 현상을 눌러 회수할 수 있습니다.');const jb=document.createElement('button');jb.type='button';jb.className='anom-jump';jb.textContent='달라진 곳으로 가기';jb.onclick=()=>{jb.remove();r.el.scrollIntoView({block:'center'});r.el.focus()};document.body.appendChild(jb);AN.jb=jb;if(KBD)jb.focus()}
 anT=setTimeout(()=>{if(AN&&AN.a===a){anOff();anPlan()}},(hl?10:4.5)*1000)}
function anTake(){if(!AN)return;const {a,r}=AN,b=r.el.getBoundingClientRect();clearTimeout(anT);anOff();const g=anGot();g[a[0]]=Date.now();ls.set(ANK,JSON.stringify(g));const n=Object.keys(g).length;
 const f=document.createElement('div');f.className='anom-stamp';f.setAttribute('aria-hidden','true');f.textContent='회수';f.style.left=(b.left+b.width/2)+'px';f.style.top=(b.top+b.height/2)+'px';document.body.appendChild(f);setTimeout(()=>f.remove(),1300);
 SND.stamp();toast(`도래물 회수 · ${a[1]} (${n}/${ANOM.length})`);if(n>=ANOM.length)achieve('anom');HR.caseRedraw?.();anPlan()}
document.addEventListener('click',e=>{if(AN&&e.target.closest('.anom-on')){e.preventDefault();e.stopPropagation();anTake()}},true);
document.addEventListener('keydown',e=>{if(AN&&(e.key==='Enter'||e.key===' ')&&e.target.closest?.('.anom-on')){e.preventDefault();e.stopPropagation();anTake()}},true);
addEventListener('hashchange',()=>{anOff();setTimeout(()=>anPlan(1),60)});
HR.caseAnom=()=>{const g=anGot();return ANOM.map(a=>({id:a[0],t:a[1],area:a[2],got:!!g[a[0]]}))};
HR._anomShow=id=>{const a=ANOM.find(x=>x[0]===id);if(a){clearTimeout(anT);anOff();anShow(a)}};
const anBox=()=>{const g=anGot(),n=ANOM.filter(a=>g[a[0]]).length;
 return `<details class="case-ev case-an"><summary>회수한 도래물 ${n} / ${ANOM.length}</summary><p class="an-k">누리집 곳곳이 아주 잠깐 달라질 때가 있습니다. 달라진 곳을 보면 눌러서 회수하세요.</p><ol>${ANOM.map(a=>g[a[0]]?`<li><b>${a[1]}</b>${esc(a[5])}</li>`:`<li class="no"><b>???</b>${a[2]} 어딘가</li>`).join('')}</ol>${n>=ANOM.length?`<div class="an-rec"><b>회수과 미결 기록 · 34-0333 앞</b><p>도래물 열두 점, 전부 네가 주웠다. 이건 저쪽이 이쪽 누리집에 남긴 손자국이다. 이름을 잃어 가는 사람들이 이쪽 글자를 한 자씩 빌려 쓰고 있었던 거야.</p><p>돌려줄 필요는 없다. 다만 기억해 둬라. 저쪽에도 이 누리집을 읽는 사람이 있다. 네가 읽는 동안, 그쪽도 너를 읽는다.</p><p class="an-sg">— 회수과 1팀장 도윤재</p></div>`:''}</details>`};
/* ---------- 처음 온 사람을 위한 게임 소개 (스포일러 없음) ---------- */
const INTRO=[
 {bg:'hero-1',k:'해령시 · 1987년 이후',h:'안개가 짙은 밤에는',p:['항구도시 해령에는 짙은 안개가 끼는 밤이면 바다 건너편에서 무언가가 건너옵니다. 물건일 때도 있고, 사람의 모습일 때도 있습니다.','해령시 안개관리공단은 그것들을 조용히 찾아 회수하는 곳입니다. 시민들은 공단의 행동수칙을 지키며 삽니다.','“안개 속에서 누가 이름을 부르면, 대답하지 마십시오.”']},
 {bg:'sub-notice',k:'당신',h:'제34기 신입 직원',p:['당신은 공단 공개채용에 막 합격했습니다. 배치는 회수과 1팀, 첫 출근은 12월 15일 밤 11시입니다.','출근 하루 전날 밤, 문틈에 봉투 하나가 끼워져 있었습니다. 두 번째 임용 통지서입니다. 젖어 있는데, 마르지 않습니다.']},
 {bg:'hero-2',k:'왜',h:'내일 출근하는 사람이<br>당신이 아닐 수도 있습니다',p:['공단 공지에는 이렇게 적혀 있습니다. 「통지서가 두 통 도착한 경우, 늦게 도착한 쪽은 개봉하지 마십시오.」 당신은 이미 열었습니다.','이 봉투가 어디서 왔는지, 누가 왜 보냈는지 첫 출근 전에 알아내십시오. 알아내지 못하면, 당신의 자리는 더 이상 당신의 것이 아닐지도 모릅니다.']},
 {bg:'hero-3',k:'어떻게',h:'이 누리집이 수사 현장입니다',ul:['관공서 누리집처럼 보이는 이 사이트 전체가 게임 판입니다. 게시판, 직원 명부, 공개 문서, 민원 창구를 <b>직접 뒤져</b> 단서를 찾습니다.','<b>사건 수첩</b>이 무엇을, 어디부터 찾아야 하는지 알려 줍니다. 찾던 기록을 발견하면 그 문장을 눌러 <b>수첩에 적으면</b> 이야기가 이어집니다. 암호와 계산 몇 곳만 직접 입력합니다.','<b>시간은 흐릅니다.</b> 단서를 찾을 때마다, 헛짚을 때마다 출근 시각이 다가옵니다.','그리고 마지막에, 무엇을 할지는 <b>당신이 정합니다.</b>']}];
function intro(force){const PG=document.body.dataset.page;if(!force&&(S||ls.get('hr-intro')==='1'||ENC||PG==='nf'))return;if(!force&&PG==='play'&&location.hash)return;
 const o=document.createElement('div');o.className='hr-intro';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','게임 소개');
 o.innerHTML=`<div class="hi-bg"></div><div class="hi-card"><div class="hi-dots" aria-hidden="true">${INTRO.map(()=>'<i></i>').join('')}</div><div class="hi-body" aria-live="polite"></div><div class="hi-acts"></div><button type="button" class="hi-skip">${PG==='play'?'소개 닫기':'건너뛰기'}</button></div>`;
 document.body.appendChild(o);document.documentElement.classList.add('hi-on');let k=0;const prev=document.activeElement;
 const close=()=>{ls.set('hr-intro','1');o.remove();document.documentElement.classList.remove('hi-on');prev?.focus?.()};
 const draw=()=>{const c=INTRO[k],last=k===INTRO.length-1;o.querySelector('.hi-bg').style.backgroundImage=`url(assets/img/${c.bg}.webp)`;
  o.querySelectorAll('.hi-dots i').forEach((d,j)=>d.classList.toggle('on',j<=k));
  const b=o.querySelector('.hi-body');b.innerHTML=`<p class="hi-k">${k+1} / ${INTRO.length} · ${c.k}</p><h2>${c.h}</h2>${(c.p||[]).map(x=>x.startsWith('“')?`<q>${esc(x)}</q>`:`<p>${esc(x)}</p>`).join('')}${c.ul?`<ul>${c.ul.map(x=>`<li>${x}</li>`).join('')}</ul><p class="hi-meta">${TRIAL?'첫 단서 2개는 체험판으로 누구나 · 그다음은 정식판 코드 필요 · 전체 4장 · 3~6시간':'4장 · 단서 23개 · 3~6시간'} · 진행은 이 브라우저에 자동 저장 · 소리는 표지에서 켤 수 있음</p>`:''}`;
  b.classList.remove('hi-in');void b.offsetWidth;b.classList.add('hi-in');
  const a=o.querySelector('.hi-acts');a.innerHTML=(k?'<button type="button" class="hi-prev">← 이전</button>':'<span></span>')+(last?(PG==='play'?'<button type="button" class="hi-go">시작 준비하기</button>':`<span class="hi-two"><button type="button" class="hi-look">먼저 누리집 둘러보기</button><a class="hi-go" href="play.html">사건 파일 열기</a></span>`):'<button type="button" class="hi-next">다음 →</button>');
  a.querySelector('.hi-prev')?.addEventListener('click',()=>{k--;draw()});a.querySelector('.hi-next')?.addEventListener('click',()=>{k++;draw()});
  a.querySelector('.hi-look')?.addEventListener('click',close);const go=a.querySelector('.hi-go');go?.addEventListener('click',()=>{ls.set('hr-intro','1');if(PG==='play'){close();document.querySelector('.sb-mode,.cv-mode')?.scrollIntoView({block:'center'})}});
  (a.querySelector('.hi-next,.hi-go')).focus()};
 o.querySelector('.hi-skip').addEventListener('click',close);
 o.addEventListener('keydown',e=>{if(e.key==='Escape')close();else if(e.key==='Tab'){const f=[...o.querySelectorAll('button,a')];const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
 draw()}
HR.caseIntro=()=>intro(true);
/* ---------- 시간 흐름 · 예보에 없던 백야 ---------- */
function spendT(m){S.cost=(S.cost||0)+m;save();if(!TRIAL&&clock()>=DUE&&!S.end){S.end='d';S.t1=Date.now();mark('d');save();location.href='play.html#ending-d';return true}
 if(!ENC&&clock()>=WN1&&S.wn1!=='done'&&document.body.dataset.page!=='play')setTimeout(wnEvent,700);return false}
const CALM=()=>ls.get('hr-case-calm')==='1';
function toast(t){const h=document.querySelector('.case-hud')||document.body;const d=document.createElement('div');d.className='case-toast';d.setAttribute('role','status');d.textContent=t;h.appendChild(d);setTimeout(()=>d.remove(),4200)}
function scare(word){SND.scare();const o=document.createElement('div');o.className='case-scare'+(CALM()?' calm':'');o.setAttribute('aria-hidden','true');
 o.innerHTML=`<img src="assets/img/fig/${['man','woman','elder'][Math.random()*3|0]}-front.webp" alt=""><b>${word||'대답해'}</b>`;(document.querySelector('.case-hud')||document.body).appendChild(o);
 if(!CALM())document.documentElement.classList.add('case-shake');setTimeout(()=>{o.remove();document.documentElement.classList.remove('case-shake')},CALM()?500:750)}
const FIGS=['man','woman','child','elder'],FAR={man:{walk:.5472,back:.3278,front:.3472},woman:{walk:.4694,back:.3056,front:.3139},child:{walk:.4444,back:.3361,front:.3306},elder:{walk:.4889,back:.4333,front:.3611}};
function actor(layer,kind,pose,hgt,cls){const e=document.createElement('img');e.src=`assets/img/fig/${kind}-${pose}.webp`;e.alt='';e.className='enc-a '+(cls||'');e.style.height=hgt+'px';e.style.width=hgt*FAR[kind][pose]+'px';layer.appendChild(e);return e}
function setPose(a,pose){if(a.pose===pose)return;a.pose=pose;a.el.src=`assets/img/fig/${a.kind}-${pose}.webp`;a.el.style.width=a.h*FAR[a.kind][pose]+'px'}
function ghost(a){const g=a.el.cloneNode();g.className='enc-ghost';g.style.transform=a.el.style.transform;a.el.parentNode.insertBefore(g,a.el);setTimeout(()=>g.remove(),520)}
const XM={"walk0":[0.5792,1.0,0.5116],"walk1":[0.3979,0.9922,0.5009],"walk2":[0.6518,0.9922,0.5769],"walk3":[0.5495,0.9974,0.6555],"walk4":[0.5859,0.9974,0.513],"walk5":[0.3916,0.9948,0.5279],"walk6":[0.651,0.9974,0.5698],"walk7":[0.5407,0.9896,0.6678],"crouch":[0.751,0.598,0.5],"sit":[1.2893,0.6005,0.5],"reach":[0.397,1.0,0.5],"tilt":[0.4051,0.9801,0.5],"crawl":[1.545,0.5509,0.5],"look":[0.3282,0.9752,0.5],"droop":[0.4708,0.8486,0.5],"run":[1.0265,0.8437,0.5]},XS={man:XM,woman:{"walk0":[0.5286,0.9827,0.5284],"walk1":[0.5727,0.9827,0.5425],"walk2":[0.6079,0.9827,0.5264],"walk3":[0.6009,0.987,0.6013],"walk4":[0.6,0.9957,0.5333],"walk5":[0.5974,1.0,0.5094],"walk6":[0.6026,0.9913,0.5392],"walk7":[0.6026,0.9913,0.5381],"crouch":[0.6803,0.6364,0.5],"sit":[1.2109,0.5541,0.5],"reach":[0.5885,0.9784,0.5],"tilt":[0.3587,0.9654,0.5],"crawl":[1.3308,0.5758,0.5],"look":[0.3172,0.9827,0.5],"droop":[0.4,0.9307,0.5],"run":[0.9479,0.9134,0.5]},child:{"walk0":[0.6256,0.9814,0.5659],"walk1":[0.6121,0.9953,0.5688],"walk2":[0.6351,0.9814,0.5468],"walk3":[0.5991,0.986,0.5893],"walk4":[0.6291,0.9907,0.5613],"walk5":[0.5721,1.0,0.5645],"walk6":[0.6465,1.0,0.5343],"walk7":[0.5794,0.9953,0.5934],"crouch":[0.7325,0.7302,0.5],"sit":[1.0282,0.6605,0.5],"reach":[0.6291,0.9907,0.5],"tilt":[0.533,0.986,0.5],"crawl":[1.3478,0.6419,0.5],"look":[0.4064,1.0186,0.5],"droop":[0.5556,0.9209,0.5],"run":[0.9388,0.9116,0.5]},elder:{"walk0":[0.6699,0.9856,0.7793],"walk1":[0.7379,0.9856,0.6766],"walk2":[0.8155,0.9856,0.6494],"walk3":[0.8107,0.9856,0.6571],"walk4":[0.6746,1.0,0.7757],"walk5":[0.774,0.9952,0.6645],"walk6":[0.7343,0.9904,0.7539],"walk7":[0.6971,0.9952,0.7726],"crouch":[0.7895,0.7273,0.5],"sit":[1.1,0.6699,0.5],"reach":[0.8863,1.0096,0.5],"tilt":[0.469,1.0813,0.5],"crawl":[1.2697,0.7273,0.5],"look":[0.4163,1.0574,0.5],"droop":[0.4709,0.9856,0.5],"run":[0.9362,0.8995,0.5]}},XNAT={man:{reach:-1}};
function setX(a,name){if(a.xp===name)return;a.xp=name;const sk=XS[a.kind]?a.kind:'man',M=XS[sk][name];a.el.src=`assets/img/fig/x/${sk==='man'?'':sk+'/'}${name}.webp`;a.xh=a.h*M[1];a.xw=a.xh*M[0];a.el.style.height=a.xh+'px';a.el.style.width=a.xw+'px'}
function placeX(a,jx,bob,rot,sy){const sk=XS[a.kind]?a.kind:'man',flip=a.d*((XNAT[sk]||{})[a.xp]||1),ax=a.xp.startsWith('walk')?XS[sk][a.xp][2]:.5,left=a.x-a.xw*(flip<0?1-ax:ax);
 a.el.style.transform=`translate(${(left+jx).toFixed(1)}px,${(a.y-a.xh+bob).toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${flip<0?-1:1},${sy.toFixed(3)})`}
const XB=[['walk',30],['run',6],['crouch',10],['sit',8],['crawl',10],['tilt',10],['droop',10],['look',8]];
function pickB(not){let t=XB.reduce((s,b)=>s+b[1],0),r=Math.random()*t;for(const b of XB){r-=b[1];if(r<=0)return b[0]===not?'walk':b[0]}return 'walk'}
function updX(a,dt,T,dist,dx,W){let bob=0,rot=0,sy=1,jx=0;
 if(dist<150&&a.st!=='flee'&&a.st!=='jolt'){SND.gasp();a.st='jolt';a.tm=.2;a.d=dx>0?-1:1;a.el.classList.add('flee')}
 else if(dist>=150&&dist<300&&['walk','tilt','droop','look'].includes(a.st)&&Math.random()<.02*dt){a.st='reach';a.tm=1.4+Math.random();a.d=dx>0?1:-1}
 a.tm-=dt/60;
 switch(a.st){
  case 'jolt':setX(a,'tilt');jx=(Math.random()-.5)*12;sy=1.06;if(a.tm<=0){a.st='flee';a.tm=1.6+Math.random()}break;
  case 'flee':setX(a,'run');a.x+=a.d*5.2*dt;bob=-Math.abs(Math.sin(T*16+a.ph))*a.h*.04;rot=a.d*6;if(Math.random()<.3*dt)ghost(a);if(a.tm<=0){a.st='walk';a.tm=3+Math.random()*4;a.el.classList.remove('flee')}break;
  case 'run':setX(a,'run');a.x+=a.d*3.6*dt;bob=-Math.abs(Math.sin(T*14+a.ph))*a.h*.035;rot=a.d*4;break;
  case 'walk':a.fr=(a.fr||0)+dt*({child:.22,elder:.1}[a.kind]||.16);setX(a,'walk'+(((Math.floor(a.fr)%8)+8)%8));a.x+=a.d*({child:1.1,elder:.5}[a.kind]||.9)*dt;bob=-Math.abs(Math.sin(a.fr*Math.PI/2))*a.h*.01;break;
  case 'crawl':setX(a,'crawl');a.x+=a.d*(.35+Math.max(0,Math.sin(T*5+a.ph))*.9)*dt;bob=-Math.abs(Math.sin(T*5+a.ph))*a.h*.02;rot=Math.sin(T*5+a.ph)*1.5;break;
  case 'crouch':setX(a,'crouch');jx=Math.sin(T*40)*1.2;sy=1+Math.sin(T*3+a.ph)*.02;break;
  case 'sit':setX(a,'sit');sy=1+Math.sin(T*1.6+a.ph)*.02;rot=Math.sin(T*.8+a.ph);break;
  case 'tilt':setX(a,'tilt');rot=Math.sin(T*.6+a.ph)*3;if(Math.random()<.012*dt){rot+=a.d*14;jx=a.d*6}break;
  case 'droop':setX(a,'droop');rot=Math.sin(T*1.1+a.ph)*4;sy=1+Math.sin(T*1.4)*.015;break;
  case 'look':setX(a,'look');rot=Math.sin(T*.5+a.ph)*1.5;break;
  case 'reach':setX(a,'reach');rot=-a.d*2+Math.sin(T*2)*1.5;jx=Math.sin(T*25)*.8;break}
 if(a.tm<=0&&!['flee','jolt'].includes(a.st)){a.st=pickB(a.st);a.tm=a.st==='walk'?3+Math.random()*5:1.8+Math.random()*3;if(Math.random()<.3)a.d=-a.d}
 if(a.x<-220)a.x=W+180;if(a.x>W+220)a.x=-180;
 placeX(a,jx,bob,rot,sy)}
let ENC=null;
function wnEvent(){if(ENC||!S||S.end||S.wn1==='done')return;const DUR=240;
 if(!S.wn1){S.wn1='on';S.wn1end=Date.now()+DUR*1000;save()}
 const remain=Math.max(5,Math.round((S.wn1end-Date.now())/1000));
 ls.set('hr-wn-game','1');ls.set('hr-wn-prev',String(Date.now()+remain*1000));
 const hud=document.querySelector('.case-hud');if(!hud)return;
 const L=document.createElement('div');L.className='case-enc';L.innerHTML=`<div class="enc-bar"><b>예보에 없던 백야</b><span>그림자들이 거리로 나왔다. 대부분은 당신을 피한다. 피하지 않는 하나가 있다.</span><button type="button" class="enc-go" hidden>그림자에게 말 걸기</button><button type="button" class="enc-cur">커튼을 친다 <small>(백야를 피한다)</small></button></div>`;hud.appendChild(L);L.querySelector('.enc-bar').setAttribute('role','region');L.querySelector('.enc-bar').setAttribute('aria-label','예보에 없던 백야');srSay('예보에 없던 백야가 시작되었습니다. 그림자들이 거리로 나왔습니다. 커튼을 쳐서 피할 수 있습니다. 도망가지 않는 그림자가 나타나면 알려 드립니다.');
 const W=()=>innerWidth,H=()=>innerHeight;let px=-999,py=-999;let tdown=false;const mv=e=>{if(e.pointerType!=='mouse'&&!tdown&&e.type==='pointermove')return;px=e.clientX;py=e.clientY};const dn=e=>{if(e.pointerType!=='mouse')tdown=true;mv(e)};const up=e=>{if(e.pointerType!=='mouse'){tdown=false;px=py=-999}};addEventListener('pointermove',mv,{passive:true});addEventListener('pointerdown',dn,{passive:true});addEventListener('pointerup',up,{passive:true});addEventListener('pointercancel',up,{passive:true});
 const A=[];const base=()=>Math.max(140,Math.min(H()*.32,300));
 const KS=['man','woman','child','elder','woman','elder'];for(let k=0;k<6;k++){const kind=KS[k],d=Math.random()<.5?1:-1,h=base()*(.7+Math.random()*.45)*(kind==='child'?.65:1);
  const isX=true,hh=base()*(.85+Math.random()*.3)*({child:.62,elder:.92,woman:.96}[kind]||1),el=actor(L,kind,'walk',hh,'walker');const o={el,kind,pose:'walk',t:isX?'x':'walk',st:'walk',tm:2+Math.random()*4,ph:Math.random()*6,x:Math.random()*W(),y:H()*(.62+Math.random()*.3),d,sp:.35+Math.random()*.4,h:hh,fl:0};if(isX)setX(o,'walk0');A.push(o)}
 let talker=null,chaser=null,t0=performance.now(),scares=0,done=false,talked=S.wn1talk||null;
 const clickScare=e=>{if(done||e.target.closest('.enc-cur,.enc-talk,.enc-dlg,.case-panel,.case-tab'))return;if(scares<2&&Math.random()<.3){scares++;scare(['대답해','여기야','34기?','돌아봐'][Math.random()*4|0])}};
 addEventListener('click',clickScare,true);
 const sayDlg=()=>{if(talked)return;const gb=L.querySelector('.enc-go');if(gb)gb.hidden=true;const d=document.createElement('div');d.className='enc-dlg';d.setAttribute('role','dialog');d.setAttribute('aria-label','그림자');
  d.innerHTML=`<p class="who">반사띠가 빛나는 그림자</p><p>“…34기? 거기 있지? 이름이 뭐야?”</p><div class="ch"><button type="button" data-a="name">이름을 말한다</button><button type="button" data-a="no">수험번호로 답한다 <small>34-0333</small></button><button type="button" data-a="silent">대답하지 않는다</button></div>`;L.appendChild(d);d.querySelector('button').focus();
  d.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;d.remove();talked=a;S.wn1talk=a;save();if(a==='no')achieve('name');
   if(a==='name'){scare('…'+'고마워');toast('그림자가 당신의 목소리로 당신의 이름을 따라 말했다. 60분이 사라졌다.');if(talker)talker.fl=1;spendT(60)}
   else if(a==='no'){S.used=Math.max(0,(S.used||0)-2);S.cost=Math.max(0,(S.cost||0)-30);S.wnClue=1;save();if(talker)talker.fl=1;
    const r=document.createElement('div');r.className='enc-dlg';r.innerHTML=`<p class="who">반사띠가 빛나는 그림자</p><p>“…맞네. 저쪽 34기 말고, 이쪽 34기.”</p><p>“하나만 알려 줄게. 걔는 손을 내밀 거야. 잡으면 안 돼. 그리고 그림자를 봐. 걔 그림자는 반대로 서.”</p><p class="rw">물때 2회와 30분을 돌려받았습니다. 수첩 증거에 기록됩니다.</p><div class="ch"><button type="button">알겠다</button></div>`;L.appendChild(r);r.querySelector('button').focus();r.querySelector('button').addEventListener('click',()=>r.remove())}
   else{toast('그림자는 한참 당신을 보다가, 안개 속으로 물러났다.');if(talker)talker.fl=1}
   HR.caseRedraw?.()})};
 const finish=(how)=>{if(done)return;done=true;SND.amb(false);clearInterval(wsp);if(how==='cur'){S.curtain=1;achieve('curtain')}else if(!S.caught)achieve('untouched');removeEventListener('pointermove',mv);removeEventListener('pointerdown',dn);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);removeEventListener('click',clickScare,true);L.remove();ENC=null;
  ls.set('hr-wn-prev',null);setTimeout(()=>ls.set('hr-wn-game',null),2500);S.wn1='done';save();
  if(!spendT(33))toast(how==='cur'?'커튼을 쳤다. 창밖이 밝은 동안 아무것도 보지 않았다. 33분 뒤, 다시 밤.':'33분이 지났다. 다시 밤이다.');HR.caseRedraw?.()};
 L.querySelector('.enc-cur').addEventListener('click',()=>finish('cur'));
 SND.amb(true);const wsp=setInterval(()=>{if(Math.random()<.5)SND.whisper()},3500);let hb=0;
 let last=performance.now();
 const loop=now=>{if(done)return;const dt=Math.max(0,Math.min(50,now-last))/16.7;last=now;const el=(now-t0)/1000;
  if(Date.now()>=S.wn1end){finish('time');return}
  if(!talker&&!talked&&el>12){const h=base()*1.05;const e=actor(L,'man','front',h,'enc-talk');e.setAttribute('role','button');e.setAttribute('tabindex','0');e.setAttribute('aria-label','도망가지 않는 그림자에게 말을 건다');e.addEventListener('click',sayDlg);e.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();sayDlg()}});{const go=L.querySelector('.enc-go');go.hidden=false;go.onclick=()=>{go.hidden=true;sayDlg()};srSay('도망가지 않는 그림자가 나타났습니다. 화면 위의 "그림자에게 말 걸기" 버튼으로 말을 걸 수 있습니다.');if(KBD)go.focus()}if(ASSIST()){const lb=document.createElement('span');lb.className='enc-lb';lb.textContent='도망가지 않는 그림자 · 눌러서 말 걸기';L.appendChild(lb);e._lb=lb}talker={el:e,kind:'man',pose:'front',t:'talk',x:W()*(.3+Math.random()*.4),y:H()*.86,d:0,sp:0,h,fl:0};A.push(talker)}
  if(!chaser&&el>45){const h=base()*1.15,fromL=Math.random()<.5;const e=actor(L,'woman','walk',h,'enc-chase');chaser={el:e,kind:'woman',pose:'walk',t:'chase',x:fromL?-80:W()+80,y:H()*.9,d:fromL?1:-1,sp:.9,h,fl:0,cool:0};A.push(chaser);toast('뒤에서 누군가 따라온다. 닿지 않게 피하세요.')}
  const T=now/1000;
  for(const a of A){const cx=a.x,cy=a.y-a.h/2,dx=px-cx,dy=py-cy,dist=Math.hypot(dx,dy);if(a.t==='x'){updX(a,dt,T,dist,dx,W());continue}a.ph=a.ph??Math.random()*6;a.st=a.st||'walk';a.tm=a.tm??(2+Math.random()*5);
   let bob=0,rot=0,sx=1,sy=1,jx=0,jy=0;const K={man:[7,1],woman:[7.5,.9],child:[10,1.4],elder:[4.5,.6]}[a.kind]||[7,1];
   if(a.t==='walk'){
    if(dist<160&&!a.fl&&a.st!=='jolt'){a.st='jolt';a.jt=.18;a.fl=1;a.d=dx>0?-1:1;a.el.classList.add('flee');setPose(a,'walk')}
    if(a.st==='jolt'){a.jt-=dt/60;jx=(Math.random()-.5)*10;jy=-Math.random()*6;sy=1.05;if(a.jt<=0){a.st='walk';a.sp=3.4}}
    else if(a.st==='look'||a.st==='away'){a.tm-=dt/60;sy=1+Math.sin(T*2.2+a.ph)*.012;rot=Math.sin(T*.9+a.ph)*1.4;if(a.st==='look'&&Math.random()<.01*dt){jx=(Math.random()-.5)*6;rot+=(Math.random()-.5)*8}
     if(a.tm<=0){a.st='walk';a.tm=3+Math.random()*6;setPose(a,'walk')}}
    else{a.x+=a.d*a.sp*dt;const f=K[0]*(a.fl?1.9:1)*(.6+a.sp*.4);bob=-Math.abs(Math.sin(T*f+a.ph))*a.h*.022*K[1]*(a.fl?1.5:1);rot=a.d*(a.fl?9:3)+Math.sin(T*f+a.ph)*(a.kind==='elder'?3.5:1.6);sy=1+Math.sin(T*f*2+a.ph)*.012;
     if(a.fl){a.sp=Math.max(.5,a.sp-.02*dt);if(Math.random()<.25*dt)ghost(a);if(a.sp<=.55){a.fl=0;a.el.classList.remove('flee')}}
     else{a.tm-=dt/60;if(a.tm<=0&&a.x>60&&a.x<W()-60){const r=Math.random();a.st=r<.55?'look':'away';a.tm=1.2+Math.random()*1.8;setPose(a,a.st==='look'?'front':'back')}}}
    if(a.x<-200){a.x=W()+150}if(a.x>W()+200){a.x=-150}}
   else if(a.t==='talk'){sy=1+Math.sin(T*1.8)*.014;rot=Math.sin(T*.7)*1.2+(dist<260?Math.max(-6,Math.min(6,dx/40)):0);if(Math.random()<.004*dt){jx=(Math.random()-.5)*14;a.el.style.opacity=.55}else if(!a.fl&&+a.el.style.opacity<1)a.el.style.opacity=1;
    if(a.fl){a.x+=2.5*dt;rot=8;a.el.style.opacity=Math.max(0,(+a.el.style.opacity||1)-.01*dt);if(+a.el.style.opacity<=0.02){a.el.remove();a.t='gone'}}}
   else if(a.t==='chase'){if(SND.on()&&px>-900){hb-=dt;const gap=Math.max(18,Math.min(90,dist/6));if(hb<=0){SND.heart();hb=gap}}if(ASSIST())a.el.dataset.lb=dist<a.h*1.2?'쫓아오는 그림자 · 가까움':'쫓아오는 그림자';const burst=Math.max(0,Math.sin(T*3.2+a.ph));const near=px>-900&&dist<a.h*1.1;setX(a,near?'reach':(burst>.2?'crawl':'tilt'));
    let cb=a.xp==='crawl'?-burst*a.h*.02:0,cr=a.xp==='crawl'?Math.sin(T*6)*2:a.d*3+Math.sin(T*13)*1.5,cjx=0;if(Math.random()<.02*dt){cjx=a.d*(10+Math.random()*24);a.x+=cjx*.6;a.el.style.opacity=.6}else a.el.style.opacity=1;
    if(a.cool>0){a.cool-=dt;a.x+=a.d*2*dt}else{const tx=px<-900?W()/2:px;a.d=tx>a.x?1:-1;const sp=(1.1+Math.min(1.4,el/120))*dt*(a.xp==='crawl'?(.6+burst*1.8):near?.5:.15);a.x+=a.d*sp;if(py>-900){const ty=Math.min(H(),Math.max(a.h,py+a.h*.45));a.y+=Math.sign(ty-a.y)*Math.min(Math.abs(ty-a.y),Math.max(sp,.6*dt)*.8)}
     if(px>-900&&Math.abs(px-a.x)<a.h*.25&&py>a.y-a.h&&py<a.y+40){a.cool=180;S.caught=(S.caught||0)+1;scare('잡았다');toast('그림자에 닿았다. 15분이 사라졌다.');if(spendT(15))return;HR.caseRedraw?.()}}
    placeX(a,cjx,cb,cr,1);if(ASSIST()){if(!a._lb){a._lb=document.createElement('span');a._lb.className='enc-lb chase';L.appendChild(a._lb)}a._lb.textContent=a.el.dataset.lb||'쫓아오는 그림자';a._lb.style.transform=`translate(${a.x}px,${a.y-a.xh-28}px) translateX(-50%)`}continue}
   if(a.t==='talk'&&a.el._lb){a.el._lb.style.transform=`translate(${a.x}px,${a.y-a.h-30}px) translateX(-50%)`;if(a.fl)a.el._lb.remove()}
   if(a.t!=='gone'){const fx=(a.t!=='talk'&&a.d<0&&a.pose!=='front'&&a.pose!=='back')?-1:1;a.el.style.transform=`translate(${a.x-a.el.offsetWidth/2+jx}px,${a.y-a.h+bob+jy}px) rotate(${rot.toFixed(2)}deg) scale(${(fx*sx).toFixed(3)},${sy.toFixed(3)})`}}
  requestAnimationFrame(loop)};
 ENC=1;requestAnimationFrame(loop)}
function flow(){if(!S||S.end||document.body.dataset.page==='play'||document.visibilityState!=='visible')return;
 if(!(ENC))spendT(COST.flow[S.mode||'r']);if(S.end)return;
 if(!ENC){const i=S.step;S.sk=S.sk&&S.sk.i===i?{i,m:S.sk.m+1}:{i,m:1};save()}
 if(!TRIAL&&clock()>=WN1&&S.wn1!=='done')wnEvent();HR.caseRedraw?.();HR.caseRadio?.()}
setInterval(()=>{if(!S||S.end||SIDEON||document.body.dataset.page==='play'||document.visibilityState!=='visible'||S.solved.includes(S.step)||S.step>=N)return;S.lg=S.lg||{};S.lg[S.step]=(S.lg[S.step]||0)+5;save()},5000);
addEventListener('DOMContentLoaded',()=>{if(SIDEON&&document.body.dataset.page!=='play'){lazy('more').then(M=>M.hud2());return}hud();cover();setTimeout(()=>intro(),400);setTimeout(()=>anPlan(1),300);if(S&&!S.end&&document.body.dataset.page!=='play'){setInterval(flow,60000);if(!TRIAL&&(S.wn1==='on'||(clock()>=WN1&&S.wn1!=='done')))setTimeout(wnEvent,800)}});
/* 나눠 불러오는 파일들이 쓰는 공용 창구 */
HR._k={get S(){return S},ls,SND,esc,fmt,hhmm,T0,MODES,ENDS,found,found2,found3,achieve,achGot,ACH,ANOM,anGot,toast,scare,norm,z,spendT,lazy};
})();
/* 시작 화면 수사 설정: 고른 내용 요약 */
(()=>{const w=document.querySelector('.sb-wrap');if(!w)return;const f=()=>{const m=w.querySelector('input[name=cvMode]:checked');const on=[...w.querySelectorAll('.sb-row')].filter(r=>r.querySelector('input').checked).map(r=>r.querySelector('b').textContent);
 w.querySelector('.sb-sum').innerHTML='이대로 시작 <span class="hot">'+(m&&m.value==='n'?'신입 · 힌트 12번':'정규 · 힌트 6번')+'</span>'+(on.length?on.map(t=>'<span>'+t+'</span>').join(''):'<span>보조 기능 없음</span>')};
 w.addEventListener('change',f);addEventListener('load',()=>setTimeout(f,50));f()})();
