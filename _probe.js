const {chromium}=require('playwright');
(async()=>{
  const b=await chromium.launch();
  for(const w of [1280,390]){
    const pg=await b.newPage({viewport:{width:w,height:900}});
    await pg.goto('file:///home/claude/public/index.html',{waitUntil:'load',timeout:60000});
    await pg.waitForTimeout(3000);
    const info=await pg.evaluate(()=>{
      // מצא את האלמנט שמכיל את טקסט הפתיחה
      const all=[...document.querySelectorAll('div,section,p')];
      const el=all.find(e=>e.textContent.includes('עצמאיות ונפרדות')&&e.children.length<15&&e.textContent.length<2000);
      if(!el) return 'לא נמצא';
      const chain=[];
      let cur=el;
      for(let i=0;i<5&&cur;i++){
        const cs=getComputedStyle(cur);
        chain.push({tag:cur.tagName,id:cur.id||'',cls:(cur.className||'').toString().slice(0,40),
          bg:cs.backgroundColor,bgi:cs.backgroundImage.slice(0,60),color:cs.color});
        cur=cur.parentElement;
      }
      return chain;
    });
    console.log('=== width',w,'===');
    console.log(JSON.stringify(info,null,1).slice(0,1200));
    await pg.close();
  }
  await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1);});
