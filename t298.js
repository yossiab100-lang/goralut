// שכבה 298: מאגר השמות הפעילים - אחסון, כפתורים, מילוי לפי תוויות
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,5000)); // כולל טיימר הכפתורים (1800+4200 - מספיק הראשון)
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('APP_BUILD_INFO.layer')>=298,'APP_BUILD_INFO.layer >= 298');

  // 1. השדות החדשים והאחסון
  d.getElementById('qname').value='דוד';
  d.getElementById('qmname').value='רחל';
  d.getElementById('an-b').value='שרה';
  d.getElementById('an-bm').value='רבקה';
  w.eval('storeActiveNames298()');
  const st=JSON.parse(w.eval('localStorage.getItem("goral_activenames")'));
  chk(st.b==='שרה'&&st.bm==='רבקה','הצד השני נשמר ב-localStorage');
  const pool=JSON.parse(w.eval('JSON.stringify(activeNames298())'));
  chk(pool.a==='דוד'&&pool.am==='רחל'&&pool.b==='שרה'&&pool.bm==='רבקה','המאגר המלא: '+JSON.stringify(pool));

  // 2. הכפתורים הוזרקו לכרטיסי השמות
  const chips=d.querySelectorAll('.an-chip-298').length;
  chk(chips>=4,'כפתורי מילוי בכרטיסים ('+chips+')');

  // 3. מילוי עזרא: חתן/אמו/כלה/אמה לפי התוויות
  w.eval('fillFromActive298("nl-ezra")');
  const ez=[0,1,2,3].map(i=>d.getElementById('nl-ezra-f'+i).value);
  chk(ez[0]==='דוד'&&ez[1]==='רחל'&&ez[2]==='שרה'&&ez[3]==='רבקה','עזרא: '+ez.join('/'));
  chk((d.getElementById('nl-ezra-out').textContent||'').length>10,'אירוע ה-input הפעיל את החישוב');

  // 4. נלחמים: שני צדדים בלי אמהות
  w.eval('fillFromActive298("nl-nelcham")');
  chk(d.getElementById('nl-nelcham-f0').value==='דוד'&&d.getElementById('nl-nelcham-f1').value==='שרה','נלחמים: דוד מול שרה');

  // 5. מעוברת: שמה=a, בעלה=b, חודשים לא נגעים, אמה=bm
  w.eval('fillFromActive298("nl-meub")');
  const mb=[0,1,2,3,4].map(i=>d.getElementById('nl-meub-f'+i).value);
  chk(mb[0]==='דוד'&&mb[1]==='שרה'&&mb[2]===''&&mb[3]===''&&mb[4]==='רבקה','מעוברת: '+JSON.stringify(mb)+' (חודשים ריקים)');

  // 6. מאגר ריק: הודעה ולא מילוי
  ['qname','qmname','an-b','an-bm'].forEach(id=>{d.getElementById(id).value='';});
  w.eval('localStorage.removeItem("goral_activenames")');
  d.getElementById('nl-nelcham-f0').value='';
  w.eval('fillFromActive298("nl-nelcham")');
  chk(d.getElementById('nl-nelcham-f0').value==='','מאגר ריק לא ממלא');

  console.log(f===0?'כל בדיקות שכבה 298 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
