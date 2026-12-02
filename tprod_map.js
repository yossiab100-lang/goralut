// בניית מפה מלאה בתוצר הפרוד: buildMap על ארבע אמהות נתונות
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/public/index.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3500));
  let f=0; const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  const out=w.eval(`(function(){
    try{
      var q=document.getElementById('qtext'); if(q) q.value='האם כדאי לקנות את הבית';
      var bins=['1101','1000','0110','1011'];
      for(var i=0;i<4;i++){var s=document.getElementById('m'+i);
        if(!s) return 'אין בורר m'+i;
        for(var j=0;j<s.options.length;j++) if(s.options[j].value===bins[i]){s.selectedIndex=j;break;}}
      if(typeof goTab==='function') goTab('gen');
      buildMap();
      var rc=document.getElementById('reportcontent');
      return rc?('len='+rc.innerHTML.length):'אין reportcontent';
    }catch(e){ return 'ERR:'+(e.message||e); }
  })()`);
  console.log('  buildMap: '+out);
  chk(/^len=\d{4,}/.test(String(out)),'המפה נבנתה ודוח מלא קיים ('+out+')');
  const checks=w.eval(`(function(){
    var h=document.getElementById('reportcontent').innerHTML;
    var res=[];
    ['עדים','דיין','כשרות','בית','טבלה 9'].forEach(function(k){res.push(k+':'+(h.indexOf(k)>=0?'✓':'✗'));});
    return res.join(' ');
  })()`);
  console.log('  רכיבי הדוח: '+checks);
  chk(String(checks).split('✓').length-1>=4,'רכיבי הליבה בדוח');
  const verdict=w.eval(`(function(){var h=document.getElementById('reportcontent').innerHTML;
    var m=h.match(/(כן, עם סייגים|לא כדאי כרגע|כן — הגורל מסמן|אולי — תלוי|סיכוי)/);
    return m?m[1]:'אין פסק';})()`);
  console.log('  פסק: '+verdict);
  chk(verdict!=='אין פסק','תיבת הפסק נוכחת');
  console.log(f===0?'מנוע בניית המפה חי ושלם בתוצר הפרוד':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
