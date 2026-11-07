// שכבה 246a: בדיקת בית ג - 11 נושאים חדשים ב-MISHPAT_RULINGS
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2200));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  // MISHPAT_RULINGS הוא מערך שטוח - נסנן לפי house===3
  const len=w.eval('typeof MISHPAT_RULINGS !== "undefined" ? MISHPAT_RULINGS.length : -1');
  chk(len>=39, 'MISHPAT_RULINGS: לפחות 39 פריטים (' + len + ')');
  const h3topics=w.eval('(function(){ try{ return MISHPAT_RULINGS.filter(function(x){return x.house===3;}).map(function(x){return x.topic;}).join(","); }catch(e){return "ERR:"+e.message;} })()');
  chk(h3topics.includes('אחים'), 'בית 3: נושא אחים קיים');
  chk(h3topics.includes('דרך קרובה'), 'בית 3: נושא דרך קרובה קיים');
  chk(h3topics.includes('גלוי הסוד'), 'בית 3: נושא גלוי הסוד קיים');
  chk(h3topics.includes('חכמת התורה'), 'בית 3: נושא חכמת התורה קיים');
  chk(h3topics.includes('אהבת ידיד'), 'בית 3: נושא אהבת ידיד קיים');
  const count3=w.eval('(function(){ try{ return MISHPAT_RULINGS.filter(function(x){return x.house===3;}).length; }catch(e){return 0;} })()');
  chk(count3>=11, 'בית 3: לפחות 11 נושאים (' + count3 + ')');
  // בדוק ש-calcMishpat עובד עבור בית 3
  const mp3=w.eval('(function(){ try{ var r=mishpatFor(3); return r?JSON.stringify(r).substring(0,80):"null"; }catch(e){return "ERR:"+e.message;} })()');
  chk(mp3 && !mp3.startsWith('ERR') && mp3 !== 'null', 'mishpatFor פועל לבית 3: ' + mp3.substring(0,40));
  console.log('כשלים: ' + f);
  process.exit(f?1:0);
})();
