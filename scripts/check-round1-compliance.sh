#!/usr/bin/env bash
# Round 1 compliance guard for OptiFlow AI (Aethermind 2026).
#
# Before Dec 11, 2026, 12:00 PM the repo may contain ONLY a static frontend
# mockup and documentation. This script exits non-zero if it finds anything
# that looks like a backend, database, API integration, AI/ML code or
# network calls in the mockup.
#
# Usage:  bash scripts/check-round1-compliance.sh
# Runs automatically as a git pre-commit hook after: bash scripts/install-hooks.sh

set -u
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT" || exit 2

fail=0
report() { echo "  FAIL: $*"; fail=1; }

# Paths that are allowed to mention forbidden things (docs and this script).
find_code() {
  find . \( -path ./.git -o -path ./docs -o -path ./scripts -o -path ./node_modules \) -prune -o "$@"
}

echo "OptiFlow Round 1 compliance check"
echo "---------------------------------"

echo "[1] Forbidden directories (backend, server, api, models, functions, db, migrations)"
while IFS= read -r d; do report "directory $d"; done < <(
  find_code -type d \
    \( -iname backend -o -iname server -o -iname api -o -iname models -o -iname functions -o -iname db -o -iname migrations \) -print
)

echo "[2] Forbidden files (*.py, requirements.txt, Pipfile, *.sql, *.prisma, *.ipynb, Dockerfile, docker-compose*, *.db, *.sqlite)"
while IFS= read -r f; do report "file $f"; done < <(
  find_code -type f \
    \( -iname '*.py' -o -iname requirements.txt -o -iname 'Pipfile*' -o -iname '*.sql' -o -iname '*.prisma' -o -iname '*.ipynb' \
       -o -iname Dockerfile -o -iname 'docker-compose*' -o -iname '*.db' -o -iname '*.sqlite' -o -iname '*.sqlite3' \
       -o -iname 'vercel.json' -o -iname 'netlify.toml' -o -iname 'firebase.json' \) -print
)

echo "[3] Network, AI and storage calls in mockup/ source"
if [ -d mockup ]; then
  pattern='fetch\(|XMLHttpRequest|axios|WebSocket|EventSource|sendBeacon|firebase|supabase|openai|anthropic|tensorflow|sklearn|ortools|onnx|localStorage|sessionStorage|indexedDB|import\('
  while IFS= read -r hit; do report "mockup code: $hit"; done < <(
    grep -rEin --include='*.js' --include='*.mjs' --include='*.ts' --include='*.jsx' --include='*.tsx' --include='*.html' --include='*.vue' --include='*.svelte' \
      "$pattern" mockup 2>/dev/null
  )
else
  report "mockup/ directory missing"
fi

echo "[4] package.json with backend or AI dependencies"
backend_deps='"(express|fastify|koa|hapi|@nestjs/[a-z-]+|next|prisma|@prisma/client|mongoose|mongodb|pg|mysql2?|sqlite3|better-sqlite3|sequelize|typeorm|knex|redis|firebase|firebase-admin|@supabase/supabase-js|openai|@anthropic-ai/sdk|langchain|@langchain/[a-z-]+|@tensorflow/[a-z-]+|onnxruntime-[a-z]+|axios|socket\.io)"[[:space:]]*:'
while IFS= read -r p; do
  if grep -Eq "$backend_deps" "$p"; then report "$p lists backend/AI dependencies: $(grep -Eo "$backend_deps" "$p" | tr -d ' :' | tr '\n' ' ')"; fi
done < <(find_code -type f -name package.json -print)

echo "[5] Required Round 1 items"
[ -f LICENSE ] && grep -q "MIT License" LICENSE || report "LICENSE missing or not MIT"
grep -q "Prototype mockup. Sample data only." mockup/index.html 2>/dev/null || report "prototype banner missing from mockup/index.html"

echo "---------------------------------"
if [ "$fail" -ne 0 ]; then
  echo "RESULT: FAILED. Fix the items above before committing."
  exit 1
fi
echo "RESULT: PASSED. Static mockup + documentation only."
exit 0
