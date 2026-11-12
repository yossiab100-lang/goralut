# -*- coding: utf-8 -*-
# שכבה 316: ייחוס-אמת ל-45 רשומות התבנית של ספר המשפט.
# הממצא: 45 מ-104 הרשומות נושאות נוסח גנרי ("ואם הצורה ב-X טובה... ואם רעה")
# שאינו לשון עמוד הנושא אלא יישום הכלל הכללי של הספר (עמ' 254, יסוד י':
# "ועיקר המשפט ידיעת הממוסך והממוזג... ואם הצורה טובה בבית הטוב - אזי תדע
# כי טובתו שלימה - ואם רעה - תדין להפך"). הן אינן נכנסות לפסקים (אין להן
# רשימות צורות), אבל זלגו לפרומפט כלשון הספר עם עמוד הנושא.
# התיקון: זיהוי התבנית בזמן ריצה + ייחוס כפול בפרומפט. בלי שינוי פסק.
# בנוסף: תיקון עמוד מוכח - עזר לעיר 371->372 ("נזק מאורב" בעמ' 372).
import shutil, time
SRC='/home/claude/goralot_v24.html'
shutil.copy(SRC,'/home/claude/backups/goralot_v24_pre316_%s.html' % time.strftime('%H%M'))
s=open(SRC,encoding='utf-8').read()
def R(a,b):
    global s
    assert s.count(a)==1, 'לא יחיד (%d): %s'%(s.count(a),a[:70])
    s=s.replace(a,b)

# 1. תיקון העמוד המוכח
R("topic:'עזר לעיר, ונזק מאורב', house:2, pg:371,","topic:'עזר לעיר, ונזק מאורב', house:2, pg:372,")

# 2. מזהה התבנית ומקור הכלל
R("function bookRulingsApply(all){",
  """// ═══ שכבה 316: רשומות התבנית - יישום הכלל הכללי של עמ׳ 254, לא לשון עמוד הנושא ═══
var GENRULE316_SRC='הכלל הכללי של הספר [אור הגנוז עמ׳ 254, יסוד י׳]: "ועיקר המשפט ידיעת הממוסך והממוזג אם כפי הבתים ואם כפי הצורות: ואם הצורה טובה בבית הטוב - אזי תדע כי טובתו שלימה, ואם רעה - תדין להפך, ואם צורה בינוני בבית בינוני - יורה הדבר בבינוני"';
function isGenRule316(r){
  try{ return !!r && !(r.lists&&r.lists.length) && /^ואם הצורה ב.{1,8} טובה - /.test(String(r.rule||'')) && /ואם (הצורה )?רעה/.test(String(r.rule||'')); }
  catch(e){ return false; }
}
function bookRulingsApply(all){""")

# 3. הפרומפט: ייחוס כפול לרשומת תבנית
R("""          const hr=byH.map(r=>`«${r.topic}» [עמ׳ ${r.pg}]${r.look?(' - '+r.look):''}${r.rule?(' '+r.rule):''}`);
          analysisLines.push(`וכלל הפסקים של בית השאלה (${hLbl[qh-1]}): ${hr.slice(0,4).join('  ||  ')}`);""",
  """          const hr=byH.map(r=>{
            if(typeof isGenRule316==='function'&&isGenRule316(r))
              return `«${r.topic}» [הנושא נדון בעמ׳ ${r.pg}; הנוסח שלהלן הוא ⚙ יישום ${GENRULE316_SRC}]${r.rule?(' '+r.rule):''}`;
            return `«${r.topic}» [עמ׳ ${r.pg}]${r.look?(' - '+r.look):''}${r.rule?(' '+r.rule):''}`;
          });
          analysisLines.push(`וכלל הפסקים של בית השאלה (${hLbl[qh-1]}): ${hr.slice(0,4).join('  ||  ')}`);""")

# 4. חותמת
R("var APP_BUILD_INFO={v:'v24', layer:315, built:'12.11.2026'};",
  "var APP_BUILD_INFO={v:'v24', layer:316, built:'12.11.2026'};")
open(SRC,'w',encoding='utf-8').write(s)
print('שכבה 316 הוחלה')
