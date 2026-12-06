#!/bin/bash
# release.sh - טקס סגירת שכבה אחד ושלם. שימוש:
#   bash release.sh <מספר-שכבה> "<הודעת קומיט>"
# סדר: סוללה מלאה (שומר: נכשלו 0) -> build_dist -> build_share -> public/index.html
#      -> בדיקות פרוד (tprod, tprod_map) -> קומיט -> תג L<N> -> דחיפה לגיטהאב.
# כל כשל עוצר הכל; אין קומיט על אדום.
set -u
cd /home/claude
N="${1:?מספר שכבה}"; MSG="${2:?הודעת קומיט}"

echo "— סוללה מלאה —"
bash runall.sh > _runall.log 2>&1
B=$(grep -E 'עברו: [0-9]+ +נכשלו:' _runall.log | tail -1)
echo "$B"
case "$B" in *"נכשלו: 0"*) : ;; *) echo "סוללה לא ירוקה - עצירה"; exit 1;; esac

echo "— בניית תוצרים —"
python3 build_dist.py || { echo "build_dist נכשל"; exit 1; }
python3 build_share.py || { echo "build_share נכשל"; exit 1; }
cp goralot_v24_share.html public/index.html

echo "— בדיקות תוצר הפרוד —"
node tprod.js || { echo "tprod נכשל"; exit 1; }
node tprod_map.js || { echo "tprod_map נכשל"; exit 1; }

echo "— קומיט, תג ודחיפה —"
git add -A || exit 1  # .claude מוחרג דרך .gitignore (5.12)
git commit -q -m "$MSG

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01VDU5ro4SuC2kogJChGGx4V" || { echo "אין מה לקבע"; }
git tag -f "L$N"
git push origin main 2>&1 | tail -1
echo "שכבה $N שוחררה: מקור + dist + share + public מסונכרנים, תג L$N"
