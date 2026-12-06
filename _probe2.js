const {chromium}=require('playwright');
(async()=>{
  const b=await chromium.launch();
  for(const w of [1280,390]){
    const pg=await b.newPage({viewport:{width:w,height:1000}});
    await pg.goto('file:///home/claude/public/index.html',{waitUntil:'load',timeout:60000});
    await pg.waitForTimeout(3000);
    const hdr=pg.locator('.hdr').first();
    await hdr.screenshot({path:'_hdr_'+w+'.png'});
    const m=await pg.evaluate(()=>{
      const h=document.querySelector('.hdr');
      const tips=[...h.querySelectorAll('div,p')].filter(e=>e.textContent.includes('עצמאיות ונפרדות'));
      const t=tips[tips.length-1];
      const cs=t?getComputedStyle(t):null;
      return {hdrH:h.offsetHeight, tipBg:cs?cs.backgroundColor:'-', tipColor:cs?cs.color:'-',
              tipCls:t?(t.className||'').toString():'-'};
    });
    console.log(w, JSON.stringify(m));
    await pg.close();
  }
  await b.close();
})().catch(e=>{console.error(e.message);process.exit(1);});
