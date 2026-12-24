/* 해령 누리집 자동 시험 공용 도구 — 저장소 위치를 기준으로 사이트를 엽니다 */
const path=require('path'),fs=require('fs'),{pathToFileURL}=require('url');
const ROOT=path.resolve(__dirname,'..');
const B=pathToFileURL(ROOT).href+'/';
const OUT=path.join(__dirname,'out');fs.mkdirSync(OUT,{recursive:true});
/* expect(R,errs) → [[통과 여부, 설명], ...]  페이지 오류가 하나라도 있으면 실패 */
function finish(R,errs,expect){const fails=[];for(const [ok,label] of expect(R,errs||[]))if(!ok)fails.push(label);
 if(errs&&errs.length)fails.push('페이지 오류: '+errs.slice(0,3).join(' | '));
 if(fails.length){console.log('FAIL\n - '+fails.join('\n - '));console.log('  결과: '+JSON.stringify(R).slice(0,1200));process.exitCode=1}else console.log('PASS')}
const AXE=()=>fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
/* 찾기 단서 k: 그 단서의 페이지로 가서(저쪽이면 미러 켬) 필요한 행동(문서 열람 · 민원 접수)을 한 뒤 정답 문장을 눌러 기록. tick=true면 가짜 시계 */
async function findClue(p,B,k,tick){const w=ms=>tick?p.clock.runFor(ms):p.waitForTimeout(ms);
 const f=await p.evaluate(k=>HR.CASE_FIND&&HR.CASE_FIND[k],k);if(!f)return false;
 await p.evaluate(m=>{if(m)sessionStorage.setItem('hr-mirror','1');else sessionStorage.removeItem('hr-mirror')},!!f.m);
 /* 사람처럼 잠깐 쉬었다가 넘어감 (방금 한 저장이 반영되도록) */await w(500);await p.goto('about:blank');await p.goto(B+(f.p==='*'?'index':f.p)+'.html'+(f.h?'#'+f.h:''));await w(1300);
 if(k===4){await p.evaluate(()=>{const b=[...document.querySelectorAll('[data-doc]')].find(x=>x.closest('tr,li,div').textContent.includes('유실물 관리 규정'));b&&b.click()});await w(700)}
 if(k===17){await p.selectOption('#cType','아는 사람이 조금 달라졌어요');await p.fill('#cPlace','등대');await p.fill('#cText','1991');await p.click('#cf button');await w(700)}
 /* 느린 컴퓨터에서는 답장 · 문서가 늦게 뜰 수 있어 최대 4초 기다림 */if(!tick)await p.locator('.clue-t:not(.clue-got)').first().waitFor({state:'attached',timeout:4000}).catch(()=>{});
 const n=await p.locator('.clue-t:not(.clue-got)').count();if(!n)return false;
 await p.locator('.clue-t:not(.clue-got)').first().evaluate(e=>e.click());await w(500);
 return p.evaluate(k=>JSON.parse(localStorage.getItem('hr-case')).solved.includes(k),k)}
/* 게임 설정 창(탭 콘솔): 항목이 든 탭을 열고 스위치(라벨)를 누름. on을 주면 그 상태가 되도록 */
async function cfgTab(p,sel){await p.evaluate(sel=>{const el=document.querySelector('.case-cfgd '+sel);const pane=el&&el.closest('.cc-pane');if(pane&&!pane.classList.contains('on'))document.querySelector('.case-cfgd .cc-tab[data-t="'+pane.dataset.p+'"]').click()},sel)}
async function cfgToggle(p,k,on){await cfgTab(p,`input[data-k="${k}"]`);const cur=await p.evaluate(k=>document.querySelector(`.case-cfgd input[data-k="${k}"]`).checked,k);if(on===undefined||cur!==on)await p.locator(`.case-cfgd label:has(input[data-k="${k}"])`).click()}
async function cfgClick(p,sel){await cfgTab(p,sel);await p.click('.case-cfgd '+sel)}
module.exports={ROOT,B,OUT,finish,AXE,findClue,cfgToggle,cfgClick,cfgTab};
