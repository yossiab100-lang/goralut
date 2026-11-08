# -*- coding: utf-8 -*-
# שכבה 308: logCast אחיד לכל הגורלות + מסך "שנה בגורל" (פרופ' הטלמטריה, סבב 3).
# שום שינוי בפסקים: עטיפה בלבד - כל ריצת גורל נרשמת ביומן ההטלות (localStorage,
# 'goralot_castlog', עד 500), והמסך מסכם את השנה: כמה הטלות, באילו גורלות, מתי.
import shutil, time
SRC='/home/claude/goralot_v24.html'
shutil.copy(SRC, '/home/claude/backups/goralot_v24_pre308_%s.html' % time.strftime('%H%M'))
s=open(SRC,encoding='utf-8').read()
def R(a,b):
    global s
    assert s.count(a)==1, 'לא יחיד (%d): %s' % (s.count(a), a[:80])
    s=s.replace(a,b)

# 1. יומן ההטלות: רישום + עטיפת הרצים + מסך השנה
R("setNow();loadHistory();initSearch();",
  """// ═══ שכבה 308: יומן הטלות אחיד לכל הגורלות + מסך "שנה בגורל" ═══
var LOTLOG308={runAmCholeh:'amch-out',runAmMasa:'ammsa-out',runAmNachlot:'amnch-out',
  runAmNisuin:'amns-out',runAmReturn:'amret-out',runAmSchora:'amsch-out',runAmZivug:'amzv-out',
  runArstLot:'arst-result',runCast6:'cast6-result',runGnvLot:'gnv-result',runHaimLot:'haim-result',
  runIbnEzra:'ibnezra-out',runJafar:'jafar-out',runKolDavar:'kd-result',runLbNet:'lbnet-out',
  runMatar:'mtr-out',runMedByNames:'ohg-med-result',runMeuberet:'zv-result',runNameLot:'name-lot-result',
  runNlEzra:'nl-ezra-out',runNlMeuberet:'nl-meub-out',runNlNelchamim:'nl-nelcham-out',
  runNlZivugOhg:'nl-zvab-out',runOhgMedHour:'ohg-med-result',runOhgMedLot:'ohg-med-result',
  runOhgQRoute:'ohgq-result',runOhgSideLot:'ohg-side-result',runOhgZivug:'ohg-side-result',
  runOneFig:'onefig-out',runRofe:'rofe-out',runRvshLot:'rvsh-result',runShm3:'shm3-result',
  runSideByNames:'ohg-side-result',runSodotAsiriyot:'achaiC-out',runSodotStar:'sds-out',
  runZinati:'zinati-out',lp3RunGanav130:'lp3-gnv-out',lp3RunMeub129:'lp3-m129-out',lp3RunMeub184:'lp3-m184-out'};
function lotTitle308(el){
  try{
    var p=el; var hops=0;
    while(p&&hops<8){
      if(p.classList&&p.classList.contains('card')){
        var b=p.querySelector('b,strong,h3'); if(b&&b.textContent.trim()) return b.textContent.trim().slice(0,60);
      }
      if(p.classList&&p.classList.contains('sec')){
        var h=p.querySelector('h2'); if(h) return h.textContent.trim().slice(0,60);
      }
      p=p.parentElement; hops++;
    }
  }catch(e){}
  return 'גורל';
}
function logCast308(lot, txt){
  try{
    lot=String(lot||'').trim(); txt=String(txt||'').replace(/\\s+/g,' ').trim().slice(0,240);
    if(!lot||!txt) return;
    var L=JSON.parse(localStorage.getItem('goralot_castlog')||'[]');
    // מניעת כפל: אותה ריצה בתוך 3 שניות
    if(L[0]&&L[0].lot===lot&&L[0].txt===txt&&(Date.now()-L[0].ts)<3000) return;
    L.unshift({ts:Date.now(), date:new Date().toLocaleString('he-IL'), lot:lot, txt:txt});
    if(L.length>500) L.length=500;
    localStorage.setItem('goralot_castlog',JSON.stringify(L));
    try{ var yb=document.getElementById('yearlog-box'); if(yb&&yb.offsetParent!==null) buildYearInLots308(); }catch(e){}
  }catch(e){}
}
function wrapLots308(){
  Object.keys(LOTLOG308).forEach(function(fn){
    try{
      var orig=window[fn]; if(typeof orig!=='function'||orig.__wrapped308) return;
      var outId=LOTLOG308[fn];
      var w2=function(){
        var r=orig.apply(this,arguments);
        var read=function(){
          try{ var el=document.getElementById(outId);
            if(el&&el.textContent&&el.textContent.trim()) logCast308(lotTitle308(el), el.textContent);
          }catch(e){}
        };
        try{ read(); setTimeout(read,150); }catch(e){}
        return r;
      };
      w2.__wrapped308=true; window[fn]=w2;
    }catch(e){}
  });
  // כרטיסי השמות: היעד תלוי בכרטיס שנקרא
  try{
    var o2=window.runNameLotCard;
    if(typeof o2==='function'&&!o2.__wrapped308){
      var w3=function(id){
        var r=o2.apply(this,arguments);
        try{ var el=document.getElementById(id+'-out');
          if(el&&el.textContent&&el.textContent.trim()) logCast308(lotTitle308(el), el.textContent); }catch(e){}
        return r;
      };
      w3.__wrapped308=true; window.runNameLotCard=w3;
    }
  }catch(e){}
}
function buildYearInLots308(){
  var box=document.getElementById('yearlog-box'); if(!box) return false;
  var L=[]; try{ L=JSON.parse(localStorage.getItem('goralot_castlog')||'[]'); }catch(e){}
  var yearAgo=Date.now()-365*24*60*60*1000;
  var Y=L.filter(function(x){ return x.ts>=yearAgo; });
  var esc=(typeof escHtml==='function')?escHtml:function(x){return String(x);};
  var head='<div class="rpt-title" style="margin-top:14px">📅 שנה בגורל - יומן ההטלות של כל הגורלות</div>'
    +'<div style="font-size:10px;color:#666;margin-bottom:6px">כל ריצת גורל במערכת נרשמת כאן אוטומטית (עד 500, בדפדפן הזה בלבד). המפות המלאות נשמרות גם ביומן המפות שלמעלה.</div>';
  if(!Y.length){ box.innerHTML=head+'<div style="font-size:11px;color:#777">עוד אין הטלות רשומות בשנה האחרונה. הטלות חדשות יופיעו כאן מעצמן.</div>'; return true; }
  var byLot={}, byMonth={};
  Y.forEach(function(x){
    byLot[x.lot]=(byLot[x.lot]||0)+1;
    var mk=new Date(x.ts).toLocaleDateString('he-IL',{month:'long',year:'numeric'});
    byMonth[mk]=(byMonth[mk]||0)+1;
  });
  var lots=Object.keys(byLot).sort(function(a,b){return byLot[b]-byLot[a];});
  var sum='<div style="font-size:11px;margin-bottom:6px"><b>'+Y.length+' הטלות בשנה האחרונה, ב-'+lots.length+' גורלות.</b></div>'
    +'<table style="width:100%;border-collapse:collapse;font-size:10.5px;margin-bottom:8px"><thead><tr style="background:#f0ead8">'
    +'<th style="border:1px solid #d8c8a8;padding:3px 6px">הגורל</th><th style="border:1px solid #d8c8a8;padding:3px 6px">הטלות</th></tr></thead><tbody>'
    +lots.slice(0,12).map(function(l){ return '<tr><td style="border:1px solid #e0d8c0;padding:3px 6px">'+esc(l)+'</td><td style="border:1px solid #e0d8c0;padding:3px 6px;text-align:center">'+byLot[l]+'</td></tr>'; }).join('')
    +'</tbody></table>'
    +'<div style="font-size:10px;color:#555;margin-bottom:8px">'+Object.keys(byMonth).map(function(m){ return m+': '+byMonth[m]; }).join(' · ')+'</div>';
  var sel='<select id="yearlog-filter" onchange="buildYearInLots308Render()" style="font-size:10.5px;padding:3px;margin-bottom:6px"><option value="">כל הגורלות</option>'
    +lots.map(function(l){ return '<option value="'+esc(l)+'">'+esc(l)+'</option>'; }).join('')+'</select>'
    +' <button onclick="if(confirm(\\'למחוק את יומן ההטלות?\\')){localStorage.removeItem(\\'goralot_castlog\\');buildYearInLots308();}" style="font-size:10px;padding:3px 9px;border:1px solid #a00;border-radius:4px;background:#fff0f0;color:#a00;cursor:pointer">נקה יומן הטלות</button>';
  box.innerHTML=head+sum+sel+'<div id="yearlog-list"></div>';
  buildYearInLots308Render();
  return true;
}
function buildYearInLots308Render(){
  var list=document.getElementById('yearlog-list'); if(!list) return;
  var L=[]; try{ L=JSON.parse(localStorage.getItem('goralot_castlog')||'[]'); }catch(e){}
  var fl=(document.getElementById('yearlog-filter')||{}).value||'';
  var esc=(typeof escHtml==='function')?escHtml:function(x){return String(x);};
  var rows=L.filter(function(x){ return !fl||x.lot===fl; }).slice(0,60);
  list.innerHTML=rows.map(function(x){
    return '<div style="background:#faf8f2;border-right:3px solid #8a7a4a;border-radius:4px;padding:4px 8px;margin-bottom:3px;font-size:10.5px">'
      +'<b>'+esc(x.lot)+'</b> <span style="color:#888;font-size:9.5px">'+esc(x.date)+'</span><br>'
      +'<span style="color:#444">'+esc(x.txt.slice(0,160))+(x.txt.length>160?'…':'')+'</span></div>';
  }).join('')||'<div style="font-size:10.5px;color:#777">אין הטלות בסינון הזה.</div>';
}
wrapLots308();
setNow();loadHistory();initSearch();buildYearInLots308();""")

# 2. המפה המלאה נרשמת גם ביומן ההטלות
R("    localStorage.setItem('goralot_hist',JSON.stringify(h));\n    // Show reminder",
  """    localStorage.setItem('goralot_hist',JSON.stringify(h));
    // שכבה 308: המפה המלאה נרשמת גם ביומן ההטלות האחיד
    try{ logCast308('גורל החול - המפה המלאה', (q?('"'+q+'" · '):'')+(_psak||'')+(typeof score==='number'?(' ('+score+')'):'')); }catch(e){}
    // Show reminder""")

# 3. תיבת המסך בלשונית ההיסטוריה
R('<div id="hist-list"></div>',
  '<div id="hist-list"></div>\n  <div id="yearlog-box" style="margin-top:10px"></div>')

# 4. חותמת
R("var APP_BUILD_INFO={v:'v24', layer:307, built:'8.11.2026'};",
  "var APP_BUILD_INFO={v:'v24', layer:308, built:'8.11.2026'};")

open(SRC,'w',encoding='utf-8').write(s)
print('שכבה 308 הוחלה. גודל: %.2fMB' % (len(s)/1e6))
