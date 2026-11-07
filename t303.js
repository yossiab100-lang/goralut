// שכבה 303: הטלה מודרכת - תרגול זיהוי צורות מעל המנועים הקיימים
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('APP_BUILD_INFO.layer')>=303,'APP_BUILD_INFO.layer >= 303');

  // 1. המפה הפנימית של התרגול עקבית עם מנוע הגזירה האמיתי
  const all=JSON.parse(w.eval('JSON.stringify(practiceAll303())'));
  chk(all.length===16,'practiceAll303 מחזירה 16 בתים ('+all.length+')');
  chk(all[0]==='1100','אמא א׳: 1100');
  chk(all[4]==='1010','בת א׳ = ראשי ארבע האמהות: 1010');
  const comb=(a,b)=>w.eval('combine('+JSON.stringify(a)+','+JSON.stringify(b)+')');
  chk(all[12]===comb(all[8],all[9])&&all[13]===comb(all[10],all[11]),'העדים = צירופי הנכדים (combine האמיתי)');
  chk(all[14]===comb(all[12],all[13]),'הדיין = צירוף שני העדים');
  chk(all[15]===comb(all[14],all[0]),'בית ט״ז = דיין+אמא א׳');

  // 2. בניית הכרטיסייה
  chk(w.eval('buildPractice303()')===true,'buildPractice303 נבנתה');
  chk(['s1','s2','s3','s4'].every(s=>!!d.getElementById('pr-sel-'+s)),'ארבעת בוררי השלבים קיימים');

  // 3. זרימת בדיקה: ריק -> שגוי -> נכון (ניקוד פעם אחת בלבד)
  w.eval('practiceCheck303("s1")');
  chk(/בחר צורה קודם/.test(d.getElementById('pr-out-s1').textContent),'בלי בחירה: "בחר צורה קודם"');
  const wrong=JSON.parse(w.eval('JSON.stringify(FIGS.map(function(x){return x.b;}))')).find(b=>b!==all[0]);
  d.getElementById('pr-sel-s1').value=wrong;
  w.eval('practiceCheck303("s1")');
  const o1=d.getElementById('pr-out-s1').textContent;
  chk(/✗/.test(o1)&&/התשובה/.test(o1),'תשובה שגויה: ✗ עם התשובה הנכונה');
  d.getElementById('pr-sel-s1').value=all[0];
  w.eval('practiceCheck303("s1")');
  chk(/✓ נכון/.test(d.getElementById('pr-out-s1').textContent),'תשובה נכונה: ✓ עם שם הצורה');
  w.eval('practiceCheck303("s1")');
  chk(w.eval('PRACTICE303.score')===1,'ניקוד נספר פעם אחת גם אחרי בדיקה חוזרת');
  chk(/1 מתוך 4/.test(d.getElementById('pr-score').textContent),'שורת הניקוד מתעדכנת');

  // 4. פתיחה במפה המלאה: האמהות מוזרמות למנוע
  w.eval('practiceOpenMap303()');
  await new Promise(r=>setTimeout(r,400));
  const ms=[0,1,2,3].map(i=>d.getElementById('m'+i).value);
  chk(ms.join(',')==='1100,0110,1001,0011','m0-m3 קיבלו את אמהות התרגול');
  chk(d.getElementById('qtext').value==='','שדה השאלה נוקה');

  console.log(f===0?'כל בדיקות שכבה 303 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
