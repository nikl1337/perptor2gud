#!/bin/sh
set -e
cd "$(dirname "$0")"
for f in perp-4-openmarket-1-core perp-4-openmarket-2-patterns perp-4-openmarket-3-structure; do
  cat "parts/${f}.a" "parts/${f}.b" | base64 -d | gzip -d > "${f}.wrun.ts"
  echo "Wrote ${f}.wrun.ts ($(wc -c < ${f}.wrun.ts) bytes)"
done
