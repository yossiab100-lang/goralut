// שכבה 329: גורל העשיריות - "שמו ושם אביו" (לא אמו), ועד ווארשא תרס"ד החדש
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת]/g,'');
const fold=t=>sq(t).replace(/[עקצ]/g,'ק').replace(/[דר]/g,'ר').replace(/[וי]/g,'ו')
  .replace(/[בכ]/g,'כ').replace(/[חהת]/g,'ח').replace(/[גנ]/g,'נ').replace(/[סש]/g,'ס');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=329,'layer >= 329');
  const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
  // התיקון באפליקציה
  chk(src.indexOf('כותבים שם השואל ואביו ואת השאלה')>=0,'טקסט השיטה: ואביו');
  chk(src.indexOf('כותבים שם השואל ואמו ואת השאלה')<0,'טקסט "ואמו" הישן איננו');
  chk(src.indexOf('ראשית יכתוב השואל שמו ושם אביו, ואח״כ יכתוב שאלתו')>=0,'לשון הדפוס: ושם אביו');
  chk(src.indexOf('דוד בן משה האקח המתנה מן האיש דן בן נטרונאי')>=0,'הדוגמה שבתיבה = דוגמת הדפוס');
  chk(src.indexOf('דוד בן רחל')<0,'הדוגמה הבדויה "דוד בן רחל" איננה');
  // העדים בדפוס
  const SOD=sq(fs.readFileSync('/home/claude/srcs/sefer_hasodot.txt','utf8'));
  chk(SOD.indexOf(sq('ראשית יכתוב השואל שמו ושם אביו ואח״כ יכתוב שאלתו'))>=0,'עד ספר הסודות 151: ושם אביו');
  const AS=fs.readFileSync('/home/claude/srcs/asiriyot.txt','utf8');
  // צורת ה-OCR של העד: אניו=אביו (בלבול ב/נ), נן=בן, טיצווק=מיצחק - מתועד בשכבה 329
  chk(sq(AS).indexOf(sq('ראשית יכתוב השואל שמו ושם אניו'))>=0,'עד ווארשא (OCR): "שמו ושם אניו" (=אביו)');
  chk(sq(AS).indexOf(sq('ראובן נן יוסף'))>=0&&fold(AS).indexOf(fold('האקנה בית'))>=0,'דוגמת כלל א׳ בווארשא: ראובן בן יוסף האקנה בית');
  chk(sq(AS).indexOf(sq('דוד בן משה האקח המתנה מן האיש דן בן נטרונאי'))>=0
    ||fold(AS).indexOf(fold('דוד בן משה האקח המתנה מן האיש דן בן נטרונאי'))>=0,'הדוגמה העובדת בווארשא: דוד בן משה');
  // ציטוט ההיתר שבאפליקציה נמצא בעד החדש (קיפול - OCR רועש)
  chk(fold(AS).indexOf(fold('יתעורר בה הגורל להודיע האמת מן ספק הצפון והנעלם'))>=0
    ||fold(AS).indexOf(fold('יתעורר בה הגורל לרודיע'))>=0,'ציטוט ההיתר [המבוא] בעד ווארשא');
  // המנוע לא השתנה: הדוגמה המלאה עדיין מפוענחת
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  console.log(f===0?'כל בדיקות שכבה 329 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
