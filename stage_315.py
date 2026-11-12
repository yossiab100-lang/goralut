# -*- coding: utf-8 -*-
# שכבה 315: שלושה תיקוני עמוד בפסקי ספר המשפט, מוכחים משני קצוות מול
# קונקורדנציית הפתיחים של המדור (ראו mishpat_concord.txt):
#  בנין בית: עמ' 392 מחזיק לשון מטמון; "השואל על בנין אם טוב לבנותו" בעמ' 401.
#  דרך רחוק: הכותרת "דרך רחוק. השואל על דרך רחוק הן בים הן ביבשה" בעמ' 455.
#  מושל עיר: "השואל על מושל עיר מה יקרה לו ראה בית היו"ד" בעמ' 465.
import shutil, time
SRC='/home/claude/goralot_v24.html'
shutil.copy(SRC,'/home/claude/backups/goralot_v24_pre315_%s.html' % time.strftime('%H%M'))
s=open(SRC,encoding='utf-8').read()
def R(a,b):
    global s
    assert s.count(a)==1, 'לא יחיד (%d): %s'%(s.count(a),a[:60])
    s=s.replace(a,b)
R("topic:'בנין בית', house:4, pg:392,","topic:'בנין בית', house:4, pg:401,")
R("topic:'דרך רחוק', house:9, pg:454,","topic:'דרך רחוק', house:9, pg:455,")
R("topic:'מושל עיר', house:10, pg:475,","topic:'מושל עיר', house:10, pg:465,")
R("var APP_BUILD_INFO={v:'v24', layer:314, built:'12.11.2026'};",
  "var APP_BUILD_INFO={v:'v24', layer:315, built:'12.11.2026'};")
open(SRC,'w',encoding='utf-8').write(s)
print('שכבה 315 הוחלה')
