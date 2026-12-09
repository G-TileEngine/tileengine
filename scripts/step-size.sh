#!/bin/sh
# Step size (BUILD_GUIDE §7): changed lines (insertions + deletions, numstat) against the merge-base with origin/main, else main, or a base you give.
# handback/ and package-lock.json are not counted; a binary file (a PNG) counts 0; untracked files count every line (binary 0).
# Usage: sh scripts/step-size.sh [base]   Exit 0 up to 500 lines, 1 over 500, 2 with no base.
base=${1:-$(git merge-base origin/main HEAD 2>/dev/null || git merge-base main HEAD 2>/dev/null)}
[ -n "$base" ] || { echo "step-size: no origin/main or main to measure from; give a base" >&2; exit 2; }
git rev-parse -q --verify "$base^{commit}" >/dev/null || { echo "step-size: $base is not a commit" >&2; exit 2; }
tracked=$(git diff --numstat "$base" -- . ':!handback/**' ':!package-lock.json' | awk '$1 != "-" { a += $1; d += $2 } END { print a + 0, d + 0 }')
new=0
for f in $(git ls-files --others --exclude-standard -- . ':!handback/**' ':!package-lock.json'); do
  if grep -Iq . "$f"; then
    new=$((new + $(wc -l < "$f")))
  fi
done
a=$(( ${tracked% *} + new ))
d=${tracked#* }
n=$((a + d))
if [ "$n" -gt 500 ]; then verdict="over 500: rejected (split the step)"
elif [ "$n" -gt 400 ]; then verdict="400-500: needs a written reason in Decisions"
elif [ "$n" -ge 150 ]; then verdict="150-400: normal"
else verdict="under 150: below the normal band"
fi
echo "step-size: $n changed lines (+$a -$d) against $(echo "$base" | cut -c1-8): $verdict"
[ "$n" -le 500 ]
