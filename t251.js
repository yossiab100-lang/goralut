// שכבה 251 (עודכן בשכבה 312): נקיון הדבקות ה-OCR בנתונים
// עד 311 הנתונים נשאו את ההדבקות כפי שנסרקו ("כשהולכתביושר") ו-ocrUnglue
// הייתה המפרידה. בשכבה 312, אחרי אימות כל זוג מול הדפוס (נתיב אור הגנוז v2,
// יש"א ברכה, הסודות), ההפרדה הוחלה בנתונים עצמם. הבדיקה הזו שומרת עכשיו את
// ההפך: שום הדבקה ידועה לא קיימת עוד בנתונים, והשומר (OCR_GLUED+audit) שלם.
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2200));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('typeof ocrUnglue==="function"'), 'ocrUnglue קיים (ככלי וכתיעוד)');
  const n585=w.eval('typeof BIUR585!=="undefined"?BIUR585.length:0');
  chk(n585>=16, 'BIUR585: 16 שורות לפחות (' + n585 + ')');

  // 1. אף הדבקה ידועה אינה קיימת עוד בנתוני BIUR585
  const glued585=w.eval('(function(){ var hits=[]; BIUR585.forEach(function(r){ ocrGluedFound(r.txt).forEach(function(g){ hits.push(g); }); }); return hits.join(","); })()');
  chk(glued585==='', 'BIUR585 נקי מהדבקות (312: הופרדו בנתונים אחרי אימות מול הדפוס)'+(glued585?(' - נותרו: '+glued585):''));

  // 2. הצורות המופרדות, כלשון הדפוס, נמצאות בנתונים
  const sep1=w.eval('BIUR585.some(function(r){ return r.txt.indexOf("כשהולכת ביושר")>=0; })');
  chk(sep1===true, '"כשהולכת ביושר" מופרדת בנתונים [אור הגנוז עמ׳ 585-588]');
  const sep2=w.eval('BIUR585.some(function(r){ return r.txt.indexOf("מכוכב צדק")>=0; })');
  chk(sep2===true, '"מכוכב צדק" מופרדת בנתונים');

  // 3. כל המערכת נקייה: סריקת מקבצי הנתונים המרכזיים בעזרת השומר
  const sweep=w.eval(`(function(){
    var hits=[];
    var scan=function(name,txts){ txts.forEach(function(t){ ocrGluedFound(t).forEach(function(g){ hits.push(name+':'+g); }); }); };
    try{ scan('BIUR585', BIUR585.map(function(r){return r.txt;})); }catch(e){}
    try{ scan('MISHPAT', MISHPAT_COND.map(function(r){return r.q;})); }catch(e){}
    try{ scan('KADURI', KADURI_COND.map(function(r){return r.q||'';}).concat(KADURI_COND.map(function(r){return r.q2||'';}))); }catch(e){}
    try{ var P=PLANET_FIGURE_INTERP; Object.keys(P).forEach(function(pl){ Object.keys(P[pl]).forEach(function(b){ ocrGluedFound(P[pl][b]).forEach(function(g){ hits.push('INTERP:'+g); }); }); }); }catch(e){}
    return hits.slice(0,8).join(" | ");
  })()`);
  chk(sweep==='', 'גם ספר המשפט, כדורי ולוח הפירושים נקיים'+(sweep?(' - '+sweep):''));

  // 4. השומר עצמו שלם: ocrUnglue עדיין מפרידה נכון, והאודיט ירוק
  chk(w.eval('ocrUnglue("והיא מכוכבצדק כשהולכתביושר")')==='והיא מכוכב צדק כשהולכת ביושר', 'ocrUnglue עובדת ככלי');
  const audt=w.eval('(typeof ocrUngluedAudit==="function")?ocrUngluedAudit():{ok:false,verdict:"לא נמצאה"}');
  chk(audt.ok, 'ocrUngluedAudit: ' + (audt.verdict||''));
  const ng=w.eval('typeof OCR_GLUED!=="undefined"?OCR_GLUED.length:0');
  chk(ng>=20, 'OCR_GLUED: לפחות 20 זוגות (' + ng + ')');

  console.log('כשלים: ' + f);
  process.exit(f?1:0);
})();
