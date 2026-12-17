/* 유실물과 보관동 B열 열람 — 필요할 때만 불러옴 (case.js의 HR.lazy('locker')) */
(()=>{const K=HR._k;const {ls,SND,esc,scare,achieve,spendT}=K;
/* ---------- 유실물과 보관동 B열 열람 (민원서비스 › 유실물 조회) ---------- */
const LKK='hr-locker';const lkGet=()=>{try{return JSON.parse(ls.get(LKK)||'{}')}catch(e){return {}}};
const LOCK=[
 ['B-01','손거울','비친 얼굴이 반 박자 늦게 웃는다. 덮개를 걷는 동안 거울 속 손은 아직 덮개를 잡고 있다.','■지윤','2026.09.30 · 소금골 공중목욕탕'],
 ['B-02','버스 차창 유리 조각','창밖 풍경이 늘 한낮이다. 밤에 들여다봐도.','■민호','2026.08.14 · 구 해령역 버스 차고'],
 ['B-03','숫자가 거꾸로 흐르는 손목시계','유리 덮개에 비친 바늘은 제대로 돈다. 비친 쪽이 맞는 시간인지는 아무도 모른다.','■순례','2026.12.13 · 제3부두 3번 창고'],
 ['B-04','물웅덩이를 담은 유리병','병 속 물에 낯선 골목이 비친다. 간판 글씨가 바로 읽힌다. 비친 글씨가 거꾸로가 아니라면, 그것은 반사가 아니다.','■하람','2026.11.02 · 소금골 3길'],
 ['B-05','은수저 한 벌','숟가락 오목한 면에는 늘 같은 방 천장이 비친다. 이 보관동의 천장은 아니다.','■영숙','2026.07.21 · 해령항 식당가'],
 ['B-06','반사 코팅된 졸업 앨범','한 반 아이들이 모두 사진 밖 같은 곳을 본다. 보관함 앞, 지금 당신이 선 자리 쪽이다.','■은재','2026.10.08 · 해령중학교 정문'],
 ['B-07',null,null,null,null],
 ['B-08','자동차 사이드미러','"사물이 보이는 것보다 가까이 있음." 그 아래 한 줄이 더 새겨져 있다. "사람은 보이는 것보다 멀리 있음."','■도현','2026.11.15 · 해안도로 7km 지점'],
 ['B-09','선글라스','쓰면 밤이 낮처럼 보인다. 그리고 낮처럼 밝은 거리에 사람들이 서 있다.','■수아','2026.12.02 · 수변공원 산책로'],
 ['B-10','젖은 공단 점퍼','반사 명찰의 이름 칸이 비어 있다. 기수 칸에는 34. 소매 끝에서 물이 위로 떨어진다.','(이름표 없음)','2026.12.12 · 제3부두 관측동 앞'],
 ['B-11','텔레비전 리모컨','전원을 누르면 꺼진 화면에 다른 방이 비친다. 그 방에도 누군가 리모컨을 들고 있다.','■경수','2026.10.27 · 신시가지 원룸'],
 ['B-12','(비어 있음)','통화 연결음만 계속 울리던 휴대전화의 자리. 11.24 03:10 내부에서 사라짐, 잠금 상태 유지. 덮개 안쪽에 물방울이 위로 맺혀 있다.','—','2026.11.21 · 해령역 대합실']];
const LKN=LOCK.filter(l=>l[1]).length;
function locker(){if(document.querySelector('.lk'))return;const st=lkGet();st.o=st.o||[];const o=document.createElement('div');o.className='lk';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','유실물과 보관동 B열 열람');
 o.innerHTML=`<div class="lk-in"><header class="lk-hd"><div><small>유실물과 보관동 2층</small><h2>B열 · 반사 우려 물품</h2></div><button type="button" class="lk-x">열람 마치기</button></header>
<ol class="lk-rules" aria-label="열람 수칙"><li><b>이름표를 소리 내어 읽지 마십시오.</b> (유실물 관리 규정 제6조)</li><li>거울 덮개를 걷은 칸은 다시 덮은 뒤 다음 칸을 여십시오.</li><li>안에서 두드리는 칸은 열지 마십시오.</li></ol>
<div class="lk-grid" role="group" aria-label="B열 보관함">${LOCK.map((l,k)=>`<button type="button" class="lk-box${l[1]?'':' knock'}${st.o.includes(l[0])?' seen':''}" data-k="${k}" aria-label="${l[0]}${l[1]?'':' · 열람 보류 · 안에서 두드림'}"><span class="lk-no">${l[0]}</span><i class="lk-door" aria-hidden="true"></i>${l[1]?'':'<small>열람 보류</small>'}</button>`).join('')}</div>
<div class="lk-pane" aria-live="polite"><p class="lk-hint">보관함을 하나 골라 거울 덮개를 걷으십시오. 열람한 칸 ${st.o.length} / ${LKN}</p></div></div>`;
 document.body.appendChild(o);document.documentElement.classList.add('hi-on');const prev=document.activeElement;let cur=null,kn=null;
 const pane=o.querySelector('.lk-pane'),boxes=[...o.querySelectorAll('.lk-box')];
 const save2=()=>ls.set(LKK,JSON.stringify(st));
 const knock=()=>{clearInterval(kn);kn=setInterval(()=>{if(!o.isConnected){clearInterval(kn);return}const b=boxes[6];b.classList.remove('rap');void b.offsetWidth;b.classList.add('rap');SND.knock()},4200)};knock();
 const close=()=>{clearInterval(kn);o._off?.();o.remove();document.documentElement.classList.remove('hi-on');prev?.focus?.()};
 const hint=t=>{pane.innerHTML=`<p class="lk-hint">${t} 열람한 칸 ${st.o.length} / ${LKN}</p>`};
 const shut=()=>{if(cur==null)return;boxes[cur].classList.remove('open');SND.step();cur=null};
 const tag=(l,how)=>{const t=pane.querySelector('.lk-tag');t.classList.add('read');t.querySelector('b').textContent=l[3];pane.querySelector('.lk-acts').innerHTML='<button type="button" class="lk-shut">덮개를 덮는다</button>';
  if(how==='aloud'){st.aloud=(st.aloud||0)+1;save2();scare(l[3].replace('■','')+'…?');boxes[cur].classList.add('burst');setTimeout(()=>boxes[cur!=null?cur:0]?.classList.remove('burst'),900);pane.insertAdjacentHTML('beforeend','<p class="lk-warn">당신은 이름표를 소리 내어 읽었다. 거울 덮개 안쪽에서 누군가 대답했다. 정신을 차리니 시간이 조금 지나 있다.</p>');if(K.S&&!K.S.end&&document.body.dataset.page!=='play')spendT(10)}
  else pane.insertAdjacentHTML('beforeend','<p class="lk-ok">속으로만 읽었다. 첫 글자는 물에 번져 있다. 주인이 먼저 잊은 글자다.</p>');
  pane.querySelector('.lk-shut').onclick=()=>{shut();hint('덮개를 덮었다.');check()};pane.querySelector('.lk-shut').focus()};
 const check=()=>{if(st.o.length>=LKN&&!st.aloud&&!st.b7)achieve('locker')};
 const open=k=>{const l=LOCK[k];if(cur!=null&&cur!==k){hint('<b class="lk-warnb">수칙 2.</b> 걷어 둔 덮개를 먼저 덮으십시오.');pane.querySelector('.lk-hint').insertAdjacentHTML('afterend',`<div class="lk-acts"><button type="button" class="lk-shut">${LOCK[cur][0]} 덮개를 덮는다</button></div>`);pane.querySelector('.lk-shut').onclick=()=>{shut();hint('덮개를 덮었다.')};return}
  if(!l[1]){pane.innerHTML=`<h3>${l[0]} · 열람 보류</h3><p>보관함 문에 붉은 꼬리표가 붙어 있다. "안에서 두드림 · 열지 말 것 · 유실물과." 두드리는 소리는 네 번에 한 번씩, 당신이 숨을 쉬는 박자에 맞춰 난다.</p><div class="lk-acts"><button type="button" class="lk-b7">그래도 연다</button><button type="button" class="lk-leave">열지 않는다</button></div>`;
   pane.querySelector('.lk-leave').onclick=()=>hint('B-07은 그대로 두었다. 두드림이 잠깐 멈췄다가 다시 시작된다.');
   pane.querySelector('.lk-b7').onclick=()=>{st.b7=1;save2();clearInterval(kn);scare('나와도 돼?');boxes[6].classList.add('burst');pane.innerHTML='<h3>B-07</h3><p class="lk-warn">문을 연 순간 두드림이 멈춘다. 안은 비어 있다. 거울 덮개 안쪽에 젖은 손바닥 자국이 남아 있다. 안쪽에서 찍힌 자국이다.</p><p>아무것도 꺼내지 않았는데, 보관함은 이제 조용하다. 무언가 나간 것처럼.</p>';if(K.S&&!K.S.end&&document.body.dataset.page!=='play')spendT(10)};pane.querySelector('.lk-leave').focus();return}
  if(cur===k)return;cur=k;boxes[k].classList.add('open','seen');SND.rustle();if(!st.o.includes(l[0])){st.o.push(l[0]);save2()}
  pane.innerHTML=`<h3>${l[0]} · ${esc(l[1])}</h3><p class="lk-meta">습득 ${esc(l[4])}</p><p>${esc(l[2])}</p><div class="lk-tag"><small>이름표</small><b aria-label="흐려서 읽기 어려운 이름">${l[3]==='—'||l[3].startsWith('(')?esc(l[3]):'■■'}</b></div>${l[3]==='—'||l[3].startsWith('(')?'<div class="lk-acts"><button type="button" class="lk-shut">덮개를 덮는다</button></div>':'<div class="lk-acts"><button type="button" class="lk-quiet">이름표를 속으로만 읽는다</button><button type="button" class="lk-aloud">이름표를 소리 내어 읽는다</button><button type="button" class="lk-shut">덮개를 덮는다</button></div>'}`;
  pane.querySelector('.lk-quiet')?.addEventListener('click',()=>tag(l,'quiet'));pane.querySelector('.lk-aloud')?.addEventListener('click',()=>tag(l,'aloud'));pane.querySelector('.lk-shut').onclick=()=>{shut();hint('덮개를 덮었다.');check()};(pane.querySelector('.lk-quiet')||pane.querySelector('.lk-shut')).focus()};
 o.querySelector('.lk-grid').addEventListener('click',e=>{const b=e.target.closest('.lk-box');if(b)open(+b.dataset.k)});
 o.querySelector('.lk-x').onclick=()=>{if(cur!=null){hint('<b class="lk-warnb">수칙 2.</b> 걷어 둔 덮개를 덮고 나가십시오.');return}close()};
 const esc2=e=>{if(e.key==='Escape'){if(cur!=null)shut();close()}};document.addEventListener('keydown',esc2);o._off=()=>document.removeEventListener('keydown',esc2);o.querySelector('.lk-box').focus()}

(HR._mods=HR._mods||{}).locker={open:locker};
})();
