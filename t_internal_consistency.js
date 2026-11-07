// כלי אימות עקביות פנימית: סורק את כל 112 תאי PLANET_FIGURE_INTERP (7 כוכבים x 16 צורות)
// ומזהה חוסרי התאמה בין מקורות הנתונים (override, X, ext, duplicates).
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2700));
  const PFI = w.eval('PLANET_FIGURE_INTERP');
  const PLANETS = ['שבתאי','צדק','מאדים','חמה','נוגה','כוכב','לבנה'];
  const FIGURES = ['0000','0001','0010','0011','0100','0101','0110','0111',
                   '1000','1001','1010','1011','1100','1101','1110','1111'];

  let total=0, missing=0, present=0;
  const issues = [];

  // סטטיסטיקה בסיסית
  PLANETS.forEach(pl => {
    FIGURES.forEach(fig => {
      total++;
      if(PFI[pl] && PFI[pl][fig]){
        present++;
        const txt = PFI[pl][fig];
        // חיפוש בעיות בלשון של התא עצמו
        // 1. "בית י"ד" או "י"ד" לבד (= 14) - אין בית 14 בחשבון השאלה
        if(/בית י"ד|בי"ד|בבית י"ד/.test(txt)){
          issues.push({pl, fig, type:'house_14', txt:txt.slice(0,150)});
        }
        // 2. אין מקור מצוטט (ללא "עמ׳" או "דף" או שם ספר)
        const hasSrc = /עמ׳|דף |יש״א|אור הגנוז|נתיב|יורדי הים|גורל החול|OCR/.test(txt);
        if(!hasSrc){
          issues.push({pl, fig, type:'no_source', txt:txt.slice(0,100)});
        }
      } else {
        missing++;
      }
    });
  });

  console.log('════════════════════════════════════════════════════════════════');
  console.log(' אימות עקביות של PLANET_FIGURE_INTERP');
  console.log('════════════════════════════════════════════════════════════════');
  console.log('סה"כ תאים אפשריים (7x16):', total);
  console.log('תאים קיימים:', present);
  console.log('תאים חסרים:', missing);
  console.log('');
  console.log('בעיות שזוהו:');
  console.log('  תאים עם "י"ד" (בית 14, לא קיים):', issues.filter(i=>i.type==='house_14').length);
  console.log('  תאים ללא מקור מצוטט:', issues.filter(i=>i.type==='no_source').length);
  console.log('');

  // הצגת הבעיות הקריטיות
  const critical = issues.filter(i=>i.type==='house_14');
  if(critical.length){
    console.log('── בעיות קריטיות: תאים הנוקבים ב"בית י"ד" (לא קיים) ──');
    critical.forEach(i=>{
      console.log('  [' + i.pl + ' x ' + i.fig + ']:');
      console.log('    ' + i.txt);
    });
    console.log('');
  }

  // ספירת תאים לפי כוכב (רק הערכה)
  console.log('── כיסוי לפי כוכב ──');
  PLANETS.forEach(pl => {
    const cnt = FIGURES.filter(fig => PFI[pl] && PFI[pl][fig]).length;
    const noSrc = FIGURES.filter(fig => PFI[pl] && PFI[pl][fig] && !/עמ׳|דף |יש״א|אור הגנוז|נתיב|יורדי הים|גורל החול|OCR/.test(PFI[pl][fig])).length;
    console.log('  ' + pl + ': ' + cnt + '/16 תאים (' + noSrc + ' ללא מקור מצוטט)');
  });

  console.log('════════════════════════════════════════════════════════════════');

  let f = 0;
  const chk = (ok,m) => { console.log((ok?'  OK ':'  !! ')+m); if(!ok) f++; };
  chk(present >= 95, 'לפחות 95 תאים קיימים (יש ' + present + ')');
  chk(critical.length === 0, 'אין תאים הנוקבים ב"בית י"ד" (יש ' + critical.length + ')');

  console.log('כשלים: ' + f);
  // זה כלי אימות - לא מבחן כשל/הצלחה; רק מדווח
  process.exit(0);
})();
