// שכבה 249: בדיקת byFig לבית 7 מטבלת הרב כדורי
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2200));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // בית 7 עם byFig
  const h7=w.eval('MISHPAT_RULINGS.filter(function(r){return r.house===7;}).length');
  chk(h7>=9, 'בית 7: לפחות 9 נושאים (' + h7 + ')');

  // בדוק שיש רשומה עם byFig לבית 7
  const h7byFig=w.eval('MISHPAT_RULINGS.filter(function(r){return r.house===7 && r.byFig;}).length');
  chk(h7byFig>=1, 'בית 7: לפחות רשומה 1 עם byFig (' + h7byFig + ')');

  // הרשומה הגדולה של כדורי — 16 צורות
  const kaduriEntry=w.eval('MISHPAT_RULINGS.filter(function(r){return r.house===7 && r.byFig && Object.keys(r.byFig).length>=16;})[0]');

  // בדוק תוכן byFig - ממון נכנס = חיבור טוב
  const mamonNichnasH7=w.eval('(function(){ var e=MISHPAT_RULINGS.filter(function(r){return r.house===7 && r.byFig && Object.keys(r.byFig).length>=16;})[0]; return e&&e.byFig?e.byFig["ממון נכנס"]||"":"";})()')
  chk(mamonNichnasH7.includes('חיבור טוב'), 'בית 7 byFig כדורי: ממון נכנס = חיבור טוב (' + mamonNichnasH7.slice(0,30) + ')');

  // בדוק 16 צורות ב-byFig של כדורי
  const countFigs=w.eval('(function(){ var e=MISHPAT_RULINGS.filter(function(r){return r.house===7 && r.byFig && Object.keys(r.byFig).length>=16;})[0]; return e&&e.byFig?Object.keys(e.byFig).length:0;})()');
  chk(countFigs===16, 'בית 7 byFig כדורי: 16 צורות (' + countFigs + ')');

  // בדוק KADURI_H7 עצמו (הלוח המקורי)
  const kadH7=w.eval('typeof KADURI_H7 !== "undefined" ? Object.keys(KADURI_H7).length : -1');
  chk(kadH7===16, 'KADURI_H7: 16 צורות (' + kadH7 + ')');

  // בדוק kaduriRuling לבית 7
  const kr=w.eval('(function(){ try{ var r=kaduriRuling(7,"ממון נכנס"); return r?r.txt:""; }catch(e){return "";} })()');
  chk(kr.includes('חיבור טוב'), 'kaduriRuling(7, ממון נכנס): חיבור טוב (' + kr.slice(0,30) + ')');

  // סה"כ MISHPAT_RULINGS
  const total=w.eval('MISHPAT_RULINGS.length');
  chk(total>=102, 'MISHPAT_RULINGS סה"כ: לפחות 102 פריטים (' + total + ')');

  console.log('כשלים: ' + f);
  process.exit(f?1:0);
})();
