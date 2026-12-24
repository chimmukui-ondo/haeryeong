/* 해령시 안개관리공단 누리집 공용 스크립트 */
{
const $=id=>document.getElementById(id);
const pad=n=>String(n).padStart(2,'0');
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sess={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{v==null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){}}};
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
store.set('hr-mirror',null);
const PAGE=document.body.dataset.page||'home';
const M=HR.MENU,MP=Object.fromEntries(M.map(m=>[m.k,m]));
const href=(k,s)=>`${k}.html${s?'#'+s:''}`;
{const t=(()=>{try{return localStorage.getItem('hr-theme')}catch(e){return null}})();if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}
const IC={moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',photo:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',up:'<path d="M6 15l6-6 6 6"/>',print:'<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M8 14h8v7H8z"/>',share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>'};
const svg=(k,s=22,c='currentColor',w=2)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
const LOGO='<svg width="44" height="44" viewBox="0 0 40 40" aria-hidden="true"><circle class="lgbg" cx="20" cy="20" r="19" fill="#0B2E2E"/><circle cx="22" cy="15" r="8.5" fill="#efe6cf"/><path d="M6 21h22M11 26h24" stroke="#b9ccc8" stroke-width="2.6" stroke-linecap="round"/><circle cx="13" cy="31.5" r="2" fill="#E0480F"/></svg>';

/* ---------- header ---------- */
const vis=M.filter(m=>!m.hide);
$('hr-head').outerHTML=`<a class="skip" href="#main">본문 바로가기</a>
<div class="gov" id="gov"><div class="in"><svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true"><rect x=".5" y=".5" width="17" height="11" fill="#fff" stroke="#C9CED2"/><circle cx="9" cy="6" r="3" fill="#1D6B6B"/><path d="M6 6a3 3 0 0 1 6 0" fill="#E0480F"/></svg><span class="l">이 누리집은 해령시 산하 공공기관 공식 누리집입니다.</span><span class="s">해령시 공식 누리집</span><button type="button" id="govBtn" aria-expanded="false">공식 누리집 확인 방법 ▾</button></div><div class="in how">공식 누리집 주소는 <b>.haeryeong.go</b>로 끝납니다. 안개가 짙은 밤 주소창의 글자가 거꾸로 보인다면 즉시 창을 닫아 주십시오.</div></div>
<header class="hd"><div class="in">
<a class="logo" href="index.html">${LOGO}<span><b>해령시 안개관리공단</b><small>Haeryeong Fog Authority</small></span></a>
<div class="util"><span id="mem"></span>${PAGE==='en'?'<a class="ul" href="index.html" lang="ko">한국어</a>':'<a class="ul" href="english.html" lang="en">ENGLISH</a>'}
<div class="fs" role="group" aria-label="글자크기">글자크기<button type="button" id="fsUp" aria-label="글자 크게">＋</button><button type="button" id="fsDn" aria-label="글자 작게">－</button></div><button type="button" class="thb" aria-label="어두운 화면으로 보기"></button></div>
<div class="acts"><button type="button" class="mbtn" data-search aria-label="통합검색">${svg('search')}</button><button type="button" class="mbtn" id="drOpen" aria-label="전체메뉴 열기">${svg('menu')}</button></div>
</div></header>
<nav class="gnb" id="gnb" aria-label="주 메뉴"><div class="in">
<ul class="menu">${vis.map(m=>`<li><a href="${href(m.k)}"${m.k===PAGE?' class="on" aria-current="page"':''}>${m.t}</a></li>`).join('')}</ul>
<div class="gright"><button class="sbtn" type="button" data-search aria-label="통합검색">${svg('search',20)}</button><button class="allm" type="button" id="allm" aria-expanded="false" aria-controls="mega">${svg('menu')}전체메뉴</button></div>
</div><div class="mega" id="mega" role="dialog" aria-label="전체메뉴" hidden><div class="in"><div class="mh"><b>전체메뉴</b><button type="button" class="mx-close" id="megaX" aria-label="전체메뉴 닫기">×</button></div><div class="mg">${vis.map(m=>`<div class="mc"><a class="mt" href="${href(m.k)}">${m.t}</a>${m.sub.map(([s,t])=>`<a href="${href(m.k,s)}">${t}</a>`).join('')}</div>`).join('')}</div></div></div></nav>
<div class="tick" id="tick" role="region" aria-label="안개 알림"><div class="in"><b class="tb"><i></i>안개 알림</b><div class="tk"><div class="tr" id="tkr"></div></div><button type="button" id="tkP" aria-label="알림 흐름 정지"><svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" fill="currentColor"/></svg></button></div></div>
<div class="drawer" id="drawer" aria-hidden="true"><div class="dim" data-drclose></div><div class="pn" role="dialog" aria-label="전체메뉴">
<div class="top"><div class="mm" id="dmem"></div><button type="button" data-drclose aria-label="닫기" style="font-size:24px;width:40px">×</button></div>
${vis.map(m=>`<details${m.k===PAGE?' open':''}><summary>${m.t}</summary>${m.sub.map(([s,t])=>`<a href="${href(m.k,s)}">${t}</a>`).join('')}</details>`).join('')}
<div style="padding:16px 18px;display:flex;gap:8px;flex-wrap:wrap;align-items:center"><a class="btn ln sm" href="${PAGE==='en'?'index.html':'english.html'}">${PAGE==='en'?'한국어':'ENGLISH'}</a><div class="fs" role="group" aria-label="글자크기">글자크기<button type="button" class="fsU" aria-label="글자 크게">＋</button><button type="button" class="fsD" aria-label="글자 작게">－</button></div><button type="button" class="thb btn ln sm" aria-label="어두운 화면으로 보기"></button></div>
</div></div>`;

$('hr-foot').outerHTML=`<div class="rel"><div class="in"><b>관련 사이트</b>${['해령시청','해령항만공사','해령기상대','해령시 소방본부','등대보존회'].map(s=>`<a href="#" data-dummy>${s}</a>`).join('')}</div></div>
<footer><div class="in">
<div class="l"><a href="${href('policy','privacy')}">개인정보처리방침</a><a href="${href('policy','terms')}">이용약관</a><a href="${href('policy','copyright')}">저작권정책</a><a href="${href('policy','email')}">이메일무단수집거부</a><a href="${href('about','map')}">오시는 길</a><button type="button" id="admBtn" class="adm">관리자</button></div>
<div class="bt"><div><strong>해령시 안개관리공단</strong><p>(48933) 해령시 소금골로 33 제3부두 관측동 | 대표전화 1588-0333 | 야간 상황실 24시간 운영</p><p class="c">© 2026 Haeryeong Fog Authority. All rights reserved.</p></div>
<div class="mk"><span>웹 접근성 품질인증</span><span>공공누리</span></div></div>
</div></footer>
<button type="button" class="totop" id="totop" aria-label="맨 위로">${svg('up')}</button>

<dialog id="dInfo" class="md"><div class="mf" style="display:grid"><h3 id="infoT"></h3><div id="infoB" style="font-size:14px"></div><div class="ma"><button type="button" class="btn pr" data-close>확인</button></div></div></dialog>
<dialog id="dSearch" class="sdlg" aria-label="통합검색"><form class="sh2" id="sF" style="border:0;border-radius:0;padding:16px;display:flex"><input id="sQ" type="search" placeholder="검색어를 입력하세요" aria-label="검색어" autocomplete="off"><button type="submit" class="btn pr">검색</button><button type="button" class="btn ln" data-close>닫기</button></form><div class="res" id="sRes"></div></dialog>
<dialog id="dJoin" class="md"><form method="dialog" id="joinF" class="mf">
<h3>회원가입</h3>
<p class="nt">해령시 안개관리공단 누리집은 <b>이름·연락처·이메일·생년월일 등 어떤 개인정보도 수집하지 않습니다.</b> 아이디는 이 브라우저에만 보관됩니다.</p>
<fieldset><legend>약관 동의</legend>
<label class="ck"><input type="checkbox" required> [필수] 누리집 이용약관에 동의합니다</label>
<label class="ck"><input type="checkbox" required> [필수] 개인정보를 수집하지 않는다는 안내를 확인했습니다</label>
<label class="ck"><input type="checkbox" id="jA3"> [선택] 3등급 이상 안개 발령 시 누리집 알림을 받겠습니다</label></fieldset>
<fieldset><legend>회원 유형</legend><div class="rdg">
<label class="ck"><input type="radio" name="jT" value="일반 시민" checked> 일반 시민</label>
<label class="ck"><input type="radio" name="jT" value="관계 기관"> 관계 기관</label>
<label class="ck"><input type="radio" name="jT" value="방문객"> 방문객</label></div></fieldset>
<label for="jId">아이디<input id="jId" required pattern="[A-Za-z0-9가-힣_]{2,12}" maxlength="12" autocomplete="off" placeholder="2~12자, 실명이 아닌 별명을 권장합니다"></label>
<div class="ma"><button type="button" class="btn ln" data-close>취소</button><button type="submit" class="btn pr">가입하기</button></div>
<p class="msg" id="joinMsg" aria-live="polite"></p></form></dialog>
<dialog id="dLogin" class="md"><form method="dialog" id="loginF" class="mf">
<h3>로그인</h3><p class="nt">가입할 때 정한 아이디만 입력하면 됩니다. 비밀번호는 받지 않습니다.</p>
<label for="lId">아이디<input id="lId" required maxlength="12" autocomplete="off"></label>
<div class="ma"><button type="button" class="btn ln" id="toJoin">회원가입</button><button type="submit" class="btn pr">로그인</button></div>
<p class="msg" id="loginMsg" aria-live="polite"></p></form></dialog>
<dialog id="dAdm" class="md"><form method="dialog" id="admF" class="mf">
<h3>관리자 로그인</h3><p class="nt">관리자 전용 화면입니다. 접근 코드를 입력하세요.</p>
<label for="aCode">접근 코드<input id="aCode" type="password" inputmode="numeric" required autocomplete="off"></label>
<div class="ma"><button type="button" class="btn ln" data-close>취소</button><button type="submit" class="btn pr">입장</button></div>
<p class="msg" id="admMsg" aria-live="polite"></p></form></dialog>
<dialog id="dPanel" class="panel">
<div class="ph3"><div><small>관리자 전용</small><h3>관리자 도구</h3></div><div class="pa"><button type="button" class="btn ln" id="admOut">관리자 로그아웃</button><button type="button" class="x2" data-close aria-label="닫기">×</button></div></div>
<div class="pbody"><div class="adm-tools">
<p class="nt">관리자로 들어와 있는 동안에는 누리집의 비공개 처리된 문장이 모두 원문으로 보입니다. 게임을 직접 플레이할 때는 관리자 로그아웃을 해 주세요.</p>
<div class="adm-row"><div><b>백야 미리보기</b><span>실제 시간과 상관없이 5분 동안 백야 모드를 켭니다.</span></div><button type="button" class="btn ln" id="wnPrev">백야 미리보기 (5분)</button></div><div class="adm-row"><div><b>찾기 단서 정답 위치</b><span>이 창에서만 본편 · 2회차 찾기 단서의 정답 줄을 모두 점선으로 표시합니다(2회차는 저쪽 누리집에서). 글을 고친 뒤 정답 줄이 남아 있는지 확인할 때. 게임 진행에는 영향 없음.</span></div><button type="button" class="btn ln" id="admClue">정답 위치 보기</button></div>
<div class="adm-row"><div><b>사건 파일 진행 상황</b><span id="admCase">—</span></div><button type="button" class="btn ln" id="admCaseReset">진행 초기화</button></div>
<div class="adm-row"><div><b>찾은 엔딩 기록</b><span id="admEnd">—</span></div><button type="button" class="btn ln" id="admEndReset">기록 초기화</button></div>
<div class="adm-row"><div><b>막힘 기록</b><span>단서마다 화면을 보고 있던 시간 · 오답 · 힌트. 10분 넘게 머물렀거나 5번 넘게 틀린 단서는 "막힘"으로 표시합니다. 본편 · 2회차 · 3회차 모두 기록하며, 끝낸 판은 최근 12판까지 보관합니다.</span></div><div class="adm-lc"><select id="admLogSel" aria-label="기록 고르기"></select><button type="button" class="btn ln" id="admLogCopy">표 복사</button></div></div>
<div class="adm-log" id="admLog"></div>
</div></div></dialog>`;

/* ---------- header behaviour ---------- */
$('govBtn').addEventListener('click',()=>{const g=$('gov');g.classList.toggle('open');$('govBtn').setAttribute('aria-expanded',g.classList.contains('open'))});
const mega=o=>{const m=$('mega'),b=$('allm'),on=o===undefined?m.hidden:o;if(on===!m.hidden)return;m.hidden=!on;m.classList.toggle('open',on);b.setAttribute('aria-expanded',on);
 b.innerHTML=on?`<span aria-hidden="true" style="font-size:22px;line-height:1;width:22px;text-align:center">×</span>닫기`:`${svg('menu')}전체메뉴`;
 if(on)m.querySelector('.mt')?.focus({preventScroll:true});};
$('allm').addEventListener('click',()=>mega());
$('megaX').addEventListener('click',()=>{mega(false);$('allm').focus()});
document.addEventListener('click',e=>{if(!$('mega').hidden&&!e.target.closest('#mega,#allm'))mega(false)});
$('mega').addEventListener('click',e=>{if(e.target.closest('a'))mega(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('mega').hidden){mega(false);$('allm').focus()}drawer(false)}});
const drawer=o=>{const d=$('drawer');d.classList.toggle('open',o);d.setAttribute('aria-hidden',!o);document.body.style.overflow=o?'hidden':''};
$('drOpen').addEventListener('click',()=>drawer(true));
$('drawer').addEventListener('click',e=>{if(e.target.closest('[data-drclose]')||e.target.closest('a'))drawer(false)});
const info=(t,b)=>{$('infoT').textContent=t;$('infoB').innerHTML=b;$('dInfo').showModal()};
HR.info=info;
document.addEventListener('click',e=>{const a=e.target.closest('[data-dummy]');if(a){e.preventDefault();info('외부 사이트 안내',`${esc(a.textContent)} 누리집은 현재 안개로 인해 연결할 수 없습니다.`)}});
let fsz=+store.get('hr-fs')||100;
const setFs=v=>{fsz=Math.min(130,Math.max(90,v));document.body.style.fontSize=(15*fsz/100)+'px';document.documentElement.style.setProperty('--hz',fsz/100);store.set('hr-fs',fsz)};HR.fs={get:()=>fsz,set:v=>setFs(v)};
setFs(fsz);
{const mq=matchMedia('(prefers-color-scheme: dark)');const cur=()=>document.documentElement.dataset.theme||(mq.matches?'dark':'light');
 const paint=()=>{const d=cur()==='dark';document.querySelectorAll('.thb').forEach(b=>{b.innerHTML=svg(d?'sun':'moon',16)+'<span>'+(d?'밝은 화면':'어두운 화면')+'</span>';b.setAttribute('aria-label',d?'밝은 화면 보기':'어두운 화면 보기');b.setAttribute('aria-pressed',d)})};
 const setTh=n=>{document.documentElement.dataset.theme=n;store.set('hr-theme',n);paint()};HR.theme={get:cur,set:setTh};
 document.querySelectorAll('.thb').forEach(b=>b.addEventListener('click',()=>setTh(cur()==='dark'?'light':'dark')));
 mq.addEventListener?.('change',paint);paint()}
document.querySelectorAll('#fsUp,.fsU').forEach(b=>b.addEventListener('click',()=>setFs(fsz+10)));
document.querySelectorAll('#fsDn,.fsD').forEach(b=>b.addEventListener('click',()=>setFs(fsz-10)));
const tt=$('totop');addEventListener('scroll',()=>tt.classList.toggle('on',scrollY>600),{passive:true});tt.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()}));
const open=id=>{const d=$(id);d.querySelectorAll('.msg').forEach(m=>m.textContent='');drawer(false);d.showModal()};

