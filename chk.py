# -*- coding: utf-8 -*-
# בדיקת תחביר לכל בלוקי הסקריפט (שחזור מינימלי 7.11)
import re, subprocess, sys, tempfile, os
s=open('/home/claude/goralot_v24.html',encoding='utf-8').read()
blocks=re.findall(r'<script>(.*?)</script>', s, re.S)
bad=0
for i,b in enumerate(blocks):
    with tempfile.NamedTemporaryFile('w',suffix='.js',delete=False,encoding='utf-8') as f:
        f.write(b); path=f.name
    r=subprocess.run(['node','--check',path],capture_output=True,text=True)
    os.unlink(path)
    if r.returncode!=0:
        bad+=1; print('בלוק %d: שגיאת תחביר'%i); print(r.stderr[:300])
print('בלוקים: %d, תקינים: %d, errors=%d'%(len(blocks),len(blocks)-bad,bad))
print('OK' if bad==0 else 'FAIL')
sys.exit(0 if bad==0 else 1)
