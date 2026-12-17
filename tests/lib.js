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
module.exports={ROOT,B,OUT,finish,AXE};
