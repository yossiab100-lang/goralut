# -*- coding: utf-8 -*-
# אימות גורל-גורל: כל רשומת תשובה בגורלות החולי והצד מול עמודי אור הגנוז.
# התאמה ברמת משפט (כמו t313): אות-באות אחרי ניכוי ניקוד/פיסוק/רווחים.
import re, json, subprocess
book=open('srcs/netiv_or_haganuz_v2.txt',encoding='utf-8').read()
def pages(a,b):
    out=''
    for n in range(a,b+1):
        i=book.find('===== עמ׳ %d =====' % n)
        if i<0: continue
        j=book.find('===== עמ׳', i+10)
        out+=book[i:j]
    return out
sq=lambda t: re.sub(r'[^א-ת0-9]','',re.sub(r'[֑-ׇ]','',t))
out=subprocess.run(['node','-e','''
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('goralot_v24.html','utf8'),{runScripts:'dangerously',url:'https://x.local/'});
setTimeout(()=>{const w=dom.window;
 console.log(JSON.stringify({M:w.eval('(function(){var o={};Object.keys(MED_LOTS).forEach(function(k){o[k]=MED_LOTS[k];});return o;})()'),
   S:w.eval('(function(){var o={};Object.keys(SIDE_LOTS).forEach(function(k){o[k]=SIDE_LOTS[k];});return o;})()')}));
 process.exit(0);},3000);
'''],capture_output=True,text=True).stdout.strip().splitlines()[-1]
D=json.loads(out)
rep=open('lot_audit_report.txt','w',encoding='utf-8')
tot=ok=0; bad=[]
def rng(pg):
    m=re.findall(r'\d+', str(pg))
    if not m: return None
    a=int(m[0]); b=int(m[-1])
    return (min(a,b)-1, max(a,b)+1)  # שוליים של עמוד
for k,L in D['M'].items():
    r=rng(L.get('pg'))
    if not r: rep.write('?? %s בלי עמוד\n'%k); continue
    seg=sq(pages(*r))
    for idx,a in enumerate(L.get('ans') or []):
        # רשומה = אות-סדר + לשון; בודקים משפט-משפט
        sents=[x for x in re.split(r'[,.:;]',re.sub(r'^[א-ת]["״]?\.? ?','',a)) if len(sq(x))>10]
        tot+=1
        miss=[x.strip()[:45] for x in sents if sq(x) not in seg]
        if not miss: ok+=1
        else: bad.append((k,idx+1,miss[:2])); rep.write('[חריג] %s #%d: %s\n'%(k,idx+1,' | '.join(miss[:3])))
for k,L in D['S'].items():
    r=rng(L.get('pg'))
    seg=sq(pages(*r)) if r else ''
    for fld in ('rule','note','need'):
        t=L.get(fld) or ''
        sents=[x for x in re.split(r'[,.:;()]',t) if len(sq(x))>12]
        for x in sents:
            tot+=1
            # שדות אלו מנוסחים חלקית בלשון המערכת - מדווחים בלי להכשיל
            if sq(x) in seg: ok+=1
            else: rep.write('[לבדיקה] %s/%s: %s\n'%(k,fld,x.strip()[:60]))
rep.close()
print('רשומות/משפטים שנבדקו:',tot,'| תואמים אות-באות:',ok)
print('חריגי לוחות החולי:',len(bad))
for b in bad[:12]: print('  ',b[0],'#',b[1],'|',b[2][0][:40] if b[2] else '')
