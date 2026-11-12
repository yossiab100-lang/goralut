# -*- coding: utf-8 -*-
# מיפוי עמודי 104 הפסקים אל הפגינציה האמיתית (v2): עוגן ראשי - כותרת הנושא
# בגוף הספר (לא בתוכן העניינים, עמ' 1-30 ו-195-205); עוגן משני - מילות
# תוכן ייחודיות של ה-rule. פלט: לוח ישן->חדש עם הראיה, בלי להחיל עדיין.
import re, json, subprocess
A=open('srcs/netiv_or_haganuz_v2.txt',encoding='utf-8').read()
pages={}
for m in re.finditer(r'===== עמ׳ (\d+) =====', A):
    pages[int(m.group(1))]=m.end()
ordered=sorted(pages)
def pgtext(n):
    i=pages[n]; nn=[x for x in ordered if x>n]
    j=pages[nn[0]]-20 if nn else len(A)
    return A[i:j]
def canon(t):
    t=re.sub(r'[֑-ׇ]','',str(t))
    t=re.sub(r'[^א-ת0-9 ]',' ',t)
    return re.sub(r'\s+',' ',t)
out=subprocess.run(['node','-e','''
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('goralot_v24.html','utf8'),{runScripts:'dangerously',url:'https://x.local/'});
setTimeout(()=>{console.log(dom.window.eval('JSON.stringify(MISHPAT_RULINGS)'));process.exit(0);},3000);
'''],capture_output=True,text=True).stdout.strip().splitlines()[-1]
R=json.loads(out)
CA=canon(A)
# אינדקס עמוד לפי מיקום קנוני: נבנה מפת עמודים על הטקסט הקנוני
Apos=[]
for n in ordered: Apos.append((canon(A[:pages[n]]).__len__(), n))
def pg_at(cpos):
    pg=None
    for cp,n in Apos:
        if cp<=cpos: pg=n
        else: break
    return pg
rep=open('remap315.txt','w',encoding='utf-8')
remap={}; amb=[]
for i,r in enumerate(R):
    old=int(r['pg']); topic=canon(r['topic'])
    if 'כדורי' in r['topic'] or old in (515,520,527): continue  # מאומתים בקונקורדנציה
    cands=[]
    # עוגן א: כותרת הנושא בגוף (מדלגים על טווחי תוכן-עניינים)
    for m in re.finditer(re.escape(topic), CA):
        pg=pg_at(m.start())
        if pg and not (pg<=32 or 195<=pg<=205): cands.append(pg)
    ev='כותרת'
    if not cands:
        # עוגן ב: צירוף 8 מילות התוכן הראשונות של rule
        ws=[w for w in canon(r.get('rule') or '').split() if len(w)>=4][:8]
        if len(ws)>=4:
            best=(0,None)
            for n in ordered:
                if n<300: continue
                t=canon(pgtext(n))
                c=sum(1 for w in ws if w in t)
                if c>best[0]: best=(c,n)
            if best[0]>=max(3,len(ws)//2): cands=[best[1]]; ev='תוכן(%d/%d)'%(best[0],len(ws))
    if not cands:
        amb.append((i,r['topic'],old)); rep.write('[ללא-עוגן] #%d %s עמ׳ %d\n'%(i,r['topic'],old)); continue
    # בוחרים את המועמד הקרוב ל-old
    new=min(set(cands), key=lambda p: abs(p-old))
    if new!=old:
        remap[i]=(old,new,ev)
        rep.write('[תיקון] #%d %s: %d -> %d (%s)\n'%(i,r['topic'],old,new,ev))
    else:
        rep.write('[תקין] #%d %s עמ׳ %d\n'%(i,r['topic'],old))
rep.write('\nסהכ תיקונים: %d | ללא עוגן: %d\n'%(len(remap),len(amb)))
rep.close()
import collections
diffs=collections.Counter(n-o for _,(o,n,_) in remap.items())
print('תיקונים:',len(remap),'| ללא עוגן:',len(amb))
print('התפלגות הסחף (חדש-ישן):',dict(sorted(diffs.items())))
