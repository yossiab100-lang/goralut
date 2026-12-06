// סריקה חזותית לכל הלשוניות במובייל: צילום + שגיאות קונסול + גלילה אופקית
const {chromium}=require('playwright');
(async()=>{
  const b=await chromium.launch();
  const pg=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
  const errs=[];
  pg.on('pageerror',e=>errs.push('JS:'+e.message.slice(0,80)));
  await pg.goto('file:///home/claude/public/index.html',{waitUntil:'load',timeout:60000});
  await pg.waitForTimeout(3000);
  const tabs=await pg.evaluate(()=>GROUPS.flatMap(g=>g.tabs.map(t=>t[0])));
  console.log('לשוניות:',tabs.length);
  const report=[];
  for(const id of tabs){
    errs.length=0;
    await pg.evaluate((i)=>goTab(i),id);
    await pg.waitForTimeout(350);
    const h=await pg.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+2);
    await pg.evaluate(()=>window.scrollTo(0,300));
    await pg.screenshot({path:'_tab_'+id+'.png'});
    report.push({id,hscroll:h,errs:errs.slice(0,2).join(';')});
  }
  report.filter(r=>r.hscroll||r.errs).forEach(r=>console.log('!!',JSON.stringify(r)));
  console.log('נקיות:',report.filter(r=>!r.hscroll&&!r.errs).length,'/',report.length);
  await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1);});
