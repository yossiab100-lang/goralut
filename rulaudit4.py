# -*- coding: utf-8 -*-
# כרטיס ציון נכון: לכל פסק, כיסוי מילות התוכן של rule+look בחלון עמודו
# (שני העדים), אחרי פרישת ר"ת נפוצים. פסק שתוכנו אינו בעמודו - חריג אמת.
import re, json, subprocess
A=open('srcs/netiv_or_haganuz_v2.txt',encoding='utf-8').read()
B=open('srcs/netiv_or_haganuz_doc.txt',encoding='utf-8').read()
def canon(t):
    t=re.sub(r'[֑-ׇ]','',str(t))
    for a,b in [('וכ"ש','וכל שכן'),('כ"ש','כל שכן'),('אעפ"י','אף על פי'),('אח"כ','אחר כך'),
                ('ע"י','על ידי'),('א"כ','אם כן'),('ב"ה','בר הלחי'),('ס"נ','סף נכנס'),('ס"י','סף יוצא'),
                ('מ"נ','ממון נכנס'),('מ"ן','ממון נכנס'),('מ"י','ממון יוצא'),('כ"נ','כבוד נכנס'),('כ"י','כבוד יוצא'),
                ('נ"ר','נשוא ראש'),('ש"ר','שפל ראש')]:
        t=t.replace(a,b)
    t=re.sub(r'[^א-ת0-9 ]',' ',t)
    t=re.sub(r'\s+',' ',t)
    # נרמול סופיות זכר/נקבה קלות: הנשארות/הנשארים, בהן/בהם
    return t
def toks(t):
    return set(w for w in canon(t).split() if len(w)>=3)
def pageA(pg,span=2):
    out=''
    for n in range(pg-1,pg+span+1):
        i=A.find('===== עמ׳ %d =====' % n)
        if i<0: continue
        j=A.find('===== עמ׳', i+10); out+=A[i:j]
    return out
posB=[(m.start(), int(m.group(1))) for m in re.finditer(r'אור הגנוז [^\n]{0,4}?(\d{3})', B)]
def pageB(pg,span=2):
    xs=[p for p,v in posB if pg-1<=v<=pg+span]
    if not xs: return ''
    a=min(xs); bs=[p for p,v in posB if v>pg+span]
    return B[a:min(bs) if bs else len(B)]
out=subprocess.run(['node','-e','''
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('goralot_v24.html','utf8'),{runScripts:'dangerously',url:'https://x.local/'});
setTimeout(()=>{console.log(dom.window.eval('JSON.stringify(MISHPAT_RULINGS)'));process.exit(0);},3000);
'''],capture_output=True,text=True).stdout.strip().splitlines()[-1]
R=json.loads(out)
rows=[]
for i,r in enumerate(R):
    pg=int(r['pg'])
    W=toks(pageA(pg))|toks(pageB(pg))
    T=toks(str(r.get('rule') or '')+' '+str(r.get('look') or ''))
    # גם מילות ה-q של הרשימות
    for L in r.get('lists') or []: T|=toks(L.get('q') or '')
    if not T: continue
    # מתעלמים ממילות מבנה של המערכת
    T-={'מורה','מורות','ראה','תראה','הבית','בבית','צורה','הצורה','הצורות','אם','ואם','שאר','ושאר'}
    cov=len(T&W)/max(1,len(T))
    rows.append((cov,i,r['topic'],pg,len(T)))
rows.sort()
import statistics
print('חציון כיסוי:', '%.0f%%'%(100*statistics.median([r[0] for r in rows])))
low=[r for r in rows if r[0]<0.7]
print('מתחת ל-70%:', len(low),'מתוך',len(rows))
rep=open('rulings_scorecard2.txt','w',encoding='utf-8')
for cov,i,t,pg,n in rows: rep.write('%.0f%% #%d %s עמ׳ %d (%d מילות תוכן)\n'%(cov*100,i,t,pg,n))
rep.close()
for cov,i,t,pg,n in rows[:12]: print('  %.0f%% #%d %s עמ׳ %d'%(cov*100,i,t,pg))
