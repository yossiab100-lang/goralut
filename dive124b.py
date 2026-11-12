# -*- coding: utf-8 -*-
# סבב ב: סיווג על הציטוט המלא (לא שורת הדוח הקטומה). חילוץ זהה ל-cite_audit,
# ואז חיפוש מלוא-הארכיון רק למי שלא אומת. סף הצבעה על עמוד-אחר/ספר-אחר: 0.78
# על הציטוט המלא + אורך מינימלי 60 תווים, כדי לא ליפול על צירופים גנריים.
import re, difflib, json
from collections import Counter
exec(open('cite_audit.py').read().split("html = open")[0])
html=open('/home/claude/goralot_v24.html',encoding='utf-8').read()
cands=[]
for m in re.finditer(r'"([֐-׿][^"]{30,300})"', html):
    q=m.group(1)
    plain=re.sub(r'<[^>]+>','',q)
    heb=sum(1 for c in plain if '֐'<=c<='׿')/max(1,len(plain.replace(' ','')))
    if heb<0.65: continue
    ctx=html[max(0,m.start()-170):m.end()+170]
    pm=re.search(r"עמ[׳'] ?(\d{1,3})", ctx)
    for pat,path,marked,nm in ROUTES:
        if re.search(pat,ctx):
            cands.append((nm,path,marked,int(pm.group(1)) if pm and marked else None,q)); break
seen=set(); uniq=[]
for row in cands:
    h=norm(row[4])[:50]
    if h in seen: continue
    seen.add(h); uniq.append(row)
# אילו לא אומתו בדוח? נזהה לפי אותו מפתח
bad_keys=set()
for l in open('cite_audit_report.txt',encoding='utf-8'):
    if l.startswith('[נכשל]') or l.startswith('[חשוד]'):
        q70=l.strip().split('| ',1)[-1]
        bad_keys.add(norm(q70)[:50])
work=[r for r in uniq if norm(r[4])[:50] in bad_keys or any(norm(r[4])[:50].startswith(k[:40]) for k in () )]
print('מלאים לבדיקה:', len(work), 'מתוך', len(uniq))
out=open('dive124_report2.txt','w',encoding='utf-8')
cls=Counter(); fixes=[]; unfound=[]
for li,(nm,path,marked,pg,q) in enumerate(work):
    qn=norm(re.sub(r'<[^>]+>','',q))
    best=(0.0,None,None)
    for pat2,path2,marked2,nm2 in ROUTES:
        for p,txt in CORPUS[path2].items():
            c=tok_cont(qn,TOKS[path2][p])
            if c<0.5: continue
            r=window_sim(qn,txt)
            sc=max(r,c)
            if sc>best[0]: best=(sc,nm2,p)
    sc,b2,p2=best
    if sc>=0.78 and len(qn)>=60:
        if b2==nm and p2 is not None and str(p2)!=str(pg):
            cat='עמוד-אחר'; fixes.append((nm,pg,p2,'%.2f'%sc,q[:90]))
        elif b2!=nm:
            cat='ספר-אחר'; fixes.append((nm,pg,b2+':'+str(p2),'%.2f'%sc,q[:90]))
        else: cat='נמצא-בעמודו (החמצת סף)'
    elif sc>=0.55: cat='רעש-OCR (%.2f)'%sc
    else: cat='לא-נמצא'; unfound.append((nm,pg,q[:110]))
    cls[cat.split(' ')[0]]+=1
    out.write('[%s] %s עמ׳ %s (%.2f ב%s:%s) | %s\n'%(cat,nm,pg,sc,b2,p2,q[:80]))
    if (li+1)%25==0: print('...%d/%d'%(li+1,len(work)),flush=True)
out.write('\n===== התפלגות =====\n'+json.dumps(cls,ensure_ascii=False,indent=1))
out.write('\n\n===== הצעות תיקון (ציטוט מלא, סף 0.78) =====\n')
for f in fixes: out.write(' | '.join(map(str,f))+'\n')
out.write('\n===== לא-נמצא כלל (לבדיקה ידנית) =====\n')
for u in unfound: out.write(' | '.join(map(str,u))+'\n')
out.close()
print('התפלגות:',dict(cls)); print('תיקונים מוצעים:',len(fixes),'| לא נמצאו:',len(unfound))
