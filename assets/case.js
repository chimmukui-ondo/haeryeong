/* 사건 파일 34-0333 · 두 번째 통지서 — 누리집 단서 찾기 게임 (2판)
   data.js 다음, common.js 앞에서 불러옵니다. 진행 상태는 이 브라우저(localStorage 'hr-case')에만 저장됩니다. */
(()=>{
const KEY='hr-case',VER=2,HINTS=12;
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
let S=(()=>{try{return JSON.parse(ls.get(KEY)||'null')}catch(e){return null}})();
let OLD=false;if(S&&S.v!==VER){S=null;OLD=true;ls.set(KEY,null)}
const save=()=>ls.set(KEY,S?JSON.stringify(S):null);

/* ---------- 저쪽 누리집 데이터 바꿔 끼우기 (미러 모드일 때) ---------- */
let MIR=false;try{MIR=sessionStorage.getItem('hr-mirror')==='1'}catch(e){}
if(MIR&&HR.MREC){HR.BOARD.recovery=HR.MREC;HR.BOARD.notice=[HR.MNOTICE,...HR.BOARD.notice];
 HR.DIR=HR.DIR.map(d=>d[1]==='등대지기'?['등대과','등대지기','(공석)','1991년 이후 공석 · 등대 소등','—']:d);HR.DIR.splice(6,0,HR.MDIR_ADD)}
HR.onMirror=()=>setTimeout(()=>location.reload(),300);

/* ---------- 단서 ----------
   ch 장, t 제목, c 단서, q 질문, a 정답 목록 또는 판정 함수, h 힌트 2개, e 증거, u 드러나는 기록(회수 일지 번호·'d문서번호'), m 맞힌 뒤 한 줄, f 장 끝 도장 */
const CH=['젖은 봉투','저쪽 공단','등대','33분'];
const has=(n,...w)=>w.some(x=>n.includes(x));
const STEPS=[
 {ch:0,t:'두 번째 통지서',c:'공단은 통지서가 두 통 올 수 있다는 걸 이미 알고 있었다. 그리고 늦게 온 쪽에 대해 분명히 경고했다.',
  q:'공단이 늦게 도착한 통지서에 대해 하지 말라고 한 행동은?',a:['개봉','개봉금지'],
  h:['공단이 합격자를 발표한 글을 찾아보세요.','알림마당 › 공지사항 · 제34기 합격자 발표 글 맨 아래 ※ 문장.'],
  e:'공지 · 늦게 온 통지서는 개봉하지 말고 공단 사무소로 가져올 것.',m:'이미 늦었다. 같은 봉투가 공단에도 온 적이 있을까?'},
 {ch:0,t:'먼저 온 봉투',c:'공단 정문에도 같은 수신인 앞으로 봉투가 온 적이 있다. 공단은 그날을 기록해 두었다. 그날의 하늘도.',
  q:'그 봉투가 발견된 날짜와, 그날의 안개 등급을 이어 쓰면?',a:['10210'],
  h:['도래물이 회수된 기록을 모아 둔 게시판이 있습니다. 봉투는 "서류"로 분류됩니다.','알림마당 › 도래물 회수 일지 · R-2026-083의 발생 일시(월일 네 자리)와 안개 등급 숫자를 붙여 쓰세요. 예: 0101-3'],u:[611],
  e:'R-2026-083 · 10월 21일, 0등급 맑음. 채용 공고보다 열하루 먼저 왔고 무게가 매일 늘어난다.',m:'가려져 있던 발신 주소가 드러났다.'},
 {ch:0,t:'뒤집힌 주소',c:'발신 주소의 건물은 이쪽에도 똑같이 있다. 그 건물에는 밤새 꺼지지 않는 자리가 있고, 그 자리에는 번호가 있다.',
  q:'그 자리의 번호는?',a:['0333'],
  h:['발신 주소를 누리집 맨 아래 공단 주소와 비교해 보세요. 그리고 공단 사람들이 어디에 앉아 있는지 찾아보세요.','기관소개 › 직원 찾기 · 밤에 신고를 받는 곳의 내선 번호.'],
  e:'직원 찾기 · 야간 상황실 내선 0333. 대표전화도 1588-0333.',m:'0333. 이 번호로 걸려 온 전화가 있다.'},
 {ch:0,t:'4초',c:'공단 대표번호로 4초 동안 연결된 전화가 있었다. 받은 사람은 없었다. 그 전화를 건 물건은 한동안 공단 안에 갇혀 있었다.',
  q:'그 물건이 갇혀 있던 곳은?',a:['b12','보관함b12'],
  h:['그 물건은 주인 없는 물건을 모아 두는 곳에 있었습니다. 먼저 물건 목록에서 찾고, 회수 기록으로 넘어가세요.','유실물 조회의 "휴대전화" → 회수 일지 R-2026-101. 보관한 자리의 이름.'],u:[614],
  e:'R-2026-101 · 휴대전화는 보관함 B-12에 있다가 11월 24일 03:10에 사라졌다. 통화는 11.22 04:12, 4초.',m:'B열. 그 열에는 따로 정해진 규칙이 있다.'},
 {ch:0,t:'B열의 규칙',c:'B열에 든 물건은 아무 때나 돌려줄 수 없다. 공단은 그 규칙을 누구나 볼 수 있게 공개해 두었다. 다만 메뉴 깊숙한 곳에.',
  q:'주인이 저쪽에 있는 물건을 돌려줄 수 있는 때는?',a:['백야','백야중','4','백야때'],
  h:['공단이 미리 공개하는 문서 목록이 있습니다. 유실물을 다루는 규정을 찾아보세요.','정보공개 › 사전정보공표 · 유실물 관리 규정 "열람" · 제9조.'],u:['d6'],
  e:'유실물 관리 규정 제9조 · 저쪽 물품은 백야 중에만, 처음 발견된 장소에서, 마지막으로 가진 사람이 반환한다.',m:'규정의 가려진 줄이 드러났다. 반환은 누가 해야 하는가.'},
 {ch:0,t:'지워진 수험번호',c:'통지서의 수험번호 칸은 물에 번져 있다. 앞 두 자리는 기수. 뒤 네 자리는 이미 한 번 본 숫자다.',
  q:'통지서의 수험번호는?',a:['340333'],
  h:['열린채용 › 합격자 발표에서 번호 형식을 확인하세요.','34-○○○○. 뒤 네 자리는 밤새 꺼지지 않는 자리의 번호.'],
  e:'34-0333 · 합격자 명단에 있는 번호. 첫 번째 통지서를 받은 사람도 이 번호다.',m:'이 번호는 문을 여는 열쇠이기도 하다.',f:'길'},
 {ch:1,t:'문',c:'수험번호는 이쪽 명단에도, 저쪽 명단에도 있다. 누리집에서 그 번호를 찾아보라. 문이 열리면 모든 것이 반대로 보일 것이다. 저쪽 공단은 누군가를 세고 있다.',
  q:'저쪽 공단 기록에서 출근이 확인되지 않은 34기는 몇 명?',a:['1','1명','한명','하나'],
  h:['통합검색에 수험번호를 넣어 보세요.','화면이 뒤집히면 맨 위 알림 띠를 멈추고(❚❚) 끝까지 읽으세요. 저쪽 글씨가 읽기 어려우면 화면을 캡처해 좌우 반전해 보세요.'],u:[618],
  e:'저쪽 알림 띠 · 34기 신규 직원 1명 출근 확인 · 1명 미확인. 이쪽 CCTV 속 인물은 34기와 얼굴이 같다.',m:'돌아오지 말고 저쪽 누리집을 더 둘러보자. 저쪽에도 회수 일지가 있다.'},
 {ch:1,t:'열세 번째 표',c:'저쪽 공단도 회수 일지를 쓴다. 저쪽 기록에는 이쪽에서 사라진 것들의 행방이 적혀 있다. 이쪽 일지가 "12매"라고 적은 승차권은 원래 몇 장이었을까.',
  q:'저쪽에서 사라진 열세 번째 승차권은 지금 어디에 있나?',a:n=>has(n,'봉투','통지서'),
  h:['미러 모드 상태로 알림마당 › 도래물 회수 일지를 여세요. 승차권 기록이 "결손"으로 남아 있습니다.','역-2026-088의 "후속"이 가리키는 발송 기록 역-2026-083을 읽으세요.'],
  e:'역-2026-088 · 083 · 결손된 7번 승차권은 저쪽 34기가 되찾아 12월 13일 봉투에 넣어 보냈다. 지금 당신 손에 있다.',m:'봉투가 매일 무거워지던 이유.'},
 {ch:1,t:'찢어진 일기',c:'이쪽 여객터미널의 일기장은 반쪽이다. 나머지 반쪽은 저쪽에 있고, 같은 날 반대의 문장이 적힌다. 12월 1일, 이쪽 일기는 "34기가 온다"고 했다.',
  q:'같은 날 저쪽 일기에서, 저쪽 34기는 무엇을 하겠다고 썼나?',a:n=>has(n,'바꾼','바꾸','바꿈','교대','교환'),
  h:['저쪽 회수 일지에서 일기장 반쪽 기록을 찾으세요.','역-2026-097 · 12.01 문장의 마지막 단어.'],
  e:'역-2026-097 · 12.01 "나는 가지 않는다. 바꾼다." 12.14 "7번 자리. 그림자는 반대로."',m:'바꾼다. 무엇을, 누구와.'},
 {ch:1,t:'명부의 빈칸',c:'저쪽 공단의 직원 명부는 이쪽과 거의 같다. 거의. 한 자리는 비어 있고, 한 사람은 이쪽에 없다.',
  q:'이쪽 명부에 없는 그 사람의 번호는?',a:['0343'],
  h:['미러 모드에서 기관소개 › 직원 찾기를 여세요.','이쪽 명부와 한 줄씩 비교해 보세요. "신규 직원" 줄.'],
  e:'저쪽 직원 찾기 · 신규 직원(34기) 내선 0343. 저쪽 등대지기 자리는 1991년부터 공석.',m:'0343. 이쪽 백야가 끝나는 시각과 같은 숫자다. 저쪽 34기는 언제 어디로 출근할까.'},
 {ch:1,t:'저쪽의 첫 출근',c:'저쪽 공단도 34기에게 첫 출근을 안내했다. 다만 저쪽의 출근지는 관측동이 아니다.',
  q:'저쪽 34기의 첫 출근 장소는?',a:n=>has(n,'지하도','해령역','b구간','승강장'),
  h:['미러 모드에서 알림마당 › 공지사항 맨 위 긴급 글.','"장소:" 줄을 읽으세요.'],
  e:'저쪽 공지 · 12월 15일 03:10(저쪽 시각), 구 해령역 지하도 B구간 7번 승강장. 지참물: 승차권 1매.',m:'저쪽 34기에게 필요한 것은 하나다.'},
 {ch:1,t:'막차',c:'저쪽 34기는 7번 승강장에서 무언가를 기다린다. 그런데 그것에 타려면 반드시 지녀야 할 것이 있고, 그것은 지금 저쪽에 없다.',
  q:'저쪽 34기가 이쪽으로 건너오는 데 꼭 필요한 것은?',a:n=>has(n,'승차권','표','티켓','좌석'),
  h:['저쪽 공지의 "지참물".','그리고 그것이 지금 누구 손에 있는지 생각해 보세요.'],
  e:'저쪽 34기는 7번 승차권으로 해령행 막차를 타고 건너와 이쪽 34기와 자리를 바꾸려 한다. 표는 당신에게 있다.',m:'이쪽으로 돌아가자. 이 일을 아는 사람이 이쪽에도 있다.',f:'아'},
 {ch:2,t:'회수 실패',c:'이쪽 회수 일지에는 끝내 데려오지 못한 사람의 기록이 하나 있다. 그 사람은 사진 속에서 매일 조금씩 앞으로 나온다.',
  q:'그 사건의 사건번호는?',a:['r2026105','2026105','105'],
  h:['미러 모드를 끄고, 회수 일지의 처리 상태 꼬리표를 보세요.','"회수 실패" 꼬리표가 붙은 글의 사건번호.'],u:[615],
  e:'R-2026-105 · 수변공원 가족사진의 네 번째 인물. 액자는 등대 등실에 보관 중.',m:'인물 신원은 비공개다. 그러나 비공개라고 청구할 수 없는 것은 아니다.'},
 {ch:2,t:'정보공개 청구',c:'공단은 시민이 기록 공개를 청구할 수 있는 창구를 열어 두었다. 사건번호와 청구 항목을 정확히 적으면, 공단은 답해야 한다.',
  q:'청구 결과로 드러난 네 번째 인물은 누구인가?',a:['백로','등대지기백로'],
  h:['정보공개 › 정보공개 청구 아래쪽 청구서. 사건번호는 방금 찾은 것.','청구 항목은 "인물 신원". 결과에 나온 직책을 직원 찾기에서 이름으로 바꾸세요.'],
  e:'정보공개 청구 · R-2026-105 네 번째 인물은 1991년 부임한 등대지기 백로. 저쪽 명부의 등대지기 자리는 1991년부터 비어 있다.',m:'백로는 저쪽에서 왔다. 그리고 등대를 떠날 수 없다.'},
 {ch:2,t:'떠날 수 없는 사람',c:'등대지기가 등실을 비우면 빛은 줄어든다. 공단은 얼마나 빨리 줄어드는지 규정으로 정해 두었고, 빛이 지금 어디까지 닿는지도 발표했다.',
  q:'백로가 등대를 떠나면, 소금골이 다시 빛 밖으로 밀려나기까지 몇 시간?',a:['1','1시간','한시간'],
  h:['사전정보공표 · 등대 운영 규정의 "부재" 조항, 그리고 등대 반경을 넓혔다는 보도자료.','반경은 3.6km → 4.2km로 늘며 소금골이 처음 들어왔습니다. 1시간에 0.6km씩 줄어든다면?'],u:['d5'],
  e:'등대 운영 규정 제13조 · 보도자료 209 · 백로가 1시간만 자리를 비워도 소금골은 다시 빛 밖이 된다.',m:'그래서 백로는 직접 오지 못한다. 대신 말을 전해 줄 것이다.'},
 {ch:2,t:'등대지기의 답장',c:'등대지기에게 닿는 길은 공단 민원 창구 하나뿐이다. "아는 사람이 조금 달라졌다"고 적어 보내라. 장소는 그가 있는 곳으로.',
  q:'답장에 적힌 접수번호의 끝 네 자리는?',a:['0401'],
  h:['민원서비스 › 민원 신청.','유형 "아는 사람이 조금 달라졌어요", 장소에 "등대"를 넣어 접수하세요.'],
  e:'민원 답장 · 해안-2026-0401 · 백로: "봉투는 등실에 두렴. 열세 번째 표는 찢지 말고. 그건 돌아올 사람 몫이야. 돌아올 길만 기억해."',m:'돌아올 길. 그 길에는 시간이 있다.'},
 {ch:2,t:'어긋난 시계',c:'저쪽과 이쪽의 시계는 맞지 않는다. 냉동창고의 시계가, 4초짜리 전화가, 저쪽의 기록이 모두 같은 차이를 말한다.',
  q:'두 시계는 몇 분 어긋나 있나?',a:['18','18분'],
  h:['R-2026-118의 경과, 또는 이쪽 R-2026-101(04:12)과 저쪽 역-2026-101(03:54)을 비교하세요.','어느 쪽이 늦은지도 함께 기억해 두세요. 다음 단서에 필요합니다.'],u:['d2'],
  e:'시계 차 18분 · 저쪽이 18분 늦다. (저쪽 03:54 = 이쪽 04:12)',m:'저쪽 공지의 시각은 저쪽 시계 기준이었다.'},
 {ch:2,t:'이쪽 시계로',c:'저쪽 공지는 "03:10 (이쪽 시각)"이라고 했다. 저쪽에게 "이쪽"은 저쪽이다.',
  q:'저쪽 34기가 7번 승강장에 서는 시각을 이쪽 시계로 바꾸면?',a:['0328','328'],
  h:['저쪽 시계가 18분 늦습니다. 저쪽이 03:10을 가리킬 때 이쪽은?','03:10 + 18분.'],
  e:'저쪽 34기의 출근 · 이쪽 시각 03:28, 구 해령역 지하도 B구간 7번 승강장.',m:'03:28. 이쪽 백야는 03:10에 시작해 03:43에 끝난다.',f:'돌'},
 {ch:3,t:'겹치는 시간',c:'이쪽 백야는 이쪽 시계로 33분. 그런데 저쪽 34기가 승강장에 서는 건 이쪽 백야가 시작되고 한참 뒤다.',
  q:'저쪽 34기가 승강장에 선 뒤, 이쪽 백야가 끝날 때까지 남은 시간은 몇 분?',a:['15','15분'],
  h:['공지사항 긴급 글 · 이쪽 백야 03:10~03:43.','03:28부터 03:43까지.'],
  e:'겹치는 15분 · 03:28~03:43. 표를 돌려줄 수 있는 시간은 이것뿐이다.',m:'시간은 알았다. 이제 무엇을 기억해야 하는지.'},
 {ch:3,t:'세 개의 도장',c:'수첩에 찍힌 세 개의 도장, 그리고 등대지기가 마지막에 덧붙인 말. 돌아오는 사람이 기억해야 할 것은 하나다.',
  q:'돌아오는 사람이 기억해야 할 것은?',a:n=>n==='돌아올길'||n==='돌아올길만',
  h:['도장 세 글자로는 모자랍니다. 등대지기의 답장(민원 접수 결과)을 다시 읽으세요.','"○○○ ○만 기억해."'],
  e:'돌아올 길 · 등대지기의 말과 세 도장.',m:'마지막이다. 봉투를 어떻게 할지 정해야 한다.',f:'올'}
];
const N=STEPS.length;
const norm=s=>String(s||'').toLowerCase().normalize('NFC').replace(/[\s\-:.,/·~"'()“”‘’!?]/g,'').replace(/(등급|시간|시|분|월|일|번|에서|에|째)/g,'');
const z=x=>/^\d+$/.test(x)?x.replace(/^0+(?=\d)/,''):x;
const ok=(i,v)=>{const a=STEPS[i].a,n=norm(v);if(typeof a==='function')return a(n);return a.some(x=>z(norm(x))===z(n))};
/* 진엔딩 C: 언제(03:28~03:43)와 어디서(지하도)를 모두 맞혀야 함 */
const okC=v=>{const n=norm(v);const t=(n.match(/\d{3,4}/g)||[]).map(x=>+x);return t.some(x=>x>=328&&x<=343)&&has(n,'지하도','해령역','b구간','승강장')};

HR.CASE={STEPS,N,state:()=>S,
 start(){S={v:VER,step:0,solved:[],hints:{},miss:{},peek:0,used:0,t0:Date.now(),open:true};save()},
 reset(){S=null;save()},
 reached:i=>!!S&&(!!S.end||S.step>=i),
 unlocked:id=>!!S&&(!!S.end||STEPS.some((s,i)=>S.solved.includes(i)&&(s.u||[]).includes(id)))};
HR.caseFlag=()=>S&&S.end;

/* ---------- 수첩 ---------- */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=ms=>{const m=Math.max(1,Math.round(ms/60000));return m<60?`${m}분`:`${Math.floor(m/60)}시간 ${m%60}분`};
const mmss=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
function hud(){
 if(document.body.dataset.page==='play'||!S)return;
 const w=document.createElement('div');w.className='case-hud';w.innerHTML=`<button type="button" class="case-tab" id="caseTab" aria-expanded="false" aria-controls="casePanel"><span class="case-seal" aria-hidden="true">霧</span><span><small>사건 파일 34-0333</small><b id="caseProg"></b></span></button>
<section class="case-panel" id="casePanel" role="dialog" aria-label="사건 수첩" hidden><header><div><small id="caseCh"></small><h2>사건 수첩</h2></div><button type="button" class="case-x" id="caseX" aria-label="수첩 닫기">×</button></header><div class="case-bar"><i id="caseBarI"></i></div>
<div class="case-meta"><span class="case-stamps" id="caseStamps"></span><span id="caseHints"></span></div><div class="case-body" id="caseBody"></div>
<footer><a href="play.html">사건 파일 표지</a><button type="button" id="caseReset">처음부터 다시</button></footer></section>`;
 document.body.appendChild(w);
 const $p=id=>w.querySelector('#'+id),tab=$p('caseTab'),pan=$p('casePanel'),body=$p('caseBody');
 const rerender=()=>dispatchEvent(new HashChangeEvent('hashchange'));
 const setOpen=o=>{pan.hidden=!o;tab.setAttribute('aria-expanded',o);S.open=o;save();if(o){draw();setTimeout(()=>pan.querySelector('input:not(:disabled),.case-next,.case-choice button')?.focus(),30)}};
 tab.addEventListener('click',()=>setOpen(pan.hidden));
 $p('caseX').addEventListener('click',()=>{setOpen(false);tab.focus()});
 pan.addEventListener('keydown',e=>{if(e.key==='Escape'){setOpen(false);tab.focus()}});
 $p('caseReset').addEventListener('click',()=>{if(confirm('진행 상황을 지우고 처음부터 다시 할까요?')){HR.CASE.start();draw();rerender()}});
 let tick=null;
 const lockLeft=()=>Math.max(0,Math.ceil(((S.lock||0)-Date.now())/1000));
 function draw(){
  clearInterval(tick);
  const n=S.solved.length,i=S.step;
  $p('caseProg').textContent=S.end?'사건 종결':`단서 ${Math.min(n,N)} / ${N}`;$p('caseBarI').style.width=(n/N*100)+'%';
  $p('caseCh').textContent=S.end?'사건 파일 34-0333 · 종결':i>=N?'사건 파일 34-0333 · 마지막 선택':`제${STEPS[i].ch+1}장 · ${CH[STEPS[i].ch]}`;
  const got=STEPS.filter((s,k)=>s.f&&S.solved.includes(k)).map(s=>s.f);
  $p('caseStamps').innerHTML='<span>도장</span>'+['길','아','돌'].map(c=>`<i class="${got.includes(c)?'on':''}">${got.includes(c)?c:''}</i>`).join('');
  $p('caseHints').textContent=`물때 ${HINTS-(S.used||0)} / ${HINTS}`;
  let h='';
  if(S.end){const E={a:['엔딩 A','불빛 안에서'],b:['엔딩 B','7번 자리'],c:['엔딩 C','열세 번째 표']}[S.end];
   h=`<div class="case-card done"><p class="case-k">사건 종결 · ${E[0]}</p><h3>${E[1]}</h3><p>모든 회수 일지와 문서의 가림이 풀렸습니다. 누리집 몇 군데가 엔딩에 따라 달라졌습니다.</p><a class="case-go" href="play.html#ending-${S.end}">엔딩 다시 보기</a></div>`}
  else if(i>=N){h=`<div class="case-card"><p class="case-k">마지막 선택</p><h3>봉투를 어떻게 할까</h3><p>12월 15일 밤. 첫 출근까지 얼마 남지 않았다. 봉투 속에는 통지서, 7번 승차권, 그리고 아직 읽지 않은 마지막 장이 있다.</p>
<div class="case-choice"><button type="button" data-end="a">봉투를 등대에 맡긴다<small>등대지기의 말대로, 통째로 등실에</small></button><button type="button" data-end="b">마지막 장을 읽는다<small>저쪽이 남긴 말을 끝까지</small></button>
<form class="case-q case-c" novalidate><label for="caseC">열세 번째 표를 직접 돌려준다. 언제, 어디서? <small>(이쪽 시각과 장소)</small></label><div><input id="caseC" autocomplete="off" spellcheck="false" placeholder="시각과 장소"><button type="submit">간다</button></div><p class="case-msg" id="caseCMsg" role="status" aria-live="polite"></p></form></div></div>`}
  else{const s=STEPS[i],hn=S.hints[i]||0,just=S.just===i,ms=S.miss[i]||0,canPeek=hn>=2&&ms>=5,first=!just&&(!i||STEPS[i-1].ch!==s.ch);
   h=`<div class="case-card${just?' solved':''}">${first?`<p class="case-chap">제${s.ch+1}장 · ${CH[s.ch]}</p>`:''}<p class="case-k">단서 ${i+1}</p><h3>${s.t}</h3><p>${esc(s.c)}</p>
${just?`<p class="case-stamp" role="status">확인</p><p class="case-after">${esc(s.m)}</p>${s.f&&s.ch<3?`<p class="case-chend">제${s.ch+1}장 끝 · 도장 「${s.f}」를 얻었습니다.</p>`:''}<button type="button" class="case-next">${i+1>=N?'마지막 선택 →':'다음 단서 →'}</button>`:`<form class="case-q" novalidate><label for="caseIn">${esc(s.q)}</label><div><input id="caseIn" autocomplete="off" spellcheck="false" placeholder="답 입력"><button type="submit">확인</button></div><p class="case-msg" id="caseMsg" role="status" aria-live="polite"></p></form>
<div class="case-hints">${s.h.slice(0,hn).map((t,k)=>`<p><b>힌트 ${k+1}</b> ${esc(t)}</p>`).join('')}${hn<2&&(S.used||0)<HINTS?`<button type="button" class="case-hint">힌트 ${hn+1} 보기 <small>(물때 1)</small></button>`:''}${hn<2&&(S.used||0)>=HINTS?'<p class="case-none">물때를 모두 썼습니다. 이제는 직접 찾아야 합니다.</p>':''}${hn>=3?`<p><b>정답</b> ${esc(typeof s.a==='function'?s.e.split(' · ')[0]:s.a[0]==='340333'?'34-0333':s.a[0])}</p>`:canPeek?'<button type="button" class="case-peek">기록 조회 (정답 보기)</button>':hn>=2?`<p class="case-none">정답 보기는 이 단서에서 다섯 번 틀린 뒤에 열립니다. (${ms}/5)</p>`:''}</div>`}</div>`}
  if(n)h+=`<details class="case-ev"${S.end?' open':''}><summary>모은 증거 ${n}개</summary><ol>${S.solved.slice().sort((a,b)=>a-b).map(k=>`<li><b>${k+1}. ${STEPS[k].t}</b>${esc(STEPS[k].e)}</li>`).join('')}</ol></details>`;
  body.innerHTML=h;
  const f=body.querySelector('.case-q');
  const applyLock=()=>{if(!f)return;const L=lockLeft(),inp=f.querySelector('input'),btn=f.querySelector('button'),msg=f.querySelector('.case-msg');
   if(L>0){inp.disabled=btn.disabled=true;f.classList.add('fog');msg.textContent=`안개가 짙어졌습니다. ${mmss(L)} 뒤에 다시 시도할 수 있습니다.`}
   else{if(inp.disabled){inp.disabled=btn.disabled=false;f.classList.remove('fog');msg.textContent='안개가 걷혔습니다.';inp.focus()}clearInterval(tick)}};
  if(f&&lockLeft()>0){applyLock();tick=setInterval(applyLock,1000)}
  const wrong=(msg,k)=>{S.streak=(S.streak||0)+1;if(k!=null)S.miss[k]=(S.miss[k]||0)+1;S.wrong=(S.wrong||0)+1;
   if(S.streak>=3){S.lv=(S.lv||0)+1;S.lock=Date.now()+Math.min(30*S.lv,180)*1000;S.streak=0;save();draw();return}
   const W=['기록과 맞지 않습니다.','다른 기록을 다시 확인해 보세요.','그 답은 이쪽 기록에 없습니다.'];msg.textContent=`${W[S.wrong%3]} 연속 오답 ${S.streak}/3`;save();f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake');if(k!=null&&S.miss[k]===5&&(S.hints[k]||0)>=2)draw()};
  if(f&&!f.classList.contains('case-c'))f.addEventListener('submit',e=>{e.preventDefault();if(lockLeft()>0)return;const v=body.querySelector('#caseIn').value,msg=body.querySelector('#caseMsg');
   if(!v.trim()){msg.textContent='답을 입력해 주세요.';return}
   if(ok(i,v)){if(!S.solved.includes(i))S.solved.push(i);S.just=i;S.streak=0;save();draw();rerender();body.querySelector('.case-next')?.focus()}else wrong(msg,i)});
  const fc=body.querySelector('.case-c');
  if(fc)fc.addEventListener('submit',e=>{e.preventDefault();if(lockLeft()>0)return;const v=body.querySelector('#caseC').value,msg=body.querySelector('#caseCMsg');if(!v.trim()){msg.textContent='언제, 어디서인지 적어 주세요.';return}
   if(okC(v)){S.end='c';S.t1=Date.now();save();location.href='play.html#ending-c'}else wrong(msg,null)});
  body.querySelector('.case-hint')?.addEventListener('click',()=>{if((S.used||0)>=HINTS)return;S.hints[i]=(S.hints[i]||0)+1;S.used=(S.used||0)+1;save();draw()});
  body.querySelector('.case-peek')?.addEventListener('click',()=>{if(!confirm('정답을 볼까요? 엔딩 기록에 "정답 보기"가 남습니다.'))return;S.hints[i]=3;S.peek=(S.peek||0)+1;save();draw()});
  body.querySelector('.case-next')?.addEventListener('click',()=>{S.just=null;S.step=i+1;save();draw();setTimeout(()=>body.querySelector('input,.case-choice button')?.focus(),20)});
  body.querySelectorAll('[data-end]').forEach(b=>b.addEventListener('click',()=>{S.end=b.dataset.end;S.t1=Date.now();save();location.href='play.html#ending-'+S.end}));
 }
 draw();if(S.open&&!S.end)setOpen(true);
}

/* ---------- 표지(play.html) ---------- */
function cover(){
 if(document.body.dataset.page!=='play')return;
 const $=id=>document.getElementById(id);
 if(OLD&&$('cv-old'))$('cv-old').hidden=false;
 const show=()=>{const e=location.hash.match(/^#ending-([abc])$/);
  $('cv-intro').hidden=!!e;['a','b','c'].forEach(k=>$('cv-end-'+k).hidden=!(e&&e[1]===k));
  if(e){const st=S||{};
   document.querySelectorAll('.cv-score').forEach(el=>el.textContent=st.t0?`걸린 시간 ${fmt((st.t1||Date.now())-st.t0)} · 물때 ${st.used||0}회 · 오답 ${st.wrong||0}번${st.peek?` · 정답 보기 ${st.peek}번`:''}`:'');scrollTo(0,0)}
  const has=!!(S&&(S.solved.length||S.step));$('cv-cont').hidden=!has||!!(S&&S.end);$('cv-start').textContent=has?'처음부터 다시':'수사 시작'};
 addEventListener('hashchange',show);show();
 $('cv-start').addEventListener('click',()=>{if(S&&(S.solved.length||S.step)&&!confirm('진행 상황을 지우고 처음부터 시작할까요?'))return;HR.CASE.start();location.href='index.html'});
 $('cv-cont').addEventListener('click',()=>{S.open=true;save();location.href='index.html'});
 document.querySelectorAll('.cv-replay').forEach(b=>b.addEventListener('click',()=>{if(confirm('처음부터 다시 할까요?')){HR.CASE.start();location.href='index.html'}}));
 document.querySelectorAll('.cv-other').forEach(b=>b.addEventListener('click',()=>{if(!S)return;S.end=b.dataset.to;save();location.hash='ending-'+S.end}));
}
addEventListener('DOMContentLoaded',()=>{hud();cover()});
})();
