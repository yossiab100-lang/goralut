// t318 - שכבה 316: רשומות התבנית מיוחסות לכלל עמ׳ 254; תיקון עזר-לעיר
const {JSDOM}=require('jsdom');const fs=require('fs');
const book=fs.readFileSync('/home/claude/srcs/netiv_or_haganuz_v2.txt','utf8');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת0-9]/g,'');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=316,'שכבה 316+');

  // 1. ציטוט הכלל נאמן לעמ׳ 254
  const i=book.indexOf('===== עמ׳ 254 =====');
  const pg254=sq(book.slice(i, book.indexOf('===== עמ׳ 255')));
  chk(pg254.indexOf(sq('עיקר המשפט ידיעת הממוסך והממוזג אם כפי הבתים ואם כפי הצורות'))>=0,'לשון הכלל בעמ׳ 254');
  chk(pg254.indexOf(sq('ואם הצורה טובה בבית הטוב אזי תדע כי טובתו שלימה'))>=0,'והמשכה');
  chk(pg254.indexOf(sq(w.eval('GENRULE316_SRC').match(/"([^"]+)"/)[1]))>=0,'והקבוע במערכת נושא אותה');

  // 2. הזיהוי: 45 תבניות, ואף אחת עם רשימות
  const n=w.eval('MISHPAT_RULINGS.filter(isGenRule316).length');
  chk(n===45,'45 רשומות תבנית ('+n+')');
  chk(w.eval('MISHPAT_RULINGS.filter(isGenRule316).every(function(r){return !(r.lists&&r.lists.length);})')===true,
    'ואף אחת אינה נושאת רשימות (ולכן אינה פסק)');

  // 3. עזר לעיר: עמ׳ 372, והלשון שם
  const z=JSON.parse(w.eval('JSON.stringify(MISHPAT_RULINGS.find(function(r){return /עזר לעיר/.test(r.topic);}))'));
  chk(Number(z.pg)===372,'עזר לעיר: עמ׳ '+z.pg);
  const pg372=sq(book.slice(book.indexOf('===== עמ׳ 372'), book.indexOf('===== עמ׳ 373')));
  chk(pg372.indexOf(sq('השואל אם יזיק מאורב לאנשי העיר'))>=0,'ולשון נזק-מאורב אכן בעמ׳ 372');

  // 4. הפרומפט: לרשומת תבנית בבית השאלה - הייחוס הכפול
  d.getElementById('dt-date').value='2026-10-20'; d.getElementById('dt-time').value='13:00';
  d.getElementById('qtext').value='האם יהיו לי בנים';  // בית ה: הבנים = תבנית
  for(let t=0;t<12;t++){ w.eval('randomMothers()'); if(w.eval('lastAll&&lastAll.length')===16) break; }
  await new Promise(r=>setTimeout(r,1400));
  const caps=[];
  w.fetch=function(u,o){ try{caps.push(JSON.parse(o.body).messages[0].content);}catch(e){} return Promise.resolve({ok:true,status:200,json:()=>Promise.resolve({content:[{type:'text',text:'x'}],stop_reason:'end_turn'})}); };
  try{ w.eval('askAIInterpretation()'); }catch(e){}
  await new Promise(r=>setTimeout(r,2400));
  const main=caps.find(c=>String(c).indexOf('═══ בקשת השלמה ═══')<0)||'';
  chk(/הנושא נדון בעמ׳ \d+; הנוסח שלהלן הוא ⚙ יישום/.test(main),'הייחוס הכפול בפרומפט');
  chk(main.indexOf('אור הגנוז עמ׳ 254')>=0,'עם עמוד הכלל');

  const ra=w.eval('runAllAudits285()');
  chk(ra.ok===true,'כל האודיטים ירוקים');
  console.log(f===0?'כל בדיקות שכבה 316 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
