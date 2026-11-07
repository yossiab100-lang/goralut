// שכבה 248: בדיקת תיקון null + הרחבת בתים 7, 8, 11, 12
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2200));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // פסקים כלליים (house:null) — אלו הם "אם יתקיים הדבר" ו"תחילת המעשה", כלליים לכל בית
  const nulls=w.eval('MISHPAT_RULINGS.filter(function(r){return r.house==null||r.house===undefined;}).length');
  chk(nulls===2, 'MISHPAT_RULINGS: 2 פסקים כלליים (house:null) — אם יתקיים הדבר + תחילת המעשה (' + nulls + ')');
  const nullTopics=w.eval('MISHPAT_RULINGS.filter(function(r){return r.house==null;}).map(function(r){return r.topic;}).join(",")');
  chk(nullTopics.includes('אם יתקיים הדבר'), 'פסק כללי: אם יתקיים הדבר קיים');
  chk(nullTopics.includes('תחילת המעשה'), 'פסק כללי: תחילת המעשה קיים');

  // בדוק בית 1
  const h1=w.eval('MISHPAT_RULINGS.filter(function(r){return r.house===1;}).length');
  chk(h1>=11, 'בית 1: לפחות 11 נושאים (' + h1 + ')');

  // בדוק בית 7 - הרחבה
  const h7=w.eval('MISHPAT_RULINGS.filter(function(r){return r.house===7;}).length');
  chk(h7>=7, 'בית 7: לפחות 7 נושאים (' + h7 + ')');
  const h7t=w.eval('MISHPAT_RULINGS.filter(function(r){return r.house===7;}).map(function(r){return r.topic;}).join(",")');
  chk(h7t.includes('נישואין'), 'בית 7: נישואין קיים');
  chk(h7t.includes('גירושין'), 'בית 7: גירושין קיים');
  chk(h7t.includes('שותפות'), 'בית 7: שותפות קיים');

  // בדוק בית 8 - הרחבה
  const h8=w.eval('MISHPAT_RULINGS.filter(function(r){return r.house===8;}).length');
  chk(h8>=5, 'בית 8: לפחות 5 נושאים (' + h8 + ')');
  const h8t=w.eval('MISHPAT_RULINGS.filter(function(r){return r.house===8;}).map(function(r){return r.topic;}).join(",")');
  chk(h8t.includes('ירושת המת'), 'בית 8: ירושה קיים');
  chk(h8t.includes('מיתה'), 'בית 8: מיתה קיים');

  // בדוק בית 11 - הרחבה
  const h11=w.eval('MISHPAT_RULINGS.filter(function(r){return r.house===11;}).length');
  chk(h11>=5, 'בית 11: לפחות 5 נושאים (' + h11 + ')');
  const h11t=w.eval('MISHPAT_RULINGS.filter(function(r){return r.house===11;}).map(function(r){return r.topic;}).join(",")');
  chk(h11t.includes('קיום האהבה'), 'בית 11: קיום האהבה קיים');
  chk(h11t.includes('ידידות'), 'בית 11: ידידות קיים');

  // בדוק בית 12 - הרחבה
  const h12=w.eval('MISHPAT_RULINGS.filter(function(r){return r.house===12;}).length');
  chk(h12>=5, 'בית 12: לפחות 5 נושאים (' + h12 + ')');
  const h12t=w.eval('MISHPAT_RULINGS.filter(function(r){return r.house===12;}).map(function(r){return r.topic;}).join(",")');
  chk(h12t.includes('אויבים'), 'בית 12: אויבים קיים');
  chk(h12t.includes('כלא'), 'בית 12: כלא קיים');

  // סה"כ
  const total=w.eval('MISHPAT_RULINGS.length');
  chk(total>=100, 'MISHPAT_RULINGS סה"כ: לפחות 100 פריטים (' + total + ')');

  console.log('כשלים: ' + f);
  process.exit(f?1:0);
})();