/* ---------- membership ---------- */
const renderMem=()=>{const id=store.get('hr-id'),on=store.get('hr-on')==='1';
 const al=store.get('hr-alert')==='1';const h=id&&on?`<span><b></b>님</span><button type="button" class="ul al-tg" data-m="alert" aria-pressed="${al}" title="3등급 이상 안개 발령 시 화면 상단 알림">${al?'알림 받는 중':'알림 꺼짐'}</button><button type="button" class="ul" data-m="out">로그아웃</button>`:`<button type="button" class="ul" data-m="login">로그인</button><button type="button" class="ul" data-m="join">회원가입</button>`;
 for(const el of [$('mem'),$('dmem')]){el.innerHTML=h;const b=el.querySelector('b');if(b)b.textContent=id}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;const m=b.dataset.m;
 if(m==='login')open('dLogin');if(m==='join')open('dJoin');if(m==='out'){store.set('hr-on',null);renderMem();HR.fogAlert()}if(m==='alert'){const v=store.get('hr-alert')==='1';store.set('hr-alert',v?null:'1');store.set('hr-alert-seen',null);renderMem();HR.fogAlert();info('안개 알림',v?'<p>3등급 이상 안개 알림을 끕니다.</p>':'<p>3등급 이상 안개가 발령되면 화면 상단에 알림을 띄웁니다. 알림은 이 브라우저에서만 동작합니다.</p>')}});
$('toJoin').addEventListener('click',()=>{$('dLogin').close();open('dJoin')});
$('joinF').addEventListener('submit',e=>{e.preventDefault();const id=$('jId').value.trim();
 store.set('hr-id',id);store.set('hr-type',document.querySelector('input[name=jT]:checked').value);store.set('hr-on','1');store.set('hr-alert',$('jA3').checked?'1':null);store.set('hr-alert-seen',null);
 const m=$('joinMsg');m.style.color='var(--p5)';m.textContent=`가입되었습니다. 시민 번호 HR-${Math.floor(1000+Math.random()*9000)}`;renderMem();
 setTimeout(()=>{$('dJoin').close();$('joinF').reset();m.style.color=''},1400)});
$('loginF').addEventListener('submit',e=>{e.preventDefault();const id=$('lId').value.trim();
 if(id&&id===store.get('hr-id')){store.set('hr-on','1');renderMem();$('dLogin').close();$('loginF').reset()}
 else $('loginMsg').textContent='가입되지 않은 아이디입니다. 먼저 회원가입을 해 주세요.'});
renderMem();

/* ---------- 안개 알림 (알림 수신 동의 회원) ---------- */
HR.fogAlert=()=>{const on=store.get('hr-on')==='1'&&store.get('hr-alert')==='1';const d=new Date();
 const g=document.documentElement.classList.contains('wn')?4:HR.H[d.getHours()];const key=`${d.getFullYear()}${d.getMonth()+1}${d.getDate()}-${d.getHours()}-${g}`;
 let bar=document.querySelector('.fog-alert');
 if(!on||g<3||store.get('hr-alert-seen')===key){bar?.remove();document.documentElement.classList.remove('has-alert');return}
 if(bar&&bar.dataset.k===key)return;bar?.remove();const L=HR.LV[g];
 bar=document.createElement('div');bar.className='fog-alert'+(g>=4?' w':'');bar.dataset.k=key;bar.setAttribute('role','alert');
 bar.innerHTML=`<div class="in"><span class="fa-ic" aria-hidden="true">!</span><p><b>안개 ${g}등급 ${L.n} 발령</b><span>${esc(L.x)} · ${esc(L.a[0])}</span></p><a href="fog.html#rules">행동수칙 보기</a><button type="button" aria-label="알림 닫기">×</button></div>`;
 bar.querySelector('button').addEventListener('click',()=>{store.set('hr-alert-seen',key);bar.remove();document.documentElement.classList.remove('has-alert')});
 document.body.prepend(bar);document.documentElement.classList.add('has-alert')};
HR.fogAlert();setInterval(HR.fogAlert,60000);

/* ---------- admin ---------- */
const ADM_CODE='0333';
const admInfo=()=>{let st=null,en={};try{st=JSON.parse(store.get('hr-case')||'null');en=JSON.parse(store.get('hr-case-end')||'{}')}catch(e){}
 $('admCase').textContent=st?`${{n:'신입',r:'정규',w:'백야'}[st.mode]||'정규'} 난이도 · 단서 ${(st.solved||[]).length}개 풀이 · 물때 ${st.used||0}회 · 오답 ${st.wrong||0}번${st.end?` · 엔딩 ${st.end.toUpperCase()}`:''}`:'진행 중인 게임 없음';
 const k=Object.keys(en);$('admEnd').textContent=k.length?`${k.length} / 4 (${k.map(x=>x.toUpperCase()).join(', ')})`:'없음';admLog()};
const LOGD=()=>HR.caseLog?HR.caseLog():{cur:null,runs:[],MODES:{}};const mmL=s=>s>=60?`${Math.floor(s/60)}분 ${String(s%60).padStart(2,'0')}초`:`${s}초`;
const admLogPick=()=>{const d=LOGD(),v=$('admLogSel').value;return v==='cur'?d.cur:v==='cur2'?d.cur2:v==='cur3'?d.cur3:d.runs[+v]};const KIND={side:'2회차',y91:'3회차'};
const admLog=()=>{const d=LOGD(),sel=$('admLogSel'),prev=sel.value;const opts=[];if(d.cur)opts.push(['cur','본편 · 진행 중인 판']);if(d.cur2)opts.push(['cur2','2회차 · 진행 중인 판']);if(d.cur3)opts.push(['cur3','3회차 · 진행 중인 판']);d.runs.forEach((r,i)=>opts.push([String(i),r.kind?`${KIND[r.kind]} · ${new Date(r.at).toLocaleDateString('ko-KR')} · 결말 ${String(r.end).toUpperCase()}`:`본편 · ${new Date(r.at).toLocaleDateString('ko-KR')} · ${(d.MODES[r.mode]||{}).name||''} · 엔딩 ${String(r.end).toUpperCase()}`]));
 sel.innerHTML=opts.length?opts.map(([v,t])=>`<option value="${v}">${esc(t)}</option>`).join(''):'<option value="">기록 없음</option>';if(opts.some(o=>o[0]===prev))sel.value=prev;
 const run=admLogPick();if(!run){$('admLog').innerHTML='<p class="nt">아직 기록이 없습니다. 게임을 시작하면 단서마다 기록됩니다.</p>';return}
 const rows=run.rows.filter(r=>r.sec||r.wrong||r.hint||r.done);const tot=rows.reduce((a,r)=>a+r.sec,0);
 $('admLog').innerHTML=`<p class="nt">단서 ${rows.filter(r=>r.done).length} / ${run.rows.length} 풀이 · 화면을 본 시간 합계 ${mmL(tot)}</p><div class="tw"><table><thead><tr><th>#</th><th>단서</th><th>머문 시간</th><th>오답</th><th>힌트</th><th>상태</th></tr></thead><tbody>${rows.map(r=>{const stuck=r.sec>=600||r.wrong>=5;return `<tr class="${stuck?'stuck':''}"><td class="num">${r.n}</td><td class="l">${r.ch?r.ch+'장 · ':''}${esc(r.t)}</td><td class="num">${mmL(r.sec)}</td><td class="num">${r.wrong}</td><td class="num">${r.hint}${r.peek?' · 정답 보기':''}</td><td>${r.done?'풀었음':'진행 중'}${stuck?' <b>막힘</b>':''}</td></tr>`}).join('')}</tbody></table></div>`};
$('admLogSel').addEventListener('change',admLog);
$('admLogCopy').addEventListener('click',async()=>{const run=admLogPick();if(!run)return;const tsv=['#\t장\t단서\t머문 시간(초)\t오답\t힌트\t정답 보기\t상태',...run.rows.map(r=>[r.n,r.ch,r.t,r.sec,r.wrong,r.hint,r.peek?'예':'',r.done?'풀었음':(r.sec||r.wrong||r.hint?'진행 중':'')].join('\t'))].join('\n');
 try{await navigator.clipboard.writeText(tsv);$('admLogCopy').textContent='복사했습니다'}catch(e){const ta=document.createElement('textarea');ta.value=tsv;$('admLog').appendChild(ta);ta.select();$('admLogCopy').textContent='아래 칸을 복사하세요'}setTimeout(()=>$('admLogCopy').textContent='표 복사',2500)});
$('admBtn').addEventListener('click',()=>{if(store.get('hr-adm')==='1'){admInfo();$('dPanel').showModal()}else open('dAdm')});
$('admCaseReset').addEventListener('click',()=>{if(confirm('사건 파일 진행 상황을 지울까요?')){store.set('hr-case',null);admInfo();document.querySelector('.case-hud')?.remove()}});
$('admEndReset').addEventListener('click',()=>{if(confirm('찾은 엔딩 기록을 지울까요?')){store.set('hr-case-end',null);admInfo()}});
const reRoute=()=>{if(/^#post-/.test(location.hash))dispatchEvent(new HashChangeEvent('hashchange'))};
$('admF').addEventListener('submit',e=>{e.preventDefault();if($('aCode').value===ADM_CODE){store.set('hr-adm','1');$('dAdm').close();$('admF').reset();admInfo();$('dPanel').showModal();reRoute()}else $('admMsg').textContent='접근 코드가 올바르지 않습니다.'});
$('admOut').addEventListener('click',()=>{store.set('hr-adm',null);$('dPanel').close();reRoute()});


/* ---------- motion ---------- */
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!RM)document.documentElement.classList.add('mo');
/* ticker */
{const cur=HR.H[new Date().getHours()];const items=[`현재 안개 ${cur}등급 ${HR.LV[cur].n} · ${HR.LV[cur].x}`,'오늘 03:10~03:43 백야 예보 · 해안도로 전면 통제',...HR.BOARD.notice.slice(0,4).map(r=>r[3]),'이름을 부르는 소리에 대답하지 마십시오'];
 HR.tickItems=items;HR.setTick=a=>{$('tkr').innerHTML=a.map(t=>`<span>${esc(t)}</span>`).join('')+a.map(t=>`<span aria-hidden="true">${esc(t)}</span>`).join('')};HR.setTick(items);
 const tk=$('tick');let paused=RM;const set=()=>{tk.classList.toggle('paused',paused);$('tkP').innerHTML=paused?'<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M3 1.5l7 4.5-7 4.5z" fill="currentColor"/></svg>':'<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" fill="currentColor"/></svg>';$('tkP').setAttribute('aria-label',paused?'알림 흐름 재생':'알림 흐름 정지')};
 $('tkP').addEventListener('click',()=>{paused=!paused;set()});set();
 if(cur>=3)tk.classList.add('warn')}
/* reveal + count + gauge */
const SEL='.qm a,.rows a,.lvls>div,.rules>div,.depts>div,.cards>button,.box,.tl .ev,.lvd article,.rlist li,.stat>div,.talent>div,.oc .n,.oc .row>div,.week>div,.faq details,.grid2>*,.steps>div,.wd,.vis,.slides,.hbars,.post,.tw,.bsrch,.greet>div,.pz,.sh,.bar';
const io='IntersectionObserver' in window&&!RM?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'}):null;
const count=b=>{const t=+b.dataset.count,suf=b.dataset.suf||'';if(RM){b.textContent=t.toLocaleString()+suf;return}const t0=performance.now(),D=1100;
 const step=n=>{const k=Math.min(1,(n-t0)/D),e=1-(1-k)**3;b.textContent=Math.round(t*e).toLocaleString()+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
HR.fx=root=>{if(!root)return;
 root.querySelectorAll('.garc').forEach(c=>requestAnimationFrame(()=>requestAnimationFrame(()=>c.setAttribute('stroke-dasharray',c.dataset.v+' 100'))));
 const cs=root.querySelectorAll('[data-count]');
 if(io){const parents=new Map();root.querySelectorAll(SEL).forEach(el=>{if(el.classList.contains('rv'))return;const p=el.parentElement,n=parents.get(p)||0;parents.set(p,n+1);el.style.setProperty('--d',Math.min(n,8)*60+'ms');el.classList.add('rv');io.observe(el)});
  const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){count(e.target);cio.unobserve(e.target)}}));cs.forEach(b=>cio.observe(b));
  setTimeout(()=>root.querySelectorAll('.rv:not(.shown)').forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight)el.classList.add('shown')}),1200)}
 else cs.forEach(count)};


/* ---------- 역해령 mirror mode (easter egg) ---------- */
const MIRROR_CODE='34-0333';
HR.mirrorHooks=[];
const MSWAP=[
 ['.logo b','역해령 안개관리공단'],['.logo small','Yeok-Haeryeong Fog Authority'],
 ['.gov .l','이 누리집은 역해령 산하 공공기관 공식 누리집입니다.'],['.gov .s','역해령 공식 누리집'],
 ['.tick .tb','<i></i>저쪽 알림',1],['.sv small','역해령 안개관리공단'],
 ['footer strong','역해령 안개관리공단'],['footer .c','© 2026 Yeok-Haeryeong Fog Authority. 이쪽은 저쪽입니다.'],
 ['.slide:first-child strong','34-0333 님<br>최종 합격을 축하합니다',1],['.slide:first-child p','이쪽의 당신은 오늘 제시간에 출근했습니다.']];
const MTICK=['현재 백야 · 이쪽은 계속 낮입니다','저쪽 해령의 등대가 꺼졌다는 보고는 사실이 아닙니다','이름을 불리면 대답해 주십시오. 기다리고 있습니다','34기 신규 직원 1명 출근 확인 · 1명 미확인','거울을 덮지 마십시오'];
const mx=document.createElement('div');mx.className='mx';mx.hidden=true;
mx.innerHTML='<button type="button" class="mxb">↩ 이쪽 해령으로 돌아가기</button><span>역해령 · 34-0333</span><button type="button" class="mxr" aria-pressed="false">글씨 바로 보기</button>';
mx.querySelector('.mxr').setAttribute('aria-pressed',document.documentElement.classList.contains('mread'));mx.querySelector('.mxr').addEventListener('click',e=>{const on=!document.documentElement.classList.contains('mread');document.documentElement.classList.toggle('mread',on);try{on?localStorage.setItem('hr-case-mread','1'):localStorage.removeItem('hr-case-mread')}catch(x){}e.currentTarget.setAttribute('aria-pressed',on)});
document.body.appendChild(mx);
const wo=document.createElement('div');wo.className='whiteout';wo.setAttribute('aria-hidden','true');document.body.appendChild(wo);
HR.applyMirror=(on,announce=true)=>{const de=document.documentElement;de.classList.toggle('mirror',on);mx.hidden=!on;
 for(const [sel,txt,html] of MSWAP)document.querySelectorAll(sel).forEach(el=>{if(on){if(el.dataset.o==null)el.dataset.o=el.innerHTML;html?el.innerHTML=txt:el.textContent=txt}else if(el.dataset.o!=null){el.innerHTML=el.dataset.o;delete el.dataset.o}});
 HR.refreshTick();
 document.title=on?document.title.replace('해령시 안개관리공단','역해령 안개관리공단'):document.title.replace('역해령 안개관리공단','해령시 안개관리공단');
 HR.mirrorHooks.forEach(f=>f(on));
 if(announce)info(on?'역해령에 오신 것을 환영합니다':'이쪽 해령입니다',on?'이곳은 수면 아래의 안개관리공단입니다. 돌아가려면 화면 아래 버튼을 누르거나 검색창에 다시 34-0333을 입력하세요.':'저쪽 누리집에서 돌아왔습니다. 오늘 밤 이름을 불려도 대답하지 마십시오.')};
HR.mirror=()=>{const on=sess.get('hr-mirror')!=='1';sess.set('hr-mirror',on?'1':null);
 if(RM){HR.applyMirror(on);HR.onMirror?.(on);return}
 wo.classList.remove('go');void wo.offsetWidth;wo.classList.add('go');
 setTimeout(()=>{HR.applyMirror(on);HR.onMirror?.(on)},900)};
