# -*- coding: utf-8 -*-
# שכבה 309: קידומות פקודה מהירות בלוח Ctrl+K (המלצת סבב 3).
# בלי קידומת - קפיצה לטאב כמו היום. עם קידומת:
#   ?טקסט  - חיפוש תוכן במנוע האחזור (קופץ לחיפוש ומריץ)
#   ש:שאלה - ממלא את שדה השאלה וקופץ למפה
#   !שאלה  - ממלא את השאלה, קופץ למפה ומטיל מיד (אקראי)
# שורת עזרה עם הקידומות מוצגת כשהקלט ריק.
import shutil, time
SRC='/home/claude/goralot_v24.html'
shutil.copy(SRC, '/home/claude/backups/goralot_v24_pre309_%s.html' % time.strftime('%H%M'))
s=open(SRC,encoding='utf-8').read()
def R(a,b):
    global s
    assert s.count(a)==1, 'לא יחיד (%d): %s' % (s.count(a), a[:80])
    s=s.replace(a,b)

# 1. מפענח הקידומות + מבצע
R("function cmdPaletteOpen297(){",
  """// ═══ שכבה 309: קידומות פקודה בלוח - ?חיפוש · ש:שאלה · !הטלה ═══
function cmdPrefix309(txt){
  var t=String(txt||'');
  if(/^\\?/.test(t)) return {k:'search', arg:t.replace(/^\\?/,'').trim()};
  if(/^ש[:\\s]/.test(t)) return {k:'ask', arg:t.replace(/^ש[:\\s]+/,'').trim()};
  if(/^!/.test(t)) return {k:'cast', arg:t.replace(/^!+/,'').trim()};
  return null;
}
function cmdPrefixRun309(p){
  try{
    if(!p) return false;
    if(p.k==='search'){
      cmdPaletteClose297();
      goTab('search');
      var inp=document.getElementById('content-search');
      if(inp){ inp.value=p.arg; }
      if(p.arg&&typeof contentSearch287==='function') contentSearch287(p.arg);
      return true;
    }
    if(p.k==='ask'||p.k==='cast'){
      cmdPaletteClose297();
      goTab('gen');
      var q=document.getElementById('qtext');
      if(q&&p.arg) q.value=p.arg;
      if(p.k==='cast'&&typeof randomMothers==='function') randomMothers();
      else if(q){ try{ q.focus(); }catch(e){} }
      return true;
    }
  }catch(e){}
  return false;
}
function cmdPaletteOpen297(){""")

# 2. Enter מכבד קידומת לפני קפיצת טאב
R("""      if(ev.key==='Enter'){
        var hits=goralFinderHits297(this.value);
        if(hits.length){ cmdPaletteClose297(); goTab(hits[0].id); }
        ev.preventDefault();
      }""",
  """      if(ev.key==='Enter'){
        var p309=cmdPrefix309(this.value);
        if(p309){ cmdPrefixRun309(p309); ev.preventDefault(); return; }
        var hits=goralFinderHits297(this.value);
        if(hits.length){ cmdPaletteClose297(); goTab(hits[0].id); }
        ev.preventDefault();
      }""")

# 3. התצוגה: שורת קידומות בקלט ריק, וכפתור ביצוע כשקידומת פעילה
R("""function cmdPaletteRender297(txt){
  var out=document.getElementById('cmd-pal-out-297'); if(!out) return;
  var hits=goralFinderHits297(txt);""",
  """function cmdPaletteRender297(txt){
  var out=document.getElementById('cmd-pal-out-297'); if(!out) return;
  var p309=cmdPrefix309(txt);
  if(p309){
    var lbl309=p309.k==='search'?('חפש בתוכן: "'+p309.arg+'"'):p309.k==='ask'?('קבע שאלה וקפוץ למפה: "'+p309.arg+'"'):('הטל מיד על: "'+p309.arg+'"');
    var esc309=(typeof escHtml==='function')?escHtml:function(x){return String(x);};
    out.innerHTML='<button id="cmd-pal-prefix-309" onclick="cmdPrefixRun309(cmdPrefix309(document.getElementById(\\'cmd-pal-in-297\\').value))" style="padding:5px 10px;background:#5c3a1e;color:#fff;border:1px solid #c8b088;border-radius:5px;font-size:11px;cursor:pointer">'+esc309(lbl309)+' ⏎</button>';
    return;
  }
  if(!String(txt||'').trim()){
    out.innerHTML='<span style="font-size:10px;color:#998">קיצורים: <b>?מילה</b> חיפוש בתוכן · <b>ש: שאלה</b> לשדה השאלה · <b>!שאלה</b> הטלה מיידית · או שם גורל לקפיצה</span>';
    return;
  }
  var hits=goralFinderHits297(txt);""")

# 4. חותמת
R("var APP_BUILD_INFO={v:'v24', layer:308, built:'8.11.2026'};",
  "var APP_BUILD_INFO={v:'v24', layer:309, built:'8.11.2026'};")

open(SRC,'w',encoding='utf-8').write(s)
print('שכבה 309 הוחלה. גודל: %.2fMB' % (len(s)/1e6))
