// שכבה 304: פאנל הסכומים הישן (זיווג/מעוברת) מתמלא מכרטיסי השמות - בלי להקליד סכומים
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3500)); // buildNameLotCards עד 10x250ms
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('APP_BUILD_INFO.layer')>=304,'APP_BUILD_INFO.layer >= 304');
  chk(!!d.getElementById('nl-zvab-f0')&&!!d.getElementById('nl-meub-f0'),'כרטיסי הזיווג והמעוברת נבנו');

  // זיווג: דוד(14)+שרה(505)+רחל(238)+לאה(36)
  [['nl-zvab-f0','דוד'],['nl-zvab-f1','שרה'],['nl-zvab-f2','רחל'],['nl-zvab-f3','לאה']]
    .forEach(([id,v])=>{ d.getElementById(id).value=v; });
  d.getElementById('nl-zvab-kind').value='full';
  w.eval('runNlZivugOhg()');
  chk(d.getElementById('zv-b').value==='252','שיטה ב: zv-b = דוד+רחל = 252 (בלי התוספת, שהמנוע מוסיף בעצמו)');
  chk(d.getElementById('zv-a').value==='793','שיטה א: zv-a = ארבעת השמות = 793');

  // מספר קטן אינו דורס את הפאנל (הפאנל הישן עובד בגימטריה מלאה בלבד)
  d.getElementById('zv-b').value='77'; d.getElementById('zv-a').value='88';
  d.getElementById('nl-zvab-kind').value='small';
  w.eval('runNlZivugOhg()');
  chk(d.getElementById('zv-b').value==='77'&&d.getElementById('zv-a').value==='88',
    'מספר קטן: הפאנל הישן לא נדרס');

  // מעוברת שיטה א: שרה(505)+אברהם(248)+ניסן(170)+תשרי(910)=1833
  [['nl-meub-f0','שרה'],['nl-meub-f1','אברהם'],['nl-meub-f2','ניסן'],['nl-meub-f3','תשרי']]
    .forEach(([id,v])=>{ d.getElementById(id).value=v; });
  d.getElementById('nl-meub-kind').value='full';
  w.eval('runNlMeuberet()');
  chk(d.getElementById('zv-m').value==='1833','מעוברת: zv-m = 1833');
  d.getElementById('zv-m').value='55';
  d.getElementById('nl-meub-kind').value='small';
  w.eval('runNlMeuberet()');
  chk(d.getElementById('zv-m').value==='55','מספר קטן במעוברת: zv-m לא נדרס');

  console.log(f===0?'כל בדיקות שכבה 304 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
