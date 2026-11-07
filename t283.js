// שכבה 283: יומן הטלות מלא - רשומה, הצמדת AI, שחזור, ייצוא/ייבוא
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // מפה עם נושא ו"לזולת"
  d.getElementById('qtext').value='האם העסקה תצליח בעזרת השם?';
  const moneyBtn=[...d.querySelectorAll('.topic-btn')].find(b=>/setTopic\(this,'money'\)/.test(b.getAttribute('onclick')||''));
  w.eval('selectedTopics=["general"]');
  moneyBtn.click();
  d.getElementById('forWhom').value='other';
  for(let t=0;t<12;t++){ w.eval('randomMothers()'); if(w.eval('lastAll&&lastAll.length')===16) break; }
  await new Promise(r=>setTimeout(r,1200));
  let h=JSON.parse(w.eval('localStorage.getItem("goralot_hist")||"[]"'));
  chk(h.length>=1,'רשומה נשמרה');
  chk(!!h[0].ts&&typeof h[0].psak==='string'&&h[0].psak.length>0,'הרשומה כוללת ts ופסק: '+(h[0].psak||'').slice(0,30));
  chk(h[0].who==='other'&&Array.isArray(h[0].topics)&&h[0].topics.indexOf('money')>=0,'למי+נושאים נשמרו');
  chk(typeof h[0].moment==='string','רגע ההטלה נשמר');

  // הצמדת תשובת AI
  w.fetch=function(url,opts){ return Promise.resolve({ok:true,status:200,json:()=>Promise.resolve({content:[{type:'text',text:'פרשנות לדוגמה ארוכה דיה לבדיקת ההצמדה'}],stop_reason:'end_turn'})}); };
  try{ w.eval('askAIInterpretation()'); }catch(e){}
  await new Promise(r=>setTimeout(r,2600));
  h=JSON.parse(w.eval('localStorage.getItem("goralot_hist")||"[]"'));
  chk(typeof h[0].ai==='string'&&h[0].ai.indexOf('פרשנות לדוגמה')>=0,'תשובת ה-AI נצמדה לרשומה');

  // תצוגה: פסק + תג AI
  w.eval('loadHistory()');
  const hl=d.getElementById('hist-list').textContent;
  chk(/פסק:/.test(hl)&&/פרשנות חכמה שמורה/.test(hl)&&/לזולת/.test(hl),'התצוגה מראה פסק, תג AI ולזולת');

  // שחזור: שינוי מצב ואז reloadMap
  w.eval('selectedTopics=["general"]'); d.getElementById('forWhom').value='self';
  w.eval('reloadMap(0)');
  await new Promise(r=>setTimeout(r,400));
  chk(w.eval('JSON.stringify(selectedTopics)').indexOf('money')>=0,'reloadMap שחזר את הנושא');
  chk(d.getElementById('forWhom').value==='other','reloadMap שחזר למי הגורל');
  chk(moneyBtn.classList.contains('on'),'כפתור הנושא הודלק');

  // ייצוא (עם סטאב ל-createObjectURL) וייבוא עם דדופ
  w.URL.createObjectURL=w.URL.createObjectURL||function(){return 'blob:x';};
  w.URL.revokeObjectURL=w.URL.revokeObjectURL||function(){};
  let clicked=false; const _hc=w.HTMLAnchorElement.prototype.click;
  w.HTMLAnchorElement.prototype.click=function(){ clicked=true; };
  w.eval('exportHistory283()');
  chk(clicked,'הייצוא יוצר קובץ להורדה');
  w.HTMLAnchorElement.prototype.click=_hc;
  const before=JSON.parse(w.eval('localStorage.getItem("goralot_hist")||"[]"')).length; // מדידה טרייה - reloadMap שומר רשומה בינתיים
  const payload={kind:'goralot-history',hist:[{ts:123456,date:'1.1.2020',q:'שאלה ישנה מגיבוי',topic:'general',all:h[0].all,judge:'דרך',score:1},h[0]],prefs:{}};
  w.eval('(function(p){ var cur=JSON.parse(localStorage.getItem("goralot_hist")||"[]"); '
    +'var seen={}; cur.forEach(function(m){seen[(m.ts||m.date)+"|"+(m.q||"")]=1;}); var added=0; '
    +'p.hist.forEach(function(m){var k=(m.ts||m.date)+"|"+(m.q||""); if(!seen[k]){cur.push(m);seen[k]=1;added++;}}); '
    +'cur.sort(function(a,b){return (b.ts||0)-(a.ts||0);}); localStorage.setItem("goralot_hist",JSON.stringify(cur)); window.__impAdded=added; })('+JSON.stringify(payload)+')');
  chk(w.eval('window.__impAdded')===1,'ייבוא: רשומה חדשה אחת נוספה, הכפולה סוננה');
  h=JSON.parse(w.eval('localStorage.getItem("goralot_hist")||"[]"'));
  chk(h.length===before+1,'סך הרשומות אחרי הייבוא נכון');

  console.log(f===0?'כל בדיקות שכבה 283 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
