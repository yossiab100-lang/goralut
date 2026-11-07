# -*- coding: utf-8 -*-
# שכבה 306: כרטיסיות שינון (flashcards) מסימני הזכירה והנתונים המאומתים הקיימים.
# המלצת פרופ' 18 (סבב 3), סומנה "לא דורש הכרעה": שום תוכן חדש - רק MNEMONICS,
# FIGS (שם/ציור/כוכב/מזל/מלאך) ו-OPPOSITE_PAIRS שכבר מאומתים במערכת.
import shutil, time
SRC='/home/claude/goralot_v24.html'
shutil.copy(SRC, '/home/claude/backups/goralot_v24_pre306_%s.html' % time.strftime('%H%M'))
s=open(SRC,encoding='utf-8').read()
def R(a,b):
    global s
    assert s.count(a)==1, 'לא יחיד (%d): %s' % (s.count(a), a[:80])
    s=s.replace(a,b)

# 1. תיבת הכרטיסיות בלשונית התרגול, מתחת להטלה המודרכת
R('<div id="practice-box" style="margin-top:8px"></div>',
  '<div id="practice-box" style="margin-top:8px"></div>\n    <div id="flash-box" style="margin-top:14px"></div>')

# 2. המנוע: חפיסות מהנתונים הקיימים בלבד, היפוך קלף, ספירת ידעתי/לחזרה
R("// ══ טבלה 9: מטריצת דיין × תקווה × דאגה ══",
  """// ═══ שכבה 306: כרטיסיות שינון - מהנתונים המאומתים הקיימים בלבד ═══
// המלצת פרופ' 18, סבב 3 ("לא דורש הכרעה"). שום תוכן חדש: MNEMONICS
// [יורדי הים עמ׳ צה-צז | יש״א ברכה דפים נא-סח], FIGS, OPPOSITE_PAIRS.
var FLASH306={deck:[], i:0, flipped:false, know:0, again:0, name:''};
function flashDecks306(){
  var D={};
  try{ D['סימני הזכירה']=(MNEMONICS||[]).map(function(m){
    return {q:'<b style="font-size:16px">'+escHtml(m.sign)+'</b><br><span style="color:#777;font-size:10px">מה הסימן מזכיר?</span>',
            a:escHtml(m.meaning)+'<br><span style="color:#888;font-size:9.5px">[יורדי הים עמ׳ צה-צז | יש״א ברכה דפים נא-סח]</span>'}; }); }catch(e){}
  try{ D['זיהוי צורה מן הציור']=(FIGS||[]).map(function(f){
    return {q:drawFig(f.b)+'<br><span style="color:#777;font-size:10px">מה שם הצורה?</span>',
            a:'<b style="font-size:14px">'+escHtml(f.n)+'</b>'}; }); }catch(e){}
  try{ D['כוכב ומזל של כל צורה']=(FIGS||[]).map(function(f){
    return {q:'<b style="font-size:14px">'+escHtml(f.n)+'</b> '+drawFig(f.b)+'<br><span style="color:#777;font-size:10px">איזה כוכב ואיזה מזל?</span>',
            a:'כוכב: <b>'+escHtml(f.pl||'?')+'</b> · מזל: <b>'+escHtml(f.mz||'?')+'</b>'
              +(f.mz_alt?'<br><span style="color:#a06000;font-size:9.5px">יש גם מסורת חלופית - ראה בכרטיס הצורה</span>':'')}; }); }catch(e){}
  try{ D['המלאך של כל צורה']=(FIGS||[]).filter(function(f){return f.angel;}).map(function(f){
    return {q:'<b style="font-size:14px">'+escHtml(f.n)+'</b><br><span style="color:#777;font-size:10px">מי המלאך?</span>',
            a:'<b>'+escHtml(f.angel)+'</b> <span style="color:#888;font-size:9.5px">[יורדי הים עמ׳ 11]</span>'}; }); }catch(e){}
  try{ D['הזוגות המנוגדים']=(OPPOSITE_PAIRS||[]).map(function(p){
    return {q:'<b style="font-size:14px">'+escHtml(p.an)+'</b> '+drawFig(p.a)+'<br><span style="color:#777;font-size:10px">מי הצורה המנוגדת, ובמה?</span>',
            a:'<b>'+escHtml(p.bn)+'</b> '+drawFig(p.b)+'<br>'+escHtml(p.rel||'')}; }); }catch(e){}
  return D;
}
function flashStart306(name){
  try{
    var D=flashDecks306(); var deck=(D[name]||[]).slice();
    for(var i=deck.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=deck[i]; deck[i]=deck[j]; deck[j]=t; }
    FLASH306={deck:deck, i:0, flipped:false, know:0, again:0, name:name};
    flashRender306();
  }catch(e){}
}
function flashFlip306(){ FLASH306.flipped=true; flashRender306(); }
function flashNext306(knew){
  if(knew) FLASH306.know++; else { FLASH306.again++; FLASH306.deck.push(FLASH306.deck[FLASH306.i]); }
  FLASH306.i++; FLASH306.flipped=false; flashRender306();
}
function flashRender306(){
  var el=document.getElementById('flash-card'); if(!el) return;
  var F=FLASH306;
  if(!F.deck.length){ el.innerHTML=''; return; }
  if(F.i>=F.deck.length){
    el.innerHTML='<div style="text-align:center;padding:14px;font-size:12.5px;color:#1a5a1a"><b>סיימת את החפיסה.</b><br>'
      +'ידעת: '+F.know+' · חזרו לסוף התור: '+F.again
      +'<br><button onclick="flashStart306(FLASH306.name)" style="margin-top:8px;padding:5px 14px;font-size:11px;border:1px solid #2a5a8a;border-radius:5px;background:#eef4fb;cursor:pointer;color:#2a5a8a;font-weight:700">ערבב ושוב</button></div>';
    return;
  }
  var c=F.deck[F.i];
  el.innerHTML='<div style="font-size:10px;color:#888;margin-bottom:4px">'+escHtml(F.name)+' · קלף '+(F.i+1)+' מתוך '+F.deck.length+' · ידעת '+F.know+'</div>'
    +'<div style="background:#fffdf6;border:1.5px solid #c8b088;border-radius:8px;padding:14px;text-align:center;min-height:70px;line-height:1.9">'
    +(F.flipped?c.a:c.q)+'</div>'
    +'<div style="text-align:center;margin-top:7px">'
    +(F.flipped
      ? '<button onclick="flashNext306(true)" style="padding:5px 16px;font-size:11px;border:none;border-radius:6px;background:#2a6a2a;color:#fff;font-weight:700;cursor:pointer;margin:0 4px">ידעתי ✓</button>'
        +'<button onclick="flashNext306(false)" style="padding:5px 16px;font-size:11px;border:none;border-radius:6px;background:#8a5a2b;color:#fff;font-weight:700;cursor:pointer;margin:0 4px">לחזרה ↻</button>'
      : '<button onclick="flashFlip306()" style="padding:5px 18px;font-size:11px;border:none;border-radius:6px;background:#2a4a7a;color:#fff;font-weight:700;cursor:pointer">הפוך את הקלף</button>')
    +'</div>';
}
function buildFlashcards306(){
  var box=document.getElementById('flash-box'); if(!box) return false;
  var D=flashDecks306();
  box.innerHTML='<div class="card" style="background:#f4f8fb;border:1.5px solid #9ec5e8">'
    +'<div style="font-size:12px;font-weight:700;color:#1a4a7a;margin-bottom:4px">🃏 כרטיסיות שינון - מסימני הזכירה והנתונים שבמערכת</div>'
    +'<div style="font-size:10px;color:#557;margin-bottom:6px">שום תוכן חדש: הקלפים נבנים מן הנתונים המאומתים שכבר במערכת, עם מראי המקום שלהם. קלף שסומן "לחזרה" חוזר בסוף התור.</div>'
    +'<div style="margin-bottom:8px">'+Object.keys(D).map(function(n){
       return '<button onclick="flashStart306(\\''+n+'\\')" style="padding:4px 11px;font-size:10.5px;border:1px solid #2a5a8a;border-radius:14px;background:#fff;cursor:pointer;color:#2a5a8a;margin:2px">'+escHtml(n)+' ('+D[n].length+')</button>'; }).join('')
    +'</div><div id="flash-card"></div></div>';
  return true;
}
// ══ טבלה 9: מטריצת דיין × תקווה × דאגה ══""")

# 3. רישום במילוי הדחוי של הלשונית
R("  deferFill291('practice303','s-practice',buildPractice303,r,'practice');",
  "  deferFill291('practice303','s-practice',buildPractice303,r,'practice');\n  deferFill291('flash306','s-practice',buildFlashcards306,r,'flash');")

# 4. חותמת השכבה
R("var APP_BUILD_INFO={v:'v24', layer:305, built:'4.11.2026'};",
  "var APP_BUILD_INFO={v:'v24', layer:306, built:'7.11.2026'};")

open(SRC,'w',encoding='utf-8').write(s)
print('שכבה 306 הוחלה. גודל: %.2fMB' % (len(s)/1e6))
