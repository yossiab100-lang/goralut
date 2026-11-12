// שכבה 314: טענות האימות של פסקי אתה-בן-אדם מיושרות לטקסט המלא (פגינציית v2)
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
const book=fs.readFileSync('/home/claude/srcs/netiv_or_haganuz_v2.txt','utf8');
const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const page=n=>{const i=book.indexOf('===== עמ׳ '+n+' =====');return book.slice(i,book.indexOf('===== עמ׳',i+10));};
const squash=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת0-9]/g,'');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('APP_BUILD_INFO.layer')>=314,'APP_BUILD_INFO.layer >= 314');
  chk(src.indexOf('[ואותה לשון ממש בנתיב אור הגנוז עמ׳ 110, ושם היא מאומתת מול טקסט מלא; נבדק 20.10.2026]')<0,
    'הטענה הישנה הגורפת הוסרה מכל ארבעת המופעים');

  // 1. נשוא ראש: הטענה אומרת עמ׳ 109, והלשון אכן שם מילה-במילה
  chk(src.indexOf('עמ׳ 109, אומתה מילה במילה')>=0,'טענת עמ׳ 109 קיימת');
  chk(squash(page(109)).indexOf(squash('אתה בן אדם תחיה שנים רבות ואתה בעל מזל טוב'))>=0,'והלשון אכן בעמ׳ 109');

  // 2. עסקיך בצער: עמ׳ 110 מילה-במילה
  chk(squash(page(110)).indexOf(squash('אני רואה שאתה שואל על עסקיך בצער'))>=0,'לשון עסקיך-בצער בעמ׳ 110');

  // 3. שתי הטענות המיושרות: מוצהר שלשון זהה לא אותרה
  chk((src.match(/לשון זהה לא אותרה בטקסט המלא - נבדק 12\.11\.2026/g)||[]).length===2,'שתי הטענות המיושרות במקומן');
  // ובאמת איננה: הלשון של 16254 אינה בעמודי הפסקים
  const reg=squash(page(109)+page(110)+page(111)+page(112)+page(113));
  chk(reg.indexOf(squash('אבשרך בשורה טובה וישמח לבך וכל מה שאתה שואל'))<0,'ואכן אין לשון זהה לה בעמ׳ 109-113');

  const ra=w.eval('runAllAudits285()');
  chk(ra.ok===true,'כל האודיטים הרשומים ירוקים');

  console.log(f===0?'כל בדיקות שכבה 314 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
