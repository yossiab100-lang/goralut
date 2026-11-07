# -*- coding: utf-8 -*-
# build_dist.py - שחזור 7.11 (המקורי אבד עם המכולה; נבנה מחדש על תבנית build_share.py):
# בונה goralot_v24_min.html - עותק ממוזער לשימוש היומיומי של בעל הבית.
# בלי ניטרול שרידים אישיים (זה תפקיד build_share.py), רק מיזעור + בדיקת טעינה קשיחה
# MIN_LOAD_OK הכוללת את רשם האודיטים runAllAudits285.
# שימוש: python3 build_dist.py
import re, subprocess, sys
SRC='/home/claude/goralot_v24.html'
OUT='/home/claude/goralot_v24_min.html'
s=open(SRC,encoding='utf-8').read()

m=re.search(r"var APP_BUILD_INFO=\{v:'(v\d+)', layer:(\d+), built:'([^']+)'\};", s)
assert m, 'APP_BUILD_INFO לא נמצא'
ver, layer, built = m.groups()

# ── מיזעור בלוק ה-JS היחיד שבסוף הקובץ ──
m2=re.search(r'(?s)^(.*?)(<script>)(.*)(</script>)\s*(</body>\s*</html>\s*)$', s)
assert m2, 'מבנה לא צפוי: script יחיד בסוף הקובץ'
head, so, js, sc, tail = m2.groups()
open('/tmp/claude-0/_dist_in.js','w',encoding='utf-8').write(js)
r=subprocess.run(['node','node_modules/.bin/terser','/tmp/claude-0/_dist_in.js',
   '--compress','defaults=false,dead_code=true,unused=false',
   '-o','/tmp/claude-0/_dist_out.js'],capture_output=True,text=True)
assert r.returncode==0, 'terser נכשל: '+r.stderr[:300]
jm=open('/tmp/claude-0/_dist_out.js',encoding='utf-8').read()
out=head+so+jm+sc+tail
open(OUT,'w',encoding='utf-8').write(out)
print('מקור %.2fMB -> ממוזער %.2fMB (שכבה %s)' % (len(s)/1e6, len(out)/1e6, layer))

# ── בדיקת טעינה קשיחה ──
chk=subprocess.run(['node','-e','''
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync(process.argv[1],'utf8'),{runScripts:'dangerously',url:'https://x.local/'});
setTimeout(()=>{ const w=dom.window;
 try{
  const checks={
    figmap16: Object.keys(w.eval('FIGMAP')).length===16,
    buildReport: typeof w.eval('buildReport')==='function',
    buildMap: w.eval('typeof buildMap')==='function',
    audits: w.eval('typeof runAllAudits285')==='function' && w.eval('runAllAudits285()').ok===true,
    layer: w.eval('APP_BUILD_INFO.layer')>=%s,
    graph: w.eval('typeof buildGraph302')==='function' && w.eval('buildGraph302().claims.length')>100,
    ir: w.eval('typeof irSearch295')==='function',
  };
  const bad=Object.keys(checks).filter(k=>!checks[k]);
  console.log(bad.length===0?'MIN_LOAD_OK':'MIN_LOAD_BAD '+bad.join(','));
  process.exit(bad.length===0?0:1);
 }catch(e){ console.log('MIN_LOAD_ERR',e.message); process.exit(1); }
},3500);
''' % layer, OUT],capture_output=True,text=True)
print(chk.stdout.strip() or chk.stderr[:300])
sys.exit(chk.returncode)
