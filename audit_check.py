# -*- coding: utf-8 -*-
"""audit_check.py - בודק נסיגות לאודיטור הציטוטים.
מריץ את cite_audit.py ומשווה לבסיס הייחוס audit_baseline.json.
כלל: 'מאומת' בכל ספר לא יורד, סה"כ לא יורד. עלייה = מעדכנים בסיס ידנית.
לקח משכבת 25.11: הרחבת עמודי האותיות גרמה נסיגה שקטה 60→42 ביש"א -
בודק זה הופך כל נסיגה כזו לכישלון מפורש לפני קומיט.
שימוש: python3 audit_check.py  (מריץ אודיט מלא, ~10 דק')
       python3 audit_check.py --last  (משווה לפלט _cite_last.out קיים)
"""
import re, json, subprocess, sys

def parse(out):
    res = {}
    for ln in out.split('\n'):
        m = re.match(r'\s+(\S.*?)\s+n=(\d+)\s+מאומת=(\d+)\s+חשוד=(\d+)\s+נכשל=(\d+)', ln)
        if m:
            res[m.group(1)] = {'n': int(m.group(2)), 'ok': int(m.group(3)),
                               'sus': int(m.group(4)), 'fail': int(m.group(5))}
    return res

if '--last' in sys.argv:
    out = open('/home/claude/_cite_last.out', encoding='utf-8').read()
else:
    print('מריץ אודיט מלא...', flush=True)
    out = subprocess.run(['python3', '/home/claude/cite_audit.py'],
                         capture_output=True, text=True).stdout
    open('/home/claude/_cite_last.out', 'w', encoding='utf-8').write(out)

cur = parse(out)
base = json.load(open('/home/claude/audit_baseline.json', encoding='utf-8'))
bad = []
for nm, b in base.items():
    c = cur.get(nm)
    if c is None:
        bad.append('%s: נעלם מהדוח (בבסיס: %d מאומת)' % (nm, b['ok']))
    elif c['ok'] < b['ok']:
        bad.append('%s: נסיגה %d→%d מאומת' % (nm, b['ok'], c['ok']))
for nm, c in cur.items():
    if nm not in base:
        print('ספר חדש בדוח (לא בבסיס): %s - %d/%d' % (nm, c['ok'], c['n']))
if bad:
    print('נסיגות:'); [print('  !! ' + x) for x in bad]
    sys.exit(1)
t = cur.get('סה"כ', {})
print('אין נסיגות. סה"כ: %d/%d מאומת (בסיס: %d/%d)' %
      (t.get('ok', 0), t.get('n', 0), base['סה"כ']['ok'], base['סה"כ']['n']))
if t.get('ok', 0) > base['סה"כ']['ok']:
    print('שיפור - עדכן בסיס: python3 -c "..." או ערוך audit_baseline.json')
sys.exit(0)
