# -*- coding: utf-8 -*-
# שכבה 311: השלמת המרת ה-rem (המשך מתועד של שכבה 310) - כל 1961 הצהרות
# font-size:NNpx שבתבניות ה-JS ובסגנונות המוטבעים עוברות ל-rem, כך שכל
# המערכת מכבדת את הגדלת הגופן של הדפדפן. אותו גודל מחושב בברירת המחדל (16px root).
import shutil, time, re
SRC='/home/claude/goralot_v24.html'
shutil.copy(SRC, '/home/claude/backups/goralot_v24_pre311_%s.html' % time.strftime('%H%M'))
s=open(SRC,encoding='utf-8').read()
def to_rem(m):
    v=float(m.group(1))
    return 'font-size:%srem' % ('%.5f'%(v/16.0)).rstrip('0').rstrip('.')
n0=len(re.findall(r'font-size:\d+(?:\.\d+)?px', s))
s2=re.sub(r'font-size:(\d+(?:\.\d+)?)px', to_rem, s)
n1=len(re.findall(r'font-size:\d+(?:\.\d+)?px', s2))
assert n1==0, 'נותרו %d' % n1
a='APP_BUILD_INFO={v:\'v24\', layer:310, built:\'8.11.2026\'};'
assert s2.count(a)==1
s2=s2.replace(a,'APP_BUILD_INFO={v:\'v24\', layer:311, built:\'9.11.2026\'};')
open(SRC,'w',encoding='utf-8').write(s2)
print('שכבה 311: הומרו %d הצהרות, נותרו %d. גודל: %.2fMB' % (n0, n1, len(s2)/1e6))
