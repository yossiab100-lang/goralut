// שכבה 255: טאב לכל גורל — פיצול הכרטיסים לכרטיסיות עצמאיות עם ביאור אחיד
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2400));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // כל הכרטיסיות החדשות קיימות, ולכל אחת ביאור "מה הגורל הזה עושה" + מקור
  const secs=['metush','kaduri','ohg-zivug','ohg-zvgk','ohg-haim','ohg-gnv','ohg-arst','ohg-rvsh','ohg-koldavar','ohg-med','ohg-side','ohg-ritual'];
  for(const s of secs){
    const el=d.getElementById('s-'+s);
    if(!el){ chk(false,'s-'+s+' לא קיים'); continue; }
    chk(/מה הגורל הזה עושה/.test(el.textContent),'s-'+s+': ביאור "מה הגורל הזה עושה"');
    chk(/מקור:/.test(el.textContent),'s-'+s+': שורת מקור');
  }

  // הכרטיסים המקוריים עברו פנימה (מזהים נשמרו)
  const inSec=(cid,sec)=>{const el=d.getElementById(cid);return el&&el.closest('#s-'+sec);};
  chk(inSec('metush-tbl-card','metush')&&inSec('metush-calc-card','metush'),'מתושלח: שני הכרטיסים בכרטיסייה');
  chk(inSec('kaduri-card','kaduri'),'כדורי: הכרטיס בכרטיסייה');
  chk(inSec('gnv-card','ohg-gnv'),'הגנב בכרטיסייתו');
  chk(inSec('arst-card','ohg-arst'),'אריסטו בכרטיסייתו');
  chk(inSec('rvsh-card','ohg-rvsh'),'הריב״ש בכרטיסייתו');
  chk(inSec('zvgk-card','ohg-zvgk'),'זיווג כ״י כדורי בכרטיסייתו');
  chk(inSec('haim-card','ohg-haim'),'התאמת החיים בכרטיסייתה');
  chk(inSec('zivug-ohg-panel','ohg-zivug'),'זיווג ומעוברת בכרטיסייתו');
  chk(inSec('koldavar-panel','ohg-koldavar'),'לדעת שום דבר בכרטיסייתו');
  chk(inSec('ohg-med-panel','ohg-med'),'גורלות החולי בכרטיסייתם');
  chk(inSec('ohg-side-panel','ohg-side'),'גורלות החשבון בכרטיסייתם');
  chk(inSec('ritual-card','ohg-ritual'),'הטקסיים בכרטיסייתם');

  // הקבוצה החדשה בניווט
  const grp=w.eval('GROUPS.map(function(g){return g.label;}).join("|")');
  chk(/גורלות אור הגנוז/.test(grp),'קבוצת ניווט "גורלות אור הגנוז" קיימת');
  const tabs=w.eval('GROUPS.filter(function(g){return /אור הגנוז/.test(g.label);})[0].tabs.length');
  chk(tabs===11,'11 כרטיסיות בקבוצה ('+tabs+')');

  // המחשבונים עדיין עובדים מהמיקום החדש
  d.getElementById('mt1').value='דוד'; d.getElementById('mt2').value='שרה';
  w.eval('calcMethuselah()');
  chk(/פירוט החישוב/.test(d.getElementById('met-body').innerHTML),'מתושלח מחשב מהכרטיסייה החדשה');
  if(d.getElementById('arst-a')){
    d.getElementById('arst-a').value='דוד'; d.getElementById('arst-b').value='שאול';
    try{ w.eval('runArstLot()'); chk((d.getElementById('arst-result').textContent||'').length>5,'אריסטו מחשב'); }
    catch(e){ chk(false,'runArstLot שגיאה: '+e.message); }
  }

  // ohg-lots נשאר מפתח: תיבות ה-filled עדיין בתוכו וראשונה filled-lots (תנאי t121)
  const host=d.getElementById('s-ohg-lots');
  const boxes=[...host.querySelectorAll('[id^="s-ohg-lots-filled-"]')].map(b=>b.id);
  chk(boxes.length>0 && boxes[0]==='s-ohg-lots-filled-lots','תיבות המפתח נשארו ב-ohg-lots וראשונה filled-lots ('+boxes.length+')');

  // אחידות: גם הטאבים הוותיקים נושאים את שורת הביאור
  for(const s of ['ahith','achai36','achaiB','daniel','masaot','ayin','choleh','meuberet','akara','shabazi']){
    const el=d.getElementById('s-'+s);
    chk(el&&/מה הגורל הזה עושה/.test(el.textContent),'s-'+s+': ביאור אחיד');
  }

  // מיפוי הקטלוג מפנה לכרטיסיות החדשות
  chk(w.eval(`LOT_TABS['גורל הגנב'].tab`)==='ohg-gnv','קטלוג: הגנב → ohg-gnv');
  chk(w.eval(`LOT_TABS['גורל הריב"ש'].tab`)==='ohg-rvsh','קטלוג: הריב״ש → ohg-rvsh');

  console.log(f===0?'כל בדיקות שכבה 255 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
