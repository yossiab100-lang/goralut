# -*- coding: utf-8 -*-
"""cite_audit.py - צנרת 'ציטוט מול סריקה' על כל המערכת (דוח בלבד, לא משנה דרגות).
מבוסס על אב-הטיפוס של סוקר אמינות הנתונים (סבב 3); נוסף: נתיב אור הגנוז (OCR חדש,
591 עמ' ממוספרים) וילקוט הגורלות. סף: 0.72 מאומת / 0.50 חשוד (ממתין לאישור שאלה 26).
פלט: סיכום למסך + פירוט מלא ל-cite_audit_report.txt."""
import re, difflib, unicodedata, sys
from collections import Counter, defaultdict

HTML = '/home/claude/goralot_v24.html'
ROUTES = [
    (r'נתיב אור הגנוז|אור הגנוז', '/home/claude/srcs/netiv_or_haganuz_v2.txt', True,  'אור הגנוז'),
    (r'יש.?.?א ברכה',            '/home/claude/srcs/yisha_berakha_full.txt', True, 'יש"א ברכה'),
    (r'(קונטרס )?יורדי הים|כחול הים', '/home/claude/srcs/kuntres_yardei_full.txt', True, 'יורדי הים'),
    (r'ילקוט הגורלות',           '/home/claude/srcs/yalkut_goralot_ocr.txt', True, 'ילקוט'),
    (r'ספר הסודות|סגולות החכמה|אלמגור', '/home/claude/srcs/sefer_hasodot.txt', True, 'ספר הסודות'),
    (r'פולק|טבלאות ומפות',       '/home/claude/srcs/polak_all.txt', False, 'פולק'),  # סריקה+תמלול
    (r'בר מאיר|אסטרולוגי',       '/home/claude/srcs/astro_goral.txt', False, 'בר מאיר'),
    (r'עשיריות|צמח|ווארשא',      '/home/claude/srcs/asiriyot.txt', False, 'עשיריות'),
    (r'דף עזר',                  '/home/claude/srcs/daf_ezer.txt', False, 'דף עזר'),
    (r'אוצרות מלאכים|אוצרות המלאכים|לוחות גורלות', '/home/claude/srcs/otzrot_luchot.txt', False, 'אוצרות מלאכים'),
    (r'כוכבים ומזלות',           '/home/claude/srcs/kochavim_umazalot.txt', False, 'כוכבים ומזלות'),
]

def norm(s):
    s = unicodedata.normalize('NFKD', s)
    s = ''.join(c for c in s if not unicodedata.combining(c))
    s = re.sub(r'<[^>]+>', ' ', s)
    s = re.sub(r'[‏‎׳״"\'`”“„.,:;!?()\[\]{}<>/\\|–—=-]', ' ', s)
    s = re.sub(r'\s+', ' ', s).strip()
    return s.translate(str.maketrans('ךםןףץ', 'כמנפצ'))

def load(path, marked):
    txt = open(path, encoding='utf-8').read()
    if marked:
        parts = re.split(r'===== עמ׳ (\d+) =====', txt)
        return {int(parts[i]): norm(parts[i+1]) for i in range(1, len(parts), 2)}
    return {None: norm(txt)}

CORPUS, TOKS = {}, {}
import os
_SKIP=[nm for _,p,_,nm in ROUTES if not os.path.exists(p)]
ROUTES=[r for r in ROUTES if os.path.exists(r[1])]
if _SKIP: print('אין דפוס נקי בחומר (לא נבדקים): ' + ', '.join(sorted(set(_SKIP))))
for pat, path, marked, nm in ROUTES:
    if path not in CORPUS:
        CORPUS[path] = load(path, marked)
        TOKS[path] = {k: set(v.split()) for k, v in CORPUS[path].items()}

