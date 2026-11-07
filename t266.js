// שכבות 266-267: גורל העשיריות נוסח ספר הסודות + גורל החול זינאתי
// [ספר הסודות - סגולות החכמה, אלמגור תשע"ד, עמ' 147-157, 209-216]
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2800));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // ── שכבה 266: עשיריות ספר הסודות ──
  const A=JSON.parse(w.eval('JSON.stringify(sodotAsiriyotAudit())'));
  chk(A.ok,'דוגמת הדפוס המלאה משוחזרת: '+A.verdict);
  // המשולש: 55 תאים של הדוגמה
  const t=JSON.parse(w.eval('JSON.stringify(sodotTriangle("דוד בן משה האקח המתנה מן האיש דן בן נטרונאי"))'));
  chk(t.rows.reduce((a,r)=>a+r.length,0)===66-0 || t.rows.length===11,'משולש בן 11 שורות ('+t.rows.length+')');
  chk(t.rows.reduce((a,r)=>a+r.length,0)===66,'סך התאים 66 (11+10+...+1)');
  chk(JSON.stringify(t.rows[10])==='[7]','המספר האחרון ז');
  // תשע נשארת תשע
  chk(w.eval('sodotRed9(9)')===9&&w.eval('sodotRed9(18)')===9&&w.eval('sodotRed9(13)')===4,'השלכת תשיעיות: 9→9, 18→9, 13→4');
  // הלוחות: 4×9, והדוגמה ז-ט-ט-ג
  chk(w.eval('Object.keys(SODOT_LUCHOT).length')===4&&w.eval('SODOT_LUCHOT[1].length===9&&SODOT_LUCHOT[2].length===9&&SODOT_LUCHOT[3].length===9&&SODOT_LUCHOT[4].length===9'),'ארבעה לוחות של תשע שורות');
  const ans=JSON.parse(w.eval('JSON.stringify(sodotAnswer([7,9,9,3]).map(x=>x.txt))'));
  chk(ans.join(' ')==='הפמליא של מעלה בל יעזור בזה אשר אתה מבקש ותבטל רצונך','ז-ט-ט-ג ← המשפט כלשון עמ׳ 156');
  // זוגיות: שאלה שמולידה סופית זוגית נאספת מזוגיים
  const t2=JSON.parse(w.eval('JSON.stringify((function(){var x=sodotTriangle("האם אסע לעיר הזאת מחר בבוקר");return {last:x.last,c:sodotCollect4(x.rows)};})())'));
  chk(t2.c.nums.length===4&&t2.c.nums.every(n=>n%2===t2.last%2),'האיסוף שומר זוגיות המספר האחרון');
  // UI
  d.getElementById('qC').value='דוד בן משה האקח המתנה מן האיש דן בן נטרונאי';
  w.eval('runSodotAsiriyot()');
  const o=d.getElementById('achaiC-out').textContent;
  chk(/הפמליא של מעלה בל יעזור בזה אשר אתה מבקש ותבטל רצונך/.test(o),'הרובריקה מציגה את משפט התשובה');
  chk(/שורת היסוד|המשולש/.test(o)&&/איסוף הארבעה/.test(o),'הפירוט צעד-צעד מוצג');
  chk(/147-157/.test(o+d.getElementById('s-achaiC').textContent),'המקור ועמודיו נקובים');
  chk(/פעם אחת בלבד/.test(d.getElementById('s-achaiC').textContent),'כלל השאילה החד-פעמית נמסר');

  // ── שכבה 267: זינאתי ──
  const Z=JSON.parse(w.eval('JSON.stringify(zinatiAudit())'));
  chk(Z.ok,'לוח זינאתי: '+Z.verdict);
  chk(w.eval('ZINATI_FIGS["0100"].nm')==='בר הלחי','0100 = בר הלחי (עד עצמאי)');
  chk(w.eval('ZINATI_FIGS["1111"].nm')==='קהילה'&&w.eval('ZINATI_FIGS["1001"].nm')==='חיבור'&&w.eval('ZINATI_FIGS["0110"].nm')==='הסהר','קהילה=1111, חיבור=1001, הסהר=0110 (הכרעת הסהר/חיבור)');
  // חיבור הנקודות: אי-זוגי=נקודה, זוגי=קו
  ['zin-r0','zin-r1','zin-r2','zin-r3'].forEach((id,i)=>{d.getElementById(id).value=[7,6,7,7][i];});
  w.eval('runZinati()');
  const zo=d.getElementById('zinati-out').textContent;
  chk(/בר הלחי/.test(zo),'7-6-7-7 ← 0100 ← בר הלחי');
  chk(/נותרה נקודה/.test(zo)&&/התחלקו בשלמות/.test(zo),'החיבור מוסבר כלשון עמ׳ 216');
  chk(/במערכת המרכזית/.test(zo),'ההצלבה למיפוי המרכזי מוצגת');
  ['zin-r0','zin-r1','zin-r2','zin-r3'].forEach(id=>{d.getElementById(id).value='';});
  w.eval('runZinati()');
  chk(/יש להזין/.test(d.getElementById('zinati-out').textContent),'שומר קלט ריק');
  chk(/209-216/.test(d.getElementById('s-zinati').textContent),'מקור הזינאתי נקוב');
  // שני הטאבים רשומים
  chk(w.eval('GROUPS.some(g=>g.tabs.some(t=>t[0]==="achaiC"))&&GROUPS.some(g=>g.tabs.some(t=>t[0]==="zinati"))'),'שני הטאבים רשומים');

  console.log(f===0?'כל בדיקות שכבות 266-267 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
