# -*- coding: utf-8 -*-
"""שכבה 328: גורל השעה לחולה (השכבה השנייה בכרטיס החולה) קרא את הגלובלי
currentHrPlanet, שמתעדכן מלוח ההטלה ומגלילות כרטיסיית השעות - ולכן "כוכב
השעה כעת" יכול היה להציג שעה ישנה (למשל: מפה שהוטלה ב-12:40 השאירה 'צדק'
בגלובלי, והחולה שנשאל ב-13:06 קיבל 'צדק' במקום 'מאדים'). הכלל משכבה 262/263:
כל מי שמדבר על "עכשיו" חייב לקרוא את liveHourPlanet. מעכשיו השכבה השנייה
קוראת את השעה החיה, נוקבת במספר השעה, והגלובלי נשאר גיבוי בלבד."""
s=open('/home/claude/goralot_v24.html',encoding='utf-8').read()
def R(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
R("""    if(typeof CHOLEH_HOUR!=='undefined' && typeof currentHrPlanet!=='undefined'){
      var _pn=currentHrPlanet;
      if(_pn && _pn!=='—' && CHOLEH_HOUR[_pn]){
        hourNote='<div style="margin-top:10px;background:#eef4fb;border:1px solid #9bb6d4;border-radius:6px;padding:8px">'
          +'<div style="font-size:0.75rem;font-weight:700;color:#24456e;margin-bottom:4px">שכבה שנייה — גורל השעה (כוכב השעה כעת: '+_pn+')</div>'""",
"""    if(typeof CHOLEH_HOUR!=='undefined'){
      // שכבה 328: "כעת" = השעה החיה (liveHourPlanet), לא הגלובלי שמתעדכן
      // מלוח ההטלה ומגלילות כרטיסיית השעות (הכלל משכבות 262-263).
      var _lhC=(typeof liveHourPlanet==='function')?liveHourPlanet():null;
      var _pn=(_lhC&&_lhC.pl)?_lhC.pl:((typeof currentHrPlanet!=='undefined')?currentHrPlanet:'');
      var _hnC=(_lhC&&_lhC.hourNum)?(' — שעה '+_lhC.hourNum+(_lhC.isNight?' בלילה':' ביום')):'';
      if(_pn && _pn!=='—' && CHOLEH_HOUR[_pn]){
        hourNote='<div style="margin-top:10px;background:#eef4fb;border:1px solid #9bb6d4;border-radius:6px;padding:8px">'
          +'<div style="font-size:0.75rem;font-weight:700;color:#24456e;margin-bottom:4px">שכבה שנייה — גורל השעה (כוכב השעה כעת: '+_pn+_hnC+')</div>'""")
R("APP_BUILD_INFO={v:'v24', layer:327, built:'14.11.2026'}",
  "APP_BUILD_INFO={v:'v24', layer:328, built:'17.11.2026'}")
open('/home/claude/goralot_v24.html','w',encoding='utf-8').write(s)
print('OK 328')
