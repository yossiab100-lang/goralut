# -*- coding: utf-8 -*-
# צלילה ל-124 הכשלים ו-58 החשודים: סיווג כל אחד -
#   עמוד-אחר: הציטוט נמצא חזק בעמוד אחר באותו ספר -> תיקון הפניה אפשרי
#   רעש-OCR: בעמוד המצוטט יש התאמת מילים חלקית אבל רצף שבור -> הסריקה אשמה
#   ספר-אחר: נמצא חזק בספר אחר -> תיקון שיוך
#   לא-נמצא: לא נמצא בשום מקום -> חשד לסטייה אמיתית, לבדיקה ידנית
import re, difflib, json, os
from collections import Counter, defaultdict
exec(open('cite_audit.py').read().split("html = open")[0])  # ROUTES/norm/load/window_sim/tok_cont + CORPUS/TOKS
rows=[l for l in open('cite_audit_report.txt',encoding='utf-8') if l.startswith('[נכשל]') or l.startswith('[חשוד]')]
print('לבדיקה:', len(rows))
out=open('dive124_report.txt','w',encoding='utf-8')
cls=Counter(); fixes=[]
for li,l in enumerate(rows):
    m=re.match(r'\[(נכשל|חשוד)\] (\S+(?: \S+)*?) עמ׳ (\S+) -> \S+ seq=([\d.]+) tok=([\d.]+) \| (.*)', l.strip())
    if not m:
        out.write('?? '+l); continue
    v, nm, pg, r0, c0, q70 = m.groups()
    qn = norm(q70)
    best=(0.0,None,None,None)  # score, book, page, kind
    for pat,path,marked,nm2 in ROUTES:
        pages=CORPUS[path]
        for p,txt in pages.items():
            c=tok_cont(qn, TOKS[path][p])
            if c<0.5: continue
            r=window_sim(qn, txt)
            sc=max(r,c)
            if sc>best[0]: best=(sc,nm2,p,('אותו-ספר' if nm2==nm else 'ספר-אחר'))
    sc,b2,p2,kind=best
    if sc>=0.72:
        if b2==nm and str(p2)!=str(pg) and p2 is not None:
            cat='עמוד-אחר'; fixes.append((nm,pg,p2,q70))
        elif b2!=nm:
            cat='ספר-אחר ('+b2+' עמ׳ '+str(p2)+')'
        else:
            cat='נמצא-באותו-עמוד (סף)'  # window_sim בדוח המקורי החמיץ
    elif sc>=0.55:
        cat='רעש-OCR (התאמה חלקית '+('%.2f'%sc)+' ב'+str(b2)+' '+str(p2)+')'
    else:
        cat='לא-נמצא'
    cls[cat.split(' ')[0]]+=1
    out.write('[%s->%s] %s עמ׳ %s | %s\n' % (v,cat,nm,pg,q70))
    if (li+1)%25==0: print('...%d/%d'%(li+1,len(rows)),flush=True)
out.write('\n===== התפלגות =====\n'+json.dumps(cls,ensure_ascii=False,indent=1))
out.write('\n===== הצעות תיקון עמוד (%d) =====\n'%len(fixes))
for nm,pg,p2,q in fixes: out.write('%s: עמ׳ %s -> עמ׳ %s | %s\n'%(nm,pg,p2,q))
out.close()
print('התפלגות:', dict(cls))
print('הצעות תיקון עמוד:', len(fixes))
