/* 사건 파일 34-0333 · 두 번째 통지서 — 누리집 단서 찾기 게임
   data.js 다음, common.js 앞에서 불러옵니다. 진행 상태는 이 브라우저(localStorage 'hr-case')에만 저장됩니다. */
(()=>{
const KEY='hr-case';
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
const load=()=>{try{return JSON.parse(ls.get(KEY)||'null')}catch(e){return null}};
let S=load();
const save=()=>ls.set(KEY,S?JSON.stringify(S):null);

/* 단계: t 제목, c 단서(이야기), q 질문, a 정답(정규화 후 비교), h 힌트 2개, e 증거 카드, u 열리는 회수 일지, m 맞힌 뒤 한 줄, x 보조 표시 */
const STEPS=[
 {t:'두 번째 통지서',c:'공단은 통지서가 두 통 올 수 있다는 걸 이미 알고 있었다. 합격자 발표 공지 어딘가에 안내가 적혀 있다.',
  q:'늦게 도착한 통지서에 대해, 공단이 하지 말라고 한 행동은? (두 글자)',a:['개봉','개봉금지','개봉하지말것'],
  h:['알림마당 › 공지사항에서 제34기 합격자 발표 글을 열어 보세요.','글 맨 아래 ※ 문장. "늦게 도착한 쪽은 ○○하지 말고…"'],
  e:'공지 · 늦게 온 통지서는 개봉하지 말고 가까운 공단 사무소로 가져올 것.',m:'이미 늦었다. 봉투는 당신 손에서 열려 있다. 공단에도 비슷한 봉투가 온 적이 있을까?'},
 {t:'먼저 온 봉투',c:'공단 정문 우편함에 "34기" 앞으로 온 봉투가 있었다는 기록이 있다. 도래물 회수 기록을 뒤져 보자.',
  q:'그 봉투가 처음 발견된 날짜는? (월일 네 자리, 예: 0101)',a:['1021'],
  h:['알림마당 › 도래물 회수 일지에서 "34기"가 들어간 사건을 찾아보세요.','사건번호 R-2026-083의 "발생 일시"를 보세요.'],u:[611],
  e:'R-2026-083 · 10월 21일 공단 정문 우편함에서 발견. 34기 채용 공고보다 열하루 먼저 왔고, 무게가 매일 늘어난다.',m:'회수 일지 R-2026-083의 가려져 있던 문장이 보이기 시작했다. 발신 주소를 확인해 보자.'},
 {t:'뒤집힌 주소',c:'발신인은 "역해령 소금골로 33 제3부두 관측동". 어딘가 익숙하다. 누리집 맨 아래 공단 주소와 같은 곳이다. 저쪽에도 같은 건물이 있고, 거기서도 밤새 누군가 전화를 받는다.',
  q:'공단에서 밤에 신고를 받는 곳의 내선 번호는? (네 자리)',a:['0333'],
  h:['기관소개 › 직원 찾기 명부를 살펴보세요.','"야간 상황실"의 내선 번호입니다.'],
  e:'직원 찾기 · 야간 상황실 내선 0333. 공단 대표전화도 1588-0333.',m:'0333. 어디서 본 것 같은 숫자다.'},
 {t:'울리던 전화',c:'대표번호로 걸려 왔는데 아무도 받은 기록이 없는 전화가 있다. 그 전화를 건 휴대전화는 유실물과 보관함에 있다가 사라졌다.',
  q:'휴대전화가 보관함에서 사라진 시각은? (네 자리, 예: 2350)',a:['0310','310'],
  h:['민원서비스 › 유실물 조회에서 "휴대전화"를 찾고, 회수 일지에서 같은 물건의 사건을 찾아보세요.','회수 일지 R-2026-101, 11월 24일 기록입니다.'],u:[614],
  e:'R-2026-101 · 11월 24일 03:10 보관함 B-12에서 사라짐. 백야가 시작되는 시각과 같다.',m:'03:10. 12월 15일 새벽 백야 예보도 03:10에 시작한다.'},
 {t:'거꾸로 쓴 일기',c:'여객터미널에서 회수된 일기장은 글씨가 거꾸로 쓰여 있어 거울에 비춰야 읽힌다. 12월 14일, 마지막 장에 이런 문장이 떠올랐다.',
  x:'내일 밤 11시, 제3부두. 그림자는 있네.',
  q:'이 말투의 주인은 누구인가? (이름)',a:['도윤재','도윤재팀장','도윤재1팀장'],
  h:['알림마당 › 도래물 회수 일지에서 "일기장" 사건을 찾아보세요.','R-2026-097 특이사항에 회수과 팀장 이름이 나옵니다.'],u:[613],
  e:'R-2026-097 · 일기장의 12월 14일 문장은 회수과 1팀장 도윤재의 말투. 본인은 쓴 적 없다고 한다. 첫 출근 시각과 장소가 같다.',m:'"내일 밤 11시, 제3부두"는 당신의 첫 출근 시각과 장소다.'},
 {t:'막차의 빈자리',c:'구 해령역 지하도에서 1988년 날짜가 찍힌 승차권 열두 장이 나왔다. 저쪽으로 가는 막차의 좌석표다. 열두 장 모두 같은 자리를 가리킨다.',
  q:'승차권에 찍힌 좌석 번호는?',a:['7','7번','칠'],
  h:['민원서비스 › 유실물 조회에서 "승차권"을 찾아보세요.','회수 일지 R-2026-088의 03:18 기록에 좌석 번호가 있습니다.'],u:[612],
  e:'R-2026-088 · 저쪽 막차 승차권 12매, 모두 7번 좌석. "7번 자리는 비어 있었는데, 누가 앉을 차례래."',m:'누가 앉을 차례일까.'},
 {t:'지워진 수험번호',c:'통지서의 수험번호 칸은 물에 번져 읽을 수 없다. 하지만 단서는 이미 모였다. 34기, 그리고 저쪽에서 밤마다 전화를 받는 네 자리.',
  q:'통지서의 수험번호는? (예: 34-0000)',a:['340333'],
  h:['열린채용 › 합격자 발표의 번호 형식은 "34-0000"입니다.','뒤 네 자리는 단서 3에서 찾은 내선 번호입니다.'],
  e:'34-0333 · 합격자 명단에 있는 번호. 하지만 첫 번째 통지서를 받은 사람도 이 번호다.',m:'이 번호를 누리집 통합검색에 넣으면 무슨 일이 생길까?'},
 {t:'저쪽 누리집',c:'수험번호를 누리집 통합검색에 입력해 보라. 저쪽 공단의 누리집이 열린다. 저쪽의 알림 띠는 무언가를 세고 있다.',
  q:'저쪽 공단 기록에서, 34기 신규 직원 중 출근이 확인되지 않은 사람은 몇 명?',a:['1','1명','한명','하나'],
  h:['검색창에 34-0333을 넣고 검색하세요. 화면이 뒤집히면 성공입니다.','저쪽 화면 맨 위 알림 띠를 멈추고(❚❚) 끝까지 읽어 보세요. 다 봤으면 왼쪽 아래 "이쪽 해령으로 돌아가기".'],u:[618],
  e:'저쪽 알림 띠 · "34기 신규 직원 1명 출근 확인 · 1명 미확인". R-2026-118 CCTV 속 인물은 34기 신규 직원과 얼굴이 같다.',m:'저쪽의 34기는 이미 출근했다. 미확인 한 명은 당신이다.'},
 {t:'등대 빛 안으로',c:'정리하면 이렇다. 저쪽의 34기는 이미 출근했고, 이쪽의 당신은 아직이다. 첫 출근 날 새벽에는 백야가 뜬다. 두 도시가 겹치는 33분, 그 끝에 등대 빛 안에 있어야 한다.',
  q:'12월 15일 새벽, 백야가 끝나는 시각은? (네 자리)',a:['0343','343'],
  h:['알림마당 › 공지사항의 긴급 글이나, 안개정보를 보세요.','"03:10부터 ○○:○○까지 백야가 예상됩니다."'],u:[615],
  e:'공지 · 12월 15일 백야는 03:10부터 03:43까지. 33분이 지나면 다시 밤이 된다.',m:'마지막으로, 봉투를 어떻게 할지 정해야 한다.'}
];
const N=STEPS.length;
const norm=s=>String(s||'').toLowerCase().normalize('NFC').replace(/[\s\-:.,/·~"'()]/g,'').replace(/(시|분|월|일)/g,'');
const z=x=>/^\d+$/.test(x)?x.replace(/^0+(?=\d)/,''):x;
const ok=(i,v)=>{const n=z(norm(v));return STEPS[i].a.some(a=>z(norm(a))===n)};

HR.CASE={STEPS,N,
 state:()=>S,
 start(){S={step:0,solved:[],hints:{},t0:Date.now(),open:true};save()},
 reset(){S=null;save()},
 unlocked:id=>!!S&&(!!S.end||STEPS.some((s,i)=>S.solved.includes(i)&&(s.u||[]).includes(id))),
 ending:()=>S&&S.end||null};

/* 엔딩 플래그가 있으면 합격 조회·저쪽 알림 띠가 조금 달라집니다 (common.js에서 확인) */
HR.caseFlag=()=>S&&S.end;

/* ---------- 수첩 UI ---------- */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=ms=>{const m=Math.round(ms/60000);return m<60?`${m}분`:`${Math.floor(m/60)}시간 ${m%60}분`};
function hud(){
 if(document.body.dataset.page==='play')return;
 if(!S)return;
 const w=document.createElement('div');w.className='case-hud';w.innerHTML=`<button type="button" class="case-tab" id="caseTab" aria-expanded="false" aria-controls="casePanel"><span class="case-seal" aria-hidden="true">霧</span><span><small>사건 파일 34-0333</small><b id="caseProg"></b></span></button>
<section class="case-panel" id="casePanel" role="dialog" aria-label="사건 수첩" hidden><header><div><small>사건 파일 34-0333 · 두 번째 통지서</small><h2>사건 수첩</h2></div><button type="button" class="case-x" id="caseX" aria-label="수첩 닫기">×</button></header><div class="case-bar"><i id="caseBarI"></i></div><div class="case-body" id="caseBody"></div>
<footer><a href="play.html">사건 파일 표지</a><button type="button" id="caseReset">처음부터 다시</button></footer></section>`;
 document.body.appendChild(w);
 const tab=w.querySelector('#caseTab'),pan=w.querySelector('#casePanel');
 const setOpen=o=>{pan.hidden=!o;tab.setAttribute('aria-expanded',o);S.open=o;save();if(o){draw();setTimeout(()=>pan.querySelector('input,button.case-next,.case-choice button')?.focus(),30)}};
 tab.addEventListener('click',()=>setOpen(pan.hidden));
 w.querySelector('#caseX').addEventListener('click',()=>{setOpen(false);tab.focus()});
 pan.addEventListener('keydown',e=>{if(e.key==='Escape'){setOpen(false);tab.focus()}});
 w.querySelector('#caseReset').addEventListener('click',()=>{if(confirm('진행 상황을 지우고 처음부터 다시 할까요?')){HR.CASE.start();draw();rerender()}});
 const body=w.querySelector('#caseBody');
 const rerender=()=>dispatchEvent(new HashChangeEvent('hashchange'));
 function draw(){
  const n=S.solved.length;$p('caseProg').textContent=S.end?'해결함':`단서 ${n} / ${N}`;$p('caseBarI').style.width=(n/N*100)+'%';
  const i=S.step;let h='';
  if(S.end){h=`<div class="case-card done"><p class="case-k">사건 종결</p><h3>${S.end==='a'?'등대 엔딩 · 불빛 안에서':'역해령 엔딩 · 7번 자리'}</h3><p>${S.end==='a'?'봉투는 등실에 맡겨졌습니다.':'당신은 저쪽 막차에 앉았습니다.'}</p><a class="case-go" href="play.html#ending-${S.end}">엔딩 다시 보기</a></div>`}
  else if(i>=N){h=`<div class="case-card"><p class="case-k">마지막 선택</p><h3>봉투를 어떻게 할까</h3><p>모든 단서가 모였습니다. 첫 출근까지 남은 시간은 얼마 없습니다. 봉투 속에는 아직 읽지 않은 마지막 장이 있습니다.</p>
<div class="case-choice"><button type="button" data-end="a">봉투를 등대에 맡긴다<small>공지대로, 열지 않은 채로</small></button><button type="button" data-end="b">마지막 장을 읽는다<small>저쪽이 남긴 말을 끝까지</small></button></div></div>`}
  else{const s=STEPS[i],hn=S.hints[i]||0,just=S.just===i;
   h=`<div class="case-card${just?' solved':''}"><p class="case-k">단서 ${i+1}</p><h3>${s.t}</h3><p>${esc(s.c)}</p>${s.x?`<p class="case-mirror" aria-label="거울에 비춘 글씨: ${esc(s.x)}"><span>${esc(s.x)}</span></p>`:''}
${just?`<p class="case-stamp" role="status">확인</p><p class="case-after">${esc(s.m)}</p><button type="button" class="case-next">다음 단서 →</button>`:`<form class="case-q" novalidate><label for="caseIn">${esc(s.q)}</label><div><input id="caseIn" autocomplete="off" spellcheck="false" placeholder="답 입력"><button type="submit">확인</button></div><p class="case-msg" id="caseMsg" role="status" aria-live="polite"></p></form>
<div class="case-hints">${s.h.slice(0,hn).map((t,k)=>`<p><b>힌트 ${k+1}</b> ${esc(t)}</p>`).join('')}${hn<2?`<button type="button" class="case-hint">힌트 ${hn+1} 보기</button>`:hn<3?`<button type="button" class="case-hint">정답 보기</button>`:''}${hn>=3?`<p><b>정답</b> ${esc(s.a[0]==='340333'?'34-0333':s.a[0])}</p>`:''}</div>`}</div>`}
  if(n)h+=`<details class="case-ev"${S.end?' open':''}><summary>모은 증거 ${n}개</summary><ol>${S.solved.slice().sort((a,b)=>a-b).map(k=>`<li><b>${STEPS[k].t}</b>${esc(STEPS[k].e)}</li>`).join('')}</ol></details>`;
  body.innerHTML=h;
  const f=body.querySelector('.case-q');
  if(f)f.addEventListener('submit',e=>{e.preventDefault();const v=body.querySelector('#caseIn').value;const msg=body.querySelector('#caseMsg');
   if(!v.trim()){msg.textContent='답을 입력해 주세요.';return}
   if(ok(i,v)){if(!S.solved.includes(i))S.solved.push(i);S.just=i;save();draw();rerender();body.querySelector('.case-next')?.focus()}
   else{const W=['기록과 맞지 않습니다.','다른 기록을 다시 확인해 보세요.','그 답은 이쪽 기록에 없습니다.'];msg.textContent=W[(S.miss=(S.miss||0)+1)%3];save();f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake')}});
  body.querySelector('.case-hint')?.addEventListener('click',()=>{const hn=S.hints[i]||0;if(hn===2&&!confirm('정답을 볼까요?'))return;S.hints[i]=hn+1;save();draw()});
  body.querySelector('.case-next')?.addEventListener('click',()=>{S.just=null;S.step=i+1;save();draw();setTimeout(()=>body.querySelector('input,.case-choice button')?.focus(),20)});
  body.querySelectorAll('[data-end]').forEach(b=>b.addEventListener('click',()=>{S.end=b.dataset.end;S.t1=Date.now();save();location.href='play.html#ending-'+S.end}));
 }
 const $p=id=>w.querySelector('#'+id);
 draw();if(S.open&&!S.end)setOpen(true);
}

/* ---------- 표지(play.html) ---------- */
function cover(){
 if(document.body.dataset.page!=='play')return;
 const $=id=>document.getElementById(id);
 const show=()=>{const h=location.hash;const e=h.match(/^#ending-([ab])$/);
  $('cv-intro').hidden=!!e;$('cv-end-a').hidden=!(e&&e[1]==='a');$('cv-end-b').hidden=!(e&&e[1]==='b');
  if(e){const st=S||{};const hints=Object.values(st.hints||{}).reduce((a,b)=>a+Math.min(b,2),0),ans=Object.values(st.hints||{}).filter(b=>b>=3).length;
   document.querySelectorAll('.cv-score').forEach(el=>el.textContent=st.t0?`걸린 시간 ${fmt((st.t1||Date.now())-st.t0)} · 힌트 ${hints}개${ans?` · 정답 보기 ${ans}번`:''}`:'');scrollTo(0,0)}
  const has=!!(S&&(S.solved.length||S.step));$('cv-cont').hidden=!has||!!(S&&S.end);$('cv-start').textContent=has?'처음부터 다시':'수사 시작';};
 addEventListener('hashchange',show);show();
 $('cv-start').addEventListener('click',()=>{if(S&&(S.solved.length||S.step)&&!confirm('진행 상황을 지우고 처음부터 시작할까요?'))return;HR.CASE.start();location.href='index.html'});
 $('cv-cont').addEventListener('click',()=>{S.open=true;save();location.href='index.html'});
 document.querySelectorAll('.cv-replay').forEach(b=>b.addEventListener('click',()=>{HR.CASE.start();location.href='index.html'}));
 document.querySelectorAll('.cv-other').forEach(b=>b.addEventListener('click',()=>{if(!S)return;S.end=S.end==='a'?'b':'a';save();location.hash='ending-'+S.end}));
}
addEventListener('DOMContentLoaded',()=>{hud();cover()});
})();
