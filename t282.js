// שכבה 282: שכבת ה-AI - חלק 0 תמיד, temperature, אימות ציטוטים
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');

  // 1. אין יותר נוסח ההפניה השקרי, ו-temperature נקבעה
  chk(src.indexOf('נשלח אליך במלואו בראש השאלה הראשונה בשיחה זו')<0,'נוסח ההפניה לבלוק שלא נשלח - הוסר');
  chk(/temperature:0\.3, messages/.test(src),'temperature 0.3 בקריאה הראשית');

  // 2. חלק 0 נשלח גם בקריאה שנייה (מפה חיה)
  d.getElementById('qtext').value='האם אצליח בעסק החדש?';
  for(let t=0;t<12;t++){ w.eval('randomMothers()'); if(w.eval('lastAll&&lastAll.length')===16) break; }
  await new Promise(r=>setTimeout(r,1200));
  const caps=[];
  w.fetch=function(url,opts){ try{ const b=JSON.parse(opts.body); caps.push({text:b.messages[0].content, temp:b.temperature}); }catch(e){}
    return Promise.resolve({ok:true,status:200,json:()=>Promise.resolve({content:[{type:'text',text:'תשובה לדוגמה [יורדי הים עמ׳ קסח] ועוד [ספר בדוי עמ׳ 999]'}],stop_reason:'end_turn'})}); };
  try{ w.eval('askAIInterpretation()'); }catch(e){}
  await new Promise(r=>setTimeout(r,2600));
  try{ w.eval('askAIInterpretation()'); }catch(e){}
  await new Promise(r=>setTimeout(r,2600));
  // מאז שכבה 288 כל askAIInterpretation שולחת גם בקשת השלמה - מסננים לראשיות בלבד
  const mains=caps.filter(c=>String(c.text).indexOf('═══ בקשת השלמה ═══')<0);
  chk(mains.length>=2,'נלכדו שתי קריאות ראשיות ('+mains.length+' מתוך '+caps.length+')');
  const H='═══ חלק 0: הבלוק הקבוע';
  chk(mains[0]&&mains[0].text.indexOf(H)>=0,'חלק 0 בקריאה הראשונה');
  chk(mains[1]&&mains[1].text.indexOf(H)>=0,'חלק 0 גם בקריאה השנייה (אין יותר הפניה)');
  chk(mains[0]&&mains[0].temp===0.3,'temperature עברה בגוף הבקשה');

  // 3. אימות ציטוטים: האמיתי עובר, הבדוי מסומן
  const ca=JSON.parse(w.eval('JSON.stringify(window.__citeAudit282||null)'));
  chk(!!ca&&ca.cites>=2,'מראי המקום בתשובה נספרו ('+(ca?ca.cites:'-')+')');
  chk(ca&&ca.missing.length>=1&&/בדוי/.test(ca.missing.join(' ')),'ההפניה הבדויה זוהתה');
  chk(ca&&!/יורדי הים/.test(ca.missing.join(' ')),'ההפניה האמיתית לא סומנה');
  const panel=(d.getElementById('ai-interp-result')||{}).textContent||'';
  chk(/אזהרת אימות/.test(panel)&&/בדוי/.test(panel),'אזהרת האימות מוצגת למשתמש');

  console.log(f===0?'כל בדיקות שכבה 282 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