def window_sim(q, text):
    L = len(q); best = 0.0
    step = max(8, L // 5)
    for i in range(0, max(1, len(text) - L // 2), step):
        r = difflib.SequenceMatcher(None, q, text[i:i + int(L*1.35)]).ratio()
        if r > best:
            best = r
            for j in range(max(0, i-step), i+step, 3):
                r2 = difflib.SequenceMatcher(None, q, text[j:j + int(L*1.25)]).ratio()
                if r2 > best: best = r2
    return best

def tok_cont(q, toks):
    qt = [t for t in q.split() if len(t) >= 3]
    return sum(1 for t in qt if t in toks) / len(qt) if qt else 0

html = open(HTML, encoding='utf-8').read()
cands = []
for m in re.finditer(r'"([֐-׿][^"]{30,300})"', html):
    q = m.group(1)
    plain = re.sub(r'<[^>]+>', '', q)
    heb = sum(1 for c in plain if '֐' <= c <= '׿') / max(1, len(plain.replace(' ', '')))
    if heb < 0.65: continue
    ctx = html[max(0, m.start()-170):m.end()+170]
    pm_all = [int(x) for x in re.findall(r"(?:עמ[׳']|דפים|דף) ?(\d{1,3})", ctx)]
    pm = pm_all[0] if pm_all else None
    # עמודים באותיות (עמ' כט) - גימטריה; נחוץ לילקוט הגורלות שעמודיו באותיות
    _GEMP={'א':1,'ב':2,'ג':3,'ד':4,'ה':5,'ו':6,'ז':7,'ח':8,'ט':9,'י':10,'כ':20,'ל':30,'מ':40,'נ':50,'ס':60,'ע':70,'פ':80,'צ':90,'ק':100}
    pm_heb = []
    for mh in re.finditer(r"(?:עמ[׳']|דפים|דף) ?([א-ת][\"״׳]?[א-ת]?)", ctx):
        v = sum(_GEMP.get(c,0) for c in mh.group(1) if c in _GEMP)
        if 0 < v < 260: pm_heb.append(v)
    hits=[(pat,path,marked,nm) for pat,path,marked,nm in ROUTES if re.search(pat,ctx)]
    if hits:
        pat,path,marked,nm=hits[0]
        pgs = (pm_all if marked else []) + (pm_heb if (marked and nm=='ילקוט') else []) \
              + ([v+10 for v in pm_heb] if (marked and nm=='יש"א ברכה') else [])
        seenp=set(); pgs=[p for p in pgs if not (p in seenp or seenp.add(p))][:4]
        alts=[(p2,m2,n2) for _,p2,m2,n2 in hits[1:]]
        cands.append((nm, path, marked, pgs, q, alts))

seen, uniq = set(), []
for row in cands:
    h = norm(row[4])[:50]
    if h in seen: continue
    seen.add(h); uniq.append(row)

rep = open('/home/claude/cite_audit_report.txt', 'w', encoding='utf-8')
rep.write('דוח צנרת ציטוט-מול-סריקה · %d מועמדים, %d ייחודיים · סף 0.72/0.50\n\n' % (len(cands), len(uniq)))
stat = defaultdict(Counter)
fails = []
for k, (nm, path, marked, pgs, q, alts) in enumerate(uniq):
    pg = pgs[0] if pgs else None
    pages, toks = CORPUS[path], TOKS[path]
    qn = norm(q)
    best = (0.0, 0.0, None)
    cand_pages=[]
    for pgx in (pgs if marked else []):
        for p in [pgx+d for d in (0,-1,1,-2,2,3,-3)]:
            if p in pages and p not in cand_pages: cand_pages.append(p)
    if marked and cand_pages:
        for p in cand_pages:
            r = window_sim(qn, pages[p]); c = tok_cont(qn, toks[p])
            if r + c > best[0] + best[1]: best = (r, c, p)
    else:
        key = None if None in pages else None
        whole = pages.get(None) or ' '.join(pages.values())
        wt = toks.get(None) or set(whole.split())
        c = tok_cont(qn, wt)
        r = window_sim(qn, whole) if c >= 0.45 else 0.0
        best = (r, c, 'קובץ' if not marked else 'בלי-עמוד')
    # חלון העמוד החטיא? נפילה לקובץ המלא (רמז עמוד שגוי לא יגרע מאומת)
    if marked and cand_pages and max(best[0], best[1]) < 0.72:
        whole = ' '.join(pages.values())
        wt = set(whole.split())
        c2 = tok_cont(qn, wt)
        r2 = window_sim(qn, whole) if c2 >= 0.45 else 0.0
        if max(r2, c2) > max(best[0], best[1]): best = (r2, c2, 'קובץ-מלא')
    r, c, fp = best
    # יורדי הים: שלושת קובצי ה-OCR של הקונטרס נבדקים, והטוב מנצח
    if nm == 'אור הגנוז' and max(r, c) < 0.72:
        alt='/home/claude/srcs/netiv_or_haganuz_doc.txt'
        import os as _os
        if _os.path.exists(alt):
            if alt not in CORPUS:
                CORPUS[alt] = load(alt, False)
                TOKS[alt] = {kk: set(vv.split()) for kk, vv in CORPUS[alt].items()}
            whole2 = ' '.join(CORPUS[alt].values()); wt2 = set(whole2.split())
            c2 = tok_cont(qn, wt2)
            r2 = window_sim(qn, whole2) if c2 >= 0.45 else 0.0
            if max(r2, c2) > max(r, c): r, c, fp = r2, c2, 'אוהג-חילוץ-שני'
    if nm == 'יורדי הים' and max(r, c) < 0.72:
        for alt in ('/home/claude/srcs/yardei_imut_full.txt', '/home/claude/srcs/yardei_hakdamot_full.txt'):
            if alt not in CORPUS:
                if not os.path.exists(alt): continue
                CORPUS[alt] = load(alt, True)
                TOKS[alt] = {kk: set(vv.split()) for kk, vv in CORPUS[alt].items()}
            ap, at = CORPUS[alt], TOKS[alt]
            if pg is not None and any(p in ap for p in [pg+d for d in (0,-1,1,-2,2,3,-3)]):
                for p in [pg+d for d in (0,-1,1,-2,2,3,-3) if pg+d in ap]:
                    r2 = window_sim(qn, ap[p]); c2 = tok_cont(qn, at[p])
                    if max(r2, c2) > max(r, c): r, c, fp = r2, c2, ('%s:%s' % (alt.split('/')[-1].split('_')[1], p))
            else:
                whole2 = ' '.join(ap.values()); wt2 = set(whole2.split())
                c2 = tok_cont(qn, wt2)
                r2 = window_sim(qn, whole2) if c2 >= 0.45 else 0.0
                if max(r2, c2) > max(r, c): r, c, fp = r2, c2, alt.split('/')[-1]
    # נתיבים חלופיים: ההקשר מזכיר יותר מעד אחד - בודקים את כולם, הטוב מנצח
    if max(r, c) < 0.72 and alts:
        for apath, amarked, anm in alts:
            ap, at = CORPUS[apath], TOKS[apath]
            if amarked and pg is not None and any(p in ap for p in [pg+d for d in (0,-1,1,-2,2,3,-3)]):
                for p in [pg+d for d in (0,-1,1,-2,2,3,-3) if pg+d in ap]:
                    r2 = window_sim(qn, ap[p]); c2 = tok_cont(qn, at[p])
                    if max(r2, c2) > max(r, c): r, c, fp, nm2 = r2, c2, '%s:%s' % (anm, p), anm
            else:
                whole2 = ap.get(None) or ' '.join(ap.values())
                wt2 = at.get(None) or set(whole2.split())
                c2 = tok_cont(qn, wt2)
                r2 = window_sim(qn, whole2) if c2 >= 0.45 else 0.0
                if max(r2, c2) > max(r, c): r, c, fp = r2, c2, anm
    score = max(r, c)
    # רובד הצלה עמיד-OCR לסריקות הרועשות (יש"א ברכה / יורדי הים): קיפול זוגות
    # האותיות שה-OCR מבלבל ודמיון חלון על האלפבית המקופל. הקיפול מנפח דמיון,
    # ולכן הרף גבוה יותר (0.80) והדרגה נפרדת: 'מאומת-OCR'.
    ocr_tier = False
    if score < 0.72 and nm in ('יש"א ברכה', 'יורדי הים'):
        # רק כשיש עמוד נטען - חלון מקופל סביבו בלבד (קיפול הקורפוס כולו יקר מדי)
        if pg is not None and pages and None not in pages:
            if '_FOLD_CACHE' not in globals():
                globals()['_FOLD_CACHE'] = {}
            def fold(t):
                return re.sub(r'[וי]', 'ו', re.sub(r'[דר]', 'ר', re.sub(r'[עקצ]', 'ק', re.sub(r'[בכ]', 'כ', re.sub(r'[חה]', 'ח', t)))))
            qf = fold(qn)
            best_f = 0.0
            for p in [pg+d for d in (0,-1,1,-2,2)]:
                if p not in pages: continue
                ck = (id(pages), p)
                if ck not in _FOLD_CACHE: _FOLD_CACHE[ck] = fold(pages[p])
                rf = window_sim(qf, _FOLD_CACHE[ck])
                if rf > best_f: best_f = rf
            if best_f >= 0.80:
                score = best_f; ocr_tier = True
    v = ('מאומת-OCR' if ocr_tier else 'מאומת') if score >= 0.72 else ('חשוד' if score >= 0.50 else 'נכשל')
    stat[nm][v] += 1
    line = '[%s] %s עמ׳ %s -> %s seq=%.2f tok=%.2f | %s' % (v, nm, pg, fp, r, c, re.sub('<[^>]+>','',q)[:70])
    rep.write(line + '\n')
    if v != 'מאומת': fails.append(line)
    if (k+1) % 50 == 0: print('...%d/%d' % (k+1, len(uniq)), flush=True)

rep.write('\n===== לא-מאומתים =====\n' + '\n'.join(fails))
rep.close()
print('\nסיכום לפי ספר:')
tot = Counter()
for nm in stat:
    tot.update(stat[nm])
    n = sum(stat[nm].values())
    print('  %-12s n=%-4d מאומת=%-4d חשוד=%-4d נכשל=%-4d (%d%% מאומת)' %
          (nm, n, stat[nm]['מאומת'], stat[nm]['חשוד'], stat[nm]['נכשל'], 100*stat[nm]['מאומת']//max(1,n)))
n = sum(tot.values())
print('  %-12s n=%-4d מאומת=%-4d חשוד=%-4d נכשל=%-4d (%d%% מאומת)' %
      ('סה"כ', n, tot['מאומת'], tot['חשוד'], tot['נכשל'], 100*tot['מאומת']//max(1,n)))
print('הדוח המלא: /home/claude/cite_audit_report.txt')
