# -*- coding: utf-8 -*-
# סבב ג: (1) רשימות צורות - בלי עוגן, מול כל חלון העמודים pg-1..pg+2;
# (2) כרטיס ציון לכל 104: אחוז משפטי rule מילוליים + נוכחות הנושא בעמוד.
import re, json, subprocess, difflib
A=open('srcs/netiv_or_haganuz_v2.txt',encoding='utf-8').read()
B=open('srcs/netiv_or_haganuz_doc.txt',encoding='utf-8').read()
sq=lambda t: re.sub(r'[^א-ת0-9]','',re.sub(r'[֑-ׇ]','',t))
WA=sq(re.sub(r'===== עמ׳ \d+ =====','',A)); WB=sq(B)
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
    b=min(bs) if bs else len(B)
    return B[a:b]
ABBR={'מן':'ממון נכנס','מנ':'ממון נכנס','כנ':'כבוד נכנס','כי':'כבוד יוצא','נר':'נשוא ראש','בה':'בר הלחי',
'סנ':'סף נכנס','סי':'סף יוצא','שר':'שפל ראש','מי':'ממון יוצא','חב':'חיבור','נלחם':'סריס נלחם','נערה':'בר הלחי',
'קהלא':'קהלה','ארום':'אדום','סהר':'סוהר','חבור':'חיבור'}
FULL=['ממון נכנס','ממון יוצא','כבוד נכנס','כבוד יוצא','נשוא ראש','שפל ראש','בר הלחי','סף נכנס','סף יוצא','סריס נלחם','חיבור','לבן','קהלה','אדום','סוהר','דרך']
def figset(txt):
    t=re.sub(r'[֑-ׇ]','',txt); t=re.sub(r'[A-Za-z]',' ',t)
    got=set()
    for f in FULL:
        if re.search(f.replace(' ','\\s*'),t): got.add(f)
    for m in re.finditer(r'([א-ת])["״]([א-ת])(?![א-ת])', t):
        k=m.group(1)+m.group(2)
        if k in ABBR: got.add(ABBR[k])
    for w,f in ABBR.items():
        if len(w)>2 and re.search(r'(?<![א-ת])'+w+r'(?![א-ת])',t): got.add(f)
    return got
out=subprocess.run(['node','-e','''
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('goralot_v24.html','utf8'),{runScripts:'dangerously',url:'https://x.local/'});
setTimeout(()=>{console.log(dom.window.eval('JSON.stringify(MISHPAT_RULINGS)'));process.exit(0);},3000);
'''],capture_output=True,text=True).stdout.strip().splitlines()[-1]
R=json.loads(out)
rep=open('rulings_scorecard.txt','w',encoding='utf-8')
listOK=listPart=listBad=0
rows=[]
for i,r in enumerate(R):
    pg=int(r['pg'])
    segA=pageA(pg); segB=pageB(pg)
    both=figset(segA)|figset(segB)
    for L in r.get('lists') or []:
        figs=set(L.get('figs') or [])
        if not figs: continue
        miss=figs-both
        if not miss: listOK+=1
        elif len(miss)<=1: listPart+=1; rep.write('[רשימה-חסר1] #%d %s עמ׳ %d: חסר %s\n'%(i,r['topic'],pg,sorted(miss)))
        else: listBad+=1; rep.write('[רשימה-פער] #%d %s עמ׳ %d: חסרים %s\n'%(i,r['topic'],pg,sorted(miss)))
    # כרטיס ציון ללשון rule
    sents=[x for x in re.split(r'[,.:;]',str(r.get('rule') or '')) if len(sq(x))>10]
    if sents:
        hit=0
        for x in sents:
            s2=sq(x)
            if s2 in WA or s2 in WB: hit+=1; continue
            best=0
            for W in (WA,WB):
                p=W.find(s2[:12]); g=0
                while p>=0 and best<0.95 and g<40:
                    g+=1
                    rr=difflib.SequenceMatcher(None,s2,W[p:p+int(len(s2)*1.15)]).ratio()
                    if rr>best: best=rr
                    p=W.find(s2[:12],p+1)
            if best>=0.88: hit+=1
        rows.append((hit/len(sents), i, r['topic'], pg, len(sents)))
rows.sort()
rep.write('\n===== כרטיס ציון מילוליות rule (הגרועים תחילה) =====\n')
for sc,i,t,pg,n in rows: rep.write('%.0f%% #%d %s עמ׳ %d (%d משפטים)\n'%(sc*100,i,t,pg,n))
rep.close()
print('רשימות: תואמות=%d חסר-אחד=%d פער=%d'%(listOK,listPart,listBad))
import statistics
print('מילוליות rule: חציון %.0f%%, מתחת ל-50%%: %d מתוך %d'%(100*statistics.median([r[0] for r in rows]), sum(1 for r in rows if r[0]<0.5), len(rows)))
print('עשרת הגרועים:')
for sc,i,t,pg,n in rows[:10]: print('  %.0f%% #%d %s עמ׳ %d'%(sc*100,i,t,pg))
