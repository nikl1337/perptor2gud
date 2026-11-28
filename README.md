# perptor2gud — PERP 4 OPENMARKET

Three Kata / OpenMarket overlay scripts (history-safe).

| File | Role |
|------|------|
| `perp-4-openmarket-1-core.wrun.ts` | CORE — zones, TLs, VWAP, EMAs, opens, EQ, **PERPTOR** POC |
| `perp-4-openmarket-2-patterns.wrun.ts` | PATTERNS — SFP, double top/bottom, manip, ABCD, walls, traps, confluence |
| `perp-4-openmarket-3-structure.wrun.ts` | STRUCTURE — HTF levels/trendlines (line outputs), flags, regression + adaptive pink/teal zones |

## Load in Kata
Download the three `.wrun.ts` files from the chat (authoritative fixed versions) and import each as a separate indicator.

## Push full plain files from your machine
```bash
git clone https://github.com/nikl1337/perptor2gud.git
cd perptor2gud
# place the three downloaded .wrun.ts files in this folder, then:
git add perp-4-openmarket-*.wrun.ts
git commit -m "Add fixed PERP 4 OPENMARKET scripts"
git push
```

## Fixes
See [FIXES.md](FIXES.md).

### Intended raw URLs (after you push the plain files)
- https://raw.githubusercontent.com/nikl1337/perptor2gud/main/perp-4-openmarket-1-core.wrun.ts
- https://raw.githubusercontent.com/nikl1337/perptor2gud/main/perp-4-openmarket-2-patterns.wrun.ts
- https://raw.githubusercontent.com/nikl1337/perptor2gud/main/perp-4-openmarket-3-structure.wrun.ts
