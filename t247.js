// שכבה 247: בדיקת MISHPAT_RULINGS לבתים 4, 5, 6, 9, 10
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2200));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // סה"כ גודל המערך
  const len=w.eval('typeof MISHPAT_RULINGS !== "undefined" ? MISHPAT_RULINGS.length : -1');
  chk(len>=79, 'MISHPAT_RULINGS: לפחות 79 פריטים (39+40 חדשים) (' + len + ')');

  // בית 4
  const h4=w.eval('(function(){ try{ return MISHPAT_RULINGS.filter(function(x){return x.house===4;}).length; }catch(e){return 0;} })()');
  chk(h4>=8, 'בית 4: לפחות 8 נושאים (' + h4 + ')');
  const h4topics=w.eval('(function(){ try{ return MISHPAT_RULINGS.filter(function(x){return x.house===4;}).map(function(x){return x.topic;}).join(","); }catch(e){return "ERR:"+e.message;} })()');
  chk(h4topics.includes('קנין קרקע'), 'בית 4: קנין קרקע קיים');
  chk(h4topics.includes('בנין בית'), 'בית 4: בנין בית קיים');
  chk(h4topics.includes('אב ואבות'), 'בית 4: אב ואבות קיים');

  // בית 5
  const h5=w.eval('(function(){ try{ return MISHPAT_RULINGS.filter(function(x){return x.house===5;}).length; }catch(e){return 0;} })()');
  chk(h5>=8, 'בית 5: לפחות 8 נושאים (' + h5 + ')');
  const h5topics=w.eval('(function(){ try{ return MISHPAT_RULINGS.filter(function(x){return x.house===5;}).map(function(x){return x.topic;}).join(","); }catch(e){return "ERR:"+e.message;} })()');
  chk(h5topics.includes('הבנים'), 'בית 5: הבנים קיים');
  chk(h5topics.includes('תבואת השנים'), 'בית 5: תבואת השנים קיים');
  chk(h5topics.includes('עשיית נישואין'), 'בית 5: עשיית נישואין קיים');

  // בית 6
  const h6=w.eval('(function(){ try{ return MISHPAT_RULINGS.filter(function(x){return x.house===6;}).length; }catch(e){return 0;} })()');
  chk(h6>=7, 'בית 6: לפחות 7 נושאים (' + h6 + ')');
  const h6topics=w.eval('(function(){ try{ return MISHPAT_RULINGS.filter(function(x){return x.house===6;}).map(function(x){return x.topic;}).join(","); }catch(e){return "ERR:"+e.message;} })()');
  chk(h6topics.includes('חולאים וסיבתם'), 'בית 6: חולאים קיים');
  chk(h6topics.includes('ידיעת הגנב'), 'בית 6: ידיעת הגנב קיים');

  // בית 9
  const h9=w.eval('(function(){ try{ return MISHPAT_RULINGS.filter(function(x){return x.house===9;}).length; }catch(e){return 0;} })()');
  chk(h9>=7, 'בית 9: לפחות 7 נושאים (' + h9 + ')');
  const h9topics=w.eval('(function(){ try{ return MISHPAT_RULINGS.filter(function(x){return x.house===9;}).map(function(x){return x.topic;}).join(","); }catch(e){return "ERR:"+e.message;} })()');
  chk(h9topics.includes('דרך רחוק'), 'בית 9: דרך רחוק קיים');
  chk(h9topics.includes('חלומות'), 'בית 9: חלומות קיים');
  chk(h9topics.includes('דרך הים'), 'בית 9: דרך הים קיים');

  // בית 10
  const h10=w.eval('(function(){ try{ return MISHPAT_RULINGS.filter(function(x){return x.house===10;}).length; }catch(e){return 0;} })()');
  chk(h10>=8, 'בית 10: לפחות 8 נושאים (' + h10 + ')');
  const h10topics=w.eval('(function(){ try{ return MISHPAT_RULINGS.filter(function(x){return x.house===10;}).map(function(x){return x.topic;}).join(","); }catch(e){return "ERR:"+e.message;} })()');
  chk(h10topics.includes('שררה וגדולה ושלטנות'), 'בית 10: שררה קיים');
  chk(h10topics.includes('מלוכה'), 'בית 10: מלוכה קיים');
  chk(h10topics.includes('הסחורה ומשא ומתן'), 'בית 10: הסחורה קיים');

  // בדוק mishpatFor עבור כל בית
  for(var hh of [4,5,6,9,10]){
    const mp=w.eval('(function(){ try{ var r=mishpatFor('+hh+'); return r?r.length:0; }catch(e){return -1;} })()');
    chk(mp>=7, 'mishpatFor('+hh+') מחזיר '+mp+' נושאים');
  }

  console.log('כשלים: ' + f);
  process.exit(f?1:0);
})();
