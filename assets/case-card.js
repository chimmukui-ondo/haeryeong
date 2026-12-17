/* 결과 카드 (1080×1350 이미지) — 필요할 때만 불러옴 (case.js의 HR.lazy('card')) */
(()=>{const K=HR._k;const {esc,fmt,hhmm,T0,MODES,ENDS,found,found2,found3,achGot,ACH,ANOM,anGot}=K;
const SEND=()=>((HR._mods||{}).more||{}).SEND||{};const rdS2=()=>{try{return JSON.parse(localStorage.getItem('hr-case2')||'null')}catch(e){return null}};const rdS3=()=>{try{return JSON.parse(localStorage.getItem('hr-case3')||'null')}catch(e){return null}};const Y91E=()=>((HR._mods||{}).more||{}).Y91E||{};
 /* 결과 카드 (1080×1350 이미지) */
 const CARDC={a:['#ffb238','나는 대답하지 않았다.'],b:['#e0503a','마지막 장을 끝까지 읽었다.'],c:['#6fe0cf','표는 제자리로 돌아갔다.'],d:['#9fb3af','시간이 먼저 도착했다.']};
 async function cardDraw(k,side){if(side&&!(HR._mods||{}).more)await K.lazy('more');const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');const SC={z:['#9ff0e2','밤이 왔다. 이름이 돌아왔다.'],y:['#b7c4c1','아무도 내 이름을 모른다.'],x:['#e0503a','남의 이름으로 출근했다.']};const Y3=side==='y91',S3C={go:['#ffb238','건너편 등대를 켜러 갔다.'],stay:['#ffd08a','이쪽의 밤을 지켰다.']};const [ac,line]=Y3?S3C[k]:side?SC[k]:CARDC[k],E=Y3?[{go:'떠나는 결말',stay:'남는 결말'}[k],(Y91E()[k]||[''])[0]]:side?[{z:'진엔딩',y:'보통 엔딩',x:'나쁜 엔딩'}[k],SEND()[k][0]]:ENDS[k],st=Y3?(rdS3()||{}):side?(rdS2()||{}):(K.S||{});
  try{await Promise.race([Promise.all(['900 90px "Noto Serif KR"','700 34px "Noto Serif KR"','700 30px "Noto Sans KR"','400 28px "Noto Sans KR"'].map(f=>document.fonts.load(f,'해령가'))),new Promise(r=>setTimeout(r,2500))])}catch(e){}
  const SER='"Noto Serif KR",serif',SAN='"Noto Sans KR",system-ui,sans-serif';
  let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0f2c2c');g.addColorStop(1,'#030b0b');x.fillStyle=g;x.fillRect(0,0,W,H);
  /* 등대 빛줄기 */
  x.save();x.globalCompositeOperation='lighter';g=x.createLinearGradient(W,120,0,560);g.addColorStop(0,ac+'55');g.addColorStop(1,ac+'00');x.fillStyle=g;x.beginPath();x.moveTo(W-90,150);x.lineTo(-40,330);x.lineTo(-40,700);x.closePath();x.fill();x.restore();
  x.fillStyle=ac;x.beginPath();x.arc(W-90,150,10,0,7);x.fill();if(Y3){/* 1991년 등대 */x.fillStyle='#1d3a3a';x.beginPath();x.moveTo(W-118,176);x.lineTo(W-62,176);x.lineTo(W-48,420);x.lineTo(W-132,420);x.closePath();x.fill();x.fillStyle=ac+'99';x.fillRect(W-110,150-26,40,52);x.fillStyle='#2a4a49';x.fillRect(W-124,170,68,10);[230,300,370].forEach(yy=>{x.fillStyle='#ffffff14';x.fillRect(W-128+((yy-176)/244)*-10,yy,80+((yy-176)/244)*20,14)});x.fillStyle='#0b1c1c';x.fillRect(W-160,420,150,14)}else{x.fillStyle='#ffffff22';x.fillRect(W-98,160,16,90)}
  /* 안개 */
  for(let i=0;i<9;i++){const cx=(i*397)%W,cy=760+(i*173)%520,r=260+(i*61)%200;g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,'rgba(220,235,232,.07)');g.addColorStop(1,'rgba(220,235,232,0)');x.fillStyle=g;x.fillRect(0,0,W,H)}
  x.textBaseline='alphabetic';
  x.fillStyle='#ffffff';x.font=`900 38px ${SER}`;x.fillText(Y3?'역해령 등대 · 1991':side?'역해령 안개관리공단':'해령시 안개관리공단',80,120);
  x.fillStyle='#9fb3af';x.font=`400 26px ${SAN}`;x.fillText(Y3?'3회차 · 1991년의 등대지기':side?'2회차 · 저쪽 34기의 수첩':'사건 파일 34-0333 · 두 번째 통지서',80,164);
  x.fillStyle=ac;x.font=`700 34px ${SAN}`;x.fillText(Y3?`3회차 · ${E[0]}`:side?`2회차 엔딩 · ${E[0]}`:`엔딩 ${k.toUpperCase()} · ${E[0]}`,80,440);
  x.fillStyle='#ffffff';x.font=`900 96px ${SER}`;const wrap=(t,y,lh,max)=>{let row='';for(const ch of t){if(x.measureText(row+ch).width>max&&row){x.fillText(row,80,y);y+=lh;row=ch}else row+=ch}x.fillText(row,80,y);return y};
  let y=wrap(E[1],550,112,W-160);
  x.fillStyle='#d7e1de';x.font=`700 36px ${SER}`;x.fillText(`“${line}”`,80,y+76);
  /* 기록 상자 */
  const bx=80,by=y+130,bw=W-160,rows=Y3?[['시점','역해령 등대지기 · 1991년 11월'],['실제 걸린 시간',st.t0?fmt((st.t1||Date.now())-st.t0):'—'],['힌트 · 오답',`${st.used||0}번 · ${st.wrong||0}번`]]:side?[['시점','저쪽 34기 · 역해령'],['실제 걸린 시간',st.t0?fmt((st.t1||Date.now())-st.t0):'—'],['힌트 · 오답',`${st.used||0}번 · ${st.wrong||0}번`]]:[['난이도',(MODES[st.mode]||MODES.r).name],['이야기 시각',st.t0?hhmm(T0+(st.cost||0)):'—'],['실제 걸린 시간',st.t0?fmt((st.t1||Date.now())-st.t0):'—'],['물때 · 오답',`${st.used||0}회 · ${st.wrong||0}번${st.peek?` · 정답 보기 ${st.peek}번`:''}`]],bh=rows.length*62+36;
  x.fillStyle='rgba(255,255,255,.06)';x.strokeStyle='rgba(255,255,255,.14)';x.lineWidth=2;x.beginPath();x.roundRect(bx,by,bw,bh,22);x.fill();x.stroke();
  rows.forEach(([a,b],i)=>{const yy=by+66+i*62;x.fillStyle='#9fb3af';x.font=`400 28px ${SAN}`;x.textAlign='left';x.fillText(a,bx+34,yy);x.fillStyle='#ffffff';x.font=`700 30px ${SAN}`;x.textAlign='right';x.fillText(b,bx+bw-34,yy)});x.textAlign='left';
  /* 수집 */
  const f=found(),f2=found2(),f3=found3(),has2=Object.keys(f2).length>0,has3=Object.keys(f3).length>0,yb=has3?H-372:has2?H-300:H-230;['c','a','b','d'].forEach((e,i)=>{const k0=side?null:k;const cx=110+i*74;x.beginPath();x.arc(cx,yb,26,0,7);if(f[e]){x.fillStyle=e===k0?ac:'#2f5f5a';x.fill()}else{x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=2;x.stroke()}x.fillStyle=f[e]?(e===k0?'#0b1c1c':'#fff'):'rgba(255,255,255,.35)';x.font=`700 26px ${SAN}`;x.textAlign='center';x.fillText(f[e]?e.toUpperCase():'?',cx,yb+9)});x.textAlign='left';
  const na=Object.keys(f).length,ag=achGot(),nach=ACH.filter(a=>ag[a[0]]).length,nan=ANOM.filter(a=>anGot()[a[0]]).length;
  x.fillStyle='#d7e1de';x.font=`400 26px ${SAN}`;x.fillText(`찾은 엔딩 ${na} / 4`,410,yb+9);
  if(has2){const y2=yb+74;[['z','진'],['y','보'],['x','나']].forEach(([e,l],i)=>{const cx=110+i*74;x.beginPath();x.arc(cx,y2,26,0,7);if(f2[e]){x.fillStyle=side&&e===k?ac:'#3d4f6a';x.fill()}else{x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=2;x.stroke()}x.fillStyle=f2[e]?(side&&e===k?'#0b1c1c':'#fff'):'rgba(255,255,255,.35)';x.font=`700 22px ${SAN}`;x.textAlign='center';x.fillText(f2[e]?l:'?',cx,y2+8)});x.textAlign='left';x.fillStyle='#d7e1de';x.font=`400 26px ${SAN}`;x.fillText(`2회차 · 저쪽 34기 엔딩 ${Object.keys(f2).length} / 3`,336,y2+9)}
  if(has3){const y3=yb+148;[['go','떠'],['stay','남']].forEach(([e,l],i)=>{const cx=110+i*74;x.beginPath();x.arc(cx,y3,26,0,7);if(f3[e]){x.fillStyle=Y3&&e===k?ac:'#6a5a2f';x.fill()}else{x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=2;x.stroke()}x.fillStyle=f3[e]?(Y3&&e===k?'#0b1c1c':'#fff'):'rgba(255,255,255,.35)';x.font=`700 22px ${SAN}`;x.textAlign='center';x.fillText(f3[e]?l:'?',cx,y3+8)});x.textAlign='left';x.fillStyle='#d7e1de';x.font=`400 26px ${SAN}`;x.fillText(`3회차 · 1991년의 등대지기 ${Object.keys(f3).length} / 2`,262,y3+9)}
  x.fillStyle='#9fb3af';x.fillText(`도전 과제 ${nach} / ${ACH.length}   ·   도래물 ${nan} / ${ANOM.length}`,80,has3?yb+226:has2?yb+156:yb+82);
  /* 도장 */
  x.save();x.translate(W-150,H-200);x.rotate(-.12);x.strokeStyle='#E0480F';x.lineWidth=6;x.beginPath();x.roundRect(-62,-62,124,124,14);x.stroke();x.fillStyle='#E0480F';x.font=`900 82px ${SER}`;x.textAlign='center';x.fillText('霧',0,28);x.restore();x.textAlign='left';
  x.fillStyle='rgba(255,255,255,.4)';x.font=`400 22px ${SAN}`;x.fillText('안개 속에서 누가 이름을 부르면, 대답하지 마십시오.',80,H-60);
  return cv}
 async function cardOpen(k,side){const btn=document.activeElement;const cv=await cardDraw(k,side);const url=cv.toDataURL('image/png');const fn=side==='y91'?`haeryeong-1991-${k}.png`:side?`haeryeong-side-${k}.png`:`haeryeong-ending-${k}.png`;
  const o=document.createElement('div');o.className='rc';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','결과 카드');
  o.innerHTML=`<div class="rc-in"><img src="${url}" alt="결과 카드: ${side==='y91'?'3회차 '+((Y91E()[k]||[''])[0]):side?'2회차 '+SEND()[k][0]:'엔딩 '+k.toUpperCase()+' '+ENDS[k][1]}"><div class="rc-acts"><a class="rc-save" href="${url}" download="${fn}">이미지 저장</a><button type="button" class="rc-share" hidden>공유하기</button><button type="button" class="rc-x">닫기</button></div><p class="rc-tip">저장이 되지 않으면 이미지를 길게 누르거나(휴대폰) 오른쪽 클릭해(컴퓨터) 저장하세요.</p></div>`;
  document.body.appendChild(o);document.documentElement.classList.add('hi-on');
  const close=()=>{o.remove();document.documentElement.classList.remove('hi-on');btn?.focus?.()};o.querySelector('.rc-x').onclick=close;o.addEventListener('click',e=>{if(e.target===o)close()});o.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  cv.toBlob(b=>{if(!b)return;const file=new File([b],fn,{type:'image/png'});const sh=o.querySelector('.rc-share');if(navigator.canShare&&navigator.canShare({files:[file]})){sh.hidden=false;sh.onclick=()=>navigator.share({files:[file],title:'해령시 안개관리공단 · 사건 파일 34-0333'}).catch(()=>{})}
   o.querySelector('.rc-save').href=URL.createObjectURL(b)},'image/png');
  o.querySelector('.rc-save').focus()}
(HR._mods=HR._mods||{}).card={open:cardOpen,draw:cardDraw};
})();
