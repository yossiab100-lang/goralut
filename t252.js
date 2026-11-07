// שכבה 252: בדיקת תיקון טבלאות שקרסו לעמודה אחת ב-reportAsText
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2200));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // reportAsText קיים
  chk(typeof w.reportAsText==='function','reportAsText קיים');

  // עזרי בדיקה
  function rat(html){
    var d=w.document.createElement('div');
    d.innerHTML=html;
    return w.reportAsText(d);
  }

  // 1. טבלה פשוטה — אמורה להחזיר "A | B" בשורה אחת (רגרסיה)
  var r1=rat('<table><tr><td>A</td><td>B</td></tr></table>');
  chk(r1.indexOf(' | ')>=0, 'טבלה פשוטה: יש pipe: "'+r1+'"');
  chk(r1.trim().split('\n').length===1, 'טבלה פשוטה: שורה אחת: "'+r1+'"');

  // 2. div בתוך td — הבעיה שתוקנה
  var r2=rat('<table><tr><td><div>A</div></td><td><div>B</div></td></tr></table>');
  chk(r2.indexOf(' | ')>=0, 'div-in-td: יש pipe (לא קרס): "'+r2+'"');
  var r2lines=r2.trim().split('\n').filter(function(l){return l.trim().length>0;});
  chk(r2lines.length===1, 'div-in-td: שורה אחת בלבד (לא קרס לעמודה): "'+r2+'"');
  chk(r2.indexOf('A')>=0 && r2.indexOf('B')>=0, 'div-in-td: שני הערכים קיימים: "'+r2+'"');

  // 3. שתי שורות ללא div — רגרסיה
  var r3=rat('<table><tr><td>A</td><td>B</td></tr><tr><td>C</td><td>D</td></tr></table>');
  chk(r3.indexOf('A | B')>=0, 'שתי שורות: שורה ראשונה: "'+r3+'"');
  chk(r3.indexOf('C | D')>=0, 'שתי שורות: שורה שנייה: "'+r3+'"');

  // 4. שתי שורות עם div — הבעיה הגרועה יותר
  var r4=rat('<table><tr><td><div>A</div></td><td><div>B</div></td></tr><tr><td><div>C</div></td><td><div>D</div></td></tr></table>');
  chk(r4.indexOf('A | B')>=0, 'שתי שורות div: שורה ראשונה: "'+r4+'"');
  chk(r4.indexOf('C | D')>=0, 'שתי שורות div: שורה שנייה: "'+r4+'"');

  // 5. טקסט רגיל ללא טבלה — לא נפגע
  var r5=rat('<div><p>שלום עולם</p></div>');
  chk(r5.indexOf('שלום עולם')>=0, 'טקסט רגיל: לא נפגע: "'+r5+'"');

  // 6. pipe במסמך OHG בלוק BIUR585 — לא נפגע (smoke test)
  var biurOk=w.eval('typeof BIUR585 !== "undefined" && BIUR585.length >= 16');
  chk(biurOk, 'BIUR585 עדיין קיים ולא נפגע');

  console.log('כשלים: '+f);
  process.exit(f?1:0);
})();
