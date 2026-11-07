// שכבה 295: מנוע האחזור - recall, דירוג, סינונימים, שאילתות שדה (הבדיקה t296)
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('APP_BUILD_INFO.layer')>=295,'APP_BUILD_INFO.layer >= 295');

  const S=q=>JSON.parse(w.eval('JSON.stringify((function(){var r=irSearch295('+JSON.stringify(q)+');return {h:r.hits.length,s:r.syn.length,g:r.suggest, k:r.hits.slice(0,3).map(function(x){return x.key;}), sys:r.hits.slice(0,10).map(function(x){return !!x.sys;})};})())'));

  const chat=S('חתונה');
  chk(chat.h+chat.s>=20,'"חתונה": '+chat.h+' ישירות + '+chat.s+' בהרחבה (היה 0 בתת-מחרוזת)');
  chk(chat.s>0,'"חתונה" מגיעה לזיווג/נישואין דרך גוש ההרחבה הנפרד');
  const ref=S('רפואה');
  chk(ref.h+ref.s>=40,'"רפואה": '+ref.h+'+'+ref.s+' (היה 2)');
  const nes=S('נסיעה');
  chk(nes.h>=25,'"נסיעה" עם וריאנטים: '+nes.h);
  const hol=S('חולה');
  chk(hol.h>=40,'"חולה" תופס חולי/יחלה: '+hol.h);

  const nonSys=nes.sys.filter(x=>!x).length;
  chk(nonSys>=7,'דירוג: '+nonSys+'/10 הראשונות ב"נסיעה" הן לשון מקור, לא ⚙');

  const b7=S('בית:7');
  chk(b7.h>0,'בית:7 נותן '+b7.h+' תוצאות');
  const src=S('ממון מקור:הסודות');
  chk(src.h>0,'ממון מקור:הסודות נותן '+src.h);
  const gk=S('חולה גורל:כדורי');
  chk(gk.h>0,'חולה גורל:כדורי נותן '+gk.h);

  const typo=S('מסע');
  chk(typo.h>0||typo.s>0||typo.g.length>0,'"מסע" נענה (ישיר/הרחבה/הצעה)');

  const two=S('זה');
  chk(two.h>0&&two.s===0,'שאילתת 2 אותיות: תת-מחרוזת ('+two.h+')');

  w.eval('contentSearch287("חתונה")');
  const outEl=d.getElementById('content-search-out');
  chk((outEl.textContent||'').indexOf('תוצאות')>=0,'ה-UI מציג תוצאות');
  chk(!!outEl.querySelector('details'),'גוש "הרחבת חיפוש" קיים כ-details');

  w.eval('buildIR295()');
  const t0=Date.now();
  for(let i=0;i<20;i++) w.eval('irSearch295("נסיעה לחתונה")');
  const ms=Date.now()-t0;
  chk(ms<2000,'20 חיפושי שני מונחים: '+ms+'ms');

  console.log(f===0?'כל בדיקות שכבה 295 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
