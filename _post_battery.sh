#!/bin/bash
# מופעל רק אחרי שהסוללה סיימה: רושם את t139new ו-t243new ומוחק את שורות ההחרגה
set -e
cd /home/claude
python3 - <<'PY'
s=open('runall.sh').read()
a='run "מפות הסתירה הקפואות (t2new: כשרות מול ציון, 15 בדיקות)" "node /home/claude/t2new.js" "כל בדיקות מפות הסתירה הקפואות עברו"'
assert s.count(a)==1
add='''
run "הכרעות 8/10/13/14/15 - שעון חורף, פסק ישיר, ג׳ פוסלות, מדרג צורת השעה (t139new)" "node /home/claude/t139new.js" "כל בדיקות הכרעות 8/10/13/14/15 עברו"
run "עקביות 112 תאי PLANET_FIGURE_INTERP - checksum קפוא וחריגים מתועדים (t243new)" "node /home/claude/t243new.js" "כל בדיקות עקביות PLANET_FIGURE_INTERP עברו"'''
s=s.replace(a,a+add)
import re
s=re.sub(r'# הוחרג בשחזור 7\.11:[^\n]*t138\.js[^\n]*\n', '# t138 שוקם כ-t139new (הכרעה 8), 7.11\n', s)
s=re.sub(r'# הוחרג בשחזור 7\.11:[^\n]*t139\.js[^\n]*\n', '# t139 שוקם כ-t139new (הכרעות 10/13/14/15), 7.11\n', s)
s=re.sub(r'# הוחרג בשחזור 7\.11:[^\n]*t243\.js[^\n]*\n', '# t243 שוקם כ-t243new (checksum קפוא), 7.11\n', s)
s=re.sub(r'# הוחרג בשחזור 7\.11:[^\n]*t_internal_consistency\.js[^\n]*\n', '# t_internal_consistency שוקם בתוך t243new, 7.11\n', s)
open('runall.sh','w').write(s)
print('runall.sh:', s.count('\nrun '), 'רשומות')
PY
bash -n runall.sh && echo syntax-ok
