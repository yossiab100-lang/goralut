// שכבה 333: היבטי המזלות - פילוח 2-1-2-2-4, סימטריה, עקביות מעלות, אהבה רבה
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת]/g,'');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=333,'layer >= 333');
  const C=JSON.parse(w.eval('JSON.stringify(COMPAT)'));
  const ORDER=['טלה','שור','תאומים','סרטן','אריה','בתולה','מאזנים','עקרב','קשת','גדי','דלי','דגים'];
  const nz=x=>String(x).replace('מאזניים','מאזנים');
  // 1. מבנה: 2 אהבות, 2 חצאי אהבה, 2 חצאי שנאה, שנאה אחת לכל מזל
  let okStruct=true;
  ORDER.forEach(s2=>{const c=C[s2];if(!(c.love.length===2&&c.semi_love.length===2&&c.semi_hate.length===2&&c.hate.length===1))okStruct=false;});
  chk(okStruct,'מבנה 2-2-2-1 בכל 12 המזלות');
  // 2. עקביות מעלות: אהבה=4, חצי אהבה=2, חצי שנאה=3, שנאה=6 (מרחק מעגלי)
  const dist=(a,b)=>{const i=ORDER.indexOf(nz(a)),j=ORDER.indexOf(nz(b));const d=Math.abs(i-j);return Math.min(d,12-d);};
  let okDeg=true;
  ORDER.forEach(s2=>{const c=C[s2];
    c.love.forEach(x=>{if(dist(s2,x)!==4)okDeg=false;});
    c.semi_love.forEach(x=>{if(dist(s2,x)!==2)okDeg=false;});
    c.semi_hate.forEach(x=>{if(dist(s2,x)!==3)okDeg=false;});
    c.hate.forEach(x=>{if(dist(s2,x)!==6)okDeg=false;});});
  chk(okDeg,'עקביות מעלות: 120/60/90/180 בכל 144 היחסים');
  // 3. סימטריה: א אוהב ב <=> ב אוהב א (וכן בכל הקטגוריות)
  let okSym=true;
  const catOf=(a,b)=>{const c=C[nz(a)===nz('מאזנים')?'מאזנים':a]||C[a];if(!c)return'?';
    if(c.love.some(x=>nz(x)===nz(b)))return'love';
    if(c.semi_love.some(x=>nz(x)===nz(b)))return'slove';
    if(c.semi_hate.some(x=>nz(x)===nz(b)))return'shate';
    if(c.hate.some(x=>nz(x)===nz(b)))return'hate';
    return'none';};
  ORDER.forEach(a=>ORDER.forEach(b=>{if(a!==b&&catOf(a,b)!==catOf(b,a))okSym=false;}));
  chk(okSym,'סימטריה מלאה בכל הזוגות');
  // 4. עוגני העד המפורש (ספר כוכבים ומזלות)
  const K=sq(fs.readFileSync('/home/claude/srcs/kochavim_umazalot.txt','utf8'));
  chk(K.indexOf(sq('טלה אהבה רבה | שור אין מבט | תאומים חצי אהבה | סרטן חצי שנאה | אריה אהבה'))>=0,'עד: שורת היבטי טלה');
  chk(K.indexOf(sq('אם הם שוים הרי הם באהבה רבה'))>=0,'עד: דין אהבה רבה למזל שווה');
  chk(C['טלה'].love.join()==='אריה,קשת'&&C['טלה'].hate[0]==='מאזנים','טלה: אוהב אריה+קשת, שונא מאזנים (כעד)');
  chk(C['תאומים'].semi_love.join()==='טלה,אריה','תאומים: חצי אהבה טלה+אריה (הכרעת וריאנט שור/טלה)');
  // 5. ZCDATA תואם COMPAT
  const Z=JSON.parse(w.eval('JSON.stringify(ZCDATA)'));
  chk(Z.length===12,'12 שורות ZCDATA');
  let okZ=true;
  Z.forEach(z=>{const c=C[nz(z.mz)==='מאזנים'?'מאזנים':z.mz];if(!c)return;
    const L=z.love.split(',').map(x=>nz(x.trim())).sort().join();
    if(L!==c.love.map(nz).sort().join())okZ=false;
    if(nz(z.hate.trim())!==nz(c.hate[0]))okZ=false;});
  chk(okZ,'ZCDATA ו-COMPAT תואמים (אהבה ושנאה)');
  // 6. אהבה רבה בחישוב בפועל
  const html=w.eval(`(function(){
    var a=document.getElementById('d1'),b=document.getElementById('d2');
    if(!a||!b) return 'אין קלטים';
    a.value='1990-04-01'; b.value='1991-04-01';
    if(typeof calcCompat==='function') calcCompat();
    return document.getElementById('cr-title')?document.getElementById('cr-title').textContent:'';
  })()`);
  chk(String(html).indexOf('אהבה רבה')>=0,'מזל מול עצמו: אהבה רבה ('+html+')');
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  console.log(f===0?'כל בדיקות שכבה 333 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
