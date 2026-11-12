// t315 - מבחן איכות הפרשנות, החצי הדטרמיניסטי: בכל מפה שיש בה פסק ספר
// ישיר לבית השאלה, הפרומפט שנשלח למודל חייב לשאת את הפסק, את עמודו ואת
// הוראת סדר העדיפות. 16 מקרים: כל צורה בבית ב, שאלה הנגזרת מנושא הפסק.
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=314,'שכבה 314+');
  d.getElementById('dt-date').value='2026-10-20'; d.getElementById('dt-time').value='13:00';

  const FIGB=JSON.parse(w.eval('JSON.stringify(FIGS.map(function(x){return x.b;}))'));
  let cases=0, withDirect=0, promptOK=0, reportOK=0, probs=[];
  for(const f2 of FIGB){
    ['1100',f2,'0110','1001'].forEach((v,j)=>{ d.getElementById('m'+j).value=v; });
    // סבב א: שאלה ניטרלית כדי לקרוא את נושאי הבית
    d.getElementById('qtext').value='האם אצליח במסחר הזה';
    w.eval('lastAll=null'); try{ w.eval('buildMap()'); }catch(e){}
    if(w.eval('lastAll&&lastAll.length')!==16) continue;
    const topics=JSON.parse(w.eval('JSON.stringify((bookDirectRuling(lastAll,null).rows||[]).map(function(r){return r.topic;}))'));
    if(!topics.length) continue;
    // סבב ב: השאלה נגזרת מנושא הפסק הראשון
    const q='האם יהיה לי '+topics[0];
    d.getElementById('qtext').value=q;
    w.eval('lastAll=null'); try{ w.eval('buildMap()'); }catch(e){}
    await new Promise(r=>setTimeout(r,250));
    cases++;
    const bd=JSON.parse(w.eval('JSON.stringify((function(){var b=bookDirectRuling(lastAll,null);var dr=(b.rows||[]).filter(function(r){return r.direct;});return {n:dr.length, a0:dr[0]?dr[0].answer:"", p0:dr[0]?dr[0].pg:null, txt:String(b.txt||"")};})())'));
    if(bd.n===0){ probs.push(f2+': לא ישיר ('+topics[0]+')'); continue; }
    withDirect++;
    // הדוח מציג את פסק הספר
    const body=d.body.textContent;
    if(body.indexOf('פסק הספר הישיר לבית השאלה')>=0 && body.indexOf(bd.a0)>=0) reportOK++;
    else probs.push(f2+': לא בדוח');
    // הפרומפט נושא את הפסק ואת ההוראה
    const caps=[];
    w.fetch=function(u,o){ try{caps.push(JSON.parse(o.body).messages[0].content);}catch(e){} return Promise.resolve({ok:true,status:200,json:()=>Promise.resolve({content:[{type:'text',text:'x'}],stop_reason:'end_turn'})}); };
    try{ w.eval('askAIInterpretation()'); }catch(e){}
    await new Promise(r=>setTimeout(r,2400));
    const main=caps.find(c=>String(c).indexOf('═══ בקשת השלמה ═══')<0)||'';
    const hasPsak=main.indexOf(bd.a0)>=0 && (bd.p0===null||main.indexOf('עמ׳ '+bd.p0)>=0);
    const hasOrder=/פסק הספר הישיר לבית השאלה כשיש/.test(main);
    if(hasPsak&&hasOrder) promptOK++;
    else probs.push(f2+': בפרומפט psak='+hasPsak+' order='+hasOrder);
  }
  chk(cases>=14,'נבנו '+cases+' מפות מקרה (מתוך 16)');
  chk(withDirect>=12,'פסק ישיר הופק ב-'+withDirect+' מהן'+(probs.length?(' | '+probs.slice(0,3).join(' ; ')):''));
  chk(reportOK===withDirect,'הדוח מציג את הפסק בכולן ('+reportOK+'/'+withDirect+')');
  chk(promptOK===withDirect,'הפרומפט נושא את הפסק, העמוד והוראת העדיפות בכולן ('+promptOK+'/'+withDirect+')');

  console.log(f===0?'כל בדיקות מבחן הפרשנות הדטרמיניסטי עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
