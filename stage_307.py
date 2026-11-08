# -*- coding: utf-8 -*-
# שכבה 307: המלצות פרופ' 6 (סבב 3) - שלוש רגליים:
# (א) גלאי שחיקת-עריכה: hash קפוא על כל 379 יחידות הציטוט שבחמשת המאגרים
#     המובנים (ספר המשפט 63+21, הרב כדורי 128+110, לוח הדינים 35) - עריכה
#     שקטה של ציטוט מאומת מפילה אודיט רשום.
# (ב) מדד כיסוי חי: עמודים מצוטטים מובחנים לכל מאגר, בתוך פסק האודיט.
# (ג) עטיפת לשונות המקור ב-data-src/data-page בכרטיסי הפסקים המותנים -
#     מאפשר לאודיט ציטוטים עתידי לדלג על טקסט מערכת ולסגור false positives.
import shutil, time
SRC='/home/claude/goralot_v24.html'
shutil.copy(SRC, '/home/claude/backups/goralot_v24_pre307_%s.html' % time.strftime('%H%M'))
s=open(SRC,encoding='utf-8').read()
def R(a,b):
    global s
    assert s.count(a)==1, 'לא יחיד (%d): %s' % (s.count(a), a[:80])
    s=s.replace(a,b)

# ── (א+ב) הקורפוס, הגלאי והכיסוי ──
R("var ALL_AUDITS285=[",
  """// ═══ שכבה 307: גלאי שחיקת הציטוטים + מדד כיסוי (פרופ' 6, סבב 3) ═══
function quoteCorpus307(){
  var rows=[];
  var add=function(ds,arr,qf){ (arr||[]).forEach(function(x){ qf(x).forEach(function(q){ if(q) rows.push(ds+'|'+(x.pg||x.n||'')+'|'+q); }); }); };
  try{ add('MISHPAT_COND',MISHPAT_COND,function(x){return [x.q];}); }catch(e){}
  try{ add('MISHPAT_COND3',MISHPAT_COND3,function(x){return [x.q,x.qb];}); }catch(e){}
  try{ add('KADURI_COND',KADURI_COND,function(x){return [x.q,x.q2];}); }catch(e){}
  try{ add('KADURI_COND2',KADURI_COND2,function(x){return [x.q];}); }catch(e){}
  try{ add('DINIM35',DINIM35,function(x){return [x.txt];}); }catch(e){}
  return rows;
}
function quoteCoverage307(){
  var cov={};
  try{
    [['ספר המשפט',MISHPAT_COND],['ספר המשפט',MISHPAT_COND3],['הרב כדורי',KADURI_COND],['הרב כדורי',KADURI_COND2],['לוח הדינים',DINIM35]]
    .forEach(function(p){ p[1].forEach(function(x){ if(x.pg){ cov[p[0]]=cov[p[0]]||{}; cov[p[0]][x.pg]=1; } }); });
  }catch(e){}
  var out={}; Object.keys(cov).forEach(function(k){ out[k]=Object.keys(cov[k]).length; });
  return out;
}
// הערכים הוקפאו 8.11.2026 מהגרסה המאומתת (אחרי אימות הציטוטים מול הסריקות).
// שינוי מכוון בציטוט מאומת מחייב עדכון מכוון כאן - זו בדיוק הנקודה.
var QUOTE_FROZEN307={n:379, hash:'-1495053883|26043', cov:{'ספר המשפט':14,'הרב כדורי':18,'לוח הדינים':8}};
function quoteErosionAudit307(){
  try{
    var rows=quoteCorpus307();
    var str=rows.join('\\n');
    var h=0; for(var i=0;i<str.length;i++){ h=((h<<5)-h+str.charCodeAt(i))|0; }
    var hash=h+'|'+str.length;
    var cov=quoteCoverage307();
    var covOk=Object.keys(QUOTE_FROZEN307.cov).every(function(k){ return cov[k]===QUOTE_FROZEN307.cov[k]; });
    var ok=rows.length===QUOTE_FROZEN307.n && hash===QUOTE_FROZEN307.hash && covOk;
    var covTxt=Object.keys(cov).map(function(k){ return k+': '+cov[k]+' עמ׳'; }).join(' · ');
    return {ok:ok, verdict: ok
      ? ('✓ '+rows.length+' יחידות ציטוט שלמות (hash קפוא); כיסוי: '+covTxt)
      : ('✗ הקורפוס השתנה: '+rows.length+'/'+QUOTE_FROZEN307.n+' יחידות, hash '+hash+' מול '+QUOTE_FROZEN307.hash+' - ציטוט מאומת נערך בלי עדכון מכוון')};
  }catch(e){ return {ok:false, verdict:String(e&&e.message)}; }
}
var ALL_AUDITS285=[
  ['גלאי שחיקת הציטוטים (307)','quoteErosionAudit307'],""")

# ── (ג) data-src על לשונות המקור בכרטיסי הפסקים ──
R('''+(mine?' <span style="color:#2a6a2a;font-size:10px">· בית השאלה</span>':'')
        +'<br><i>"'+esc(x.q)+'"</i><br><b>הפסק:</b> '+esc(x.v)''',
  '''+(mine?' <span style="color:#2a6a2a;font-size:10px">· בית השאלה</span>':'')
        +'<br><i data-src="נתיב אור הגנוז" data-page="'+x.pg+'">"'+esc(x.q)+'"</i><br><b>הפסק:</b> '+esc(x.v)''')
R('''[בית '+esc(x.kh)+', עמ׳ '+x.pg+']</span>'+(mine?' <span style="color:#2a6a2a;font-size:10px">· בית השאלה</span>':'')+'<br><i>"'+esc(x.q)+'"</i>''',
  '''[בית '+esc(x.kh)+', עמ׳ '+x.pg+']</span>'+(mine?' <span style="color:#2a6a2a;font-size:10px">· בית השאלה</span>':'')+'<br><i data-src="נתיב אור הגנוז" data-page="'+x.pg+'">"'+esc(x.q)+'"</i>''')

# ── חותמת ──
R("var APP_BUILD_INFO={v:'v24', layer:306, built:'7.11.2026'};",
  "var APP_BUILD_INFO={v:'v24', layer:307, built:'8.11.2026'};")

open(SRC,'w',encoding='utf-8').write(s)
print('שכבה 307 הוחלה. גודל: %.2fMB' % (len(s)/1e6))