mx.querySelector('.mxb').addEventListener('click',()=>HR.mirror());
const _route=()=>{if(sess.get('hr-mirror')==='1')setTimeout(()=>HR.applyMirror(true,false),0)};addEventListener('hashchange',_route);

/* ---------- english page ---------- */
function english(){const lv=['Clear','Haze','Mist','Dense fog','White Night'],ds=['Normal Haeryeong.','Strange lights appear on the water. Animals notice first.','Small objects and voices cross over.','Human-sized arrivals. Coastal road and old town closed.','Both cities overlap for 33 minutes. The sky turns bright at night.'];
 const t=$('enLv');if(t)t.innerHTML=HR.LV.map((l,i)=>`<tr${i===HR.cur?' class="now"':''}><td><span class="lvl-pill" style="--c:${l.c};--t:${l.t}">Level ${i}</span></td><td><b>${lv[i]}</b></td><td style="text-align:left">${ds[i]}</td></tr>`).join('');
 const n=$('enNow');if(n)n.textContent=`Level ${HR.cur} · ${lv[HR.cur]}`;
 HR.fx($('main'))}


/* ---------- 백야 (white night) mode: real clock 03:10–03:43 ---------- */
const WN_S=3*60+10,WN_E=3*60+44;
const WTICK=['백야 발령 중 · 두 도시가 겹쳐 있습니다','창밖이 낮처럼 밝아도 지금은 새벽입니다','커튼을 치고 실내에 머무르십시오','거리에 있는 사람에게 말을 걸지 마십시오','33분이 지나면 다시 밤이 됩니다'];
HR.refreshTick=()=>{if(!HR.setTick)return;const de=document.documentElement;HR.setTick(de.classList.contains('wn')?WTICK:de.classList.contains('mirror')?MTICK.map(t=>t.startsWith('34기 신규 직원')?({a:'34기 신규 직원 1명 출근 확인 · 1명 등대 빛 안에서 대기 중',b:'34기 신규 직원 2명 출근 확인 · 7번 자리 착석',c:'저쪽 등대 재점등 · 12,816일 만의 밤 · 34기 신규 직원 등실 근무 시작',d:'34기 신규 직원 1명 출근 확인 · 1명 이쪽에 도착'}[HR.caseFlag?.()]||t):t):HR.tickItems)};
const wb=document.createElement('div');wb.className='wn-bar';wb.hidden=true;wb.setAttribute('role','status');
wb.innerHTML='<div class="in"><b class="wn-pill">백야 발령 중</b><span class="wn-msg">03:10 ~ 03:43 · 실내에 머무르고 창밖의 낮 풍경을 보지 마십시오.</span><span class="wn-left">남은 시간 <b id="wnLeft">--:--</b></span><button type="button" class="wn-off" id="wnOff" hidden>미리보기 끄기</button></div>';
const gov=document.getElementById('gov');gov.after(wb);
for(const c of ['wn-glow','wn-glare','wn-flash']){const d=document.createElement('div');d.className=c;d.setAttribute('aria-hidden','true');document.body.appendChild(d)}
const intro=document.createElement('div');intro.className='wn-intro';intro.hidden=true;intro.setAttribute('role','alert');document.body.appendChild(intro);
intro.addEventListener('click',()=>intro.hidden=true);
const showIntro=end=>{const d=new Date();intro.innerHTML=`<div><div class="p">해령시 안개관리공단 · 긴급 발령</div><b>백야</b><div class="t">지금은 새벽입니다. 창밖의 낮 풍경을 보지 마십시오.</div><div class="s">${pad(d.getHours())}:${pad(d.getMinutes())} 현재 · 두 도시가 겹쳐 있습니다 · 33분 후 다시 밤이 됩니다</div><small>화면을 누르면 닫힙니다</small></div>`;intro.hidden=false;store.set('hr-wn-seen',String(end));setTimeout(()=>intro.hidden=true,RM?6000:3400)};
let wnOn=null,wnTitle=null;
const wnEnd=()=>{const d=new Date(),m=d.getHours()*60+d.getMinutes();
 if(m>=WN_S&&m<WN_E){const e=new Date(d);e.setHours(3,44,0,0);return {live:1,end:e.getTime()}}
 const p=+store.get('hr-wn-prev')||0;return p>Date.now()?{live:0,end:p}:null};
const wnApply=(on,fromTick)=>{const de=document.documentElement;
 if(on&&fromTick&&!RM){wo.classList.remove('go');void wo.offsetWidth;wo.classList.add('go')}
 const go=()=>{de.classList.toggle('wn',on);wb.hidden=!on;HR.refreshTick();on?WNFX.start():WNFX.stop();
  if(on){wnTitle=wnTitle||document.title;if(!document.title.startsWith('[백야]'))document.title='[백야] '+document.title}else if(document.title.startsWith('[백야] '))document.title=document.title.slice(5);
  const w=document.getElementById('wd');if(w){HR.widget(w,on?4:HR.cur);HR.fx(w.parentElement)}
  if(!on&&fromTick&&store.get('hr-wn-game')!=='1')info('백야가 끝났습니다','33분이 지났습니다. 다시 밤입니다. 오늘 밤 창밖에서 본 것은 잊어 주십시오.')};
 on&&fromTick&&!RM?setTimeout(go,900):go()};
const wnTick=first=>{const st=wnEnd(),on=!!st;
 if(on!==wnOn){wnApply(on,!first);wnOn=on;if(on&&store.get('hr-wn-seen')!==String(st.end))setTimeout(()=>showIntro(st.end),first||RM?200:1100)}
 if(on){const left=Math.max(0,Math.round((st.end-Date.now())/1000));document.getElementById('wnLeft').textContent=`${pad(Math.floor(left/60))}:${pad(left%60)}`;
  document.getElementById('wnOff').hidden=!!st.live||store.get('hr-wn-game')==='1';wb.classList.toggle('prev',!st.live&&store.get('hr-wn-game')!=='1')}};
document.getElementById('wnOff').addEventListener('click',()=>{store.set('hr-wn-prev',null);wnTick()});
{const cb=document.getElementById('admClue');if(cb){const on=()=>!!HR.admClueOn?.();cb.textContent=on()?'정답 위치 숨기기':'정답 위치 보기';cb.addEventListener('click',()=>HR.admClue?.(!on()))}}
document.getElementById('wnPrev').addEventListener('click',()=>{store.set('hr-wn-prev',String(Date.now()+5*60*1000));$('dPanel').close();wnTick()});


