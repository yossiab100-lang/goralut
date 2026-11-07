// שכבה 257: יישור סיווג התנועה לחלוקה הקנונית 6-6-4 + פתרון בר הלחי
// [יש״א ברכה דפים ח׳-י׳, אומת מילה במילה מול הסריקה 26.10.2026; הכרעת המשתמש 26.10]
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2400));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  const vc=b=>w.eval('getVectorClass("'+b+'").cls');

  // ארבע הכלליות שקולות [יש"א ברכה דף י']
  for(const [b,n] of [['0000','דרך'],['1111','קהלה'],['0110','סוהר'],['1001','חיבור']])
    chk(/שקולה/.test(vc(b)), n+' ('+b+') = שקולה (כללית): '+vc(b));

  // שש הקיימות נכנסות [דף ח']
  for(const [b,n] of [['1100','כבוד נכנס'],['1010','ממון נכנס'],['1110','שפל ראש'],['0100','בר הלחי'],['1101','לבן'],['1000','סף נכנס']])
    chk(/נכנסת/.test(vc(b)), n+' ('+b+') = נכנסת: '+vc(b));

  // שש המתנענעות יוצאות [דף ט']
  for(const [b,n] of [['0111','נשוא ראש'],['0011','כבוד יוצא'],['0101','ממון יוצא'],['1011','אדום'],['0010','סריס נלחם'],['0001','סף יוצא']])
    chk(/יוצאת/.test(vc(b)), n+' ('+b+') = יוצאת: '+vc(b));

  // אדום: הרישום הישן "יוצאת ונכנסת" נמסר בהערה
  const adom=w.eval('JSON.stringify(getVectorClass("1011"))');
  chk(/יוצאת ונכנסת/.test(adom)&&/257/.test(adom),'אדום: הרישום הישן נמסר והיישור מתועד');

  // המקור המאומת נקוב בשקולות
  const sohar=w.eval('JSON.stringify(getVectorClass("0110"))');
  chk(/יש״א ברכה דף י׳/.test(sohar),'סוהר: המקור המאומת נקוב');
  chk(/בבית של קיימה נק׳ קיימת/.test(sohar),'כלל הבית לצורה כללית [דף י׳] מצוטט');

  // המחלוקת נפתרה
  const TA=w.eval('JSON.stringify(tnuaDisputeAudit())');
  chk(/"ok":true/.test(TA)&&/יושרו/.test(TA),'tnuaDisputeAudit: הלוחות יושרו');

  // בר הלחי: הדגל האדום הוסר והוחלף בהכרעה
  const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
  chk(!/🔴 הקוד אינו תואם אף אחד מהשניים/.test(src),'בר הלחי: הדגל האדום הוסר');
  chk(/הוכרע 26\.10\.2026 \(שכבה 257\): נכנסת\/קיימת/.test(src),'בר הלחי: ההכרעה מתועדת עם הדפוס');

  // ספירת נכנסות בבתי המפתח אינה מונה עוד את הכלליות:
  // מפה שבה בית 2 = סוהר chk שהיא לא נספרת כנכנסת
  const cnt=w.eval('(function(){var c=0;["0110","1001"].forEach(function(b){var r=getVectorClass(b);if(/נכנסת/.test(r.cls))c++;});return c;})()');
  chk(cnt===0,'סוהר וחיבור אינם נספרים עוד כנכנסות ('+cnt+')');

  console.log(f===0?'כל בדיקות שכבה 257 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
