#!/usr/bin/env node
/* 새 버전 번호를 모든 페이지 · 게임 파일 주소 · version.json에 찍습니다.
   node tools/stamp.js 2.42 [사이트 폴더]
   페이지는 열릴 때마다 version.json을 캐시 없이 확인하고, 자기 번호가 다르면 최신으로 다시 불러옵니다. */
const fs=require('fs'),path=require('path');const V=process.argv[2];const D=path.resolve(process.argv[3]||path.join(__dirname,'..'));
if(!/^\d+\.\d+$/.test(V||'')){console.error('사용법: node tools/stamp.js 2.42 [폴더]');process.exit(1)}
const GUARD=`<script>/* 예전 버전이 캐시에 남아 있으면 최신으로 다시 불러옴 */(function(){var V='${V}';if(location.protocol==='file:')return;try{fetch('version.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(!j||j.v===V)return;var u=new URL(location.href);if(u.searchParams.get('_v')===j.v)return;u.searchParams.set('_v',j.v);location.replace(u.href)}).catch(function(){})}catch(e){}})()</script>`;
const META='<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate"><meta http-equiv="Pragma" content="no-cache"><meta http-equiv="Expires" content="0">';
let n=0;for(const f of fs.readdirSync(D).filter(f=>f.endsWith('.html'))){const p=path.join(D,f);let s=fs.readFileSync(p,'utf8');
 s=s.replace(/assets\/(site\.css|case\.js|common\.js|data\.js)(\?v=[0-9.]+)?"/g,`assets/$1?v=${V}"`);
 s=s.replace(/<meta http-equiv="Cache-Control"[^>]*><meta http-equiv="Pragma"[^>]*><meta http-equiv="Expires"[^>]*>\n?/,'');
 s=s.replace(/<script>\/\* 예전 버전이 캐시에 남아 있으면[\s\S]*?<\/script>\n?/,'');
 s=s.replace(/<title>/,META+'\n'+GUARD+'\n<title>');fs.writeFileSync(p,s);n++}
const cj=path.join(D,'assets/case.js');let c=fs.readFileSync(cj,'utf8');c=c.replace(/'assets\/case-'\+n\+'\.js(\?v=[0-9.]+)?'/,`'assets/case-'+n+'.js?v=${V}'`);fs.writeFileSync(cj,c);
fs.writeFileSync(path.join(D,'version.json'),JSON.stringify({v:V})+'\n');console.log(`버전 ${V} · 페이지 ${n}개 · ${D}`);