/* ---------- 백야 연출 (시안 D 적용, 렌즈 제외, 강도 55) ---------- */
const WNFX=(()=>{
 const I=.55*.55,WH=['…34기?','여기야','돌아봐','이름이 뭐였더라','저쪽에도 너 있어','대답해 줘','창밖을 봐','…해령','늦었네','같이 가자'];
 const FP='assets/img/fig/',FA={man:{walk:.5472,back:.3278,front:.3472},woman:{walk:.4694,back:.3056,front:.3139},child:{walk:.4444,back:.3361,front:.3306},elder:{walk:.4889,back:.4333,front:.3611}},
  KIND={man:{h:1,sp:1,bob:340},woman:{h:.95,sp:1,bob:320},child:{h:.6,sp:.85,bob:230},elder:{h:.88,sp:.5,bob:520}},KINDS=Object.keys(KIND);
 const pickKind=not=>{let k;do{k=KINDS[Math.random()*KINDS.length|0]}while(k===not&&KINDS.length>1);return k};
 const rnd=(a,b)=>a+Math.random()*(b-a);
 let on=false,raf=0,cv,ctx,ws,W=0,H=0,tiles,nc,P={x:-999,y:-999,v:0,on:false,t:0},strips=[],lastW=0,lastTear=0,figs=[],last=0;
 const mkTiles=()=>tiles=[...Array(4)].map(()=>{const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d'),d=x.createImageData(160,160);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255|0;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);return c});
 const size=()=>{W=innerWidth;H=innerHeight;const d=Math.min(1.5,devicePixelRatio||1);cv.width=Math.round(W*d);cv.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0)};
 const whisper=(x,y)=>{const s=document.createElement('span');s.className='wn-wh';s.textContent=WH[Math.random()*WH.length|0];s.style.left=Math.min(W-70,Math.max(70,x+rnd(-80,80)))+'px';s.style.top=Math.max(60,y+rnd(-70,10))+'px';ws.appendChild(s);setTimeout(()=>s.remove(),2700)};
 const TEXTY='h1,h2,h3,h4,h5,p,li,a,b,strong,small,span,em,dt,dd,td,th,label,button,img,.tag';
 const tear=()=>{const n=2+Math.random()*3|0;for(let i=0;i<n;i++){const y=P.y+rnd(-90,90),x=Math.min(W-5,Math.max(5,P.x+rnd(-160,160)));
   const el=document.elementsFromPoint(x,y).find(e=>!e.closest('.wn-fx,.wn-whs,.wn-bar,.tick,.hd,nav.gnb,dialog')&&e.matches(TEXTY));
   if(el&&!el.classList.contains('wn-tear')&&!el.classList.contains('wn-tear2')){const ps=getComputedStyle(el).position,k=ps==='static'||ps==='relative'?'wn-tear':'wn-tear2';el.style.setProperty('--dx',(rnd(-1,1)*(8+I*60)).toFixed(1)+'px');el.classList.add(k);setTimeout(()=>el.classList.remove(k),rnd(90,220))}
   strips.push({y,h:rnd(2,8+I*20),dx:rnd(-1,1)*20,t0:performance.now(),life:rnd(80,200)})}};
 const onMove=e=>{const dt=Math.max(16,e.timeStamp-P.t);P.v=P.x<-500?0:Math.min(4,Math.hypot(e.clientX-P.x,e.clientY-P.y)/dt);P.x=e.clientX;P.y=e.clientY;P.t=e.timeStamp;P.on=true;
  if(e.timeStamp-lastW>2600&&P.v>.15){lastW=e.timeStamp;whisper(P.x,P.y)}
  if(P.v>1.4&&e.timeStamp-lastTear>120&&Math.random()<.35*I*2.2){lastTear=e.timeStamp;tear()}};
 const onLeave=()=>{P.on=false};
 const onUp=e=>{if(e.pointerType!=='mouse')P.on=false};
 const buildFigs=()=>{figs=[];document.querySelectorAll('.vis,.sv,.en-hero').forEach(box=>{const L=document.createElement('div');L.className='wn-figs';box.appendChild(L);
   const mk=(main,kind)=>{const p=main?'walk':'back',f=document.createElement('div');f.className='wn-fig';f.innerHTML=`<img alt="" src="${FP}${kind}-${p}.webp">`;const r=document.createElement('div');r.className='wn-fig ref';r.innerHTML=`<img alt="" src="${FP}${kind}-${p}-r.webp">`;L.append(f,r);
    return {box,L,el:f,ref:r,im:f.firstChild,rim:r.firstChild,kind,pose:p,main,x:rnd(.4,.85),y:main?rnd(.7,.86):rnd(.56,.64),dir:Math.random()<.5?-1:1,state:main?'walk':'stand',a:0,tgt:main?.78:.5,t:0,ph:rnd(0,6)}};
   const k1=pickKind();figs.push(mk(true,k1),mk(false,pickKind(k1)))})};
 const pose=(f,p,k=f.kind)=>{if(f.pose===p&&f.kind===k)return;f.pose=p;f.kind=k;f.im.src=`${FP}${k}-${p}.webp`;f.rim.src=`${FP}${k}-${p}-r.webp`};
 const place=f=>{f.x=rnd(.4,.88);f.y=f.main?rnd(.7,.86):rnd(.56,.64);f.dir=Math.random()<.5?-1:1;const other=figs.find(o=>o.box===f.box&&o!==f);pose(f,f.main?'walk':'back',pickKind(other&&other.kind))};
 const loop=now=>{raf=requestAnimationFrame(loop);if(document.hidden)return;const dt=Math.min(60,now-(last||now));last=now;
  ctx.clearRect(0,0,W,H);P.v*=.92;
  const tile=tiles[(now/60|0)%4],pat=ctx.createPattern(tile,'repeat'),ox=rnd(0,160),oy=rnd(0,160);
  ctx.save();ctx.translate(ox,oy);ctx.globalAlpha=.035+I*.09;ctx.globalCompositeOperation='multiply';ctx.fillStyle=pat;ctx.fillRect(-ox,-oy,W,H);ctx.restore();
  if(P.on){const R=Math.round(140+I*140);nc.width=nc.height=R*2;const nx=nc.getContext('2d');nx.fillStyle=nx.createPattern(tile,'repeat');nx.save();nx.translate(ox,oy);nx.fillRect(-ox,-oy,R*2,R*2);nx.restore();nx.globalCompositeOperation='destination-in';const m=nx.createRadialGradient(R,R,0,R,R,R);m.addColorStop(0,'rgba(0,0,0,1)');m.addColorStop(.45,'rgba(0,0,0,.55)');m.addColorStop(1,'rgba(0,0,0,0)');nx.fillStyle=m;nx.fillRect(0,0,R*2,R*2);
   ctx.save();ctx.globalAlpha=Math.min(.5,(.08+I*.22)*(1+P.v*.7));ctx.globalCompositeOperation='multiply';ctx.drawImage(nc,P.x-R,P.y-R);ctx.restore();
   const g=ctx.createRadialGradient(P.x,P.y,0,P.x,P.y,180);g.addColorStop(0,`rgba(255,255,255,${.35*I})`);g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  strips=strips.filter(t=>now-t.t0<t.life);
  for(const t of strips){ctx.save();ctx.globalCompositeOperation='multiply';ctx.globalAlpha=.45;ctx.fillStyle='#ff3b3b';ctx.fillRect(t.dx-6,t.y,W,t.h);ctx.fillStyle='#22d3ee';ctx.fillRect(t.dx+6,t.y+1,W,Math.max(1,t.h-2));ctx.restore()}
  for(const f of figs){const r=f.box.getBoundingClientRect();if(r.bottom<0||r.top>H)continue;const bw=r.width,bh=r.height;f.t+=dt;
   const K=KIND[f.kind],hgt=Math.max(bh*(f.main?.2+f.y*.14:.1+f.y*.06),f.main?96:52)*K.h,w=hgt*FA[f.kind][f.pose],px=f.x*bw,py=f.y*bh;
   const near=P.on&&Math.hypot(P.x-(r.left+px),P.y-(r.top+py-hgt*.55))<Math.max(80,hgt*1.1);
   if(f.state==='walk'){f.x+=f.dir*dt*.000016*(.6+I)*K.sp;f.a+=(f.tgt*(.5+I*.5)-f.a)*.03;if(f.x<.36||f.x>.92)f.dir*=-1;if(near){f.state='look';f.t=0;pose(f,'front')}}
   else if(f.state==='stand'){f.a+=(f.tgt*(.5+I*.5)-f.a)*.02;if(near){f.state='look';f.t=0;pose(f,'front')}}
   else if(f.state==='look'){f.a+=((f.main?.95:.8)-f.a)*.2;if(f.t>(f.main?900:450)){f.state='gone';f.t=0}}
   else if(f.state==='gone'){f.a+=(0-f.a)*.16;if(f.t>2600){place(f);f.state=f.main?'walk':'stand';f.t=0}}
   const walking=f.state==='walk',bob=walking?Math.abs(Math.sin(now/K.bob+f.ph))*-hgt*(f.kind==='child'?.02:.012):0,sway=walking?Math.sin(now/K.bob+f.ph)*(f.kind==='elder'?1.4:.8):Math.sin(now/1400+f.ph)*.6;
   const flip=f.pose==='walk'?f.dir:1,flick=.9+.1*Math.sin(now/170+f.ph*3)*Math.sin(now/530);
   f.el.style.height=f.ref.style.height=hgt+'px';
   f.el.style.transform=`translate(${(px-w/2).toFixed(1)}px,${(py-hgt+bob).toFixed(1)}px) rotate(${sway.toFixed(2)}deg) scaleX(${flip})`;f.el.style.opacity=(f.a*flick).toFixed(3);
   f.ref.style.transform=`translate(${(px-w/2).toFixed(1)}px,${(py+1).toFixed(1)}px) scaleX(${flip})`;f.ref.style.opacity=(f.a*.8).toFixed(3)}};
 return {start(){if(on||RM)return;on=true;if(!tiles)mkTiles();
   if(!cv){cv=document.createElement('canvas');cv.className='wn-fx';cv.setAttribute('aria-hidden','true');ctx=cv.getContext('2d');nc=document.createElement('canvas');ws=document.createElement('div');ws.className='wn-whs';ws.setAttribute('aria-hidden','true');document.body.append(cv,ws)}
   cv.hidden=ws.hidden=false;size();addEventListener('resize',size);addEventListener('pointermove',onMove,{passive:true});addEventListener('pointerdown',onMove,{passive:true});document.addEventListener('pointerleave',onLeave);addEventListener('pointerup',onUp,{passive:true});
   buildFigs();last=0;raf=requestAnimationFrame(loop)},
  stop(){if(!on)return;on=false;cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('pointermove',onMove);removeEventListener('pointerdown',onMove);document.removeEventListener('pointerleave',onLeave);removeEventListener('pointerup',onUp);
   ctx.clearRect(0,0,W,H);cv.hidden=ws.hidden=true;ws.textContent='';document.querySelectorAll('.wn-figs').forEach(l=>l.remove());figs=[];document.querySelectorAll('.wn-tear,.wn-tear2').forEach(e=>e.classList.remove('wn-tear','wn-tear2'))}}})();

/* ---------- integrated search ---------- */
const CATPAGE={notice:'notice',press:'notice',recovery:'notice',bid:'notice',event:'notice',jobs:'recruit'};
const unrd=t=>String(t).replace(/\[\[(.+?)\]\]/g,'■■■');
const IDX=[];
M.forEach(m=>m.sub.forEach(([s,t])=>IDX.push({g:'메뉴',t,d:`${m.t} > ${t}`,u:href(m.k,s)})));
for(const [c,arr] of Object.entries(HR.BOARD))arr.forEach(r=>IDX.push({g:'게시물',t:unrd(r[3]),d:`${HR.CAT[c]} · ${r[4]}`,x:unrd(r[7]),u:href(CATPAGE[c],'post-'+r[0])}));
HR.DIR.forEach(p=>IDX.push({g:'직원 찾기',t:`${p[0]} ${p[1]}${p[2]!=='—'?' '+p[2]:''}`,d:`기관소개 > 직원 찾기 · 내선 ${p[4]}`,x:p[3],u:href('about','staff')}));
HR.FAQ.forEach(f=>IDX.push({g:'자주 묻는 질문',t:f[0],d:'민원서비스 > 자주 묻는 질문',x:f[1],u:href('civil','faq')}));
HR.LOST.forEach(l=>IDX.push({g:'유실물',t:l[2],d:`${l[3]} · ${l[0]}`,u:href('civil','lost')}));
const hl=(t,q)=>{const s=esc(t);if(!q)return s;const i=s.indexOf(esc(q));return i<0?s:s.slice(0,i)+'<mark>'+s.slice(i,i+esc(q).length)+'</mark>'+s.slice(i+esc(q).length)};
const doSearch=q=>{q=q.trim();const r=$('sRes');if(!q){r.innerHTML='<p class="empty">검색어를 입력하세요. 예) 백야, 유실물, 채용</p>';return}
 const hits=IDX.filter(o=>(o.t+' '+(o.x||'')+' '+o.d).includes(q));
 if(!hits.length){r.innerHTML=`<p class="empty">'${esc(q)}'에 대한 검색 결과가 없습니다.</p>`;return}
 const g={};hits.forEach(h=>(g[h.g]||=[]).push(h));
 r.innerHTML=`<p style="font-size:13px;color:var(--g5);margin:10px 0 0">'${esc(q)}' 검색 결과 ${hits.length}건</p>`+Object.entries(g).map(([k,a])=>`<h5>${k} (${a.length})</h5>`+a.slice(0,8).map(h=>`<a href="${h.u}">${hl(h.t,q)}<small>${esc(h.d)}</small></a>`).join('')).join('')};
HR.search=q=>{if((q||'').trim()===MIRROR_CODE){HR.mirror();return}$('sQ').value=q||'';doSearch(q||'');drawer(false);$('dSearch').showModal();$('sQ').focus()};
document.addEventListener('click',e=>{if(e.target.closest('[data-search]'))HR.search('')});
$('sF').addEventListener('submit',e=>{e.preventDefault();if($('sQ').value.trim()===MIRROR_CODE){$('dSearch').close();HR.mirror();return}doSearch($('sQ').value)});
$('sQ').addEventListener('input',()=>doSearch($('sQ').value));
$('sRes').addEventListener('click',e=>{if(e.target.closest('a'))$('dSearch').close()});

/* ---------- shared renderers ---------- */
const H=HR.H,now=new Date(),hr=now.getHours(),cur=H[hr];HR.cur=cur;HR.hr=hr;
HR.hours=el=>{el.innerHTML=`<div class="bars" role="img" aria-label="0시부터 23시까지 시간대별 안개 등급. 새벽 3시에서 4시 사이 백야 예상.">${H.map((v,i)=>`<i class="l${v}${i===hr?' cur':''}" style="height:${10+v*22}%;--i:${i}" title="${pad(i)}시 · ${v}등급 ${HR.LV[v].n}"></i>`).join('')}</div><div class="hx">${H.map((_,i)=>`<span>${i}</span>`).join('')}</div>`};
HR.levels=el=>{el.innerHTML=HR.LV.map((l,i)=>`<div style="--c:${l.c};--t:${l.t}"${i===cur?' class="cur"':''}><small>${i}등급</small><b>${l.n}</b><span>${l.d}</span></div>`).join('')};
HR.widget=(el,lv=cur)=>{const L=HR.LV[lv];el.innerHTML=`<div class="t"><b>실시간 안개 현황</b><small>${pad(now.getMonth()+1)}.${pad(now.getDate())} ${pad(hr)}:00 기준</small></div>
<div class="lvg"><svg width="92" height="92" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="40" fill="none" stroke="var(--g2)" stroke-width="10"/><circle cx="48" cy="48" r="40" fill="none" stroke="var(--ac)" stroke-width="10" stroke-linecap="round" pathLength="100" class="garc" data-v="${Math.max(6,lv*25)}" stroke-dasharray="0 100" transform="rotate(-90 48 48)"/></svg><div><span>${lv}등급</span><strong>${L.n}</strong><em>${L.x}</em></div></div>
<dl class="kv"><div><dt>가시거리</dt><dd>${L.v}</dd></div><div><dt>백야 예보</dt><dd>03:10 ~ 03:43</dd></div><div><dt>출몰 주의</dt><dd>제3부두 · 구 해령역</dd></div><div><dt>등대 점등</dt><dd>정상 (반경 4.2km)</dd></div></dl>`};
const lvPill=i=>`<span class="lvl-pill" style="--c:${HR.LV[i].c};--t:${HR.LV[i].t}">${i}등급 ${HR.LV[i].n}</span>`;

/* board */
const rdx=t=>esc(t).replace(/\[\[(.+?)\]\]/g,(m,x)=>store.get('hr-adm')==='1'?`<mark class="rdo" title="관리자 열람: 비공개 처리된 내용">${x}</mark>`:HR._rdOpen?`<mark class="rdo rdc" title="사건 수첩으로 확인한 내용">${x}</mark>`:`<span class="rd" role="img" aria-label="비공개 처리된 내용">${'\u2588'.repeat(Math.max(3,Math.ceil(x.length*1.6)))}</span>`);
HR.rdx=rdx;
const PER=10;
const boardState={};
HR.board=(el,cat)=>{const st=boardState[cat]||(boardState[cat]={p:1,f:'t',q:''});
 const all=HR.BOARD[cat];
 const rows=all.filter(r=>!st.q||(st.f==='t'?r[3]:st.f==='b'?r[7]:r[3]+r[7]).includes(st.q));
 const pages=Math.max(1,Math.ceil(rows.length/PER));st.p=Math.min(st.p,pages);
 const sl=rows.slice((st.p-1)*PER,st.p*PER);
 el.innerHTML=`<div class="bsrch"><span class="cnt2">전체 <b>${rows.length}</b>건 · ${st.p}/${pages} 페이지</span>
<form data-bf><select aria-label="검색 범위" data-bsel><option value="t"${st.f==='t'?' selected':''}>제목</option><option value="b"${st.f==='b'?' selected':''}>내용</option><option value="a"${st.f==='a'?' selected':''}>제목+내용</option></select><input type="search" aria-label="검색어" data-bq value="${esc(st.q)}" placeholder="검색어 입력"><button class="btn pr sm" type="submit">검색</button></form></div>
<div class="tw"><table class="stack"><thead><tr><th style="width:70px">번호</th><th style="width:96px">분류</th><th>제목</th><th style="width:100px">담당</th><th style="width:110px">등록일</th></tr></thead><tbody>
${sl.length?sl.map((r,i)=>`<tr><td data-l="번호" class="num hm">${rows.length-((st.p-1)*PER+i)}</td><td data-l="분류"><span class="tag ${r[1]}">${r[2]}</span></td><td class="l" data-l="제목"><a href="#post-${r[0]}">${rdx(r[3])}${HR.PHOTO[r[0]]?`<span class="hasph" title="사진 첨부">${svg('photo',15)}<span class="sr">사진 첨부</span></span>`:''}</a></td><td data-l="담당">${r[5]}</td><td data-l="등록일" class="num">${r[4]}</td></tr>`).join(''):`<tr><td colspan="5" class="empty">검색 결과가 없습니다.</td></tr>`}
</tbody></table></div>
<nav class="pg" aria-label="페이지"><button type="button" data-pg="${st.p-1}" ${st.p<=1?'disabled':''} aria-label="이전 페이지">‹</button>${Array.from({length:pages},(_,i)=>`<button type="button" data-pg="${i+1}"${i+1===st.p?' aria-current="page"':''}>${i+1}</button>`).join('')}<button type="button" data-pg="${st.p+1}" ${st.p>=pages?'disabled':''} aria-label="다음 페이지">›</button></nav>`;
 if(!el.dataset.bound){el.dataset.bound=1;
  el.addEventListener('submit',e=>{if(!e.target.closest('[data-bf]'))return;e.preventDefault();st.q=el.querySelector('[data-bq]').value.trim();st.f=el.querySelector('[data-bsel]').value;st.p=1;HR.board(el,cat)});
  el.addEventListener('click',e=>{const b=e.target.closest('[data-pg]');if(b&&!b.disabled){st.p=+b.dataset.pg;HR.board(el,cat);el.scrollIntoView({block:'start'})}})}};
HR.findPost=id=>{for(const [c,a] of Object.entries(HR.BOARD)){const i=a.findIndex(r=>r[0]===id);if(i>=0)return {c,a,i}}return null};
HR.post=(el,id)=>{const f=HR.findPost(id);if(!f){el.innerHTML='<p class="empty">게시물을 찾을 수 없습니다.</p>';return null}
 const r=f.a[f.i],prev=f.a[f.i+1],next=f.a[f.i-1];HR._rdOpen=!!HR.CASE?.unlocked(r[0]);
 el.innerHTML=`<article class="post"><div class="ph2"><span class="tag ${r[1]}">${r[2]}</span><h4>${rdx(r[3])}</h4><div class="meta"><span>담당 ${r[5]}</span><span>등록일 ${r[4]}</span></div></div>
${f.c==='recovery'?(()=>{const i=r[7].indexOf('\n\n'),head=r[7].slice(0,i).split('\n').map(l=>{const k=l.indexOf(': ');return `<div><dt>${esc(l.slice(0,k))}</dt><dd>${rdx(l.slice(k+2))}</dd></div>`}).join('');return `<dl class="rmeta">${head}</dl><div class="bd">${rdx(r[7].slice(i+2))}</div>`})():`${HR.PHOTO[r[0]]?`<figure class="pfig"><img src="assets/img/post/${HR.PHOTO[r[0]][0]}.webp" width="1280" height="720" alt="${HR.PHOTO[r[0]][1]}"><figcaption>${HR.PHOTO[r[0]][1]}</figcaption></figure>`:''}<div class="bd">${rdx(r[7])}</div>`}
<div class="nv">${next?`<a href="#post-${next[0]}"><span>다음글</span><b>${rdx(next[3])}</b></a>`:`<a aria-disabled="true"><span>다음글</span><b style="color:var(--g5)">다음 글이 없습니다.</b></a>`}${prev?`<a href="#post-${prev[0]}"><span>이전글</span><b>${rdx(prev[3])}</b></a>`:`<a aria-disabled="true"><span>이전글</span><b style="color:var(--g5)">이전 글이 없습니다.</b></a>`}</div>
<div class="act"><a class="btn ln" href="#${f.c}">목록</a></div></article>`;HR._rdOpen=false;return f.c};

/* ---------- sub page framework ---------- */
const VIEWS={};
function sub(){const m=MP[PAGE];if(!m)return;
 const main=$('main');
 const IM={about:'about',fog:'fog',civil:'civil',notice:'notice',info:'info',recruit:'recruit',policy:'info'}[PAGE]||'about';
 main.innerHTML=`<div class="sv"><img class="svimg" src="assets/img/sub-${IM}.webp" srcset="assets/img/sub-${IM}-m.webp 900w, assets/img/sub-${IM}.webp 1920w" sizes="100vw" alt="" aria-hidden="true"><i class="svshade"></i><i class="vfog f1"></i><div class="in"><small>${m.hide?'이용안내':'해령시 안개관리공단'}</small><h1>${m.t}</h1></div></div>
<div class="loc"><div class="in"><a href="index.html" aria-label="홈">${svg('home',16)}</a><span aria-hidden="true">›</span><a href="${href(m.k)}">${m.t}</a><span aria-hidden="true">›</span><b id="locSub"></b>
<span class="tools"><button type="button" id="shareBtn" aria-label="주소 복사">${svg('share',18)}</button><button type="button" id="printBtn" aria-label="인쇄">${svg('print',18)}</button></span></div></div>
<div class="in sub"><aside class="lnb" aria-label="${m.t} 하위메뉴"><h2>${m.t}</h2><ul>${m.sub.map(([s,t])=>`<li><a href="#${s}" data-s="${s}">${t}</a></li>`).join('')}</ul></aside>
<div class="cnt"><h3 class="pt" id="pt"></h3>${m.sub.map(([s])=>`<section data-v="${s}" hidden></section>`).join('')}<section data-v="post" hidden></section></div></div>`;
 $('shareBtn').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);info('주소 복사','현재 페이지 주소를 복사했습니다.')}catch(e){info('주소 복사','이 환경에서는 복사가 막혀 있습니다.')}});
 $('printBtn').addEventListener('click',()=>info('인쇄','현재 누리집 인쇄 서비스는 점검 중입니다. 이용에 불편을 드려 죄송합니다.'));
 const done={};
 const route=()=>{let h=decodeURIComponent(location.hash.slice(1));let key=m.sub.some(s=>s[0]===h)?h:m.sub[0][0],title;
  const secs=main.querySelectorAll('[data-v]');
  if(/^post-\d+$/.test(h)){const sec=main.querySelector('[data-v=post]');const c=HR.post(sec,+h.slice(5));HR.fx(sec);key=c&&m.sub.some(s=>s[0]===c)?c:key;secs.forEach(s=>s.hidden=s!==sec);title=MP[PAGE].sub.find(s=>s[0]===key)[1]}
  else{const sec=main.querySelector(`[data-v="${key}"]`);if(!done[key]&&VIEWS[PAGE]?.[key]){VIEWS[PAGE][key](sec);done[key]=1}HR.fx(sec);secs.forEach(s=>s.hidden=s!==sec);title=m.sub.find(s=>s[0]===key)[1]}
  main.querySelectorAll('.lnb a').forEach(a=>a.dataset.s===key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  const cur=main.querySelector('.lnb a[aria-current]');cur?.scrollIntoView({block:'nearest',inline:'center'});
  $('pt').textContent=title;$('locSub').textContent=title;document.title=`${title} | ${m.t} | 해령시 안개관리공단`;
  if(location.hash)scrollTo({top:Math.min(scrollY,main.querySelector('.sub').offsetTop-60)})};
 addEventListener('hashchange',route);route()}

