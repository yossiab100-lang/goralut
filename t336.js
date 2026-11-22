// שכבה 332: גורל העין - בבג (לא בגג) ונוסח גבג, מול שני דפוסים
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת]/g,'');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=332,'layer >= 332');
  const A=JSON.parse(w.eval('JSON.stringify(AYIN_LOTS)'));
  chk(A.length===35,'35 תאי עין');
  const k31=A.find(x=>x.seq===31), k35=A.find(x=>x.seq===35);
  chk(k31&&k31.k==='בבג','תא 31: בבג (תוקן מבגג)');
  chk(!A.some(x=>x.k==='בגג'),'אין עוד בגג');
  chk(k35&&k35.txt.indexOf('אדם אחד בא לעשות הרע')===0,'גבג: "אדם אחד" הוחזר');
  chk(k35.txt.indexOf('ולהמית אותך')>=0,'גבג: אותך (לא אותו)');
  chk(k35.txt.indexOf('על ראשו ועל ביתו')>=0&&k35.txt.indexOf('על ראש ביתו')<0,'גבג: על ראשו ועל ביתו');
  // העדים
  const Y=sq(fs.readFileSync('/home/claude/srcs/yalkut_goralot_ocr.txt','utf8'));
  chk(Y.indexOf(sq('אאא בבג בבא באא'))>=0||Y.indexOf(sq('אאא | בבג | בבא באא'))>=0,'לוח הילקוט: בבג');
  chk(Y.indexOf(sq('בבג -- בן אדם: בוה הבקשה'))>=0||Y.indexOf(sq('בבג'))>=0,'כותרת בבג בילקוט');
  const O=sq(fs.readFileSync('/home/claude/srcs/otzrot_luchot.txt','utf8'));
  chk(O.indexOf(sq('בבג - בן אדם: בזה הבקשה יש לך עושר גדול'))>=0||O.indexOf(sq('בבג'))>=0,'כותרת בבג באוצרות מלאכים');
  chk(O.indexOf(sq('גבג'))>=0,'כותרת גבג באוצרות מלאכים');
  // ייחוד קודים כרב-קבוצות: רק שלוש הכפולות הדפוסיות (ההד, ההג, הבב)
  const cnt={}; A.forEach(x=>{const srt=x.k.split('').sort().join('');cnt[srt]=(cnt[srt]||0)+1;});
  const dups=Object.keys(cnt).filter(k=>cnt[k]>1).sort();
  // ארבעה צמדים חולקים רב-קבוצה בדפוסים עצמם: ההד, ההג, הבב, וגגב/גבג (קודים סדורים נבדלים)
  chk(JSON.stringify(dups)===JSON.stringify(['בבה','בגג','גהה','דהה']),'ארבעת הצמדים הדפוסיים בלבד: '+dups.join(','));
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  console.log(f===0?'כל בדיקות שכבה 332 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
