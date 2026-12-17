#!/usr/bin/env node
/* 해령 누리집 자동 시험 실행기
   node tests/run.js            전부
   node tests/run.js --quick    오래 걸리는 페이지 전체 점검 · 접근성 검사 빼고
   node tests/run.js 04 card    이름에 04나 card가 들어간 시험만
   BROWSER=firefox node tests/run.js --quick   파이어폭스로 (webkit = 사파리 계열) */
const {spawnSync}=require('child_process'),fs=require('fs'),path=require('path');
const args=process.argv.slice(2),quick=args.includes('--quick'),pick=args.filter(a=>!a.startsWith('--'));
let files=fs.readdirSync(__dirname).filter(f=>f.endsWith('.test.js')).sort();
if(quick)files=files.filter(f=>!/page-sweep|contrast/.test(f));
/* 크롬 전용 설정(소리 자동 재생)을 쓰는 시험은 다른 브라우저에서 뺌 */
const BR=process.env.BROWSER||'chromium';if(BR!=='chromium')files=files.filter(f=>!/sound-beds/.test(f));if(BR!=='chromium')console.log('브라우저: '+BR);
if(pick.length)files=files.filter(f=>pick.some(k=>f.includes(k)));
const res=[];const t0=Date.now();
for(const f of files){const s=Date.now();process.stdout.write(`▶ ${f} … `);
 const r=spawnSync(process.execPath,[path.join(__dirname,f)],{encoding:'utf8',timeout:(f.includes('sweep')?900:240)*1000,cwd:__dirname});
 const out=(r.stdout||'')+(r.stderr||'');const ok=r.status===0&&/(^|\n)PASS\s*$/.test((r.stdout||'').trim()+'\n')||(r.status===0&&(r.stdout||'').includes('PASS'));
 const sec=((Date.now()-s)/1000).toFixed(0);console.log(ok?`통과 (${sec}초)`:`실패 (${sec}초)`);if(!ok)console.log(out.split('\n').filter(l=>l.trim()).slice(-12).map(l=>'   '+l).join('\n'));res.push([f,ok])}
const bad=res.filter(r=>!r[1]);console.log(`\n${res.length-bad.length} / ${res.length} 통과 · ${((Date.now()-t0)/60000).toFixed(1)}분`);if(bad.length){console.log('실패: '+bad.map(r=>r[0]).join(', '));process.exit(1)}
