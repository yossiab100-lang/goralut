// שכבה 265 (1.11.2026): ניתוב פריטי הלימוד מתעלם מתחילית ⚠️ -
// "יום בחודש" נושא ⚠️ רק ביום רע בחודש, וביום טוב הפריט נשאר בדוח
// במקום לעבור לטאב הלימוד (באג תלוי-תאריך שנחשף 1.11.2026).
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2600));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('ohgRouteOf("⚠️ יום בחודש")')==='STUDY','הכותרת עם ⚠️ (יום רע) מנותבת ללימוד');
  chk(w.eval('ohgRouteOf("יום בחודש")')==='STUDY','הכותרת בלי ⚠️ (יום טוב) מנותבת ללימוד');
  chk(w.eval('ohgRouteOf("⚠️ גורל לדעת שום דבר בעולם, וסגולת ההריון [עמ׳ 189]")')==='STUDY','כותרת סטטית עם ⚠️ עדיין מנותבת');
  chk(w.eval('ohgRouteOf("גורל לדעת שום דבר בעולם, וסגולת ההריון [עמ׳ 189]")')==='STUDY','וגם בלי התחילית');
  chk(w.eval('ohgRouteOf("כותרת שאינה קיימת כלל 265")')==='KEEP','כותרת זרה נשארת בדוח (ברירת המחדל לא נפגעה)');
  chk(w.eval('ohgRouteOf("⚠️ כותרת שאינה קיימת כלל 265")')==='KEEP','גם עם ⚠️ - כותרת זרה נשארת בדוח');
  console.log(f===0?'כל בדיקות שכבה 265 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
