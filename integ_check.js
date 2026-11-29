// סריקת שלמות טכנית: כל onclick נפתר, כל getElementById קיים, אין id כפול
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
setTimeout(()=>{
  const d=w.document; let issues=0;
  // 1. id כפולים
  const ids={}; d.querySelectorAll('[id]').forEach(e=>{ids[e.id]=(ids[e.id]||0)+1;});
  const dups=Object.entries(ids).filter(([k,v])=>v>1);
  if(dups.length){issues+=dups.length;console.log('id כפולים:',dups.slice(0,10).map(x=>x[0]+'×'+x[1]).join(', '));}
  else console.log('OK אין id כפולים ('+Object.keys(ids).length+' ids)');
  // 2. מטפלי אירועים inline - הפונקציה קיימת
  const miss=new Set();
  d.querySelectorAll('*').forEach(e=>{
    for(const a of ['onclick','onchange','oninput','onkeyup']){
      const v=e.getAttribute&&e.getAttribute(a);
      if(!v)continue;
      const m=v.match(/^\s*([A-Za-z_$][\w$]*)\s*\(/);
      const RES=new Set(['if','for','while','switch','return','function','new','typeof','void']);
      if(m&&!RES.has(m[1])&&typeof w[m[1]]!=='function'&&w.eval('typeof '+m[1])!=='function')miss.add(m[1]);
    }});
  if(miss.size){issues+=miss.size;console.log('מטפלים לא מוגדרים:',[...miss].slice(0,15).join(', '));}
  else console.log('OK כל מטפלי האירועים נפתרים');
  // 3. getElementById סטטיים בקוד שאינם קיימים ב-DOM אחרי אתחול
  const refs=new Set(); let mm;
  const re=/getElementById\(\s*['"]([\w-]+)['"]\s*\)/g;
  while((mm=re.exec(src)))refs.add(mm[1]);
  const absent=[...refs].filter(id=>!d.getElementById(id));
  console.log('getElementById ייחודיים:',refs.size,'| לא קיימים ב-DOM כעת:',absent.length);
  if(absent.length)console.log('  דוגמאות:',absent.slice(0,20).join(', '));
  console.log('סיכום: '+(issues===0?'נקי (רפרנסים דינמיים ייבדקו ידנית)':'בעיות: '+issues));
  w.close();process.exit(0);
},3000);
