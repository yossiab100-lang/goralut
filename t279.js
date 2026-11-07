// שכבה 279: תיקוני סקירת 10 המפתחים - ולידציית עברית, escHtml, srcVerifyOf, מודלים
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // 1. פסק שווא על קלט לא-עברי נחסם
  d.getElementById('sds-n').value='David'; d.getElementById('sds-m').value='Rachel';
  w.eval('runSodotStar()');
  let o=d.getElementById('sds-out').textContent;
  chk(/אותיות עבריות/.test(o)&&!/נוגה|חמה/.test(o),'כוכב הלידה: David/Rachel ← הודעה, לא פסק');
  d.getElementById('sds-n').value='דוד'; d.getElementById('sds-m').value='רחל';
  w.eval('runSodotStar()');
  chk(/252/.test(d.getElementById('sds-out').textContent),'קלט עברי תקין עדיין עובד (252)');
  d.getElementById('amnch-n').value='abc'; d.getElementById('amnch-m').value='רחל'; d.getElementById('amnch-d').value='ראשון';
  w.eval('runAmNachlot()');
  chk(/אותיות עבריות/.test(d.getElementById('amnch-out').textContent),'נחלות: קלט לטיני נחסם');
  d.getElementById('ammsa-n').value='123'; d.getElementById('ammsa-c').value='צפת';
  w.eval('runAmMasa()');
  chk(/אותיות עבריות/.test(d.getElementById('ammsa-out').textContent),'המשא: ספרות נחסמות');
  d.getElementById('ammsa-n').value='דוד';
  w.eval('runAmMasa()');
  chk(/584/.test(d.getElementById('ammsa-out').textContent),'המשא: דוד+צפת=584 עדיין עובד');
  d.getElementById('amzv-h').value='יצחק'; d.getElementById('amzv-w').value='יעל';
  w.eval('runAmZivug()');
  chk(/30/.test(d.getElementById('amzv-out').textContent),'זיווג: הדוגמה המאומתת עדיין עוברת');

  // 2. עשיריות: שאלה קצרה - הודעה ולא "?"
  d.getElementById('qC').value='שלום';
  w.eval('runSodotAsiriyot()');
  o=d.getElementById('achaiC-out').textContent;
  chk(/קצרה מכפי שהשיטה דורשת/.test(o)&&o.indexOf('?')<0,'עשיריות: מילה אחת ← הודעה, בלי שורות ?');
  d.getElementById('qC').value='דוד בן משה האקח המתנה מן האיש דן בן נטרונאי';
  w.eval('runSodotAsiriyot()');
  chk(/הפמליא של מעלה/.test(d.getElementById('achaiC-out').textContent),'דוגמת הדפוס המלאה עדיין משוחזרת');

  // 3. srcVerifyOf סלחני לגרשיים
  const v1=w.eval('JSON.stringify(srcVerifyOf("ישא ברכה עמ׳ קכד"))');
  const v2=w.eval('JSON.stringify(srcVerifyOf(\'יש"א ברכה דף ז\'))');
  const v3=w.eval('JSON.stringify(srcVerifyOf("יש״א ברכה"))');
  chk(v1!=='null'&&v2!=='null'&&v3!=='null',"שלושת כתיבי יש\"א ברכה מזוהים");
  chk(JSON.parse(v1).book===JSON.parse(v3).book,'אותו ספר לכל הכתיבים');

  // 4. רשם המחלוקות: אין "[עמ׳ דף"
  const gh=w.eval('(typeof gateDisputesHtml==="function")?gateDisputesHtml():""');
  chk(gh.indexOf('עמ׳ דף')<0&&/דף י/.test(gh),'אין עוד "[עמ׳ דף י״ז]" והדף מוצג');

  // 5. escHtml על תשובת ה-AI ובהיסטוריה - בקוד
  const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
  chk(src.indexOf("missWarn + `${escHtml(text).replace(")>=0,'תשובת ה-AI עוברת escHtml');
  chk(src.indexOf("${escHtml(m.q||'(ללא שאלה)')}")>=0,'שאלת ההיסטוריה עוברת escHtml');
  chk(src.indexOf('${escHtml(name)}</title>')>=0,'כרטיס ההדפסה הישן ממוגן');
  // gemBreakdownWith: אזהרת אפס-עברית
  chk(/אין אותיות עבריות - ערך 0/.test(src),'פירוט הגימטריה מתריע על מילה לא-עברית');

  // 6. שרשרת המודלים
  const chain=JSON.parse(w.eval('JSON.stringify(AI_MODEL_CHAIN)'));
  chk(chain[0]==='claude-sonnet-5-5','sonnet-5-5 ראשון (חלון 1M)');
  chk(chain.indexOf('claude-sonnet-4-5-20250929')<0,'המזהה שפג (30.11.2026) הוסר');
  chk(chain.indexOf('claude-sonnet-4-5')>=0&&chain.indexOf('claude-haiku-5-5')>=0,'שאר השרשרת נשמרה');

  // 7. hasHeb279 יחידתית
  chk(w.eval('hasHeb279("דוד")')===true&&w.eval('hasHeb279("David")')===false&&w.eval('hasHeb279("")')===false,'hasHeb279 תקינה');

  console.log(f===0?'כל בדיקות שכבה 279 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
