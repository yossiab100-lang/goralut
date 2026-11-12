# -*- coding: utf-8 -*-
# סיווג החריגים: האם המשפט קיים בעמוד רחוק יותר (טווח עמודים), קיים
# בשינוי אותיות קל (סטיית נוסח/OCR), או איננו.
import re, json, subprocess, difflib
book=open('srcs/netiv_or_haganuz_v2.txt',encoding='utf-8').read()
sq=lambda t: re.sub(r'[^א-ת0-9]','',re.sub(r'[֑-ׇ]','',t))
BOOKSQ=sq(book)
# מיפוי מיקום->עמוד
marks=[(m.end(), int(m.group(1))) for m in re.finditer(r'===== עמ׳ (\d+) =====', book)]
def pos2pg(p_raw): 
    pg=None
    for mp,mv in marks:
        if mp<=p_raw: pg=mv
        else: break
    return pg
# מפה מצטברת: אינדקס sq -> אינדקס גולמי
rawmap=[]
ci=0
for i,ch in enumerate(book):
    c2=sq(ch)
    if c2: rawmap.append(i)
out=subprocess.run(['node','-e','''
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('goralot_v24.html','utf8'),{runScripts:'dangerously',url:'https://x.local/'});
setTimeout(()=>{const w=dom.window;
 console.log(JSON.stringify(w.eval('(function(){var o={};Object.keys(MED_LOTS).forEach(function(k){o[k]={pg:MED_LOTS[k].pg, ans:MED_LOTS[k].ans};});return o;})()')));
 process.exit(0);},3000);
'''],capture_output=True,text=True).stdout.strip().splitlines()[-1]
D=json.loads(out)
rep=open('lot_audit_class.txt','w',encoding='utf-8')
cls={'עמוד-מחוץ-לטווח':0,'שינוי-קל':0,'לא-נמצא':0}
for k,L in D.items():
    for idx,a in enumerate(L['ans'] or []):
        sents=[x for x in re.split(r'[,.:;]',re.sub(r'^[א-ת]["״]?\.? ?','',a)) if len(sq(x))>10]
        for x in sents:
            s2=sq(x)
            j=BOOKSQ.find(s2)
            if j>=0:
                continue  # נמצא איפשהו - נבדק בשלב א רק בטווח; כאן מוודאים עמוד
            # חיפוש מטושטש בכל הספר
            best=(0,None)
            step=max(20,len(s2)//3)
            for off in range(0,len(BOOKSQ)-len(s2),step):
                r=difflib.SequenceMatcher(None,s2,BOOKSQ[off:off+int(len(s2)*1.2)]).ratio()
                if r>best[0]: best=(r,off)
            r,off=best
            if r>=0.86:
                # ליטוש מקומי
                for o2 in range(max(0,off-step),off+step,4):
                    r2=difflib.SequenceMatcher(None,s2,BOOKSQ[o2:o2+int(len(s2)*1.15)]).ratio()
                    if r2>r: r,off=r2,o2
                pg=pos2pg(rawmap[min(off,len(rawmap)-1)])
                seg=BOOKSQ[off:off+len(s2)+10]
                cat='שינוי-קל'; cls[cat]+=1
                rep.write('[%s] %s #%d (ספר עמ׳ %s, דמיון %.2f)\n  מערכת: %s\n  ספר:   %s\n'%(cat,k,idx+1,pg,r,s2[:70],seg[:70]))
            else:
                cls['לא-נמצא']+=1
                rep.write('[לא-נמצא] %s #%d (מירב %.2f): %s\n'%(k,idx+1,r,s2[:70]))
    # בדיקת עמוד לכל מה שנמצא-איפשהו (שלב א כבר אישר טווח; כאן השלמה)
for k,L in D.items():
    for idx,a in enumerate(L['ans'] or []):
        s2=sq(a)[:60]
        j=BOOKSQ.find(s2)
        if j>=0:
            pg=pos2pg(rawmap[j])
            m=re.findall(r'\d+', str(L['pg']))
            if m and not (int(m[0])-1<=pg<=int(m[-1])+1):
                cls['עמוד-מחוץ-לטווח']+=1
                rep.write('[עמוד] %s #%d: מוצהר %s, בפועל עמ׳ %d\n'%(k,idx+1,L['pg'],pg))
rep.close()
print(json.dumps(cls,ensure_ascii=False))
