/* 2회차 · 3회차 · 사건 기록 보관소 — 필요할 때만 불러옴 (case.js의 HR.lazy('more')) */
(()=>{const K=HR._k;const {ls,SND,esc,fmt,norm,z,toast,achieve,scare,found,found2,found3}=K;
/* ---------- 2회차 · 저쪽 34기의 수첩 ---------- */
const S2K='hr-case2',S2EK='hr-case2-end';let S2=(()=>{try{return JSON.parse(ls.get(S2K)||'null')}catch(e){return null}})();const reload2=()=>{try{S2=JSON.parse(ls.get(S2K)||'null')}catch(e){S2=null}};
/* 막힘 기록: 단서마다 머문 시간 · 오답 · 힌트를 상태에 함께 저장 (관리자 화면 막힘 기록에서 열람) */
const rows2=st=>SST.map((s,i)=>({n:i+1,ch:s.ch+1,t:s.t,sec:(st.lg||{})[i]||0,wrong:(st.miss||{})[i]||0,hint:Math.min(2,(st.hints||{})[i]||0),peek:false,done:(st.solved||[]).includes(i)}));
const rows3=st=>Y91Q.map((o,i)=>({n:i+1,ch:0,t:o.t,sec:(st.lg||{})[o.id]||0,wrong:(st.miss||{})[o.id]||0,hint:Math.min(2,(st.hints||{})[o.id]||0),peek:false,done:(st.solved||[]).includes(o.id)}));
const runArch=(kind,st,end,rows)=>{let r=[];try{r=JSON.parse(ls.get('hr-case-runs')||'[]')}catch(x){}r.unshift({at:Date.now(),t0:st.t0,kind,end,rows});ls.set('hr-case-runs',JSON.stringify(r.slice(0,12)))};
const save2=()=>{if(S2)S2.lr=rows2(S2);ls.set(S2K,S2?JSON.stringify(S2):null)};
const SCH=['첫 글자','열세 번째 표','위로 난 계단'];
const SST=[
 {ch:0,t:'열두 해의 낮',c:'이쪽 공단은 날씨를 적지 않는다. 대신 매일 다른 것을 센다. 오늘 그 숫자가 또 하나 늘었다.',q:'공단 기록에 적힌 낮 연속 일수는? (숫자만)',a:['12815'],h:['왔네. 여긴 내 쪽이야. 이쪽 회수 일지 맨 위의 상시 기록을 봐. [[열두 해 동안 기다렸어.]]','알림마당 › 도래물 회수 일지 · 역-2026-000의 "■ 관측". 세어 봐. ^^나는 매일 셌어^^.'],e:'역-2026-000 · 오늘로 12,815일째 낮. 1991년 11월부터.',m:'12,815일. 그동안 이 도시의 누구도 잠들지 못했다.'},
 {ch:0,t:'첫 글자',c:'일기장은 반으로 찢겨 있다. 이쪽 반쪽에 당신이 쓴 줄이 있다. 첫 글자가 기억나지 않는다고 처음 적은 날.',q:'그 날짜는? (월일 네 자리)',a:['1127'],h:['일기장 반쪽을 보관 중인 기록이 회수 일지에 있어. ~~네 거야~~ 네 거였어.','역-2026-097. 열람 기록에서 "첫 글자"가 나오는 줄. [[첫 글자 첫 글자 첫 ㄱ]]'],e:'역-2026-097 · 11.27 "엄마가 내 이름을 부르다 멈췄다."',m:'그날부터 엄마는 당신을 "얘"라고 부른다.'},
 {ch:0,f:1,t:'밤이 끝난 날',c:'이 도시의 낮은 한 사람이 자리를 비운 날 시작되었다. 그 사람은 돌아오지 않았고, 그 자리는 지금도 비어 있다.',q:'등대지기가 등실을 비운 날짜는? (월일 네 자리)',a:['1114'],h:['낮이 이어진 기록의 첫 줄을 다시 읽어. 그날부터 아무도 안 잤어.','역-2026-000 · "1991년 11월 ○○일 새벽". ^^새벽이 마지막이었어^^.'],e:'역-2026-000 · 1991년 11월 14일 새벽, 등대지기가 떠났다. 등대지기 자리는 그 뒤로 공석.',m:'등대지기는 교대하지 않는다. 그래서 아무도 그 자리에 앉지 않았다.'},
 {ch:1,t:'일곱 번째 자리',c:'막차 승차권 열세 장에는 모두 같은 자리 번호가 찍혀 있었다. 그중 한 장은 물웅덩이 속 손이 가져갔다.',q:'승차권에 찍힌 좌석 번호는?',a:['7','칠','7자리','칠번','7좌석'],h:['막차 승차권을 회수한 기록을 찾아. 표는 늘 한 장 모자라.','역-2026-088. "모두 ○번 좌석". [[그 자리 비워 뒀어. 너 앉으라고.]]'],e:'역-2026-088 · 해령행 막차 승차권 13매, 모두 7번 좌석. 1매 결손.',m:'결손된 1매는 당신이 되찾았다. 그런데 그 표로는 탈 수 없었다.'},
 {ch:1,t:'건네받은 표',c:'회수과 2팀은 막차 승차권에 규칙이 있다고 적어 두었다. 당신이 되찾은 표를 직접 쓸 수 없었던 이유도 거기 있다.',q:'규칙 1에 따르면, 막차에 쓸 수 있는 표는 어떤 표인가? (○○○ 표)',a:['건네받은','건네받은표','건네받은것','받은표','건네받은승차권','남에게받은표','누가건네준표','건네준표'],h:['회수 일지에 규정 안내가 하나 있어. 사건번호 090. ~~규칙 같은 건~~ 규칙은 지켜야 해.','역-2026-090 · ■ 해령행 막차 승차권 1번. 읽어. 소리 내서 읽지는 마.'],e:'역-2026-090 · 표는 스스로 가질 수 없다. 저쪽 사람에게 건네받은 표만 쓸 수 있다.',m:'그래서 당신은 표를 저쪽으로 보냈다. 돌려받기 위해. 12월 13일, 당신 주소에서 그 사람 주소로.'},
 {ch:1,f:1,t:'물 위',c:'손에서 손으로 건네받으면 자리가 바뀐다. 이름을 불러 대답을 받아도 자리가 바뀐다. 그런데 규칙은 한 줄 더 있다.',q:'표를 어디에 내려놓으면 누구의 자리도 바뀌지 않는가?',a:['물위','물','수면','수면위','물웅덩이','물웅덩이위','물위에','물웅덩이에'],h:['같은 규정 안내의 마지막 규칙. 마지막. 마지막. ^^마지막^^.','역-2026-090 · 4번. [[물 위. 물 위. 물 위.]]'],e:'역-2026-090 · 물 위에 내려놓은 표는 누구의 자리도 바꾸지 않는다. 받은 사람은 가고 싶은 곳으로 간다.',m:'그 방법은 건네는 쪽이 알아야 한다. 당신이 아니라, 저쪽 34기가.'},
 {ch:2,t:'맞지 않는 열쇠',c:'1991년, 등대지기는 등실 열쇠를 가지고 떠났다. 열쇠가 간 곳은 저쪽이다. 저쪽 공단도 주인 없는 물건을 공개한다.',q:'저쪽 유실물 목록에서 "등대 문과는 무관"하다고 판정된 물건은?',a:['놋쇠열쇠','열쇠','놋쇠','황동열쇠','황동','놋쇠로된열쇠'],h:['저쪽 공단의 유실물 목록. 민원서비스 › 유실물 조회. 등대과 기록 역-2026-091도 같이. 잃어버린 건 다 여기로 와.','분류 "열쇠" · 습득 장소 등대곶 계단. 맞지 않는 열쇠는 ~~버려~~ 버리지 마.'],e:'저쪽 유실물 · 어느 문에도 맞지 않는 놋쇠 열쇠, 등대곶 계단. 저쪽 등대 문과 맞지 않는 건 당연하다. 이쪽 등대 열쇠니까.',m:'열쇠는 저쪽에 있다. 당신은 건너갈 수 없다. 그런데 열쇠는 어떻게 이쪽으로 돌아올까.'},
 {ch:2,f:1,t:'등대지기의 말',c:'등대지기는 저쪽에 있다. 33년째 저쪽 등대를 지킨다. 이쪽 명부의 등대 칸은 비어 있지만, 번호는 바뀌지 않았다. 전화를 걸어 끝까지 들어라.',q:'등대지기는 표를 받거든 어느 쪽으로 가라고 했나?',a:['위','위로','위쪽','계단위','계단','위쪽으로','계단위로','위층','등실','등실로'],h:['전화는 민원서비스 › 전화 연결. 번호는 본편에서 등대에 걸던 그 번호. 기억하지? [[기억하지?]]','401에 걸어서 끝까지 들어. 끊으면 ^^내가 다시 걸게^^.'],e:'저쪽 등대 · "표를 받거든 내려가지 말고 위로 가. 승강장 반대편 계단은 위로 나 있다."',m:'7번 승강장 반대편에, 위로 이어진 계단이 있다. 아무도 오르지 않던 계단이.'}];
const SN=SST.length;HR.CASE_FIND2=null;
/* 2회차도 찾아서 기록: 저쪽 누리집에서 이 문장(한 줄)을 누르면 저쪽 수첩에 기록 · d는 어디부터 */
const FIND2=[{p:'notice',h:'post-2000',t:'오늘로 12,815일째 낮',g:'저쪽 해령에 낮만 이어진 날수를 적은 기록',d:'저쪽 누리집 › 도래물 회수 일지'},
 {p:'notice',h:'post-2097',t:'나도 내 이름의 첫 글자가 기억나지 않는다',g:'저쪽 34기가 이름의 첫 글자를 잊은 날의 일기',d:'저쪽 누리집 › 도래물 회수 일지'},
 {p:'notice',h:'post-2000',t:'1991년 11월 14일 새벽',g:'등대지기가 등실을 비운 날의 기록',d:'저쪽 누리집 › 도래물 회수 일지'},
 {p:'notice',h:'post-2088',t:'모두 7번 좌석',g:'막차 승차권에 찍힌 좌석',d:'저쪽 누리집 › 도래물 회수 일지'},
 {p:'notice',h:'post-2090',t:'저쪽 사람에게 건네받은 표만 쓸 수 있다',g:'막차에 쓸 수 있는 표에 대한 규칙',d:'저쪽 누리집 › 도래물 회수 일지'},
 {p:'notice',h:'post-2090',t:'물 위에 내려놓은 표는 누구의 자리도 바꾸지 않는다',g:'누구의 자리도 바꾸지 않는 표의 규칙',d:'저쪽 누리집 › 도래물 회수 일지'},
 {p:'civil',h:'lost',t:'어느 문에도 맞지 않는 놋쇠 열쇠',g:'등대 문과는 무관하다고 판정된 물건',d:'저쪽 누리집 › 민원서비스 › 유실물 조회'},
 {p:'civil',h:'call',t:'승강장 반대편 계단은 위로 나 있다',g:'등대지기가 표를 받거든 가라고 한 쪽',d:'저쪽 누리집 › 민원서비스 › 전화 연결'}];HR.CASE_FIND2=FIND2;
const sideCall=num=>{const n=num.replace(/^0+(?=\d{3})/,'');const V={pitch:.8,rate:.95};
 if(num==='401'||n==='401'){if(S2){S2.lh=1;save2()}return {who:'해령 등대 (저쪽)',v:{pitch:.6,rate:.85},l:['(긴 신호음. 그리고 파도 소리)','…아가. 저쪽 아이구나. 목소리가 반대로 들린다.','33년 전에 네 쪽 등대를 두고 왔다. 미안하다는 말은 나중에 하마.','열세 번째 표를 받거든, 내려가지 말고 위로 가. 승강장 반대편 계단은 위로 나 있다.','등실 문은 맞지 않는 열쇠로 열린다. 그 열쇠는 너보다 먼저 그 자리에 가 있을 거다.']}}
 if(num==='0333'||n==='333')return {who:'야간 상황실 (저쪽)',v:V,l:['야간 상황실입니다. …여보세요? 화면에 번호가 거꾸로 떠요.','(누군가 수화기를 가린다) "팀장님, 또 그 번호예요."']};
 if(num==='0343'||n==='343')return {who:'음성 사서함 · 34기',v:{pitch:1.1,rate:1},l:['"안녕하세요, ■■입니다. 지금은 전화를 받을 수 없…"','(녹음된 당신 목소리도 첫 글자를 말하지 못한다)']};
 if(num==='121')return {who:'회수과 1팀장 도윤재 (저쪽)',v:{pitch:.7,rate:1},l:['도윤재. …거기 저쪽 번호네.','네 쪽에도 나 같은 놈 있지. 그놈한테 전해. 신입 잘 챙기라고.']};
 return {who:'연결 중',v:V,l:['(낮에는 아무도 전화를 받지 않는다. 연결음만 길게 이어진다)']}};
const SPRO=[
 {bg:'hero-2',k:'2회차 · 역해령',h:'12,815일째 낮',p:['바다 건너편의 해령. 이 도시에는 1991년 11월 이후 밤이 오지 않았습니다.','사람들은 잠들지 못하고, 자기 이름을 하나씩 잊어 갑니다. 먼저 첫 글자를, 그다음 소리를.']},
 {bg:'sub-notice',k:'당신',h:'저쪽 34기',p:['당신은 역해령 안개관리공단 제34기 합격자입니다. 수험번호 34-0333. 바다 건너편에도 같은 번호를 가진 사람이 하나 있습니다.','지난달부터 당신은 당신 이름의 첫 글자가 기억나지 않습니다. 엄마가 당신을 부르다가 멈췄습니다.']},
 {bg:'hero-3',k:'왜',h:'이름을 되찾을 방법',p:['인사과는 두 가지를 검토 중이라고 했습니다. 저쪽 34기에게 이름을 불러 달라고 하거나, 막차 7번 자리에서 그 사람과 자리를 바꾸거나.','둘 다 저쪽 사람의 무언가를 가져오는 방법입니다. 다른 길은 없을까요.','“12월 16일 03:10 (이쪽 시각), 구 해령역 지하도 B구간 7번 승강장. 지참물: 승차권 1매.”']},
 {bg:'hero-1',k:'어떻게',h:'이번엔 뒤집힌 쪽에서',ul:['누리집은 처음부터 끝까지 <b>저쪽(역해령) 누리집</b>입니다. 글씨가 거꾸로라 어려우면 화면 아래 "글씨 바로 보기"를 누르세요.','본편의 "저쪽"이 이번엔 <b>이쪽</b>입니다. 본편의 이쪽이 이번엔 저쪽입니다.','단서 8개 · 3장 · 30~60분. 힌트는 무료이고 시계는 흐르지 않습니다.','화면 아래 "이쪽 해령으로 돌아가기"를 누르면 2회차가 잠시 멈춥니다. 표지에서 이어서 할 수 있습니다.']}];
function sideCards(list,lastLabel,done){const o=document.createElement('div');o.className='hr-intro side';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','2회차 도입');
 o.innerHTML=`<div class="hi-bg"></div><div class="hi-card"><div class="hi-dots" aria-hidden="true">${list.map(()=>'<i></i>').join('')}</div><div class="hi-body" aria-live="polite"></div><div class="hi-acts"></div></div>`;document.body.appendChild(o);document.documentElement.classList.add('hi-on');let k=0;
 const draw=()=>{const c=list[k],last=k===list.length-1;o.querySelector('.hi-bg').style.backgroundImage=`url(assets/img/${c.bg}.webp)`;o.querySelectorAll('.hi-dots i').forEach((d,j)=>d.classList.toggle('on',j<=k));
  const b=o.querySelector('.hi-body');b.innerHTML=`<p class="hi-k">${k+1} / ${list.length} · ${c.k}</p><h2>${c.h}</h2>${(c.p||[]).map(x=>x.startsWith('“')?`<q>${esc(x)}</q>`:`<p>${esc(x)}</p>`).join('')}${c.ul?`<ul>${c.ul.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}`;b.classList.remove('hi-in');void b.offsetWidth;b.classList.add('hi-in');
  const a=o.querySelector('.hi-acts');a.innerHTML=(k?'<button type="button" class="hi-prev">← 이전</button>':'<span></span>')+`<button type="button" class="hi-next">${last?lastLabel:'다음 →'}</button>`;
  a.querySelector('.hi-prev')?.addEventListener('click',()=>{k--;draw()});a.querySelector('.hi-next').addEventListener('click',()=>{if(last){o.remove();document.documentElement.classList.remove('hi-on');done()}else{k++;draw()}});a.querySelector('.hi-next').focus()};draw()}
function sideStart(fresh){reload2();if(fresh||!S2||S2.end){S2={v:1,step:0,solved:[],hints:{},t0:Date.now(),open:true};save2()}try{sessionStorage.setItem('hr-side','1');sessionStorage.setItem('hr-mirror','1')}catch(e){}
 if(fresh||!S2.step&&!S2.solved.length)sideCards(SPRO,'역해령 누리집에 접속한다',()=>{location.href='index.html'});else location.href='index.html'}
function sideLeave(){try{sessionStorage.removeItem('hr-side');sessionStorage.removeItem('hr-mirror')}catch(e){}}
function hud2(){if(!S2||S2.end)return;
 const w=document.createElement('div');w.className='case-hud side';w.innerHTML=`<button type="button" class="case-tab" id="caseTab" aria-expanded="false" aria-controls="casePanel"><span class="case-seal" aria-hidden="true">夜</span><span><small>2회차 · 저쪽 수첩</small><b id="caseProg"></b></span></button><button type="button" class="case-cfg" id="caseCfg" aria-label="게임 설정" title="게임 설정"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></button>
<section class="case-panel" id="casePanel" role="dialog" aria-label="저쪽 34기의 수첩" hidden><header><div><small id="caseCh"></small><h2>저쪽 34기의 수첩</h2></div><button type="button" class="case-x" id="caseX" aria-label="수첩 닫기">×</button></header><div class="case-bar"><i id="caseBarI"></i></div>
<div class="case-clock"><b>12월 15일 · 계속 낮</b><span>첫 출근 12월 16일 03:10 (이쪽 시각)</span></div><div class="case-body" id="caseBody"></div>
<footer><a href="play.html">사건 파일 표지</a><button type="button" id="caseSnd" aria-pressed="false"></button><button type="button" id="caseCfg2">설정</button><button type="button" id="caseLeave">2회차 잠시 멈추기</button></footer></section>`;document.body.appendChild(w);
 const $p=id=>w.querySelector('#'+id),tab=$p('caseTab'),pan=$p('casePanel'),body=$p('caseBody');
 const setOpen=o=>{pan.hidden=!o;tab.setAttribute('aria-expanded',o);S2.open=o;save2();if(o){draw();setTimeout(()=>pan.querySelector('input,.case-next,.case-go')?.focus(),30)}};
 {const g=$p('caseCfg'),pl=()=>{const r=tab.getBoundingClientRect();if(r.width)g.style.left=Math.round(r.right+8)+'px'};setTimeout(pl,50);addEventListener('resize',pl);g.addEventListener('click',()=>HR.caseSettings?.(g));$p('caseCfg2').addEventListener('click',e=>HR.caseSettings?.(e.currentTarget))}
 tab.addEventListener('click',()=>setOpen(pan.hidden));$p('caseX').addEventListener('click',()=>{setOpen(false);tab.focus()});pan.addEventListener('keydown',e=>{if(e.key==='Escape'){setOpen(false);tab.focus()}});
 $p('caseLeave').addEventListener('click',()=>{SND.bed(null);sideLeave();location.reload()});const sb2=$p('caseSnd'),sd2=()=>{sb2.textContent=SND.on()?'소리 켜짐':'소리 꺼짐';sb2.setAttribute('aria-pressed',SND.on())};sd2();sb2.addEventListener('click',()=>{SND.set(!SND.on());sd2()});SND.want('day');
 function solve2(i){SND.stamp();setTimeout(()=>SND.chime(),180);if(!S2.solved.includes(i))S2.solved.push(i);S2.just=i;save2();draw();body.querySelector('.case-next')?.focus()}
 function scan2(){if(!S2)return;S2.solved.forEach(k=>{const g=FIND2[k];if(g&&document.body.dataset.page===g.p&&location.hash.slice(1)===g.h)HR.clueGot(g.t,FIND2[S2.step]&&!S2.solved.includes(S2.step)?FIND2[S2.step].t:'')});const i=S2.step,f=FIND2[i];const cur=document.querySelector('.clue-t:not(.clue-got)');
  const want=!!f&&!S2.end&&!S2.solved.includes(i)&&S2.just!==i&&document.body.dataset.page===f.p&&location.hash.slice(1)===f.h;
  if(!want){if(cur)HR.clueClear();return}if(cur&&cur.dataset.i==='s'+i&&cur.isConnected)return;
  HR.clueMark(f.t,false,'s'+i,sp=>{if(S2.step!==i||S2.solved.includes(i))return false;S2.qt=S2.qt||{};S2.qt[i]=HR.clueQuote(sp);SND.pen?.();toast('저쪽 수첩에 기록했습니다 · '+SST[i].t);solve2(i);setOpen(true);return true})}
 {let t2=null;new MutationObserver(()=>{clearTimeout(t2);t2=setTimeout(scan2,200)}).observe(document.body,{childList:true,subtree:true});addEventListener('hashchange',()=>setTimeout(scan2,250));setTimeout(scan2,700)}
 function draw(){const n=S2.solved.length,i=S2.step;$p('caseProg').textContent=i>=SN?'마지막 선택':`단서 ${Math.min(n,SN)} / ${SN}`;$p('caseBarI').style.width=(n/SN*100)+'%';$p('caseCh').textContent=i>=SN?'2회차 · 7번 승강장':`2회차 · 제${SST[i].ch+1}장 · ${SCH[SST[i].ch]}`;
  let h=`<details class="case-goal"${n<1?' open':''}><summary>목표</summary><ol><li>첫 출근(12월 16일 03:10) 전에 이름을 되찾을 방법을 찾는다.</li><li>저쪽 사람의 이름이나 자리를 빼앗지 않는 길이 있는지 알아낸다.</li></ol></details>`;
  if(i>=SN)h+=`<div class="case-card"><p class="case-k">마지막</p><h3>7번 승강장</h3><p>12월 16일 03:10 (이쪽 시각). 구 해령역 지하도 B구간. 물웅덩이 너머에 저쪽 34기가 올 것이다. 당신이 보낸 표를 들고.</p><a class="case-go" href="play.html#side-final">승강장으로 간다</a></div>`;
  else{const s=SST[i],hn=S2.hints[i]||0,just=S2.just===i,first=!just&&(!i||SST[i-1].ch!==s.ch);
   h+=`<div class="case-card${just?' solved':''}">${first?`<p class="case-chap">제${s.ch+1}장 · ${SCH[s.ch]}</p>`:''}<p class="case-k">단서 ${i+1}</p><h3>${s.t}</h3><p>${esc(s.c)}</p>
${just?`<p class="case-stamp" role="status">기록</p>${S2.qt&&S2.qt[i]?`<blockquote class="case-qb"><q>${esc(S2.qt[i].t)}</q><small>출처 · ${esc(S2.qt[i].s)}</small></blockquote>`:''}<p class="case-after">${esc(s.m)}</p><button type="button" class="case-next">${i+1>=SN?'7번 승강장으로 →':'다음 단서 →'}</button>`:`<div class="case-find"><p class="case-ask"><small>찾을 기록</small>${esc(FIND2[i].g)}</p><p class="case-dir"><small>어디부터</small>${esc(FIND2[i].d)}</p><p class="case-fh">저쪽 누리집을 둘러보다 이 기록을 찾으면, ${HR.caseHard?.()?'그 문장을 직접 누르세요 (도전 · 표시 없음).':'그 문장에 마우스를 올려 <b>✎ 수첩에 적기</b>를 누르세요.'} 틀린 곳을 눌러도 아무 일도 생기지 않습니다.</p></div><div class="case-hints">${s.h.slice(0,hn).map((t,k)=>(HR.ghostSay||((f,x)=>x))(k?'worry':'base',`<p><b>힌트 ${k+1}</b> ${(HR.fmtH||esc)(t)}</p>`)).join('')}${hn<2?`<button type="button" class="case-hint">힌트 ${hn+1} 보기 <small>(무료)</small></button>`:''}</div>`}</div>`}
  if(n)h+=`<details class="case-ev"><summary>모은 기록 ${n}개</summary><ol>${S2.solved.slice().sort((a,b)=>a-b).map(k=>`<li><b>${k+1}. ${SST[k].t}</b>${S2.qt&&S2.qt[k]?`<q class="case-qt">${esc(S2.qt[k].t)}</q><small class="case-src">출처 · ${esc(S2.qt[k].s)}</small>`:esc(SST[k].e)}</li>`).join('')}</ol></details>`;
  body.innerHTML=h;
  const f=body.querySelector('.case-q');if(f)f.addEventListener('submit',e=>{e.preventDefault();const v=body.querySelector('#caseIn').value,msg=body.querySelector('#caseMsg');if(!v.trim()){msg.textContent='답을 입력해 주세요.';return}
   const nv=norm(v),ok2=SST[i].a.some(x=>z(norm(x))===z(nv));if(ok2){SND.stamp();setTimeout(()=>SND.chime(),180);if(!S2.solved.includes(i))S2.solved.push(i);S2.just=i;save2();draw();body.querySelector('.case-next')?.focus()}
   else{SND.wrong();S2.wrong=(S2.wrong||0)+1;S2.miss=S2.miss||{};S2.miss[i]=(S2.miss[i]||0)+1;save2();msg.textContent=['기록과 맞지 않는다.','다른 기록을 다시 보자.','그 답은 이쪽 기록에 없다.'][S2.wrong%3];f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake')}});
  body.querySelector('.case-hint')?.addEventListener('click',()=>{SND.hint();S2.hints[i]=(S2.hints[i]||0)+1;S2.used=(S2.used||0)+1;save2();draw()});
  body.querySelector('.case-next')?.addEventListener('click',()=>{const s0=SST[i];S2.just=null;let nx=i+1;while(nx<SN&&S2.solved.includes(nx))nx++;S2.step=nx;save2();draw();if(s0.f&&s0.ch<2){SND.thud();toast(`제${s0.ch+1}장 끝 · 제${s0.ch+2}장 · ${SCH[s0.ch+1]}`)}setTimeout(()=>body.querySelector('input,.case-go')?.focus(),20)})}
 draw();if(S2.open)setOpen(true)}
const SEND={x:['바꾼 이름','이름을 부른다',['당신은 물웅덩이 너머의 그 사람을 부른다. 당신 목소리로, 그 사람의 이름을.','“…네.”','대답이 돌아오는 순간, 첫 글자가 돌아온다. 당신 것이 아닌 첫 글자가.','물이 위로 쏟아진다. 눈을 뜨자 제3부두 관측동 앞이다. 밤이다. 12,815일 만에 보는 밤이 이렇게 어두운 줄 몰랐다.','손전등 불빛이 발끝에서 멈춘다. “34기? …그림자가 반대로 서 있네.”','당신은 출근부에 이름을 적는다. 남의 이름을. 왼손으로.','바다 건너편 7번 자리에는 지금 누군가 앉아 있다. 당신이 앉아 있던 자리에. 그 도시에는 오늘도 밤이 오지 않는다.'],'이쪽 알림 띠 · 34기 신규 직원 출근 확인 · 이름 1건 이전'],
 y:['이름 없는 승객','표를 받아 막차에 탄다',['그 사람은 손을 내밀지 않는다. 몸을 숙여 표를 물 위에 내려놓는다. 표가 수면 아래에서 당신의 손바닥 위로 떠오른다.','당신은 표를 쥐고 막차에 오른다. 7번 자리는 비어 있다. 이번엔 아무와도 바꾸지 않았다.','열차가 움직인다. 창밖이 처음으로 어두워진다. 당신은 그 어둠을 오래 본다.','종점은 바다 건너편의 해령이다. 그런데 승강장에 내려도 아무도 당신을 부르지 않는다. 그 도시에는 당신 이름을 아는 사람이 없다. 당신 자신도.','출근부에는 이름 대신 수험번호가 적힌다. 34-0333. 같은 번호가 두 번째로.'],'이쪽 알림 띠 · 34기 신규 직원 1명 저쪽 도착 · 이름 미확인'],
 z:['열세 번째 낮의 끝','표를 받아 위로 난 계단을 오른다',['그 사람은 손을 내밀지 않는다. 몸을 숙여 표를 물 위에 내려놓는다. 표가 수면 아래에서 당신의 손바닥 위로 떠오른다.','“…돌려주는 거야? 바꾸는 게 아니라?”','그 사람이 고개를 끄덕인다. 그리고 당신이 이미 들은 말을 한 번 더 전한다. 저쪽 등대지기 자리는 1991년부터 비어 있다고.','당신은 승강장 반대편, 위로 이어진 계단을 오른다. 계단은 길다. 12,815일만큼.','등대곶. 등실 문에 놋쇠 열쇠가 꽂혀 있다. 누군가 먼저 와서 꽂아 두었다. 렌즈를 돌리는 손잡이가 차갑다.','불이 켜진다.','03:43. 해령 하늘이 처음으로 어두워진다. 창가에 선 사람들이 하늘을 올려다보다가, 하나둘 잠든다.','아래쪽 골목에서 누군가 이름을 부른다. 당신의 이름이다. 첫 글자부터 끝까지. 엄마 목소리다.','당신은 대답한다. 이번엔 진짜다.'],'이쪽 알림 띠 · 낮 연속 기록 종료 · 12,816일 만의 밤 · 등대지기 1명 신규 임용']};
function sideEnd(k){if(!S2)return;S2.end=k;S2.t1=Date.now();save2();runArch('side',S2,k,rows2(S2));const f=found2();f[k]=f[k]||Date.now();ls.set(S2EK,JSON.stringify(f));achieve('other');if(k==='z')achieve('dawn');sideLeave();location.hash='side-'+k}
function sideScene(){reload2();const $=id=>document.getElementById(id);const m=location.hash.match(/^#side-(final|x|y|z)$/);document.querySelector('.cv-sidesec')?.remove();document.querySelector('.cv-y91sec')?.remove();document.querySelector('.cv-archsec')?.remove();if(!m)return false;if(m[1]!=='final'&&!found2()[m[1]]&&!(S2&&S2.end===m[1]))return false;
 $('cv-intro').hidden=true;['a','b','c','d','t'].forEach(k=>{if($('cv-end-'+k))$('cv-end-'+k).hidden=true});const sec=document.createElement('section');sec.className='cv cv-end cv-sidesec';$('main').appendChild(sec);scrollTo(0,0);
 if(m[1]==='final'){if(!S2||S2.end||S2.step<SN){sec.innerHTML='<div class="in"><p>2회차 수첩의 단서를 모두 모은 뒤에 올 수 있는 곳입니다.</p><div class="acts"><a class="b1" href="play.html">표지로</a></div></div>';return true}
  sec.innerHTML=`<div class="in"><span class="eyebrow">2회차 · 마지막</span><h1>7번 승강장</h1><div class="story"><p class="ci-t">12월 16일 03:10 (이쪽 시각) · 구 해령역 지하도 B구간</p><p>계단 아래 물웅덩이에 바다 건너편의 승강장이 비친다. 그쪽은 밤이다. 당신은 밤을 처음 본다.</p><p>물웅덩이 너머에 사람이 하나 나타난다. 공단 점퍼, 당신과 같은 얼굴, 반대로 선 그림자. 그 사람 손에 당신이 보낸 표가 있다.</p><p>그 사람이 당신을 본다. 당신의 이름을 아는 사람은 이제 그 사람뿐이다.</p></div><div class="cv-sch" role="group" aria-label="선택"><button type="button" data-c="x">그 사람의 이름을 부른다<small>대답을 받으면 자리가 바뀐다</small></button><button type="button" data-c="wait">아무것도 하지 않고 기다린다<small>표가 어디에 놓이는지 본다</small></button></div></div>`;
  sec.querySelector('.cv-sch').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;if(b.dataset.c==='x'){scare('네.');setTimeout(()=>sideEnd('x'),700);return}
   sec.querySelector('.story').insertAdjacentHTML('beforeend','<p>그 사람은 손을 내밀지 않는다. 몸을 숙여, 표를 물 위에 내려놓는다. 표는 가라앉지 않고 수면 아래에서 당신의 손바닥 위로 떠오른다. 누구의 자리도 바뀌지 않았다.</p><p>표가 손에 있다. 막차가 들어온다. 그리고 승강장 반대편에, 위로 이어진 계단이 있다.</p>');
   sec.querySelector('.cv-sch').innerHTML='<button type="button" data-c="y">막차에 탄다<small>7번 자리로</small></button><button type="button" data-c="z">위로 난 계단을 오른다<small>등대곶으로</small></button>';sec.querySelector('.cv-sch button').focus();
   sec.querySelector('.cv-sch').onclick=e2=>{const b2=e2.target.closest('[data-c]');if(b2){e2.stopPropagation();sideEnd(b2.dataset.c)}}});return true}
 const E=SEND[m[1]],f=found2(),st=S2||{};sec.classList.add('side-'+m[1]);
 sec.innerHTML=`<div class="in"><span class="eyebrow">2회차 엔딩 · ${m[1]==='z'?'진엔딩':m[1]==='x'?'나쁜 엔딩':'보통 엔딩'}</span><h1>${E[0]}</h1><div class="story">${E[2].map(x=>x.startsWith('“')?`<q>${esc(x)}</q>`:`<p>${esc(x)}</p>`).join('')}</div><p class="tick-note">${E[3]}</p>
<p class="cv-score">${st.t0?`2회차 · 실제 걸린 시간 ${fmt((st.t1||Date.now())-st.t0)} · 힌트 ${st.used||0}번 · 오답 ${st.wrong||0}번`:''}</p>
<div class="cv-rec end"><b>2회차 엔딩 ${Object.keys(f).length} / 3</b><ul>${['z','y','x'].map(k=>`<li class="${f[k]?'on':''}"><small>${f[k]?SEND[k][1]:'???'}</small>${f[k]?SEND[k][0]:'아직 찾지 못함'}</li>`).join('')}</ul></div>
<div class="acts"><button type="button" class="b2 cv-side-card">결과 카드 저장</button><button type="button" class="b1 cv-side-again">2회차 다시 하기</button><a class="b3" href="play.html">본편 표지로</a></div></div>`;sec.querySelector('.cv-side-card').onclick=()=>HR._cardOpen(m[1],1);if(m[1]==='z'&&found().c)sec.querySelector('.acts').insertAdjacentHTML('beforeend','<a class="b3" href="play.html#archive">사건 기록 보관소 →</a>');if(m[1]==='z'){sec.querySelector('.acts').insertAdjacentHTML('beforeend','<button type="button" class="b3 cv-y91-new2">3회차 · 1991년의 등대지기 →</button>');sec.querySelector('.cv-y91-new2').onclick=()=>y91Start(!(S3&&!S3.end))}
 sec.querySelector('.cv-side-again').onclick=()=>sideStart(true);return true}
/* ---------- 3회차 · 1991년의 등대지기 (등실 한 칸에서 진행) ---------- */
const S3K='hr-case3',S3EK='hr-case3-end';let S3=(()=>{try{return JSON.parse(ls.get(S3K)||'null')}catch(e){return null}})();const reload3=()=>{try{S3=JSON.parse(ls.get(S3K)||'null')}catch(e){S3=null}};
const save3=()=>{if(S3)S3.lr=rows3(S3);ls.set(S3K,S3?JSON.stringify(S3):null)};
const Y91PRO=[
 {bg:'hero-1',k:'3회차 · 1991년 · 역해령',h:'건너편 등대가 꺼진 지 4년',p:['당신은 역해령 등대의 등대지기입니다. 밤마다 렌즈를 돌려 바다를 비춥니다. 이 도시에는 아직 밤이 옵니다.','바다 건너편에도 해령이 있습니다. 거기에도 등대가 있었습니다. 4년 전까지는.','그 뒤로 건너편은 백야마다 사람들이 안개 속에서 이름을 불리고, 대답하고, 사라집니다.']},
 {bg:'hero-2',k:'오늘 밤',h:'건너편에서 온 무전',p:['1991년 11월 13일 밤 11시. 등실 무전기가 혼자 켜집니다. 잡음 사이로 아이 목소리가 들립니다.','“…등대 아저씨, 거기 불 보여요. 여기는 깜깜해요.”','무전은 곧 끊깁니다. 내일 새벽 03:10, 두 도시가 33분 동안 겹치는 백야가 옵니다.']},
 {bg:'sub-about',k:'어떻게',h:'등실을 둘러보세요',ul:['이번엔 누리집이 아니라 <b>등실 한 칸</b>이 무대입니다. 1991년에는 누리집이 없으니까요.','망원경, 등대 일지, 무전기, 서랍, 렌즈 조작반을 하나씩 살펴보세요. 단서는 모두 이 방 안에 있습니다.','단서 4개 · 10~20분. 힌트는 무료입니다.','마지막에, 당신이 무엇을 할지 정합니다.']}];
const Y91=[
 {id:'scope',t:'망원경',s:'바다 건너편',body:['건너편 해령은 칠흑이다. 등대 자리에 불빛이 없다.','부두 쪽에 사람 그림자 몇이 서 있다. 그들은 이쪽, 당신의 불빛을 보고 있다.','건너편 등대가 언제부터 꺼져 있었는지는 등대 일지에 적어 두었다.']},
 {id:'log',t:'등대 일지',s:'1906년부터',body:['1906.04.01 · 초점등 점등. 이 등대에 처음 불이 들어온 날.','1987.06.20 · 건너편 해령항 매립 공사 중 석문 출토. 망원경으로 보임.','1987.11.02 · 건너편 등대 소등. 건너편 등대지기 실종. 렌즈는 그대로 남음.','1988.11 · 새벽, 첫 백야. 33분 동안 두 바다가 겹침. 건너편 사람 둘이 우리 부두에 서 있었다.','1990 · 건너편 실종 늘어남. 안개 속에서 이름을 불리고 대답한 사람들.','1991.11.12 · 무전 잡음. 아이 목소리.'],q:'건너편 등대가 꺼진 날은? (월일 네 자리)',a:['1102','112'],h:['일지에서 "소등"을 찾아보세요.','1987년 11월 ○○일.'],m:'4년. 건너편은 4년째 등대 없이 밤을 보내고 있다.'},
 {id:'radio',t:'무전기',s:'잡음',body:['무전기 옆에 쪽지가 붙어 있다. 당신 글씨다.','"건너편 상황실 = 우리 상황실 번호를 거울에 비춰 읽을 것."','무전기 위 명판: 역해령 등대 · 상황실 직통 0333.'],q:'건너편 상황실 주파수는? (네 자리)',a:['3330','3330khz','3330mhz'],h:['거울에 비추면 글자 순서가 뒤집힙니다.','0333을 뒤에서부터 읽어 보세요.'],m:'(잡음) “…아저씨? 아저씨 맞죠?” “여기 불 좀 켜 주세요. 엄마가 안개 속에서 내 이름을 불러요. 대답하면 안 된대요. …그런데 엄마 목소리예요.” “표를 하나 주웠어요. 이거 타면 거기로 갈 수 있대요. 물웅덩이에 넣어서 아저씨한테 보냈어요.”'},
 {id:'drawer',t:'서랍',s:'번호 자물쇠',body:['책상 서랍에 네 자리 번호 자물쇠가 걸려 있다.','자물쇠에 새긴 글씨: "이 불이 처음 켜진 해."'],q:'자물쇠 번호는?',a:['1906','1906년'],h:['등대 일지의 첫 줄.','1906.'],m:'서랍 안에 놋쇠 열쇠가 있다. 등실 열쇠다. 그 아래, 오늘 아침에는 없던 젖은 봉투가 하나 있다. 수신: "등대 아저씨". 안에는 해령행 막차 승차권 1매, 7번 자리. 그리고 삐뚤빼뚤한 글씨. “이거 타면 이쪽으로 올 수 있대요. 이쪽 등대 켜 주세요.”'},
 {id:'lens',t:'렌즈 조작반',s:'덮개',need:'drawer',lock:'덮개가 잠겨 있다. 등실 열쇠가 있어야 열린다.',body:['덮개 안쪽 명판: 유효 반경 4.2km.','"등대지기가 등실을 비우면 빛의 유효 반경은 1시간에 0.6km씩 줄어든다. 등대지기는 교대하지 않는다." (등대 운영 규정 제13조)'],q:'등실을 비우면 이 등대의 빛은 몇 시간 뒤 꺼지나?',a:['7','일곱','일곱시간','7시간뒤'],h:['반경이 0이 될 때까지 걸리는 시간.','4.2 ÷ 0.6.'],m:'7시간. 03:10에 떠나면 아침 10시에 이 등대는 꺼진다. 그리고 다시는 켜지지 않는다. 표에 찍힌 숫자와 같다.'}];
const Y91Q=Y91.filter(o=>o.q);
/* 3회차: 등대 일지는 찾아서 기록, 나머지 셋(무전 주파수 · 자물쇠 · 렌즈 시간)은 암호 입력 */
const FIND3={log:{t:'1987.11.02 · 건너편 등대 소등',g:'건너편 등대가 꺼진 날의 기록'}};
const Y91E={go:['건너간 사람','열쇠를 들고 7번 자리에 앉는다',['당신은 놋쇠 열쇠를 주머니에 넣는다. 돌아올 때 쓸 생각이었다.','계단 아래 물웅덩이에 건너편 지하도 7번 승강장이 비친다. 막차가 들어온다. 7번 자리는 비어 있다. 당신은 앉는다. 아무와도 자리를 바꾸지 않았다. 표는 물 위로 건너왔으니까.','열차가 움직일 때 마지막으로 뒤를 본다. 하얀 낮 속에서 당신의 등대가 아직 빛난다. 7시간 뒤 꺼질 빛.','건너편 해령. 칠흑 같은 밤. 꺼진 등대의 계단을 오른다. 렌즈는 4년 전 그대로다. 손잡이를 돌린다.','불이 켜진다.','무전기에서 아이 목소리가 들린다. “…보여요! 아저씨, 보여요!”','아침 10시, 바다 건너 당신의 등대가 꺼진다. 그날 이후 역해령에는 밤이 오지 않는다. 당신은 돌아가지 않았다. 이쪽 불을 지켜야 하니까.','주머니 속 열쇠는 언젠가 등대곶 계단에서 떨어뜨렸다. 33년 뒤, 누군가 그것을 주워 유실물과에 맡긴다. "어느 문에도 맞지 않는 놋쇠 열쇠."','그해 11월, 건너편 해령에는 안개관리공단이 생겼다. 사람들은 하얗게 센 머리의 등대지기를 백로라고 불렀다.','무전기 너머의 아이는 일곱 살이었다. 이름은 윤재. 33년 뒤, 그 아이는 회수과 1팀장이 되어 신입에게 무전을 친다. “이름은 아직 말하지 마.”'],'1991.11.14 · 해령 등대 재점등 · 역해령 낮 연속 기록 1일째'],
 stay:['꺼지지 않은 등대','등실에 남는다',['당신은 표를 서랍에 다시 넣는다. 등대지기는 교대하지 않는다. 그건 이쪽도 마찬가지다.','03:10. 창밖이 하얗게 밝아진다. 두 바다가 겹친다. 당신은 렌즈를 돌린다. 이쪽의 밤은 지켜졌다.','무전기가 한 번 울린다. 잡음 사이로 아이 목소리. “…아저씨?” 당신은 대답하지 않는다. 그쪽에서 이름을 부르면 대답하지 말라고 했으니까.','03:43. 다시 밤. 무전기는 그 뒤로 울리지 않는다.','건너편 등대 자리는 다음 해에도, 그다음 해에도 어둡다.','서랍 속 승차권은 해마다 조금씩 무거워진다.'],'1991.11.14 · 역해령 등대 정상 점등 · 건너편 등대 소등 5년째']};
function y91Start(fresh){reload3();if(fresh||!S3||S3.end){S3={v:1,solved:[],hints:{},open:null,t0:Date.now()};save3()}sideCards(Y91PRO,'등실을 둘러본다',()=>{location.hash='y1991';scrollTo(0,0)})}
function y91Scene(){reload3();const $=id=>document.getElementById(id);document.querySelector('.cv-y91sec')?.remove();document.querySelector('.cv-archsec')?.remove();const m=location.hash.match(/^#y1991(?:-(go|stay))?$/);if(!m){if(SND._want==='y91')SND.want(null);return false}SND.want(m[1]?null:'y91');
 $('cv-intro').hidden=true;['a','b','c','d','t'].forEach(k=>{if($('cv-end-'+k))$('cv-end-'+k).hidden=true});const sec=document.createElement('section');sec.className='cv cv-end cv-y91sec';$('main').appendChild(sec);scrollTo(0,0);
 if(m[1]){const E=Y91E[m[1]],f=found3(),st=S3||{};sec.classList.add('y-'+m[1]);
  sec.innerHTML=`<div class="in"><span class="eyebrow">3회차 엔딩 · ${m[1]==='go'?'정사(正史)':'다른 밤'}</span><h1>${E[0]}</h1><div class="story">${E[2].map(x=>x.startsWith('“')?`<q>${esc(x)}</q>`:`<p>${esc(x)}</p>`).join('')}</div><p class="tick-note">${E[3]}</p>
<p class="cv-score">${st.t0?`3회차 · 실제 걸린 시간 ${fmt((st.t1||Date.now())-st.t0)} · 힌트 ${st.used||0}번 · 오답 ${st.wrong||0}번`:''}</p>
<div class="cv-rec end"><b>3회차 엔딩 ${Object.keys(f).length} / 2</b><ul>${['go','stay'].map(k=>`<li class="${f[k]?'on':''}"><small>${f[k]?Y91E[k][1]:'???'}</small>${f[k]?Y91E[k][0]:'아직 찾지 못함'}</li>`).join('')}</ul></div>
<div class="acts"><button type="button" class="b1 cv-y91-again">3회차 다시 하기</button><button type="button" class="b2 cv-y91-card">결과 카드 저장</button>${found().c&&found2().z?'<a class="b3" href="play.html#archive">사건 기록 보관소 →</a>':''}<a class="b3" href="play.html">본편 표지로</a></div></div>`;
  sec.querySelector('.cv-y91-again').onclick=()=>y91Start(true);sec.querySelector('.cv-y91-card').onclick=()=>HR._cardOpen(m[1],'y91');return true}
 if(!S3||S3.end){sec.innerHTML='<div class="in"><p>3회차는 표지에서 시작할 수 있습니다.</p><div class="acts"><a class="b1" href="play.html">표지로</a></div></div>';return true}
 const draw=()=>{const sv=S3.solved,all=Y91Q.every(o=>sv.includes(o.id));
  sec.innerHTML=`<div class="in y91"><span class="eyebrow">3회차 · 1991년 11월 13일 밤 · 역해령 등대 등실</span><h1>1991년의 등대지기</h1>
<p class="y91-k">살펴본 단서 ${sv.length} / ${Y91Q.length}${all?' · 03:10이 다가온다':''} <button type="button" class="y91-snd" aria-pressed="${SND.on()}">${SND.on()?'소리 켜짐':'소리 꺼짐'}</button></p>
<div class="y91-room" role="group" aria-label="등실의 물건">${Y91.map(o=>{const lk=o.need&&!sv.includes(o.need),dn=o.q&&sv.includes(o.id);return `<button type="button" class="y91-o${S3.open===o.id?' on':''}${dn?' done':''}${lk?' locked':''}" data-o="${o.id}" aria-pressed="${S3.open===o.id}"><b>${o.t}</b><small>${lk?'잠겨 있음':dn?'확인함':o.s}</small></button>`}).join('')}</div>
<div class="y91-pane" aria-live="polite"></div>${all?'<div class="acts"><button type="button" class="b1 y91-final">03:10 · 백야가 온다</button></div>':''}</div>`;
  const pane=sec.querySelector('.y91-pane'),o=Y91.find(x=>x.id===S3.open);
  if(!o)pane.innerHTML='<p class="y91-hint">등실을 둘러보세요. 물건을 누르면 자세히 볼 수 있습니다.</p>';
  else if(o.need&&!sv.includes(o.need))pane.innerHTML=`<h3>${o.t}</h3><p>${esc(o.lock)}</p>`;
  else{const dn=sv.includes(o.id),hn=S3.hints[o.id]||0;pane.innerHTML=`<h3>${o.t}</h3>${o.body.map(t=>`<p>${esc(t)}</p>`).join('')}${o.q?(dn?`<p class="y91-after">${esc(o.m)}</p>`:FIND3[o.id]?`<div class="case-find y91-find"><p class="case-ask"><small>찾을 기록</small>${esc(FIND3[o.id].g)}</p><p class="case-fh">위 기록에서 그 줄을 찾아 마우스를 올리고 <b>✎ 수첩에 적기</b>를 누르세요.</p></div><div class="y91-h">${o.h.slice(0,hn).map((t,k)=>`<p><b>힌트 ${k+1}</b> ${esc(t)}</p>`).join('')}${hn<2?`<button type="button" class="y91-hb">힌트 ${hn+1} 보기 (무료)</button>`:''}</div>`:`<form class="y91-q" novalidate><label for="y91In"><small class="case-code">암호</small>${esc(o.q)}</label><div><input id="y91In" autocomplete="off" spellcheck="false" placeholder="답 입력"><button type="submit">확인</button></div><p class="y91-msg" role="status" aria-live="polite"></p></form><div class="y91-h">${o.h.slice(0,hn).map((t,k)=>`<p><b>힌트 ${k+1}</b> ${esc(t)}</p>`).join('')}${hn<2?`<button type="button" class="y91-hb">힌트 ${hn+1} 보기 (무료)</button>`:''}</div>`):''}`;
   const f=pane.querySelector('.y91-q');if(f)f.addEventListener('submit',e=>{e.preventDefault();const v=pane.querySelector('#y91In').value,msg=pane.querySelector('.y91-msg');if(!v.trim()){msg.textContent='답을 입력해 주세요.';return}
    if(o.a.some(x=>z(norm(x))===z(norm(v)))){SND.stamp();setTimeout(()=>SND.chime(),180);if(o.id==='radio')setTimeout(()=>SND.squelch(),500);S3.solved.push(o.id);save3();draw();sec.querySelector('.y91-after')?.scrollIntoView({block:'nearest'})}else{SND.wrong();S3.wrong=(S3.wrong||0)+1;S3.miss=S3.miss||{};S3.miss[o.id]=(S3.miss[o.id]||0)+1;save3();msg.textContent='맞지 않는다. 방 안을 다시 보자.';f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake')}});
   pane.querySelector('.y91-hb')?.addEventListener('click',()=>{SND.hint();S3.hints[o.id]=hn+1;S3.used=(S3.used||0)+1;save3();draw();pane.querySelector('.y91-hb,.y91-q input')?.focus()});if(FIND3[o.id]&&dn)setTimeout(()=>HR.clueGot(FIND3[o.id].t),30);if(FIND3[o.id]&&!dn)setTimeout(()=>HR.clueMark(FIND3[o.id].t,false,'y-'+o.id,()=>{if(sv.includes(o.id))return false;SND.stamp();setTimeout(()=>SND.chime(),180);S3.solved.push(o.id);save3();SND.pen?.();toast('등대 일지에 기록했습니다');draw();sec.querySelector('.y91-after')?.scrollIntoView({block:'nearest'});return true}),30)}
  sec.querySelector('.y91-room').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;S3.open=b.dataset.o;save3();SND.click();draw();setTimeout(()=>(sec.querySelector('.y91-pane input')||sec.querySelector(`[data-o="${b.dataset.o}"]`)).focus(),20)});
  sec.querySelector('.y91-final')?.addEventListener('click',final);sec.querySelector('.y91-snd').onclick=()=>{SND.set(!SND.on());draw()}};
 const final=()=>{SND.thud();sec.innerHTML=`<div class="in"><span class="eyebrow">3회차 · 마지막</span><h1>03:10</h1><div class="story"><p class="ci-t">1991년 11월 14일 03:10 · 역해령 등대</p><p>창밖이 하얗게 밝아진다. 두 바다가 겹친다. 부두 아래 물웅덩이에 건너편 지하도 7번 승강장이 비친다. 막차가 들어온다.</p><p>무전기에서 잡음 사이로 아이 목소리가 들린다. “…아저씨?”</p><p>손에는 7번 승차권. 주머니에는 등실 열쇠. 당신이 떠나면 7시간 뒤 이 등대는 꺼지고, 다시는 켜지지 않는다.</p></div><div class="cv-sch" role="group" aria-label="선택"><button type="button" data-c="go">열쇠를 들고 7번 자리에 앉는다<small>건너편 등대를 켜러 간다</small></button><button type="button" data-c="stay">등실에 남는다<small>이쪽의 밤을 지킨다</small></button></div></div>`;
  sec.querySelector('.cv-sch button').focus();sec.querySelector('.cv-sch').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;const k=b.dataset.c;S3.end=k;S3.t1=Date.now();save3();runArch('y91',S3,k,rows3(S3));const f=found3();f[k]=f[k]||Date.now();ls.set(S3EK,JSON.stringify(f));achieve('keeper');location.hash='y1991-'+k})};
 draw();return true}
/* ---------- 사건 기록 보관소 (진엔딩 + 2회차 진엔딩 뒤) ---------- */
const ARCH=[
 ['1906.04.01','','역해령 등대 초점등 점등. 이 등대에 처음 불이 들어온 날.',1],
 ['1987.06.20','해령항 매립 공사 중 바다 밑에서 석문 출토.','등대지기가 망원경으로 건너편 석문을 봄.',1],
 ['1987.11.02','해령 등대 소등. 등대지기 실종. 렌즈는 그대로 남음.','',1],
 ['1988.11','첫 번째 백야. 33분 동안 새벽 하늘이 낮처럼 밝아짐.','두 바다가 처음 겹친 33분. 건너편 사람 둘이 역해령 부두에 서 있었다.'],
 ['1991.11.14','새벽, 꺼진 등대에 불이 들어옴. 사람들은 그를 백로라고 불렀다. 같은 달 해령시 안개관리공단 출범.','등대지기가 놋쇠 열쇠를 들고 7번 자리에 앉아 떠남. 아침 10시 등대가 꺼지고, 그날부터 밤이 오지 않음. 무전기 너머의 일곱 살 아이 이름은 윤재.',1],
 ['2009','등대 상시 점등.',''],
 ['2026.10.21','공단 정문 우편함에 수신인 "34기" 봉투 (R-2026-083). 0등급 맑음. 매일 무거워짐.','저쪽 인사과의 첫 발송.'],
 ['2026.10.29','지하도 B구간에서 막차 승차권 13매 회수. 정리 뒤 12매 (R-2026-088).','물웅덩이 속 저쪽 유실물과 직원의 손이 1매를 가져감. 저쪽 34기가 되찾았으나 스스로는 쓸 수 없다.'],
 ['2026.10.30','','"표는 건네받아야만 쓸 수 있다. 물 위에 내려놓은 표는 누구의 자리도 바꾸지 않는다." (역-2026-090)'],
 ['2026.11.12','여객터미널에서 마지막 장이 매일 바뀌는 일기장 반쪽 습득.','나머지 반쪽 보관 (역-2026-097).'],
 ['2026.11.21 ~ 22','해령역 대합실 휴대전화 습득. 04:12 공단 대표번호로 4초 통화, 파도 소리.','03:54 (저쪽 시각) 상황실 0333이 건 4초. 두 시계는 18분 어긋나 있다.'],
 ['2026.11.24','03:10 보관함 B-12에서 휴대전화가 사라짐. 잠금은 그대로.','거울 경로로 회수.'],
 ['2026.11.27','등대곶 계단에서 "어느 문에도 맞지 않는 놋쇠 열쇠" 습득.','저쪽 34기가 이름의 첫 글자를 잊음. "엄마가 내 이름을 부르다 멈췄다."'],
 ['2026.11.30','수변공원에서 촬영된 적 없는 가족사진 액자 습득. 네 번째 인물은 백로.',''],
 ['2026.12.01','일기 "34기가 온다."','일기 "나는 가지 않는다. 바꾼다."'],
 ['2026.12.10','제34기 최종 합격자 발표. 34-0333.','같은 번호를 가진 저쪽 34기.'],
 ['2026.12.13','01:34 제3부두 냉동창고 CCTV에 34기와 같은 얼굴 (R-2026-118).','저쪽 34기가 7번 승차권을 동봉해 두 번째 봉투 발송.'],
 ['2026.12.14','22:49 문틈에 두 번째 통지서. 23:03 1588-0333에서 4초짜리 전화. (본편 시작)','일기 "7번 자리. 그림자는 반대로."'],
 ['2026.12.15','03:10 예보에 없던 백야. 23:00 첫 출근.','계속 낮. 12,815일째.'],
 ['2026.12.16','03:28 구 해령역 지하도 B구간 7번 승강장. 표를 물 위에 내려놓음. 03:43 다시 밤.','03:10 (저쪽 시각) 표를 받아 위로 난 계단을 오름. 등실 문에 놋쇠 열쇠가 꽂혀 있었다. 12,816일 만의 밤. 등대지기 1명 신규 임용 (34기).']];
const ARCHQ=[
 ['왜 통지서가 두 통이었나','두 해령에 같은 수험번호 34-0333을 가진 합격자가 한 명씩 있었다. 출근은 한 사람만 할 수 있다. 먼저 관측동 문을 여는 쪽이 34기가 된다.'],
 ['저쪽 34기는 왜 자기 표를 이쪽에 보냈나','막차 표는 스스로 가질 수 없고, 저쪽 사람에게 건네받아야만 쓸 수 있다. 그래서 되찾은 표를 이쪽으로 보내고, 돌려받기를 기다렸다. 손으로 건네받으면 자리가 바뀌고, 물 위로 건네받으면 아무 자리도 바뀌지 않는다.'],
 ['왜 이름이었나','밤이 오지 않는 도시의 사람들은 잠들지 못하고 이름을 잊는다. 이름을 말해 주면 그 이름은 묻는 쪽의 것이 된다. "이름 부르면, 대답해 줘."는 그래서였다.'],
 ['18분','저쪽 시계는 이쪽보다 18분 늦다. 저쪽 공지의 03:10은 이쪽의 03:28. 이쪽 백야(03:10~03:43)와 겹치는 15분만이 표를 돌려줄 수 있는 시간이었다.'],
 ['1991','백로가 건너온 해. 등대는 몇 번이고 그 숫자를 빛으로 되풀이했다. 그 숫자를 알아보는 사람은 같은 길을 걸어 본 사람뿐이니까.'],
 ['놋쇠 열쇠','1991년 백로가 저쪽 등실에서 가지고 건너온 열쇠. 33년 동안 이쪽에 있다가 등대곶 계단에서 주워졌다. 12월 16일 새벽, 그 열쇠는 저쪽 등실 문에 꽂혀 있었다. 누가 꽂아 두었는지는 기록에 없다. 다만 그 시각 회수과 1팀은 해안도로에 있었고, 팀장만 자리에 없었다.'],
 ['열세 번째 표','열세 장의 표 중 하나는 늘 "돌아올 사람 몫"이었다. 1991년에는 등대지기가, 2026년에는 저쪽 34기가 그 표로 자기 자리를 찾아갔다.']];
function archScene(){reload3();const $=id=>document.getElementById(id);document.querySelector('.cv-archsec')?.remove();if(location.hash!=='#archive')return false;ls.set('hr-arch-seen','1');
 $('cv-intro').hidden=true;['a','b','c','d','t'].forEach(k=>{if($('cv-end-'+k))$('cv-end-'+k).hidden=true});const sec=document.createElement('section');sec.className='cv cv-end cv-archsec';$('main').appendChild(sec);scrollTo(0,0);
 const open=found().c&&found2().z,y3=!!found3().go;
 if(!open){sec.innerHTML='<div class="in"><span class="eyebrow">사건 기록 보관소</span><h1>열람 제한</h1><p>본편 진엔딩과 2회차 진엔딩을 모두 본 사람만 열람할 수 있습니다.</p><div class="acts"><a class="b1" href="play.html">표지로</a></div></div>';return true}
 sec.innerHTML=`<div class="in arch"><span class="eyebrow">회수과 1팀 정리 · 열람 등급 34</span><h1>사건 기록 보관소</h1><p class="arch-lead">두 해령에 흩어져 있던 기록을 한 줄로 이었습니다. 왼쪽은 이쪽(해령), 오른쪽은 저쪽(역해령)입니다.${y3?'':' 몇 줄은 3회차를 마치면 열립니다.'}</p>
<div class="arch-tl" role="table" aria-label="연표"><div class="arch-h" role="row"><span role="columnheader">날짜</span><span role="columnheader">이쪽 · 해령</span><span role="columnheader">저쪽 · 역해령</span></div>
${ARCH.map(([d,a,b,y])=>{const hide=y&&!y3;return `<div class="arch-r${hide?' hide':''}${d.startsWith('1991')?' key':''}" role="row"><b role="cell">${d}</b><p role="cell">${hide?(a?'3회차에서 열람':''):esc(a)}</p><p role="cell">${hide?(b?'3회차에서 열람':''):esc(b)}</p></div>`}).join('')}</div>
<h2 class="arch-q-t">흩어진 단서는 이렇게 이어진다</h2><div class="arch-q">${ARCHQ.map(([q,a])=>`<details><summary>${q}</summary><p>${esc(a)}</p></details>`).join('')}</div>
<p class="arch-sg">기록 정리 · 회수과 1팀장 도윤재<br><small>“이름은 내일 알려 줘. 오늘 밤 살아서 퇴근했으니까.”</small></p>
<div class="acts">${y3?'':'<button type="button" class="b1 arch-y91">3회차 · 1991년의 등대지기 →</button>'}<a class="b3" href="play.html">표지로</a></div></div>`;
 sec.querySelector('.arch-y91')?.addEventListener('click',()=>y91Start(!(S3&&!S3.end)));return true}
setInterval(()=>{if(document.visibilityState!=='visible')return;const pg=document.body.dataset.page;
 if(pg!=='play'){/* 이 모듈은 본편 쪽 페이지에서 2회차가 켜져 있을 때만 불림 */reload2();if(!S2||S2.end||S2.just!=null||S2.solved.includes(S2.step)||S2.step>=SN)return;S2.lg=S2.lg||{};S2.lg[S2.step]=(S2.lg[S2.step]||0)+5;save2()}
 else if(location.hash==='#y1991'){reload3();const o=S3&&!S3.end&&Y91Q.find(x=>x.id===S3.open);if(!o||(S3.solved||[]).includes(o.id))return;S3.lg=S3.lg||{};S3.lg[o.id]=(S3.lg[o.id]||0)+5;save3()}},5000);
(HR._mods=HR._mods||{}).more={sideCall,hud2,sideStart,y91Start,SEND,Y91E,route:()=>archScene()||y91Scene()||sideScene()};
})();
