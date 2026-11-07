// שכבה 274: ארבעת הקצרים הנוספים [אוצרות מלאכים עמ' 103-106]
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  const A=JSON.parse(w.eval('JSON.stringify(amZivugAudit274())'));
  chk(A.ok,'דוגמת הזיווג: '+A.verdict);
  // זיווג: הדוגמה דרך הממשק
  d.getElementById('amzv-h').value='יצחק'; d.getElementById('amzv-w').value='יעל';
  w.eval('runAmZivug()');
  let o=d.getElementById('amzv-out').textContent;
  chk(/30/.test(o)&&/בית ג׳/.test(o)&&/דלי כוכבם/.test(o),'יצחק+יעל ← 30 ← בית ג׳ (דלי)');
  d.getElementById('amzv-w').value='יעלי';
  w.eval('runAmZivug()');
  o=d.getElementById('amzv-out').textContent;
  chk(/31/.test(o)&&/בית ד׳/.test(o)&&/חמה כוכבם/.test(o),'יצחק+יעלי ← 31 ← בית ד׳ (חמה) - תיקון השם כבספר');
  // המשא: במספר גדול, זוגיות השארית
  d.getElementById('ammsa-n').value='דוד'; d.getElementById('ammsa-c').value='צפת';
  w.eval('runAmMasa()');
  o=d.getElementById('ammsa-out').textContent;
  // דוד=14, צפת=570 → 584 → 584 mod9: 5+8+4=17→8 → זוג → לטובה
  chk(/584/.test(o)&&/נשאר 8/.test(o)&&/לטובה/.test(o),'דוד+צפת=584 ← ח׳ זוג ← לטובה');
  chk(/במספר גדול \(כמפורש בספר\)/.test(o),'המשא: מספר גדול מפורש');
  // סחורה: +70, שתי קריאות
  d.getElementById('amsch-n').value='יוסף';
  w.eval('runAmSchora()');
  o=d.getElementById('amsch-out').textContent;
  chk(/\+ 70/.test(o)&&/במספר גדול/.test(o)&&/במספר קטן/.test(o),'הסחורה: ע׳ נוספת, שתי הקריאות');
  // נחלות החולים: קלטים כשל גורל החולים, מספר קטן
  d.getElementById('amnch-n').value='דוד'; d.getElementById('amnch-m').value='רחל'; d.getElementById('amnch-d').value='ראשון';
  w.eval('runAmNachlot()');
  o=d.getElementById('amnch-out').textContent;
  // דוד14+רחל13+ראשון17=44 → 8 → בית ח׳
  chk(/44/.test(o)&&/בית ח׳/.test(o),'דוד+רחל+ראשון=44 ← בית ח׳ (כקלטי גורל החולים)');
  chk(/שדים השוכנים בארץ/.test(o),'התשובה כלשון עמ׳ 105');
  chk(/עד שני לגורל החולים/.test(o),'ההצלבה לגורל החולים נקובה');
  chk(w.eval('AM_NACHLOT.length')===9&&w.eval('AM_ZIVUG9.length')===9,'תשעה בתים בכל אחד');
  const sec=(d.getElementById('s-amshort')||{}).textContent||'';
  chk(/שבעה גורלות קצרים/.test(sec)&&/103-108/.test(sec),'הכותרת עודכנה לשבעה');

  console.log(f===0?'כל בדיקות שכבה 274 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
