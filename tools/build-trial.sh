#!/bin/bash
# 체험판 만들기: 본편 사이트를 복사하고 모든 페이지에 체험판 스위치를 넣는다.
# 사용법: build-trial.sh <본편 폴더> <체험판 폴더> <"본편 하러 가기" 주소>
set -e
SRC="$1"; DST="$2"; FULL="$3"
rm -rf "$DST"; mkdir -p "$DST"
cp -r "$SRC"/*.html "$SRC"/assets "$DST"/
[ -f "$SRC/thumb.jpg" ] && cp "$SRC/thumb.jpg" "$DST"/ || true
for f in "$DST"/*.html; do
  python3 - "$f" "$FULL" <<'PY'
import sys;p,full=sys.argv[1],sys.argv[2];s=open(p).read()
tag='<script>window.HR_TRIAL=1;window.HR_FULL=%r;</script><style>#admBtn{display:none!important}</style>\n'%full
assert '<script src="assets/data.js"></script>' in s, p
s=s.replace('<script src="assets/data.js"></script>',tag+'<script src="assets/data.js"></script>',1)
s=s.replace('| 해령시 안개관리공단</title>','| 해령시 안개관리공단 · 체험판</title>',1)
open(p,'w').write(s)
PY
done
echo "built $DST"
