const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{};
setTimeout(()=>{
  try{
    console.log('layer',w.eval('APP_BUILD_INFO.layer'));
    console.log('טלה love:',w.eval('JSON.stringify(COMPAT["טלה"].love)'));
    console.log('ZCDATA:',w.eval('ZCDATA.length'),'love טלה:',w.eval('JSON.stringify(ZCDATA[0].love)'));
    const aud=w.eval('typeof runAllAudits285==="function"?String(runAllAudits285()).indexOf("נכשל")<0:"אין"');
    console.log('audits ירוק:',aud);
  }catch(e){console.error('ERR',e.message);}
  process.exit(0);
},3000);
