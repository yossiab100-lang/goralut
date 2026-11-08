// שכבה 284: מובייל וניווט - מאתר בניווט, ניגודיות, רשת נושאים
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');

  // CSS
  chk(/\.src\{font-size:0\.65625rem;color:#6b6056/.test(src),"ניגודיות הערות המקור תוקנה (הגודל ב-rem משכבה 310)");
  chk(/\.g4\{ grid-template-columns:repeat\(3,1fr\) !important/.test(src),'נושאים 3 עמודות במובייל');
  chk(/min-height:44px/.test(src),'גודל מגע 44px');
  chk(/\.nav-tabs, \.nav-groups\{ flex-wrap:nowrap; overflow-x:auto/.test(src),'פס הטאבים נגלל במובייל');

  // מאתר הניווט
  const nf=d.getElementById('nav-finder');
  chk(!!nf&&!!d.getElementById('nav-finder-out'),'שדה המאתר בניווט הדביק');
  w.eval('navFinder284("זינאתי")');
  const out=d.getElementById('nav-finder-out');
  chk(/זינאתי/.test(out.textContent)&&out.querySelectorAll('button').length>=1,'המאתר מוצא מהניווט');
  // לחיצה מנווטת ומנקה
  out.querySelector('button').click();
  await new Promise(r=>setTimeout(r,120));
  const on=d.querySelector('.sec.on');
  chk(!!on&&on.id==='s-zinati','הלחיצה ניווטה לטאב הזינאתי');
  chk(out.innerHTML===''&&nf.value==='','השדה והתוצאות התנקו אחרי הניווט');
  // המאתר המקורי בטאב החיפוש לא נשבר
  w.eval('goralFinder("עשיריות")');
  chk((d.getElementById('goral-finder-out').innerHTML.match(/<button/g)||[]).length>=2,'המאתר המקורי בטאב החיפוש עדיין עובד');
  // קלט קצר לא שובר
  w.eval('navFinder284("א")');
  chk(d.getElementById('nav-finder-out').innerHTML==='','קלט קצר - ריק');
  // הנרמול המשופר: סופיות וכתיב חסר
  w.eval('goralFinder("עשירות")');
  chk((d.getElementById('goral-finder-out').innerHTML.match(/<button/g)||[]).length>=2,'כתיב חסר עשירות מוצא את העשיריות');
  w.eval('goralFinder("חשבוני")');
  chk(/חשבוני ספר הסודות/.test(d.getElementById('goral-finder-out').textContent),'הטאב החדש עדיין נמצא');

  console.log(f===0?'כל בדיקות שכבה 284 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
