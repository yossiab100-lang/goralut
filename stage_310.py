# -*- coding: utf-8 -*-
# שכבה 310: נגישות והדפסה (המלצות סבב 3, "לא דורש הכרעה"):
# (א) המרת rem: כל 43 הצהרות font-size בגיליון הראשי עוברות מ-px ל-rem
#     (אותו גודל מחושב בברירת המחדל, אבל הגדלת הגופן בדפדפן פועלת עכשיו).
#     גדלים בתבניות ה-JS נשארים px - מתועד כהמשך.
# (ב) th scope: משגיח DOM מוסיף scope="col"/"row" לכל th שנוצר, סטטי ודינמי -
#     קוראי מסך מקבלים הקשר עמודה/שורה בכל הטבלאות.
# (ג) כותרת רצה להדפסה (Ctrl+P): שם המערכת, השכבה, השאלה ורגע ההטלה
#     בראש כל עמוד מודפס.
import shutil, time, re
SRC='/home/claude/goralot_v24.html'
shutil.copy(SRC, '/home/claude/backups/goralot_v24_pre310_%s.html' % time.strftime('%H%M'))
s=open(SRC,encoding='utf-8').read()
def R(a,b):
    global s
    assert s.count(a)==1, 'לא יחיד (%d): %s' % (s.count(a), a[:80])
    s=s.replace(a,b)

# ── (א) rem בגיליון הראשי בלבד ──
a=s.find('<style>'); b=s.find('</style>')
blk=s[a:b]
def to_rem(m):
    v=float(m.group(1))
    r=v/16.0
    return 'font-size:%srem' % ('%.5f'%r).rstrip('0').rstrip('.')
blk2=re.sub(r'font-size:(\d+(?:\.\d+)?)px', to_rem, blk)
n=len(re.findall(r'font-size:[\d.]+rem', blk2))
assert n>=43, 'המרו רק %d' % n
s=s[:a]+blk2+s[b:]

# ── (ג) חוקי ההדפסה + הכותרת הרצה ──
R("@media print{.nav,.hdr,button:not(.noprint){display:none!important}.sec.on{display:block}body{background:#fff}}",
  "@media print{.nav,.hdr,button:not(.noprint){display:none!important}.sec.on{display:block}body{background:#fff}"
  "#print-hdr-310{display:block!important;position:fixed;top:0;right:0;left:0;background:#fff;border-bottom:1px solid #999;"
  "font-size:0.625rem;color:#555;padding:2px 6px;direction:rtl}body{margin-top:18px}}"
  "#print-hdr-310{display:none}")

# גוף הכותרת: אחרי פתיחת ה-body (העוגן: תיבת האזהרה על אחסון היא אלמנט מוזרק, ניקח את פתיחת container)
R('<body>\n<div class="hdr">',
  '<body>\n<div id="print-hdr-310" aria-hidden="true"></div>\n<div class="hdr">')

# מילוי הכותרת בכל בניית מפה + בטעינה
R("setNow();loadHistory();initSearch();buildYearInLots308();",
  """function printHdr310(){
  try{
    var el=document.getElementById('print-hdr-310'); if(!el) return;
    var q=''; try{ q=(document.getElementById('qtext')||{}).value||''; }catch(e){}
    var mom=''; try{ var c=(typeof castMoment==='function')?castMoment():null; if(c) mom=c.toLocaleString('he-IL'); }catch(e){}
    el.textContent='גורל החול - '+APP_BUILD_INFO.v+' שכבה '+APP_BUILD_INFO.layer
      +(q?(' · "'+q.slice(0,80)+'"'):'')+(mom?(' · '+mom):'')+' · הודפס '+new Date().toLocaleString('he-IL');
  }catch(e){}
}
try{ window.addEventListener('beforeprint', printHdr310); }catch(e){}
// ═══ שכבה 310: scope לכל th - סטטי ודינמי ═══
function thScope310(root){
  try{
    (root||document).querySelectorAll('th:not([scope])').forEach(function(th){
      var inHead=!!th.closest('thead');
      var row=th.parentElement;
      var firstCell=row&&row.firstElementChild===th;
      th.setAttribute('scope', (inHead||!firstCell)?'col':'row');
    });
  }catch(e){}
}
try{
  new MutationObserver(function(){
    if(window.__thScopeT310) return;
    window.__thScopeT310=setTimeout(function(){ window.__thScopeT310=null; thScope310(); }, 250);
  }).observe(document.body,{childList:true,subtree:true});
}catch(e){}
thScope310(); printHdr310();
setNow();loadHistory();initSearch();buildYearInLots308();""")

# ── חותמת ──
R("var APP_BUILD_INFO={v:'v24', layer:309, built:'8.11.2026'};",
  "var APP_BUILD_INFO={v:'v24', layer:310, built:'8.11.2026'};")

open(SRC,'w',encoding='utf-8').write(s)
print('שכבה 310 הוחלה: %d הצהרות rem. גודל: %.2fMB' % (n, len(s)/1e6))
