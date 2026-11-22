const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  const f=w.eval('typeof hourTableFinding==="function"?JSON.stringify(hourTableFinding()):"אין"');
  console.log(f.slice(0,3000));
  process.exit(0);
})();
