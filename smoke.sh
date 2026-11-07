#!/bin/bash
# עשן משוחזר (7.11): שבע בדיקות ליבה מהירות לפני סוללה מלאה
cd /home/claude
pass=0; fail=0
run(){ local d="$1" c="$2" p="$3"
  out=$(timeout 180 bash -c "$c" 2>&1); rc=$?
  if [ $rc -eq 0 ] && echo "$out" | grep -qE "$p"; then echo "  ✓ $d"; pass=$((pass+1))
  else echo "  ✗ $d"; echo "$out" | tail -2; fail=$((fail+1)); fi }
run "תחביר כל הסקריפט" "python3 chk.py" "errors=0"
run "שומר הניקוד (מוטציה)" "node tguard.js" "כל בדיקות t295 .שומר הניקוד. עברו"
run "נרמול מקורות + רשם האודיטים" "node t301.js" "כל בדיקות שכבה 301 עברו"
run "מנוע האחזור" "node t296.js" "כל בדיקות שכבה 295 עברו"
run "גרף הידע וסתירות" "node t302.js" "כל בדיקות שכבה 302 עברו"
run "פס-פסק + מונה שימוש" "node t300.js" "כל בדיקות שכבה 300 עברו"
run "קלט-מול-מקור (305)" "node t305.js" "כל בדיקות שכבה 305 עברו"
echo "עשן: עברו $pass, נכשלו $fail"
[ $fail -eq 0 ]
