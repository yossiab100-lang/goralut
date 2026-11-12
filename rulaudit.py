# -*- coding: utf-8 -*-
import re, json, subprocess, difflib
A=open('srcs/netiv_or_haganuz_v2.txt',encoding='utf-8').read()
B=open('srcs/netiv_or_haganuz_doc.txt',encoding='utf-8').read()
sq=lambda t: re.sub(r'[^א-ת0-9]','',re.sub(r'[֑-ׇ]','',t))
WA=sq(re.sub(r'===== עמ׳ \d+ =====','',A)); WB=sq(B)
def near(s2):
    best=0
    for W in (WA,WB):
        p=W.find(s2[:14])
        g=0
        while p>=0 and best<0.95 and g<60:
            g+=1
            r=difflib.SequenceMatcher(None,s2,W[p:p+int(len(s2)*1.15)]).ratio()
            if r>best: best=r
            p=W.find(s2[:14],p+1)
    return best
out=subprocess.run(['node','-e','''
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('goralot_v24.html','utf8'),{runScripts:'dangerously',url:'https://x.local/'});
setTimeout(()=>{console.log(dom.window.eval('JSON.stringify(MISHPAT_RULINGS)'));process.exit(0);},3000);
'''],capture_output=True,text=True).stdout.strip().splitlines()[-1]
R=json.loads(out)
rep=open('rulings_audit.txt','w',encoding='utf-8')
tot=ok=0; bad=[]
def check(k,label,t):
    global tot,ok
    for x in re.split(r'[,.:;]',str(t or '')):
        s2=sq(x)
        if len(s2)<=10: continue
        tot+=1
        if s2 in WA or s2 in WB or near(s2)>=0.90: ok+=1
        else: bad.append((k,label,x.strip()[:50])); rep.write('[חריג] #%s %s: %s\n'%(k,label,x.strip()[:70]))
for i,r in enumerate(R):
    check(i,'look',r.get('look'))
    check(i,'rule',r.get('rule'))
    for L in r.get('lists') or []: check(i,'q',L.get('q'))
rep.write('\nסהכ: %d | תואם: %d | חריגים: %d\n'%(tot,ok,len(bad)))
rep.close()
print('משפטים:',tot,'| תואמים:',ok,'| חריגים:',len(bad))
from collections import Counter
print(Counter([b[1] for b in bad]))
for b in bad[:10]: print('  #%s %s | %s'%b)