/* ---------- views ---------- */
VIEWS.about={
 greeting:el=>{el.innerHTML=`<div class="greet"><div><blockquote>“안개가 걷힐 때까지,<br>해령은 우리가 지킵니다.”</blockquote>
<p class="lead">해령시 안개관리공단 누리집을 찾아 주신 시민 여러분, 반갑습니다.</p>
<p>해령의 밤은 다른 도시의 밤과 조금 다릅니다. 짙은 안개가 끼는 날이면 익숙한 골목이 낯설어지고, 들리지 않아야 할 목소리가 들리기도 합니다. 공단은 1991년 설립 이후 35년 동안 그런 밤마다 시민 곁을 지켜 왔습니다.</p>
<p>예보과는 안개를 읽고, 회수과는 길을 잃은 것들을 제자리로 돌려보내며, 등대과는 꺼지지 않는 빛을 지킵니다. 민원과와 유실물과는 시민 여러분의 다음 날이 평소와 같도록 조용히 일합니다.</p>
<p>최근 백야 예보가 잦아지면서 걱정하시는 분들이 많습니다. 공단은 올해 제34기 신규 직원을 대폭 충원하고 등대 반경을 넓혀 대응하고 있습니다. 시민 행동수칙을 꼭 기억해 주시고, 이상한 일을 겪으시면 언제든 공단을 찾아 주십시오.</p>
<p>감사합니다.</p><p class="sig">해령시 안개관리공단 이사장 <b>한도경</b></p></div>
<div class="ph"><img src="assets/img/greeting.webp" alt="창가에서 안개 낀 해령항과 등대를 바라보는 이사장의 뒷모습" width="960" height="1280" loading="lazy"></div></div>`},
 history:el=>{el.innerHTML=`<p class="lead" style="margin-bottom:24px">석문이 발견된 1987년부터 오늘까지, 공단이 걸어온 길입니다.</p><div class="tl">${HR.HISTORY.map(e=>`<div class="ev${e[3]?' hot':''}"><span class="y">${e[0]}</span><span class="dot"></span><div class="tx"><h5>${e[1]}</h5><p>${e[2]}</p></div></div>`).join('')}</div>`},
 org:el=>{el.innerHTML=`<div class="oc"><div class="n">이사장<small>한도경</small></div><div class="ln"></div><div class="n s">상임이사 · 야간 상황실</div><div class="ln"></div>
<div class="row">${HR.DEPTS.map(d=>`<div><b>${d[1]}</b><ul>${d[3].map(t=>`<li>${t}</li>`).join('')}</ul></div>`).join('')}</div></div>
<h4>부서별 업무</h4><div class="tw"><table class="stack"><thead><tr><th style="width:110px">부서</th><th>주요 업무</th><th style="width:150px">위치</th></tr></thead><tbody>
${HR.DEPTS.map((d,i)=>`<tr><td data-l="부서"><b>${d[1]}</b></td><td data-l="주요 업무" style="text-align:left">${d[2]}</td><td data-l="위치">${['관측동 3층','관측동 1층','해령 등대','관측동 1층 민원실','관측동 2층'][i]}</td></tr>`).join('')}</tbody></table></div>`},
 mascot:function MSC(el){const G=HR.ghost||(()=>''),mir=document.documentElement.classList.contains('mirror');el._m=mir;if(!el._mo){el._mo=new MutationObserver(()=>{if(el.isConnected&&document.documentElement.classList.contains('mirror')!==el._m)MSC(el)});el._mo.observe(document.documentElement,{attributes:true,attributeFilter:['class']})}
  const P=mir?[['이름','이복소 <small>(소복이라고 부르지 마)</small>'],['정체','저쪽 공단의 마스코트. 이쪽 소복이와 <s>같은</s> 다른 유령'],['생일','■월 ■일. 너도 곧 잊을 거야'],['키','손바닥 두 개. 밤이 안 와서 더 안 자라'],['좋아하는 것','신입님 이름 · 첫 글자 · 첫 글자 · 첫 ㄱ'],['싫어하는 것','소복이 · 아침 · 이름을 바르게 부르는 것'],['특기','길 잃은 사람에게 <b class="msc-r">다른 길</b> 알려 주기'],['근무지','역해령 관측동 1층 민원실 창가 (거울 쪽)'],['말버릇','"대답해." "아니, 대답하지 마."']]
   :[['이름','소복이'],['정체','공단 관측동에 사는 유령 <small>(본인은 "안개 요정"이라고 주장)</small>'],['생일','3월 3일'],['키','손바닥 두 개'],['좋아하는 것','따뜻한 보리차 · 회수 일지 정리 · 신입 직원'],['싫어하는 것','백야 · 거울 · 이름을 거꾸로 부르는 것'],['특기','길 잃은 시민에게 길 알려 주기 · 들키지 않게 숨기'],['근무지','관측동 1층 민원실 창가'],['말버릇','"~해 봐요!" "제가 알려 줄게요."']];
  const F=mir?[['other','웃음'],['other2','침묵'],['other','대답해'],['other2','대답하지 마']]:[['base','기본'],['proud','뿌듯'],['think','생각 중'],['surprise','놀람'],['worry','걱정'],['sad','시무룩'],['scared','무서움'],['glow','빛남']];
  el.innerHTML=`<div class="msc${mir?' msc-mir':''}">
<div class="msc-hero"><div class="msc-big">${G(mir?'other':'proud',220)}</div><div><p class="msc-k">${mir?'역해령 안개관리공단 공식 마스코트':'해령시 안개관리공단 공식 마스코트'}</p><h3>${mir?'이복소':'소복이'}</h3>
<p class="msc-lead">${mir?'안녕. 여긴 내 쪽이야. 이쪽 이름은 거꾸로 불러. <span class="msc-r">이복소. 이복소. 이복소.</span> 세 번 부르면 내가 대답해.':'안녕하세요! 해령시 안개관리공단 마스코트 <b>소복이</b>예요. 안개 낀 밤에 길을 잃으면 저를 찾아 주세요. 제가 길을 알려 줄게요.'}</p>
<p class="msc-badge">${mir?'2026 역해령 공공기관 마스코트 선호도 <b>1위</b> · 응답자 1명':'2026 해령시 공공기관 마스코트 선호도 <b>1위</b>'}</p></div></div>
<h4>프로필</h4><div class="tw"><table class="msc-p"><tbody>${P.map(r=>`<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</tbody></table></div>
<h4>이름의 뜻</h4><p>${mir?'소복을 거꾸로 입으면 저쪽으로 가는 옷이 된대. <s>몰랐지?</s> 알았잖아.':'흰 <b>소복</b>을 입은 유령, 그리고 눈이 <b>소복소복</b> 쌓인 모양을 함께 담았습니다. 2025년 시민 이름 공모에서 1,288건 중 뽑혔습니다.'}</p>
<h4>표정 모음</h4><div class="msc-f">${F.map(f=>`<figure>${G(f[0],96)}<figcaption>${f[1]}</figcaption></figure>`).join('')}</div>
<h4>${mir?'이복소':'소복이'} 굿즈</h4><div class="msc-g">
<div class="msc-gi"><div class="msc-key"><i></i>${G(mir?'other2':'base',84)}</div><b>반사 키링</b><p>${mir?'어두운 데서 빛나. 너를 비추려고.':'밤길에 빛을 반사해요. 걷기 대회 참가자 기념품(알림마당 › 행사 안내).'}</p></div>
<div class="msc-gi"><div class="msc-sign"><span>${G(mir?'other':'surprise',56)}</span><em>${mir?'거울을 보세요':'거울을 보지 마세요'}</em></div><b>안내판 스티커</b><p>${mir?'이쪽 수칙은 반대로 읽어.':'공단 안내판 귀퉁이에 붙이는 스티커예요. 안개 낀 날에도 잘 보이게 큼직하게!'}</p></div>
<div class="msc-gi"><div class="msc-cup">${G(mir?'other2':'glow',64)}<span>${mir?'찬물':'보리차'}</span></div><b>보온 컵</b><p>${mir?'여긴 밤이 없어서 식지도 않아.':'야간 상황실 직원 전용. 소복이가 제일 좋아하는 보리차와 함께.'}</p></div></div>
<p class="msc-note">${mir?'※ 이쪽 소복이를 만나면 안부 전해 줘. <span class="msc-r">아니, 전하지 마.</span>':'※ 소복이의 이름을 거꾸로 부르지 마십시오. (민원과)'}</p></div>`},
 staff:el=>{const depts=[...new Set(HR.DIR.map(d=>d[0]))];
  el.innerHTML=`<p class="lead">부서별 담당자와 연락처입니다. 대표전화 1588-0333으로 거신 뒤 내선 번호를 누르시면 연결됩니다.</p>
<div class="bsrch"><span class="cnt2" id="dc"></span><form id="df"><select id="dd" aria-label="부서"><option value="">전체 부서</option>${depts.map(d=>`<option>${d}</option>`).join('')}</select><input id="dq" type="search" placeholder="이름 또는 업무" aria-label="검색어"><button class="btn pr sm" type="submit">검색</button></form></div>
<div class="tw"><table class="stack"><thead><tr><th style="width:120px">부서</th><th style="width:110px">직위</th><th style="width:100px">이름</th><th>담당 업무</th><th style="width:170px">전화</th></tr></thead><tbody id="db"></tbody></table></div>
<p style="font-size:13px;color:var(--g5);margin-top:12px">야간(18:00~07:00)에는 야간 상황실(내선 0333)로 연결됩니다.</p>`;
  const draw=()=>{const dv=$('dd').value,q=$('dq').value.trim();const r=HR.DIR.filter(x=>(!dv||x[0]===dv)&&(!q||(x[2]+x[3]+x[1]).includes(q)));$('dc').innerHTML=`검색 결과 <b>${r.length}</b>명`;
   $('db').innerHTML=r.length?r.map(x=>`<tr><td data-l="부서"><b style="font-weight:700">${x[0]}</b></td><td data-l="직위">${x[1]}</td><td data-l="이름">${x[2]}</td><td data-l="담당 업무" style="text-align:left">${x[3]}</td><td data-l="전화" class="num">${x[4]&&x[4]!=='—'?`<a class="dial" href="civil.html#call" data-dial="${x[4]}">1588-0333 (내선 ${x[4]})</a>`:'—'}</td></tr>`).join(''):`<tr><td colspan="5" class="empty">검색 결과가 없습니다.</td></tr>`};
  el.querySelector('#df').addEventListener('submit',e=>{e.preventDefault();draw()});el.querySelector('#dd').addEventListener('change',draw);el.addEventListener('click',e=>{const a=e.target.closest('[data-dial]');if(a)try{sessionStorage.setItem('hr-dial',a.dataset.dial)}catch(x){}});draw()},
 map:el=>{el.innerHTML=`<figure class="hmap">${cityMap('hm','해령시 안개관리공단 오시는 길 약도','소금골로 끝 제3부두 앞에 공단 관측동이 있습니다. 제3부두 버스 정류장에서 도보 3분, 해령항역 2번 출구에서 소금골로를 따라 도보 12분입니다. 바다 쪽 해안도로는 안개 3등급 이상이면 통제됩니다. 관측동 주차장은 보강공사 중이고, 해령 등대는 동쪽 곶 끝에 있습니다.',`<path class="mp-walk" d="M110,208 C200,206 250,214 296,234 C312,240 322,250 328,262"/><path class="mp-walk mp-w2" d="M282,230 C300,240 318,248 330,262"/>
<rect x="364" y="214" width="44" height="30" rx="3" fill="url(#hmH)" class="mp-park"/>`,`
<text x="186" y="196" class="mp-wt">도보 12분</text>
<g class="mp-pin mp-main" transform="translate(338,262)"><circle r="15"/><text y="5">1</text></g><text x="360" y="268" class="mp-lbl mp-lblm">공단 관측동</text>
<g class="mp-pin" transform="translate(282,228)"><circle r="12"/><text y="5">2</text></g><text x="178" y="264" class="mp-lbl">제3부두 정류장</text>
<g class="mp-pin" transform="translate(110,208)"><circle r="12"/><text y="5">3</text></g><text x="60" y="180" class="mp-lbl">해령항역 2번 출구</text>
<g class="mp-pin mp-off" transform="translate(386,229)"><circle r="12"/><text y="5">4</text></g><text x="412" y="208" class="mp-lbl">주차장 (공사 중)</text>
<g class="mp-pin mp-lh" transform="translate(604,222)"><circle r="12"/><text y="5">5</text></g><text x="568" y="262" class="mp-lbl">해령 등대</text>
`,`<text x="492" y="272" class="mp-crt" transform="rotate(-38 492 272)">해안도로 · 3등급 이상 통제</text>`)}<figcaption><ol class="hmap-k"><li><b>공단 관측동</b> 소금골로 33, 제3부두 앞</li><li><b>제3부두 정류장</b> 버스 33·101번, 도보 3분</li><li><b>해령항역 2번 출구</b> 소금골로를 따라 도보 12분</li><li><b>관측동 주차장</b> 보강공사로 이용 제한</li><li><b>해령 등대</b> 동쪽 곶 끝, 등대 개방의 날(월 1회)만 출입</li></ol><p><span class="hmap-sw"></span>주황 점선 해안도로는 안개 3등급 이상이면 통제됩니다. 실제 거리와 비율은 맞지 않는 안내용 약도입니다.</p></figcaption></figure><div class="grid2"><div class="box tint"><h4>주소</h4><p><b>(48933) 해령시 소금골로 33<br>제3부두 관측동</b></p><dl class="kv"><div><dt>대표전화</dt><dd>1588-0333</dd></div><div><dt>민원실</dt><dd>평일 09:00~18:00</dd></div><div><dt>유실물과</dt><dd>매일 22:00~05:00</dd></div><div><dt>야간 상황실</dt><dd>24시간</dd></div></dl></div>
<div class="box"><h4>찾아오시는 길</h4><ul class="ul"><li><b>버스</b> 33번, 101번 '제3부두' 하차 후 도보 3분</li><li><b>지하철</b> 해령선 '해령항역' 2번 출구, 도보 12분</li><li><b>자가용</b> 관측동 주차장은 보강공사로 이용이 제한됩니다.</li></ul><p style="margin-top:12px;font-size:13.5px;color:var(--g5)">안개 3등급 이상 발령 시 해안도로가 통제되므로 해령항역 방면으로 우회해 주십시오.</p></div></div>`}};
const cityMap=(id,title,desc,under,over,crt)=>`<svg viewBox="0 0 640 400" role="img" aria-labelledby="${id}T ${id}D"><title id="${id}T">${title}</title><desc id="${id}D">${desc}</desc><defs><pattern id="${id}H" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" class="mp-land"/><line x1="0" y1="0" x2="0" y2="7" class="mp-hatch"/></pattern></defs>
<rect width="640" height="400" class="mp-land"/>
<g class="mp-blk"><rect x="40" y="60" width="54" height="34" rx="4"/><rect x="104" y="60" width="70" height="34" rx="4"/><rect x="184" y="60" width="48" height="34" rx="4"/><rect x="40" y="104" width="80" height="40" rx="4"/><rect x="130" y="104" width="44" height="40" rx="4"/><rect x="184" y="104" width="62" height="40" rx="4"/><rect x="40" y="228" width="60" height="44" rx="4"/><rect x="150" y="232" width="70" height="40" rx="4"/><rect x="420" y="70" width="80" height="50" rx="4"/><rect x="430" y="132" width="56" height="34" rx="4"/></g>
<path class="mp-sea" d="M0,330 C120,322 290,320 372,300 C440,284 482,222 540,172 C580,140 612,126 640,120 L640,400 L0,400Z"/>
<path class="mp-coast" d="M0,330 C120,322 290,320 372,300 C440,284 482,222 540,172 C580,140 612,126 640,120"/>
<path class="mp-pier" d="M318,316 L318,372 L346,372 L346,312Z"/><path class="mp-pier" d="M220,324 L220,360 L238,360 L238,322Z"/>
<path class="mp-brk" d="M548,168 L596,214"/><circle cx="604" cy="222" r="16" class="mp-land mp-isl"/>
<path class="mp-rd" d="M0,206 C110,204 230,212 300,236 C318,243 326,256 330,276"/><path class="mp-rd2" d="M300,236 C330,180 340,120 352,0"/><path class="mp-rd2" d="M170,0 C168,80 170,150 168,205"/>
<path class="mp-coastrd" d="M0,312 C120,304 290,302 366,284 C430,268 470,212 528,164 C572,128 608,114 640,108"/>
${under}
<g class="mp-fog"><ellipse cx="420" cy="292" rx="90" ry="16"/><ellipse cx="150" cy="318" rx="110" ry="14"/><ellipse cx="560" cy="182" rx="70" ry="14"/></g>
<text x="40" y="44" class="mp-area">구도심 · 소금골</text><text x="436" y="58" class="mp-area">신시가지</text><text x="150" y="380" class="mp-sea-t">해령항</text><text x="470" y="352" class="mp-sea-t">제3부두</text>
<text x="22" y="196" class="mp-rdt">소금골로</text>${crt||''}${over}<g transform="translate(606,40)" class="mp-n"><path d="M0,-18 L8,8 L0,3 L-8,8Z"/><text y="26">북</text></g>
</svg>`;
const RSIGN=[/* 시민 행동수칙 안내판: [종류(n 금지 · m 지시), 그림, 이름] */
 ['n','<circle cx="17" cy="19" r="6"/><path d="M8 37c0-7 4-11 9-11s9 4 9 11"/><path d="M28 12h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-6l-4 4v-4h-1a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z"/>','대답 금지'],
 ['n','<path d="M10 22c5-6 23-6 28 0-5 6-23 6-28 0z"/><circle cx="24" cy="22" r="3.5"/><path d="M12 36c4-3 20-3 24 0" class="sw"/>','들여다보기 금지'],
 ['n','<rect x="12" y="10" width="24" height="26" rx="1.5"/><path d="M24 10v26M12 23h24"/><circle cx="18" cy="16.5" r="2.6" class="sf"/>','창밖 보기 금지'],
 ['n','<path d="M17 38V24c0-2 3-2 3 0v-8c0-2 3-2 3 0v-2c0-2 3-2 3 0v4c0-2 3-2 3 0v12c0 5-3 8-7 8h-1c-3 0-4-2-4-4z"/><path d="M35 12c0 0-3 4-3 6a3 3 0 0 0 6 0c0-2-3-6-3-6z" class="sw"/>','젖은 물건 만지기 금지'],
 ['n','<circle cx="15" cy="18" r="4.5"/><path d="M8 34c0-5 3-8 7-8s7 3 7 8"/><circle cx="32" cy="18" r="4.5"/><path d="M25 34c0-5 3-8 7-8s7 3 7 8"/><path d="M21 9c0-3 6-3 6 0 0 2-3 2-3 5M24 16.5v.5"/>','먼저 묻기 금지'],
 ['m','<circle cx="24" cy="13" r="4.5"/><path d="M15 38V26c0-4 4-6 9-6s9 2 9 6v12"/><rect x="26" y="25" width="6" height="4" rx="1" class="sf"/>','직원 복장 확인'],
 ['m','<path d="M14 38l3-20h4l3 20z"/><path d="M15 18h8M19 14v-3"/><path d="M27 38v-9l6-5 6 5v9z"/><path d="M24 30h-2" /><path d="M25 26l3 3-3 3"/>','실내로 대피'],
 ['m','<ellipse cx="24" cy="22" rx="9" ry="12"/><path d="M13 14c4 3 18 3 22 0l2 10c-6 4-20 4-26 0z" class="sf"/>','거울 덮기']];
const rsign=i=>{const g=RSIGN[i];if(!g)return '';const n=g[0]==='n';return `<svg class="rsg ${n?'rs-n':'rs-m'}" viewBox="0 0 48 48" role="img" aria-label="안내판: ${g[2]}"><circle cx="24" cy="24" r="22" class="rs-bg"/><g class="rs-i">${g[1]}</g>${n?'<circle cx="24" cy="24" r="20" class="rs-ring"/><path d="M10 10l28 28" class="rs-slash"/>':''}</svg>`};
VIEWS.fog={
 now:el=>{el.innerHTML=`<div class="bigw"><div class="wd" id="fw"></div><div><h4>지역별 현황</h4><div class="tw"><table><thead><tr><th>지역</th><th>등급</th><th>상태</th></tr></thead><tbody>${HR.AREAS.map(a=>`<tr><td style="text-align:left">${a[0]}</td><td>${lvPill(a[1])}</td><td>${a[2]}</td></tr>`).join('')}</tbody></table></div><p style="font-size:13px;color:var(--g5);margin-top:10px">등급은 매시 정각에 갱신됩니다.</p><div class="lh"><span class="lamp" id="lhLamp" aria-hidden="true"></span><div><b>해령 등대 점등 상태</b><span>정상 점등 · 유효 반경 4.2km · 점검 신호 송출 중</span><small>점검 신호는 등대과가 정해진 무늬로 반복 송출하는 점멸입니다. 길고 짧은 빛이 섞여 있습니다.</small><button type="button" class="lh-tb" id="lhTxt" aria-controls="lhLog" aria-expanded="false">점멸을 글자로 보기</button><p class="lh-log" id="lhLog" hidden aria-label="점멸 기록. 굵은 선은 긴 빛, 점은 짧은 빛, 빗금은 숫자 사이"></p></div></div></div></div>`;HR.widget(el.querySelector('#fw'));
  {const L=el.querySelector('#lhLamp'),U=320,M=['.----','----.','----.','.----'],seq=[];M.forEach((m,k)=>{[...m].forEach((s,j)=>{seq.push([1,s==='.'?U:U*3]);if(j<m.length-1)seq.push([0,U])});seq.push([0,k<M.length-1?U*3:U*9])});
   let i=0;const run=()=>{if(!document.contains(L))return;const [on,t]=seq[i];L.classList.toggle('on',!!on);if(on)HR.SND?.beep(t);i=(i+1)%seq.length;setTimeout(run,t)};run();
   const tb=el.querySelector('#lhTxt'),tx=el.querySelector('#lhLog');tx.textContent=M.map(m=>[...m].map(c=>c==='.'?'•':'━').join(' ')).join('   /   ');const sh=v=>{tx.hidden=!v;tb.setAttribute('aria-expanded',v);tb.textContent=v?'글자 기록 숨기기':'점멸을 글자로 보기'};sh(!!HR.caseAssist?.());tb.addEventListener('click',()=>sh(tx.hidden))}},
 forecast:el=>{el.innerHTML=`<h4>오늘의 시간대별 예보</h4><div class="hbars"></div><p style="font-size:13px;color:var(--g5);margin-top:8px">막대 높이는 등급, 주황은 백야 예상 시간대, 흰 테두리는 현재 시각입니다.</p>
<h4>주간 예보 (야간 최고 등급)</h4><div class="week">${HR.WEEK.map((v,i)=>{const d=new Date(now);d.setDate(d.getDate()+i);return `<div style="--c:${HR.LV[v].c}"><b>${i?`${d.getMonth()+1}.${d.getDate()}`:'오늘'}</b><span style="font-weight:400;color:var(--g5)">${'일월화수목금토'[d.getDay()]}</span><i></i><span>${HR.LV[v].n}</span></div>`}).join('')}</div>`;HR.hours(el.querySelector('.hbars'))},
 grade:el=>{el.innerHTML=`<p class="lead">안개 등급은 0등급부터 4등급까지 다섯 단계입니다. 3등급 이상에서는 해안도로와 구도심이 통제됩니다.</p><div class="lvd">${HR.LV.map((l,i)=>`<article><div class="sw" style="--c:${l.c};--t:${l.t}"><small>${i}등급</small><b>${l.n}</b><small>가시거리 ${l.v}</small></div><div class="tx"><p>${l.w}</p><ul>${l.a.map(a=>`<li>${a}</li>`).join('')}</ul></div></article>`).join('')}</div>`},
 rules:el=>{el.innerHTML=`<p class="lead">시민 행동수칙 제12판 (2026.10.28 개정)</p><ol class="rlist rsl">${HR.RULES.map((r,i)=>`<li><b>${r[0]}</b><span>${r[1]}</span>${rsign(i)}</li>`).join('')}<li class="ghost"><span class="sr">숨겨진 수칙. </span><b>백야 중 저쪽 사람에게 돌려줄 물건이 있다면, 그 사람의 손에 직접 쥐여 주지 마십시오</b><span>물 위에 내려놓으십시오. 손이 닿으면 자리가 바뀝니다.</span></li></ol>`},
 zones:el=>{const ZS=[/* 구역 모양 · 번호 위치 (HR.ZONES 순서) */
  ['<path d="M0,312 C120,304 290,302 366,284 C430,268 470,212 528,164 C572,128 608,114 640,108" class="zl"/>',[250,300]],
  ['<rect x="34" y="54" width="218" height="96" rx="10"/>',[143,102]],
  ['<rect x="312" y="326" width="40" height="40" rx="4"/>',[332,346]],
  ['<path d="M24,232 C60,236 80,252 120,262 L120,282 C80,272 56,258 24,254Z"/>',[72,250]],
  ['<rect x="144" y="226" width="82" height="52" rx="6"/>',[185,252]],
  ['<path d="M448,214 C462,186 488,160 516,148 L534,168 C510,186 488,214 470,238Z"/>',[490,192]]];
  const on=z=>z[3]==='통제 중';
  const under=HR.ZONES.map((z,i)=>`<g class="mz ${on(z)?'mz-on':'mz-off'}">${ZS[i][0]}</g>`).join('');
  const over=HR.ZONES.map((z,i)=>`<g class="mp-pin mz-pin ${on(z)?'mz-on':'mz-off'}" transform="translate(${ZS[i][1]})"><circle r="12"/><text y="5">${i+1}</text></g>`).join('')+'<text x="30" y="228" class="mp-lbl mz-t">구 해령역 지하도</text>';
  const desc='통제구역 지도. '+HR.ZONES.map((z,i)=>`${i+1}번 ${z[0]}: ${z[3]}`).join(', ')+'.';
  el.innerHTML=`<p class="lead">안개 등급에 따라 통제되는 구역입니다. 통제선 안으로 들어가지 마십시오.</p><figure class="hmap zmap">${cityMap('zm','통제구역 지도',desc,under,over)}<figcaption><p class="zmap-k"><span><i class="zk-on"></i>통제 중</span><span><i class="zk-off"></i>개방</span><span>번호는 아래 표의 구역 번호입니다. 지하도는 땅 밑 구간을 점선으로 표시했습니다.</span></p></figcaption></figure><div class="tw"><table class="stack"><thead><tr><th>구역</th><th>통제 기준</th><th>내용</th><th>현재</th></tr></thead><tbody>${HR.ZONES.map((z,i)=>`<tr><td data-l="구역" style="text-align:left"><span class="zn ${on(z)?'mz-on':'mz-off'}" aria-hidden="true">${i+1}</span><b>${z[0]}</b></td><td data-l="통제 기준">${z[1]}</td><td data-l="내용">${z[2]}</td><td data-l="현재"><span class="tag ${z[3]==='통제 중'?'u':'ok'}">${z[3]}</span></td></tr>`).join('')}</tbody></table></div>`}};
const LICON=[/* 유실물 보관 사진 (HR.LOST 순서) */
 '<path d="M19 9h10l-1 6M19 39h10l-1-6M20 15l-1-6M20 33l-1 6" class="li-s"/><circle cx="24" cy="24" r="10" class="li-f"/><path d="M24 24V17M24 24l-5 3" class="li-a"/><path d="M33 22l2-2v8l-2-2" class="li-s"/>',
 '<rect x="9" y="12" width="26" height="15" rx="2" class="li-f" transform="rotate(-8 22 20)"/><rect x="13" y="18" width="26" height="15" rx="2" class="li-f"/><path d="M33 18v15" class="li-d"/><path d="M17 23h10M17 28h7" class="li-s"/>',
 '<path d="M18 9h12l3 6 4 18h-8v6H19v-6h-8l4-18z" class="li-y"/><path d="M24 9v30M20 9c0 4 8 4 8 0" class="li-s"/><path d="M13 39v3M35 38v4M24 42v3" class="li-w"/>',
 '<path d="M10 26h28v12H10z" class="li-f"/><path d="M10 26l4-13h28l-4 13" class="li-f"/><path d="M15 32c3-3 5 3 8 0s5 3 8 0" class="li-w"/><path d="M38 31h4M40 29v4" class="li-s"/>',
 '<rect x="9" y="10" width="30" height="28" rx="2" class="li-f"/><rect x="13" y="14" width="22" height="20" class="li-s"/><circle cx="19" cy="22" r="2.6" class="li-s"/><circle cx="25" cy="21" r="2.6" class="li-s"/><circle cx="31" cy="23" r="2.6" class="li-a"/><path d="M15 32c1-4 8-4 9 0M22 32c1-4 8-4 10 0" class="li-s"/>',
 '<circle cx="15" cy="24" r="6" class="li-g"/><circle cx="15" cy="24" r="2" class="li-s"/><path d="M21 24h19M33 24v5M37 24v4" class="li-gs"/>',
 '<rect x="16" y="9" width="16" height="30" rx="3" class="li-f"/><path d="M20 13h8M22 35h4" class="li-s"/><path d="M36 17c3 3 3 9 0 12M39 14c5 5 5 15 0 20M12 17c-3 3-3 9 0 12" class="li-a"/>',
 '<path d="M10 12l28-2 1 27-29 1z" class="li-f"/><path d="M14 16l20-1" class="li-d"/><rect x="15" y="28" width="18" height="5" class="li-k"/>',
 '<path d="M11 10h22a4 4 0 0 1 4 4v24H15a4 4 0 0 1-4-4z" class="li-f"/><path d="M15 34h22M29 10v14l-3-2-3 2V10" class="li-s"/><path d="M15 18h8M15 22h6" class="li-s"/>',
 '<path d="M8 33c0-6 4-8 6-14h8c1 4 5 6 12 8 5 1 7 3 7 7v2H8z" class="li-f"/><path d="M8 36h33M18 22l2 3M21 21l2 3" class="li-s"/>',
 '<path d="M20 8h8v5l3 4v20a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3V17l3-4z" class="li-f"/><path d="M20 13h8M17 24h14" class="li-s"/><path d="M24 30v6" class="li-a"/>',
 '<rect x="8" y="14" width="32" height="22" rx="2" class="li-f"/><path d="M8 15l16 12 16-12" class="li-s"/><text x="30" y="33" class="li-t">34기</text>'];
const lthumb=i=>`<span class="lthumb" aria-hidden="true"><svg viewBox="0 0 48 48">${LICON[i]||''}</svg><em>L-${String(HR.LOST.length-i).padStart(2,'0')}</em></span>`;
VIEWS.civil={
 call:el=>{const KS=[['1',''],['2','ABC'],['3','DEF'],['4','GHI'],['5','JKL'],['6','MNO'],['7','PQRS'],['8','TUV'],['9','WXYZ'],['*',''],['0','+'],['#','']];
  const HS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';
  el.innerHTML=`<p class="lead">공단 대표전화 1588-0333입니다. 내선 번호를 누르고 <b>통화</b>를 누르세요. 내선 번호는 기관소개 › 직원 찾기에서 확인할 수 있습니다.</p>
<div class="tel"><div class="tel-pad" id="telPad" data-st="idle">
<div class="tel-top"><span class="tel-brand">해령 상황실<small>교환대 · 34번 자리</small></span><span class="tel-leds" aria-hidden="true"><i class="l-pw" title="전원"></i><i class="l-ln" title="회선"></i><i class="l-rc" title="녹음"></i></span></div>
<div class="tel-grill" aria-hidden="true"></div>
<div class="tel-scr"><div class="tel-sb"><span id="telSt">대기</span><span id="telTm">내선</span></div><b id="telNo" aria-live="polite"></b><div class="tel-who2" id="telWho">1588-0333</div><div class="tel-wave" aria-hidden="true">${'<i></i>'.repeat(14)}</div></div>
<div class="tel-keys" role="group" aria-label="번호 누르기">${KS.map(([k,s])=>`<button type="button" data-k="${k}" aria-label="${k}"><b>${k}</b><small>${s}</small></button>`).join('')}</div>
<div class="tel-act"><button type="button" class="tel-del" id="telDel" aria-label="한 자리 지우기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1zm-3.3 10.3-1.4 1.4L14 14.4l-2.3 2.3-1.4-1.4 2.3-2.3-2.3-2.3 1.4-1.4 2.3 2.3 2.3-2.3 1.4 1.4-2.3 2.3z"/></svg></button><button type="button" class="tel-call" id="telCall">${HS}<span>통화</span></button></div>
<div class="tel-rec" id="telRec" hidden><small>최근 통화</small><div id="telRecL"></div></div></div>
<div class="tel-log" id="telLog" aria-live="polite"><div class="tel-hd"><b>통화 기록지</b><span id="telHd">야간 상황실 · 녹음 안 함</span></div><div class="tel-body" id="telBody"><p class="tel-idle">통화 내용이 여기에 적힙니다.<br>소리를 켜 두면 음성으로도 들립니다.</p></div></div></div>
<p style="font-size:13px;color:var(--g5);margin-top:12px">통화 내용은 녹음되지 않습니다. 야간에는 상황실 직원이 아닌 사람이 받을 수 있습니다.</p>`;
  let no='',busy=false,timers=[],t0=0,tick=null,sheet=0;const show=()=>{$('telNo').textContent=no||' '};const S2=HR.SND;const pad=$('telPad'),body=$('telBody');
  const st=(s,t)=>{pad.dataset.st=s;$('telSt').textContent=t};
  const tm=()=>{const s=Math.floor((Date.now()-t0)/1000);return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`};
  const recent=()=>{let c=[];try{c=JSON.parse(localStorage.getItem('hr-case-calls')||'[]')}catch(e){}$('telRec').hidden=!c.length;$('telRecL').innerHTML=c.slice(-6).reverse().map(n=>`<button type="button" data-r="${esc(n)}">${esc(n)}</button>`).join('')};
  const say=(t,v)=>{if(!S2?.on()||!('speechSynthesis' in window)||/^\(/.test(t)||/[•━]/.test(t))return;const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.pitch=v.pitch;u.rate=v.rate;try{speechSynthesis.speak(u)}catch(e){}};
  const end=t=>{body.insertAdjacentHTML('beforeend',`<p class="tel-end">— ${t} · ${tm()} —</p>`);body.scrollTop=body.scrollHeight};
  const hang=()=>{timers.forEach(clearTimeout);timers=[];clearInterval(tick);busy=false;try{speechSynthesis.cancel()}catch(e){}$('telCall').querySelector('span').textContent='통화';$('telCall').classList.remove('on');st('end','종료');recent()};
  const call=()=>{if(busy){hang();end('통화를 끊었습니다');return}if(!no){body.innerHTML='<p class="tel-idle">내선 번호를 먼저 눌러 주세요.</p>';st('idle','번호 없음');return}
   busy=true;sheet++;$('telCall').querySelector('span').textContent='끊기';$('telCall').classList.add('on');const num=no;const r=HR.caseCall?HR.caseCall(num):{who:'안내',v:{pitch:1,rate:1},l:['연결할 수 없는 번호입니다.']};
   st('ring','연결 중');$('telTm').textContent='따르릉';$('telWho').textContent='신호가 가고 있습니다';$('telLog').classList.remove('fade');
   $('telHd').textContent=`기록지 No.${String(sheet).padStart(3,'0')} · 내선 ${num}`;body.innerHTML=`<p class="tel-who">내선 ${esc(num)} · 연결 중…</p>`;S2?.ring();
   timers.push(setTimeout(()=>{t0=Date.now();st('talk','통화 중');$('telTm').textContent='00:00';tick=setInterval(()=>$('telTm').textContent=tm(),1000);$('telWho').textContent=r.who;body.querySelector('.tel-who').textContent=`내선 ${num} · ${r.who}`;let d=0;
    r.l.forEach((t,i)=>{timers.push(setTimeout(()=>{const p=document.createElement('p');p.className=/^\(/.test(t)?'tel-sfx':/[•━]/.test(t)?'tel-morse':'tel-line';p.dataset.t=tm();p.textContent=t;body.appendChild(p);body.scrollTop=body.scrollHeight;say(t,r.v);
     if(r.morse&&/[•━]/.test(t)&&S2?.on()){let w=0;[...t.replace(/\s+/g,' ')].forEach(ch=>{if(ch==='•'){timers.push(setTimeout(()=>S2.beep(180),w));w+=360}else if(ch==='━'){timers.push(setTimeout(()=>S2.beep(540),w));w+=720}else w+=180})}
     if(/파도/.test(t))S2?.waves();if(/속삭/.test(t))S2?.whisper()},d));d+=Math.max(1700,t.length*95)});
    timers.push(setTimeout(()=>{hang();end('통화가 끝났습니다');if(r.fade)setTimeout(()=>$('telLog').classList.add('fade'),2500);HR.caseRedraw?.()},d+600))},1300))};
  const key=k=>{if(busy||no.length>=6)return;if(pad.dataset.st==='end')st('idle','대기');no+=k;show();HR.SND?.dtmf(k)};
  el.querySelector('.tel-keys').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)key(b.dataset.k)});
  $('telRec').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b||busy)return;no=b.dataset.r;show();st('idle','다시 걸기');HR.SND?.click?.()});
  $('telDel').addEventListener('click',()=>{if(busy)return;no=no.slice(0,-1);show()});$('telCall').addEventListener('click',call);
  el.addEventListener('keydown',e=>{if(/^[0-9*#]$/.test(e.key)){key(e.key);const b=el.querySelector(`[data-k="${e.key}"]`);b?.classList.add('pr');setTimeout(()=>b?.classList.remove('pr'),140)}else if(e.key==='Backspace'&&!busy){no=no.slice(0,-1);show()}else if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){call()}});
  recent();let pre=null;try{pre=sessionStorage.getItem('hr-dial');sessionStorage.removeItem('hr-dial')}catch(e){}if(pre){no=pre;show();st('idle','직원 찾기에서 연결')}else show()},
 apply:el=>{el.innerHTML=`<p class="lead">접수된 민원은 민원과에서 확인 후 24시간 안에 방문 상담을 드립니다. 상담 이후 일부 기억이 흐릿해질 수 있으며, 이는 정상적인 절차입니다.</p>
<div class="cvg"><form id="cf"><label for="cType">민원 유형<select id="cType"><option>누군가 내 이름을 불렀어요</option><option>처음 보는 물건이 집에 있어요</option><option>아는 사람이 조금 달라졌어요</option><option>거울·물웅덩이에 다른 풍경이 비쳐요</option><option>유실물 문의</option></select></label>
<label for="cPlace">발생 장소<input id="cPlace" placeholder="예: 소금골 3길 공영주차장"></label><label for="cText">내용<textarea id="cText" placeholder="언제, 무엇을 보고 들었는지 적어 주세요."></textarea></label><button class="btn pr" type="submit">민원 접수</button></form>
<div class="rec" id="rec" aria-live="polite"><h3>접수 안내</h3><p>민원을 남기면 이곳에 접수번호와 담당 부서가 표시됩니다. 개인정보는 받지 않으며, 접수 내용은 어디에도 저장되지 않습니다.</p></div></div>`;
  const DPT={'누군가 내 이름을 불렀어요':'회수과','처음 보는 물건이 집에 있어요':'유실물과','아는 사람이 조금 달라졌어요':'민원과','거울·물웅덩이에 다른 풍경이 비쳐요':'예보과','유실물 문의':'유실물과'};
  el.querySelector('#cf').addEventListener('submit',e=>{e.preventDefault();const t=$('cType').value,pl=$('cPlace').value.trim()||'장소 미기재';
  if(t==='아는 사람이 조금 달라졌어요'&&/등대|등실/.test(pl)&&/1991/.test($('cText').value)&&HR.CASE?.reached(17)){$('rec').innerHTML=`<h3>접수되었습니다</h3><div class="no">해안-${now.getFullYear()}-0401</div><p>유형: ${esc(t)}<br>장소: ${esc(pl)}<br>담당: 등대과 (등대지기)</p><p class="bk">“아가, 미안하다. 1991년 11월, 나도 7번 자리에 앉았단다. 저쪽 등대를 두고. 그 뒤로 저쪽에는 밤이 오지 않아. 저쪽 34기가 이름을 잃어 가는 건 내 탓이야.<br>나는 이쪽 불을 지켜야 해서 돌아갈 수 없다. 봉투는 등실에 두렴. 열세 번째 표는 찢지 말고. 그건 돌아올 사람 몫이야. 그 아이가 표를 받으면, 저쪽 등대로 가는 길은 그 아이가 알 거다.<br>대신 이것만 기억해. 돌아올 길만 기억해.”</p><p>등대지기는 방문하지 않습니다. 등대 빛이 닿는 곳에 계십시오.</p>`;e.target.reset();return}
  $('rec').innerHTML=`<h3>접수되었습니다</h3><div class="no">해안-${now.getFullYear()}-${Math.floor(1000+Math.random()*9000)}</div><p>유형: ${esc(t)}<br>장소: ${esc(pl)}<br>담당: ${DPT[t]}</p><p>오늘 밤 23시 이후 담당자가 방문합니다. 방문자가 공단 점퍼를 입고 있지 않다면 문을 열지 마십시오.</p>`;e.target.reset()})},
 lost:el=>{const cats=[...new Set(HR.LOST.map(l=>l[1]))];
  el.innerHTML=`<p class="lead">유실물과에 보관 중인 물품입니다. 보관 기간은 180일이며, 열람 시 이름표를 소리 내어 읽지 마십시오.</p>
<div class="bsrch"><span class="cnt2" id="lc"></span><form id="lf"><select id="lcat" aria-label="분류"><option value="">전체 분류</option>${cats.map(c=>`<option>${c}</option>`).join('')}</select><select id="lst" aria-label="상태"><option value="">전체 상태</option><option>보관 중</option><option>주인 찾음</option><option>스스로 이동함</option></select><input id="lq" type="search" placeholder="물품명·장소" aria-label="검색어"><button class="btn pr sm" type="submit">조회</button></form></div>
<div class="tw"><table class="stack"><thead><tr><th style="width:105px">습득일</th><th style="width:85px">분류</th><th>물품명</th><th>습득 장소</th><th style="width:110px">상태</th></tr></thead><tbody id="lb"></tbody></table></div>`;
  const draw=()=>{const c=$('lcat').value,s=$('lst').value,q=$('lq').value.trim();const r=HR.LOST.filter(l=>(!c||l[1]===c)&&(!s||l[4]===s)&&(!q||(l[2]+l[3]).includes(q)));
   $('lc').innerHTML=`조회 결과 <b>${r.length}</b>건`;
   $('lb').innerHTML=r.length?r.map(l=>`<tr><td data-l="습득일" class="num">${l[0]}</td><td data-l="분류">${l[1]}</td><td class="l" data-l="물품명"><div class="lrow">${lthumb(HR.LOST.indexOf(l))}<div><b style="font-weight:500">${esc(l[2])}</b>${l[5]?`<br><small style="color:var(--g7)">${esc(l[5])}</small>`:''}${l[2].includes('34기')?` <a class="lk-case" href="play.html">사건 파일 열기 ›</a>`:''}</div></div></td><td data-l="습득 장소">${l[3]}</td><td data-l="상태"><span class="tag ${l[4]==='보관 중'?'br':l[4]==='주인 찾음'?'ok':'u'}">${l[4]}</span></td></tr>`).join(''):`<tr><td colspan="5" class="empty">조회 결과가 없습니다.</td></tr>`};
  el.querySelector('.tw').insertAdjacentHTML('beforebegin','<div class="lk-entry"><div><b>보관동 B열 열람</b><span>반사 우려 물품 · 거울 덮개 설치 칸. 열람 수칙을 지켜 주십시오.</span></div><button type="button" class="btn pr sm" id="lkGo">B열 열람하기</button></div>');el.querySelector('#lkGo').addEventListener('click',()=>HR.caseLocker?.());
  el.querySelector('#lf').addEventListener('submit',e=>{e.preventDefault();draw()});el.querySelectorAll('select').forEach(s=>s.addEventListener('change',draw));draw()},
 faq:el=>{el.innerHTML=`<div class="faq">${HR.FAQ.map(f=>`<details><summary>${f[0]}</summary><div class="a">${f[1]}</div></details>`).join('')}</div><div class="box tint" style="margin-top:20px">원하는 답을 찾지 못하셨나요? <a href="#apply" style="color:var(--p5);font-weight:700">민원 신청</a>으로 문의해 주십시오.</div>`}};
VIEWS.notice=Object.fromEntries(['notice','press','bid','event'].map(c=>[c,el=>HR.board(el,c)]));
VIEWS.notice.recovery=el=>{el.innerHTML=`<div class="rnote"><b>열람 안내</b><p>${esc(HR.RECOVERY_NOTE)}</p></div><div></div>`;HR.board(el.lastElementChild,'recovery')};
VIEWS.info={
 mgmt:el=>{const g=HR.MGMT,L=g.y.length-1,mx=Math.max(...g.call);
  el.innerHTML=`<div class="stat"><div><small>2026 예산</small><b data-count="${g.budget[L]}" data-suf="억 원">${g.budget[L]}억 원</b><span>전년 대비 +${Math.round((g.budget[L]/g.budget[L-1]-1)*100)}%</span></div><div><small>정원</small><b data-count="${g.staff[L]}" data-suf="명">${g.staff[L]}명</b><span>34기 충원 포함</span></div><div><small>야간 출동</small><b data-count="${g.call[L]}" data-suf="건">${g.call[L].toLocaleString()}건</b><span>12월 14일 기준</span></div><div><small>백야 발생</small><b data-count="${g.white[L]}" data-suf="회">${g.white[L]}회</b><span>2026년 누적</span></div></div>
<h4>연도별 야간 출동 건수</h4><div style="display:grid;gap:8px">${g.y.map((y,i)=>`<div class="bar" style="display:grid;grid-template-columns:48px minmax(0,1fr) 64px;align-items:center;gap:10px;font-size:13.5px"><span>${y}</span><i class="${i===L?'a':''}" style="width:${g.call[i]/mx*100}%"></i><span class="num" style="text-align:right">${g.call[i].toLocaleString()}</span></div>`).join('')}</div>
<h4>주요 경영 지표</h4><div class="tw"><table><thead><tr><th>구분</th>${g.y.map(y=>`<th>${y}</th>`).join('')}</tr></thead><tbody>
<tr><td>예산(억 원)</td>${g.budget.map(v=>`<td class="num">${v}</td>`).join('')}</tr><tr><td>정원(명)</td>${g.staff.map(v=>`<td class="num">${v}</td>`).join('')}</tr><tr><td>야간 출동(건)</td>${g.call.map(v=>`<td class="num">${v.toLocaleString()}</td>`).join('')}</tr><tr><td>백야(회)</td>${g.white.map(v=>`<td class="num">${v}</td>`).join('')}</tr></tbody></table></div>`},
 pre:el=>{el.innerHTML=`<p class="lead">공단이 사전에 공개하는 정보 목록입니다.</p><div class="tw"><table class="stack"><thead><tr><th style="width:60px">번호</th><th>공표 목록</th><th style="width:120px">담당 부서</th><th style="width:110px">공표일</th><th style="width:90px">열람</th></tr></thead><tbody>
${HR.PRE.map((p,i)=>`<tr><td data-l="번호" class="num hm">${HR.PRE.length-i}</td><td class="l" data-l="공표 목록">${p[0]}</td><td data-l="담당 부서">${p[1]}</td><td data-l="공표일" class="num">${p[2]}</td><td data-l="열람"><button type="button" class="btn ln sm" data-doc="${i}">열람</button></td></tr>`).join('')}</tbody></table></div>`;
  el.addEventListener('click',e=>{const b=e.target.closest('[data-doc]');if(b){const k=+b.dataset.doc,p=HR.PRE[k],d=HR.DOCS?.[k];HR._rdOpen=!!HR.CASE?.unlocked('d'+k);const body=d?`<div class="docv">${rdx(d)}</div>`:'';HR._rdOpen=false;info(p[0],`<p style="color:var(--g5);font-size:13px">담당: ${p[1]} · 공표일: ${p[2]}</p>${body}<p style="color:var(--g5);font-size:12.5px;margin-top:12px">일부 내용은 시민 안전을 위해 비공개 처리되었습니다.</p>`)}})},
 request:el=>{el.innerHTML=`<p class="lead">공단이 보유한 정보의 공개를 청구할 수 있습니다.</p><h4>처리 절차</h4><div class="steps"><div><b>청구서 접수</b><span>민원실 방문 또는 우편</span></div><div><b>담당 부서 검토</b><span>공개 여부 결정</span></div><div><b>결정 통지</b><span>접수일로부터 10일 이내</span></div><div><b>정보 공개</b><span>열람 또는 사본 교부</span></div></div>
<h4>비공개 대상 정보</h4><ul class="ul"><li>도래물의 이름이 기재된 기록</li><li>백야 중 촬영된 영상 원본</li><li>직원의 물때 상세 기록</li><li>그 밖에 공개될 경우 시민 안전을 해칠 우려가 있는 정보</li></ul>
<h4>온라인 청구서</h4><div class="cvg"><form id="rqf"><label for="rqNo">사건번호<input id="rqNo" placeholder="예: R-2026-000" autocomplete="off"></label><label for="rqIt">청구 항목<select id="rqIt"><option>인물 신원</option><option>영상 원본</option><option>보관 기록</option><option>발송 기록</option></select></label><button class="btn pr" type="submit">청구서 제출</button></form>
<div class="rec" id="rqr" aria-live="polite"><h3>결정 통지</h3><p>청구서를 제출하면 공개 여부 결정이 이곳에 표시됩니다. 정식 결정은 10일 이내지만, 누리집 청구는 즉시 처리됩니다.</p></div></div>`;
  el.querySelector('#rqf').addEventListener('submit',e=>{e.preventDefault();const no=$('rqNo').value.toUpperCase().replace(/[^0-9R]/g,''),it=$('rqIt').value,R=HR.CASE?.reached;
   const key=no.replace(/^R?2026/,'');const box=(t,b)=>$('rqr').innerHTML=`<h3>${t}</h3><div class="no">정보-2026-${String(Math.floor(100+Math.random()*900))}</div>${b}`;
   if(!no){box('청구 반려','<p>사건번호를 적어 주십시오.</p>');return}
   const map={'105':{'인물 신원':()=>R&&R(14)?'<p><b>부분 공개</b></p><p>R-2026-105 액자 속 네 번째 인물: 공단 등대과 소속 <b>등대지기</b>. 1991년 부임. 인사 기록상 부임 이후 외모 변화 기록 없음.</p><p>성명은 비공개합니다. 직책으로 직원 명부를 조회하실 수 있습니다.</p>':null,'보관 기록':()=>'<p><b>공개</b></p><p>액자는 등대 등실에 보관 중이며, 빛이 닿는 동안 사진 속 인물의 이동이 멈춘 것으로 기록되었습니다.</p>'},
    '088':{'보관 기록':()=>'<p><b>공개</b></p><p>승차권 정리 대장: 현장 기록 13매(03:20) · 정리 후 12매(07:00). 회수 절차 요약본 제11조에 따라 결손 1매는 저쪽이 가져간 것으로 처리.</p>'},
    '083':{'발송 기록':()=>'<p><b>부존재</b></p><p>이쪽 공단에는 해당 봉투의 발송 기록이 없습니다. 발신지의 기록을 확인하십시오.</p>','보관 기록':()=>'<p><b>공개</b></p><p>봉투 무게 기록: 10.21 12g · 11.21 31g · 12.14 58g. 등실 안에서는 늘지 않음.</p>'},
    '118':{'영상 원본':()=>'<p><b>비공개</b></p><p>백야 중 촬영된 영상 원본은 비공개 대상입니다. 단, 해당 인물이 찍힌 02:14~02:16은 백야 발령(02:31) 이전입니다.</p>','인물 신원':()=>'<p><b>비공개</b></p><p>도래물의 이름이 기재된 기록은 비공개 대상입니다.</p>'}};
   const f=map[key]?.[it];const r=f&&f();
   r?box('공개 결정 통지',r):box('비공개 결정 통지','<p>청구하신 정보는 존재하지 않거나 비공개 대상입니다. 사건번호와 청구 항목을 다시 확인해 주십시오.</p>')})}};
VIEWS.recruit={
 jobs:el=>HR.board(el,'jobs'),
 result:el=>{el.innerHTML=`<div class="box tint"><h4>2026년도 제34기 신규 직원 최종 합격자</h4><p>최종 합격자 ${HR.RESULT.length}명의 수험번호를 공고합니다. 합격자에게는 개별 임용 통지서가 발송됩니다.</p></div>
<h4>합격 여부 조회</h4><form id="rf" style="display:flex;gap:8px;flex-wrap:wrap;align-items:end"><label for="rq" style="flex:1;min-width:200px">수험번호<input id="rq" placeholder="예: 34-0107" autocomplete="off"></label><button class="btn pr" type="submit">조회</button></form><p id="rr" aria-live="polite" style="font-weight:700;margin-top:10px"></p>
<h4>합격자 수험번호</h4><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:8px">${HR.RESULT.map(n=>`<span class="box" style="padding:10px;text-align:center;font-variant-numeric:tabular-nums">${n}</span>`).join('')}</div>`;
  el.querySelector('#rf').addEventListener('submit',e=>{e.preventDefault();const d=$('rq').value.replace(/\D/g,''),q=d.length===6?d.slice(0,2)+'-'+d.slice(2):$('rq').value.trim();const fl=HR.caseFlag?.();const ok=HR.RESULT.includes(q)&&!(q==='34-0333'&&(fl==='b'||fl==='d'));$('rr').style.color=ok?'var(--p5)':'var(--ac)';$('rr').textContent=q?(ok?(q==='34-0333'&&fl==='a'?`${q} — 최종 합격입니다. 첫 출근을 환영합니다.`:q==='34-0333'&&fl==='c'?`${q} — 최종 합격입니다. 양쪽 명단에서 모두 확인되는 번호입니다.`:`${q} — 최종 합격입니다. 축하합니다.`):(q==='34-0333'&&(fl==='b'||fl==='d')?`${q} — 이쪽 명단에서 확인되지 않는 번호입니다.`:`${q} — 합격자 명단에 없는 번호입니다.`)):'수험번호를 입력해 주세요.'})},
 talent:el=>{el.innerHTML=`<p class="lead">공단은 안개 속에서도 길을 잃지 않는 사람을 찾습니다.</p><div class="talent"><div><i>眞</i><b>침착한 사람</b><p>낮처럼 밝은 새벽에도 시계를 믿는 사람.</p></div><div><i>守</i><b>지키는 사람</b><p>이름을 불려도 돌아보지 않고 시민 곁을 지키는 사람.</p></div><div><i>歸</i><b>돌아오는 사람</b><p>어떤 밤이 지나도 다음 날 아침 출근하는 사람.</p></div></div>`}};
VIEWS.policy={
 privacy:el=>{el.innerHTML=`<div class="box tint"><b>해령시 안개관리공단 누리집은 개인정보를 수집하지 않습니다.</b></div><h4>1. 수집하는 개인정보</h4><p>없음. 회원가입 시 입력하는 아이디는 이용자 본인의 브라우저에만 보관되며, 공단 서버로 전송되지 않습니다.</p><h4>2. 민원 신청 정보</h4><p>민원 신청 시 입력한 내용은 화면에 접수번호를 표시하는 데에만 쓰이며 저장되지 않습니다.</p><h4>3. 쿠키 및 저장소</h4><p>글자 크기, 로그인 상태 등 편의 기능을 위해 브라우저 저장소를 사용합니다. 브라우저 설정에서 언제든 삭제할 수 있습니다.</p>`},
 terms:el=>{el.innerHTML=`<h4>제1조 (목적)</h4><p>이 약관은 해령시 안개관리공단 누리집의 이용 조건을 정합니다.</p><h4>제2조 (회원)</h4><p>회원은 별명 형태의 아이디만으로 가입하며, 실명이나 연락처를 입력하지 않습니다.</p><h4>제3조 (이용자의 의무)</h4><p>이용자는 안개 3등급 이상 발령 중 누리집의 안내를 확인하고 시민 행동수칙을 지켜야 합니다.</p><h4>제4조 (면책)</h4><p>백야 중 표시되는 화면 내용이 평소와 다를 경우, 공단은 그 내용에 책임지지 않습니다.</p>`},
 copyright:el=>{el.innerHTML=`<p>이 누리집의 콘텐츠는 공공누리 제1유형에 따라 출처를 밝히면 자유롭게 이용할 수 있습니다. 단, 백야 중 촬영된 사진과 도래물 관련 기록은 제외됩니다.</p>`},
 email:el=>{el.innerHTML=`<div class="box tint"><p style="margin:0">이 누리집에 게시된 이메일 주소가 전자우편 수집 프로그램이나 그 밖의 기술적 장치를 이용하여 무단으로 수집되는 것을 거부합니다. 위반 시 관련 법령에 따라 처벌될 수 있습니다.</p></div>`}};

/* ---------- home ---------- */
function home(){
 HR.widget($('wd'));HR.levels($('lvls'));HR.hours($('hbars'));
 $('rules').innerHTML=HR.RULES.slice(0,4).map((r,i)=>`<div><small>수칙 ${i+1}</small><b>${r[0]}</b><p>${r[1]}</p></div>`).join('');
 const VS0=[['해령시 안개관리공단','안개가 걷힐 때까지,<br>해령은 우리가 지킵니다','짙은 안개가 끼는 밤에도 시민의 내일이 평소와 같도록, 공단이 곁에 있겠습니다.','about.html#greeting','인사말 보기'],['오늘의 안개 예보','오늘 새벽 03:10,<br>백야가 예보되었습니다','해안도로와 구도심 일대가 통제됩니다. 창밖이 낮처럼 밝아도 지금은 새벽입니다.','fog.html#forecast','예보 자세히 보기'],['2026 제34기 공개채용','안개를 두려워하지 않는<br>당신을 기다립니다','최종 합격자 발표가 났습니다. 합격자는 수험번호를 확인해 주십시오.','recruit.html#result','합격자 확인']];
 const VSM=[['역해령 안개관리공단','안개가 걷히지 않도록,<br>해령은 우리가 지킵니다','이쪽의 밤은 낮보다 밝습니다. 저쪽 시민의 내일은 이쪽에서 정합니다.','about.html#greeting','인사말 보기'],['오늘의 안개 예보','오늘 하루 종일,<br>백야가 계속됩니다','통제는 없습니다. 창밖을 보셔도 괜찮습니다. 이쪽에서는.','fog.html#forecast','예보 자세히 보기'],['제34기 공개채용','저쪽에서 오지 않은<br>34기를 기다립니다','34-0333 님, 이쪽 관측동은 이미 불이 켜져 있습니다.','recruit.html#result','합격자 확인']];
 let VS=sess.get('hr-mirror')==='1'?VSM:VS0;
 let vi=0,play=!matchMedia('(prefers-reduced-motion: reduce)').matches,tm;
 const vshow=i=>{vi=(i+VS.length)%VS.length;const v=VS[vi];const cp=document.querySelector('.vis .cp');document.querySelectorAll('.vimg').forEach((im,j)=>im.classList.toggle('on',j===vi));cp.classList.remove('swap');void cp.offsetWidth;cp.classList.add('swap');$('vk').textContent=v[0];$('vh').innerHTML=v[1];$('vp').textContent=v[2];$('vgo').href=v[3];$('vgo').textContent=v[4];$('vn').textContent=pad(vi+1);$('vbar').style.width=((vi+1)/VS.length*100)+'%'};
 const vrun=()=>{clearInterval(tm);if(play)tm=setInterval(()=>vshow(vi+1),6000);$('vPi').setAttribute('d',play?'M9 6v12M15 6v12':'M8 5l11 7-11 7z');$('vPlay').setAttribute('aria-label',play?'자동 넘김 정지':'자동 넘김 시작')};
 HR.mirrorHooks.push(on=>{VS=on?VSM:VS0;vshow(vi)});
 $('vPrev').addEventListener('click',()=>{vshow(vi-1);vrun()});$('vNext').addEventListener('click',()=>{vshow(vi+1);vrun()});$('vPlay').addEventListener('click',()=>{play=!play;vrun()});vshow(0);vrun();
 $('sf').addEventListener('submit',e=>{e.preventDefault();HR.search($('q').value)});
 document.querySelector('.pop').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b)HR.search(b.dataset.q)});
 const BT=[['notice','공지사항'],['press','보도자료'],['jobs','채용공고'],['bid','입찰공고']];let bi=0;
 const bshow=i=>{bi=i;[...$('btabs').children].forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});const c=BT[i][0],pg=c==='jobs'?'recruit':'notice';
  $('brows').innerHTML=HR.BOARD[c].slice(0,5).map(r=>`<a href="${pg}.html#post-${r[0]}"><span class="tag ${r[1]}">${r[2]}</span><b>${esc(r[3])}</b><time>${r[4]}</time></a>`).join('');$('bmore').href=`${pg}.html#${c}`};
 $('btabs').innerHTML=BT.map(t=>`<button type="button" role="tab">${t[1]}</button>`).join('');
 $('btabs').addEventListener('click',e=>{const b=e.target.closest('[role=tab]');if(b)bshow([...$('btabs').children].indexOf(b))});
 $('btabs').addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=(bi+(e.key==='ArrowRight'?1:-1)+BT.length)%BT.length;bshow(n);$('btabs').children[n].focus()}});bshow(0);
 const sl=$('slides'),N=sl.children.length,pidx=()=>Math.round(sl.scrollLeft/sl.clientWidth),pgo=i=>sl.scrollTo({left:((i+N)%N)*sl.clientWidth,behavior:'smooth'});
 sl.addEventListener('scroll',()=>{$('pzn').textContent=`${pidx()+1} / ${N}`},{passive:true});
 $('pzP').addEventListener('click',()=>pgo(pidx()-1));$('pzN').addEventListener('click',()=>pgo(pidx()+1));
 sl.addEventListener('keydown',e=>{if(e.key==='ArrowRight')pgo(pidx()+1);if(e.key==='ArrowLeft')pgo(pidx()-1)});
 if(!RM){let ph=false;const pz=document.querySelector('.pz');pz.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')ph=true});pz.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')ph=false});pz.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))ph=true});pz.addEventListener('focusout',()=>ph=false);let pt=0;pz.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')pt=Date.now()},{passive:true});setInterval(()=>{if(!ph&&!document.hidden&&Date.now()-pt>12000)pgo(pidx()+1)},5000)}
 HR.fx(document.getElementById('main'))}

if(PAGE==='home')home();else if(PAGE==='en')english();else sub();
HR.applyMirror(sess.get('hr-mirror')==='1',false);
wnTick(true);setInterval(()=>wnTick(false),1000);
}
