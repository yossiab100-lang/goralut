// t317 - שלושת תיקוני העמוד של שכבה 315 נעולים לקונקורדנציה:
// העמוד המצוטט מחזיק את פתיח הנושא של הספר.
const {JSDOM}=require('jsdom');const fs=require('fs');
const book=fs.readFileSync('/home/claude/srcs/netiv_or_haganuz_v2.txt','utf8');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const page=n=>{const i=book.indexOf('===== עמ׳ '+n+' =====');return book.slice(i,book.indexOf('===== עמ׳',i+10));};
const sq=t=>String(t).replace(/[^א-ת0-9]/g,'');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=315,'שכבה 315+');
  const get=t=>JSON.parse(w.eval('JSON.stringify(MISHPAT_RULINGS.find(function(r){return r.topic==='+JSON.stringify(t)+';}))'));
  const cases=[
    ['בנין בית',401,'השואלעלבניןאםטובלבנותו'],
    ['דרך רחוק',455,'השואלעלדרךרחוקהןביםהןביבשה'],
    ['מושל עיר',465,'השואלעלמושלעירמהיקרהלו'],
  ];
  for(const [t,pg,opener] of cases){
    const r=get(t);
    chk(r&&Number(r.pg)===pg, t+': עמ׳ '+(r&&r.pg));
    chk(sq(page(pg)).indexOf(opener)>=0, 'והפתיח אכן בעמ׳ '+pg);
  }
  console.log(f===0?'כל בדיקות תיקוני העמוד של 315 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
