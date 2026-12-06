const {chromium}=require('playwright');
(async()=>{
  const b=await chromium.launch();
  for(const [name,w,h] of [['desktop',1280,900],['mobile',390,844]]){
    const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
    const errs=[];
    pg.on('pageerror',e=>errs.push(e.message));
    pg.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    await pg.goto('file:///home/claude/public/index.html',{waitUntil:'load',timeout:60000});
    await pg.waitForTimeout(3500);
    await pg.screenshot({path:'_shot_'+name+'.png'});
    // גלילה לאמצע ולתחתית לצילומי המשך
    await pg.evaluate(()=>window.scrollTo(0,document.body.scrollHeight*0.4));
    await pg.waitForTimeout(400);
    await pg.screenshot({path:'_shot_'+name+'_mid.png'});
    const hscroll=await pg.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+2);
    console.log(name,'errors:',errs.length,errs.slice(0,3).join(' | ').slice(0,200),'| hscroll:',hscroll);
    await pg.close();
  }
  await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1);});
