#!/usr/bin/env bash
# Exports docs/deck/deck.html to docs/deck/OptiFlow-Round1-Deck.pdf with headless Chrome/Edge.
# Usage: bash docs/deck/export.sh
set -e
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
for c in "${CHROME:-}" "/c/Program Files/Google/Chrome/Application/chrome.exe" "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" \
         "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" google-chrome chromium chromium-browser; do
  if [ -n "$c" ] && command -v "$c" >/dev/null 2>&1; then BROWSER="$c"; break; fi
done
[ -n "${BROWSER:-}" ] || { echo "Chrome/Edge not found. Set CHROME=/path/to/chrome"; exit 1; }
WIN_DIR="$DIR"; command -v cygpath >/dev/null 2>&1 && WIN_DIR="$(cygpath -m "$DIR")"
"$BROWSER" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=5000 \
  --print-to-pdf="$WIN_DIR/OptiFlow-Round1-Deck.pdf" "file:///${WIN_DIR#/}/deck.html"
echo "Wrote $DIR/OptiFlow-Round1-Deck.pdf (check: must be 7 pages or fewer)"
