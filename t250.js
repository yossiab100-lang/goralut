// שכבה 250: בדיקת byFig לבית 8 ו-9 מטבלות הרב כדורי (OHG עמ' 520, 527)
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2200));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // בית 8 — כמות כוללת
  const h8=w.eval('MISHPAT_RULINGS.filter(function(r){return r.house===8;}).length');
  chk(h8>=7, 'בית 8: לפחות 7 נושאים (' + h8 + ')');

  // בית 8 — byFig כדורי 16 צורות
  const h8byFig=w.eval('(function(){ var e=MISHPAT_RULINGS.filter(function(r){return r.house===8 && r.byFig && Object.keys(r.byFig).length>=16;})[0]; return e&&e.byFig?Object.keys(e.byFig).length:0;})()');
  chk(h8byFig===16, 'בית 8 byFig כדורי: 16 צורות (' + h8byFig + ')');

  // בית 8 — בדוק תוכן byFig
  const h8mamon=w.eval('(function(){ var e=MISHPAT_RULINGS.filter(function(r){return r.house===8 && r.byFig && Object.keys(r.byFig).length>=16;})[0]; return e&&e.byFig?e.byFig["ממון נכנס"]||"":"";})()')
  chk(h8mamon.includes('ירושה'), 'בית 8 byFig: ממון נכנס מכיל ירושה (' + h8mamon.slice(0,30) + ')');

  // בית 8 — KADURI_H8 קיים
  const kadH8=w.eval('typeof KADURI_H8 !== "undefined" ? Object.keys(KADURI_H8).length : -1');
  chk(kadH8===16, 'KADURI_H8: 16 צורות (' + kadH8 + ')');

  // בית 9 — כמות כוללת
  const h9=w.eval('MISHPAT_RULINGS.filter(function(r){return r.house===9;}).length');
  chk(h9>=9, 'בית 9: לפחות 9 נושאים (' + h9 + ')');

  // בית 9 — byFig כדורי 16 צורות
  const h9byFig=w.eval('(function(){ var e=MISHPAT_RULINGS.filter(function(r){return r.house===9 && r.byFig && Object.keys(r.byFig).length>=16;})[0]; return e&&e.byFig?Object.keys(e.byFig).length:0;})()');
  chk(h9byFig===16, 'בית 9 byFig כדורי: 16 צורות (' + h9byFig + ')');

  // בית 9 — בדוק תוכן byFig
  const h9mamon=w.eval('(function(){ var e=MISHPAT_RULINGS.filter(function(r){return r.house===9 && r.byFig && Object.keys(r.byFig).length>=16;})[0]; return e&&e.byFig?e.byFig["ממון נכנס"]||"":"";})()')
  chk(h9mamon.includes('נסיעה'), 'בית 9 byFig: ממון נכנס מכיל נסיעה (' + h9mamon.slice(0,30) + ')');

  // בית 9 — KADURI_H9 קיים
  const kadH9=w.eval('typeof KADURI_H9 !== "undefined" ? Object.keys(KADURI_H9).length : -1');
  chk(kadH9===16, 'KADURI_H9: 16 צורות (' + kadH9 + ')');

  // kaduriRuling לבית 8 ו-9
  const kr8=w.eval('(function(){ try{ var r=kaduriRuling(8,"ממון נכנס"); return r?r.txt:""; }catch(e){return "";} })()');
  chk(kr8.includes('ירושה'), 'kaduriRuling(8, ממון נכנס): ירושה (' + kr8.slice(0,30) + ')');

  const kr9=w.eval('(function(){ try{ var r=kaduriRuling(9,"ממון נכנס"); return r?r.txt:""; }catch(e){return "";} })()');
  chk(kr9.includes('נסיעה'), 'kaduriRuling(9, ממון נכנס): נסיעה (' + kr9.slice(0,30) + ')');

  // סה"כ MISHPAT_RULINGS
  const total=w.eval('MISHPAT_RULINGS.length');
  chk(total>=104, 'MISHPAT_RULINGS סה"כ: לפחות 104 פריטים (' + total + ')');

  console.log('כשלים: ' + f);
  process.exit(f?1:0);
})();
