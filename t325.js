// שכבה 320: גורל העקרה - י"ב התשובות כלשון הדפוס, שני עדים
// (ילקוט הגורלות עמ' כט לתשובות א-ו; נתיב אור הגנוז עמ' 148-149 לכולן).
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת0-9]/g,'');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=320,'layer >= 320');
  const WA=sq(fs.readFileSync('/home/claude/srcs/netiv_or_haganuz_v2.txt','utf8').replace(/===== עמ׳ \d+ =====/g,''));
  const WB=sq(fs.readFileSync('/home/claude/srcs/netiv_or_haganuz_doc.txt','utf8').replace(/אור הגנוז [AB] \d+ [AB]/g,''));
  const WY=sq(fs.readFileSync('/home/claude/srcs/yalkut_goralot_ocr.txt','utf8').replace(/===== עמ׳ \d+ =====/g,''));
  const V=JSON.parse(w.eval('JSON.stringify(AKARA_ANSWERS)'));
  chk(V.length===13&&V[0]===null&&V.filter(Boolean).length===12,'י"ב תשובות (אינדקס 1-12)');
  // כל משפט בכל תשובה עומד באחד העדים (ההשוואה אחרי השמטת ניקוד וסימנים)
  let bad=[];
  V.forEach((r,i)=>{
    if(!r)return;
    String(r.txt).split(/[,.:;—]/).forEach(x=>{
      const s=sq(x); if(s.length<=8)return;
      if(WA.indexOf(s)>=0||WB.indexOf(s)>=0||WY.indexOf(s)>=0)return;
      bad.push(i+': '+x.trim().slice(0,45));
    });
  });
  chk(bad.length===0,'כל משפטי י"ב התשובות בלשון הדפוס'+(bad.length?' - '+bad.slice(0,4).join(' ; '):''));
  // התיקונים המהותיים של שכבה 320
  chk(V[7].txt.indexOf('עקרה היא ולא תתעבר כלל')>=0&&V[7].good===false,'תשובה ז׳: עקרה (היה הפוך)');
  chk(V[6].txt.indexOf('נזוקת ביום ששי סמוך לאש')>=0,'תשובה ו׳: ההשלמה האמיתית מהדפוס');
  chk(V[6].txt.indexOf('מכושפות')<0,'ההשלמה הבדויה ("כתיבות מכושפות") ירדה');
  chk(V[12].txt.indexOf('בניה מרובים')>=0&&V[12].good===true,'תשובה י"ב: בניה מרובים כדפוס');
  chk(V[4].txt.indexOf('כי עקרה היא')>=0&&V[4].txt.indexOf('עוד כלל')>=0,'תשובה ד׳: "כי עקרה היא... עוד כלל"');
  chk(V[3].txt.indexOf('תיכף קמיע')<0,'תשובה ג׳: "תיכף" הכפול ירד');
  // שורת המקור בטאב מעודכנת לשני העדים
  const html=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
  chk(html.indexOf('עמ׳ ל-לא חסרים בסריקה')>=0&&html.indexOf('נתיב אור הגנוז עמ׳ 148-149')>=0,'שורת המקור: שני העדים והחוסר מתועדים');
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  console.log(f===0?'כל בדיקות שכבה 320 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
