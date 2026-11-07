# -*- coding: utf-8 -*-
# build_share.py - ערכת שיתוף לעמית (פרופ' 19, סבב 3):
# בונה goralot_v24_share.html מתוך המקור: מיזעור (כמו build_dist) + ניטרול כל
# השרידים האישיים + SHARE_INFO + פס פתיחה לעמית. כלל הברזל: לעמית משתפים רק
# את תוצר הקובץ הזה - לעולם לא את המקור ולא את goralot_v24_min.
# ברירות מחדל עד הכרעת בעל הבית: טאב האודיט נשאר (מנוקה), החתימה האישית מנוטרלת.
# שימוש: python3 build_share.py [שם-הנמען]
import re, subprocess, sys, datetime
SRC='/home/claude/goralot_v24.html'
OUT='/home/claude/goralot_v24_share.html'
RECIPIENT=sys.argv[1] if len(sys.argv)>1 else ''
s=open(SRC,encoding='utf-8').read()

# ── 1. ניטרול שרידים אישיים (לפני המיזעור, על ה-HTML וה-JS יחד) ──
subs=0
def sub(a,b,must=True):
    global s,subs
    n=s.count(a)
    if must: assert n>=1, 'חסר: '+a[:70]
    s=s.replace(a,b); subs+=n
sub('placeholder="שם השואל (למשל: יוסי)"','placeholder="שם השואל (למשל: ראובן)"')
sub('placeholder="שם האם (למשל: תהילה)"','placeholder="שם האם (למשל: שרה)"')
sub("txt+='\\n\\n[גורל החול - המערכת של יוסי]';","txt+='\\n\\n[גורל החול]';")
sub('<b>יוסי בדק ידנית בשני ספרים</b>','<b>נבדק ידנית בשני ספרים</b>')
# הערות פיתוח עם שם פרטי בתוך ה-JS יוסרו ע"י terser; אזכורים ב-HTML מוחלפים
s=re.sub(r'יוסי בן תהילה ענת','(שם פרטי הוסר בעותק המשותף)',s)
s=re.sub(r'יוסי \d{1,2}[-.]\d{1,2}\.2026','(בדיקה ידנית)',s)
# שמות קובצי גיבוי פנימיים בטבלת האודיט
s=re.sub(r'goralot_v2\d[\w.]*\.html','(קובץ עבודה פנימי)',s)

# ── 2. SHARE_INFO + פס פתיחה ──
m=re.search(r"var APP_BUILD_INFO=\{v:'(v\d+)', layer:(\d+), built:'([^']+)'\};", s)
assert m, 'APP_BUILD_INFO לא נמצא'
ver, layer, built = m.groups()
today=datetime.date.today().strftime('%-d.%-m.%Y')
share_js=("""
// עותק משותף - נבנה ב-build_share.py
var SHARE_INFO={recipient:%s, version:'%s', layer:%s, made:'%s'};
document.addEventListener('DOMContentLoaded', function(){
  try{
    if(localStorage.getItem('goral_share_welcome')==='1') return;
  }catch(e){}
  try{
    var bar=document.createElement('div');
    bar.id='share-welcome';
    bar.setAttribute('style','background:#2c4a6e;color:#fff;padding:9px 14px;font-size:12.5px;line-height:1.8;text-align:center');
    bar.innerHTML='קיבלת עותק של <b>גורל החול '+SHARE_INFO.version+'</b> (שכבה '+SHARE_INFO.layer+', '+SHARE_INFO.made+')'
      +(SHARE_INFO.recipient?' עבור <b>'+SHARE_INFO.recipient+'</b>':'')
      +'. כל הנתונים נשמרים בדפדפן שלך בלבד ואינם נשלחים לאיש. לפרשנות החכמה הזן מפתח API משלך. '
      +'<button onclick="try{localStorage.setItem(\\'goral_share_welcome\\',\\'1\\')}catch(e){};this.parentNode.remove()" '
      +'style="margin-right:10px;padding:3px 12px;border:none;border-radius:5px;background:#fff;color:#2c4a6e;font-weight:700;cursor:pointer">הבנתי</button>';
    document.body.insertBefore(bar, document.body.firstChild);
  }catch(e){}
});
""" % (repr(RECIPIENT) if RECIPIENT else "''", ver, layer, today))
s=s.replace(m.group(0), m.group(0)+share_js)

# ── 3. מיזעור JS (מוחק את כל הערות הפיתוח) ──
m2=re.search(r'(?s)^(.*?)(<script>)(.*)(</script>)\s*(</body>\s*</html>\s*)$', s)
assert m2, 'מבנה לא צפוי'
head, so, js, sc, tail = m2.groups()
open('/tmp/claude-0/_share_in.js','w',encoding='utf-8').write(js)
r=subprocess.run(['node','node_modules/.bin/terser','/tmp/claude-0/_share_in.js',
   '--compress','defaults=false,dead_code=true,unused=false',
   '-o','/tmp/claude-0/_share_out.js'],capture_output=True,text=True)
assert r.returncode==0, 'terser נכשל: '+r.stderr[:300]
jm=open('/tmp/claude-0/_share_out.js',encoding='utf-8').read()
out=head+so+jm+sc+tail
open(OUT,'w',encoding='utf-8').write(out)

# ── 4. ביקורת דליפה: אפס שרידים אישיים בתוצר ──
leaks=[]
for pat,label in [
    (r'יוסי בן','שם מלא'), (r'תהילה ענת','שם האם המלא'),
    (r'למשל: יוסי','placeholder אישי'), (r'למשל: תהילה','placeholder אם'),
    (r'המערכת של יוסי','חתימה אישית'), (r'יוסי בדק','אודיט אישי'),
    (r'sk-ant-api','מפתח API אמיתי'),
    (r'/home/claude','נתיב פנימי'),
]:
    hits=re.findall(pat,out)
    if hits: leaks.append('%s (%d)'%(label,len(hits)))
# "יוסי" בודד שנשאר - מדווח אך לא עוצר (ציטוטי מקור לגיטימיים ייתכנו)
rest=len(re.findall(r'יוסי',out))
print('הוחלפו %d שרידים; "יוסי" שנותרו בתוצר: %d' % (subs,rest))
if leaks:
    print('✗ דליפות: '+', '.join(leaks)); sys.exit(1)
print('✓ אפס דליפות מהרשימה הקשיחה')

# ── 5. בדיקת טעינה ──
chk=subprocess.run(['node','-e','''
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync(process.argv[1],'utf8'),{runScripts:'dangerously',url:'https://x.local/'});
setTimeout(()=>{ const w=dom.window;
 try{
  const ok = Object.keys(w.eval('FIGMAP')).length===16 && typeof w.eval('buildReport')==='function'
    && w.eval('typeof runAllAudits285')==='function' && w.eval('runAllAudits285()').ok===true
    && w.eval('typeof SHARE_INFO')==='object'
    && w.dom===undefined;
  const bar=dom.window.document.getElementById('share-welcome');
  console.log(ok?'SHARE_LOAD_OK':'SHARE_LOAD_BAD', bar?'(פס פתיחה מוצג)':'(אין פס פתיחה!)');
  process.exit(ok&&bar?0:1);
 }catch(e){ console.log('SHARE_LOAD_ERR',e.message); process.exit(1); }
},3500);
''',OUT],capture_output=True,text=True)
print(chk.stdout.strip() or chk.stderr[:200])
print('תוצר: %s (%.2fMB)' % (OUT, len(out)/1e6))
sys.exit(chk.returncode)
