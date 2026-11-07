// שכבה 243: 7 תאי PLANET_FIGURE_INTERP תוקנו ללשון יש״א ברכה המודפסת
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2700));
  let f=0;
  const chk=(ok,m)=>{ console.log((ok?'  ✓ ':'  ✗ ')+m); if(!ok) f++; };
  const P = w.eval('PLANET_FIGURE_INTERP');

  chk(/בעת שהיא נכנסת בבית הח/.test(P['חמה']['0011']), 'חמה 0011: בבית הח מופיע');
  chk(/יש״א ברכה דף יח/.test(P['חמה']['0011']), 'חמה 0011: מקור יש״א ברכה דף יח');

  chk(/אם תמצא אותו בצורה ג/.test(P['לבנה']['1111']), 'לבנה 1111: תמצא בצורה ג');
  chk(/אז היא טובה/.test(P['לבנה']['1111']), 'לבנה 1111: אז היא טובה');
  chk(!/ג\S* או ט\S* היא נחסרת/.test(P['לבנה']['1111']), 'לבנה 1111: לא כולל "ג\' או ט\' היא נחסרת" הישן');

  chk(/בבית הו/.test(P['שבתאי']['0110']) && /הח/.test(P['שבתאי']['0110']), 'שבתאי 0110: ו ח מופיעים');
  chk(/רעה מאד/.test(P['שבתאי']['0110']), 'שבתאי 0110: רעה מאד');

  chk(/וי"ב הוא טוב/.test(P['שבתאי']['1110']) || /וי״ב הוא טוב/.test(P['שבתאי']['1110']), 'שבתאי 1110: יב כבית טוב');
  chk(/בינוני/.test(P['שבתאי']['1110']), 'שבתאי 1110: בינוני');

  chk(/בח/.test(P['צדק']['0111']), 'צדק 0111: רעה בבתים');
  chk(/בבית הה/.test(P['צדק']['0111']), 'צדק 0111: בית ה טובה מאד');

  chk(/או בו/.test(P['מאדים']['0010']) && /בינוני/.test(P['מאדים']['0010']), 'מאדים 0010: ב או ו בינונית');

  chk(/או בה/.test(P['נוגה']['0100']) && /טובה/.test(P['נוגה']['0100']), 'נוגה 0100: ג או ה טובה');

  const touchedCells = [
    P['חמה']['0011'], P['לבנה']['1111'],
    P['שבתאי']['0110'], P['שבתאי']['1110'],
    P['צדק']['0111'], P['מאדים']['0010'],
    P['נוגה']['0100']
  ];
  const taggedCount = touchedCells.filter(c => /תוקן בשכבה 243/.test(c)).length;
  chk(taggedCount === 7, 'כל 7 התאים מתועדים: ' + taggedCount + '/7');

  console.log('כשלים: '+f);
  process.exit(f?1:0);
})();
