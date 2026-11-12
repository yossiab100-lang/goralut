# -*- coding: utf-8 -*-
# אימות רשימות הצורות של 104 פסקי ספר המשפט מול שני העדים.
# הספר נוקב בצורות בר"ת (מ"ן, כ"נ...) או בשם מלא; המפתח נגזר מרשומה 0
# שאומתה ידנית, ונבדק עקבית על כולן.
import re, json, subprocess
A=open('srcs/netiv_or_haganuz_v2.txt',encoding='utf-8').read()
B=open('srcs/netiv_or_haganuz_doc.txt',encoding='utf-8').read()
def pagetext(doc, pg, span=2):
    out=''
    if doc=='A':
        for n in range(pg-1,pg+span+1):
            i=A.find('===== עמ׳ %d =====' % n)
            if i<0: continue
            j=A.find('===== עמ׳', i+10); out+=A[i:j]
    else:
        # בעד השני מסמני העמוד הם 'אור הגנוז A N A'
        for n in range(pg-1,pg+span+1):
            m=re.search(r'אור הגנוז .?\s*%d\s*.?\s*[ƞ]?' % n, B)
            if not m: continue
            m2=re.search(r'אור הגנוז .?\s*%d\s' % (n+1), B[m.end():])
            out+=B[m.end(): m.end()+(m2.start() if m2 else 2600)]
    return out
ABBR={'מן':'ממון נכנס','מנ':'ממון נכנס','כנ':'כבוד נכנס','כי':'כבוד יוצא','נר':'נשוא ראש',
'בה':'בר הלחי','סנ':'סף נכנס','סי':'סף יוצא','שר':'שפל ראש','מי':'ממון יוצא','חב':'חיבור',
'סנלחם':'סריס נלחם','נלחם':'סריס נלחם','לבן':'לבן','קהלה':'קהלה','קהלא':'קהלה','אדום':'אדום','ארום':'אדום',
'סוהר':'סוהר','סהר':'סוהר','דרך':'דרך','נערה':'בר הלחי','חבור':'חיבור','חיבור':'חיבור'}
FULL=['ממון נכנס','ממון יוצא','כבוד נכנס','כבוד יוצא','נשוא ראש','שפל ראש','בר הלחי','סף נכנס','סף יוצא','סריס נלחם','חיבור','לבן','קהלה','אדום','סוהר','דרך']
def extract_figs(txt):
    t=re.sub(r'[֑-ׇ]','',txt)
    t=re.sub(r'[A-Za-z]',' ',t)
    found=[]
    # שמות מלאים
    for f in FULL:
        for m in re.finditer(f.replace(' ','\\s*'), t): found.append((m.start(),f))
    # ר"ת עם גרשיים: X"Y
    for m in re.finditer(r'([א-ת])["״]([א-ת])(?![א-ת])', t):
        k=m.group(1)+m.group(2)
        if k in ABBR: found.append((m.start(),ABBR[k]))
    # מילים בודדות
    for w in ['לבן','קהלה','קהלא','אדום','ארום','סוהר','סהר','דרך','נערה','נלחם']:
        for m in re.finditer(r'(?<![א-ת])'+w+r'(?![א-ת])', t):
            found.append((m.start(),ABBR.get(w,w)))
    return found
out=subprocess.run(['node','-e','''
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('goralot_v24.html','utf8'),{runScripts:'dangerously',url:'https://x.local/'});
setTimeout(()=>{console.log(dom.window.eval('JSON.stringify(MISHPAT_RULINGS)'));process.exit(0);},3000);
'''],capture_output=True,text=True).stdout.strip().splitlines()[-1]
R=json.loads(out)
rep=open('rulings_figs_audit.txt','w',encoding='utf-8')
okN=mismatch=noanchor=0
for i,r in enumerate(R):
    pg=r.get('pg')
    if not pg: continue
    segA=pagetext('A',int(pg)); segB=pagetext('B',int(pg))
    for L in r.get('lists') or []:
        q=L.get('q') or ''; figs=set(L.get('figs') or [])
        if not figs: continue
        placed=False
        for seg in (segA,segB):
            sq_=re.sub(r'\s+',' ',seg)
            k=sq_.find(q[:12])
            if k<0: continue
            win=sq_[k:k+420]
            got=set(f for _,f in extract_figs(win))
            inter=len(got&figs)
            if figs<=got or inter>=len(figs)-0: placed=True; break
            if inter>=max(2,len(figs)-1): placed=True; break  # סובלנות לצורה אחת שה-OCR בלע
        if placed: okN+=1
        elif k<0 and sq_.find(q[:12])<0:
            noanchor+=1; rep.write('[בלי-עוגן] #%d %s | %s | %s\n'%(i,r.get('topic',''),q[:30],sorted(figs)))
        else:
            mismatch+=1; rep.write('[פער] #%d %s עמ׳ %s | %s | מערכת: %s\n'%(i,r.get('topic',''),pg,q[:30],sorted(figs)))
rep.close()
print('רשימות תואמות:',okN,'| פערים:',mismatch,'| בלי עוגן בעמוד:',noanchor)
