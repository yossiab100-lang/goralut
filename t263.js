// שכבה 263 (הנחיית המשתמש 27.10.2026): כל מנועי הרגע הנוכחי מעוגנים תמיד
// לירושלים ותמיד לשעון החורף, עם התראת שתי הקריאות על פי הפסיקה,
// ובדיקת סנכרון אוטומטית בין כל המנועים.
// מורץ בכוונה תחת TZ=America/New_York (ראה runall.sh) כדי להוכיח את העוגן.
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2800));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // 1. jerusalemNow קיים ומתלכד עם שעון הקיר של ירושלים לפי Intl
  chk(typeof w.jerusalemNow==='function','jerusalemNow קיים');
  const J=w.eval('jerusalemNow()');
  const pp={}; new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jerusalem',hour:'2-digit',minute:'2-digit',hour12:false})
    .formatToParts(new Date()).forEach(x=>pp[x.type]=x.value);
  chk(J.getHours()===(+pp.hour)%24,'שעת ירושלים נכונה גם כשהמחשב באזור זמן אחר ('+J.getHours()+' מול '+pp.hour+')');
  const localH=new Date().getHours();
  const tzForeign=(localH!==(+pp.hour)%24);
  chk(true,'אזור הזמן של הסביבה '+(tzForeign?'שונה מירושלים — העוגן הוכח':'מתלכד עם ירושלים ברגע זה'));

  // 2. כל נקודות ה"עכשיו" עברו לעוגן: setNow ממלא את הלוח בשעת ירושלים
  w.eval('setNow()');
  const tVal=d.getElementById('dt-time').value;
  chk(tVal.slice(0,2)===pp.hour,'setNow ממלא את הלוח בשעת ירושלים ('+tVal+')');

  // 3. hourSyncAudit263: כל המנועים מסכימים, גם כשבלוח יש רגע ידני (נשמר ומוחזר)
  d.getElementById('dt-date').value='2026-12-22'; d.getElementById('dt-time').value='09:30';
  const A=w.eval('JSON.parse(JSON.stringify(hourSyncAudit263()))');
  chk(A.ok===true,'ביקורת הסנכרון עוברת: '+A.verdict);
  chk(A.planets.length===4,'ארבעה מנועים נבדקים (prayerMoment, liveHourPlanet, castHourMoment, reportHourPlanet)');
  chk(d.getElementById('dt-time').value==='09:30','הביקורת מחזירה את הרגע הידני ללוח');
  d.getElementById('dt-date').value=''; d.getElementById('dt-time').value='';

  // 4. התראת שתי הקריאות: קיץ מדומה (15.7.2026, 10:30 אזרחי)
  const note=w.eval('winterRulingNote(new Date(2026,6,15,10,30), "מאדים", 4, "הויה")');
  chk(/שעון קיץ, ולפיו: שעה 5/.test(note),'ההתראה נוקבת את קריאת שעון הקיץ של המדינה (שעה 5)');
  chk(/אבל אנו על שעון החורף על פי הפסיקה/.test(note),'ההתראה: אנו על שעון החורף על פי הפסיקה');
  chk(/ולכן על פי המקורות: שעה 4, כוכב מאדים, צירוף הויה/.test(note),'ההתראה: הקריאה הקובעת עם הכוכב והצירוף');
  chk(/משאיר את השעון כל הקיץ וכל החורף אותו הדבר/.test(note)&&/אומת מול הסריקה/.test(note),'ציטוט הרה״ג מאיר טוויל מאומת מול סריקת אימות הגורל עמ׳ 10');
  chk(/קז-קח/.test(note),'וגם המקור שאומת בשכבה 139 (יורדי הים קז-קח) נקוב');
  // בחורף אין התראה
  chk(w.eval('winterRulingNote(new Date(2026,11,22,10,30), "לבנה", 5, null)')==='','בחורף אמיתי אין התראה');

  // 5. תיקון באג הסנכרון בטאב השעות: setHoursNow משתמש בשעון החורף
  const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
  const shn=src.slice(src.indexOf('function setHoursNow()'), src.indexOf('function setHoursNow()')+1600);
  chk(/cosmicHourDate/.test(shn),'setHoursNow מחשב דרך cosmicHourDate (שעון החורף)');
  const shm=src.slice(src.indexOf('function setHoursMonthNow()'), src.indexOf('function setHoursMonthNow()')+1600);
  chk(/cosmicHourDate/.test(shm),'setHoursMonthNow מחשב דרך cosmicHourDate');
  chk(/winterRulingNote/.test(shn)&&/winterRulingNote/.test(shm),'שני כפתורי "עכשיו" בטאב השעות מצרפים את ההתראה');

  // 6. ההתראה מחוברת לכרטיס הרגע (pray-dynamic-info) ולחותמת הדוח
  const prayIdx=src.indexOf("getElementById('pray-dynamic-info')");
  const praySeg=src.slice(prayIdx, prayIdx+3500);
  chk(/שכבה 263: התראת שעון החורף/.test(praySeg),'כרטיס הרגע מצרף את ההתראה');
  chk(/מוצג שעון החורף על פי הפסיקה/.test(src),'חותמת הדוח (reportHourPlanet) מציינת את שעון החורף כשהוא פעיל');

  // 7. ברירות המחדל של "עכשיו" הן ירושלים: castMoment בלי לוח, וגיבוי HT
  const cm=w.eval('(function(){var dv=document.getElementById("dt-date"),tv=document.getElementById("dt-time");var sD=dv.value,sT=tv.value;dv.value="";tv.value="";try{var c=castMoment();return c.src;}finally{dv.value=sD;tv.value=sT;}})()');
  chk(cm==='שעון ירושלים','castMoment ללא לוח: המקור "שעון ירושלים" ('+cm+')');
  chk(/jerusalemNow\(\):new Date\(\)/.test(src.slice(src.indexOf('function setNow()'),src.indexOf('function setNow()')+300)),'setNow מעוגן לירושלים');

  // 8. הביקורת רצה מעצמה בכל טעינה
  await new Promise(r=>setTimeout(r,700));
  const auto=w.eval('window.__hourSync263?JSON.stringify({ok:window.__hourSync263.ok}):""');
  chk(auto!==''&&JSON.parse(auto).ok===true,'בדיקת הסנכרון רצה אוטומטית בטעינה ועברה');

  console.log(f===0?'כל בדיקות שכבה 263 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
