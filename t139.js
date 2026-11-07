// שכבה 139: שעון החורף תמיד; מוטיב על י״ב בתים; ג׳ סף יוצא/שפל ראש פסולה; צורת השעה: מדרג משולש; ייחוס 113-116; רשימת הבתים {ה,ו,י,יא,יב}
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window;w.alert=()=>{};w.print=()=>{};const D=w.document;
(async()=>{ await new Promise(r=>setTimeout(r,2700));
 let f=0; const chk=(ok,m)=>{ console.log((ok?'  ✓ ':'  ✗ ')+m); if(!ok) f++; };
 const q=e=>w.eval(e);
 // שעון החורף
 const WA=q('winterClockAudit()'); chk(WA.ok,'שעון החורף: '+WA.verdict);
 const HA=q('hourMethodAudit()'); chk(HA.ok,'שיטת השעה: '+HA.verdict);
 D.getElementById('dt-date').value='2026-10-20'; D.getElementById('dt-time').value='13:00';
 const c=JSON.parse(q('JSON.stringify(castHourMoment())'));
 chk(c.hourNum===7&&c.hrPl==='צדק'&&/הורדנו שעה לשעון החורף: 13:00 בשעון האזרחי = 12:00 בשעון החורף/.test(c.txt),'20.10 13:00 (קיץ): שעה 7 צדק, וההורדה נאמרת');
 chk(/לפי השעון האזרחי של הקיץ, בלי ההורדה \(אינו הראשי\): שעה 8, כוכב מאדים/.test(c.txt),'הקריאה האזרחית מוצגת כלא-ראשית');
 const pm=JSON.parse(q('JSON.stringify(prayerMoment())')); chk(pm.hrPl==='צדק','prayerMoment: צדק (שעון החורף)');
 q('calcDatetime()'); const dn=D.getElementById('dt-seasonal-note').textContent; chk(/הורדנו שעה לשעון החורף/.test(dn),'הערת לוח השעה: ההורדה נאמרת');
 D.getElementById('dt-date').value='2026-12-21'; D.getElementById('dt-time').value='13:00';
 const c2=JSON.parse(q('JSON.stringify(castHourMoment())')); chk(c2.hourNum===8&&!/הורדנו/.test(c2.txt),'21.12 13:00 (חורף): שעה 8, בלי הורדה');
 D.getElementById('dt-date').value='2026-10-20'; D.getElementById('dt-time').value='13:00';
 // מוטיב על י״ב בתים: שלוש "לבן" בבתים 13-15 בלבד אינן מוטיב
 const m=Array(16).fill('0000'); m[12]='1101'; m[13]='1101'; m[14]='1101'; m[0]='1101';
 chk(q('calcMotif('+JSON.stringify(m)+').length')===0,'מוטיב: עדים ודיין אינם נספרים (י״ב בתים)');
 const m2=m.slice(); m2[1]='1101'; m2[2]='1101';
 chk(q('calcMotif('+JSON.stringify(m2)+').length')===1&&q('calcMotif('+JSON.stringify(m2)+')[0].houses.length')===3,'מוטיב: שלוש בבתים א-ג = מוטיב, בתי המופע 3');
 // ג׳ סף יוצא -> פסולה; ג׳ שפל ראש -> פסולה
 const s=Array(16).fill('1100'); s[1]='0001'; s[4]='0001'; s[7]='0001'; s[12]='1100'; s[13]='1100'; s[14]='1100';
 const R1=JSON.parse(q('JSON.stringify((function(){var r=calcReliability('+JSON.stringify(s)+');return {k:r.status.k, n:r.notes.filter(x=>x.g===false&&x.k==="ks").map(x=>x.t)};})())'));
 chk(R1.k==='פסולה'&&R1.n.some(t=>/סף יוצא חוזרת 3 פעמים/.test(t)&&/הגורל משקר/.test(t)&&/236/.test(t)),'ג׳ סף יוצא: פסולה [236] ['+R1.k+']');
 const s2=s.slice(); s2[1]='1110'; s2[4]='1110'; s2[7]='1110';
 const R2=JSON.parse(q('JSON.stringify((function(){var r=calcReliability('+JSON.stringify(s2)+');return r.status.k;})())'));
 chk(R2==='פסולה','ג׳ שפל ראש: פסולה ['+R2+']');
 // מוטיב של צורה אחרת 3 פעמים: לא פסולה מכוח המוטיב
 const s3=s.slice(); s3[1]='1010'; s3[4]='1010'; s3[7]='1010';
 const R3=JSON.parse(q('JSON.stringify((function(){var r=calcReliability('+JSON.stringify(s3)+');return r.notes.filter(x=>/ממון נכנס חוזרת/.test(x.t)).map(x=>x.g);})())'));
 chk(R3.length===1&&R3[0]!==false,'ג׳ ממון נכנס: מוטיב, אינו פוסל');
 // המדרג המשולש של צורת השעה (שעה 7 צדק ביום ג׳ 13:00 קיץ): צורות צדק: ממון נכנס 1010, לבן 1101? נבדוק דרך FIGS
 const jup=JSON.parse(q('JSON.stringify(FIGS.filter(f=>f.pl==="צדק").map(f=>f.b))'));
 chk(jup.length>=1,'צורות צדק בלוח: '+jup.join(','));
 const base=Array(16).fill('1100'); base[12]='1100'; base[13]='1100'; base[14]='1100';
 const none=base.slice();   // אין צורת צדק כלל
 const yet=base.slice(); yet[0]=jup[0];   // ביתד
 const mid=base.slice(); mid[1]=jup[0];   // במפה, לא ביתד
 const wit=base.slice(); wit[12]=jup[0];  // רק בעד: אינו "במפה"
 const st=a=>JSON.parse(q('JSON.stringify((function(){var r=calcReliability('+JSON.stringify(a)+');return {k:r.status.k,h:r.hourStatus&&r.hourStatus.k};})())'));
 const A1=st(none), A2=st(yet), A3=st(mid), A4=st(wit);
 chk(A1.k==='פסולה'&&A1.h==='חסרה','צורת השעה חסרה לגמרי: פסולה ['+A1.k+'/'+A1.h+']');
 chk(A2.h==='ביתדות'&&A2.k!=='פסולה','ביתדות: עוברת ['+A2.k+'/'+A2.h+']');
 chk(A3.h==='במפה'&&A3.k==='חשודה','במפה ולא ביתדות: חשודה ['+A3.k+'/'+A3.h+']');
 chk(A4.h==='חסרה'&&A4.k==='פסולה','רק בעד: אינו "במפה" (י״ב בתים) ['+A4.k+'/'+A4.h+']');
 // ייחוס משולב ורשימת הבתים
 chk(/ספר יש״א ברכה, עמ׳ 113-116 \[חיבור "אוצרות המלאכים"\]/.test(fs.readFileSync('/home/claude/goralot_v24.html','utf8')),'הייחוס המשולב בכותרת ציטוטי המקור');
 chk(/ה, ו, י, יא, יב/.test(q('PLANET_FIGURE_INTERP["חמה"]["1100"]'))&&/ה, ו, י, יא, יב/.test(q('FIGURE_YASHAR_AKOV["כבוד נכנס"].txt')),'רשימת הבתים {ה,ו,י,יא,יב} בשני הלוחות');
 console.log('כשלים: '+f); process.exit(f?1:0);
})();
