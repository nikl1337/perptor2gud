# Fixes (2026-11-28)

## PERPTOR2 (patterns)
- Removed `makeBoxes` / array-returning helpers (history recalculation error)
- Explicit `draw.box` / `draw.label` handles only
- LONGS trapped (pink) only at swing highs
- SHORTS trapped (teal) only at swing lows
- Delta always on trap label; ` !!` when significant
- Lower confluence oscillator: more pink on sell-wall hit / major level lost; teal on buy-wall / level gained

## PERPTOR3 (structure)
- Removed `draw.line` held handles (history error)
- HTF levels + trendlines as **line outputs** every bar (visible)
- Adaptive pink upper / teal lower extreme zones (fib-smoothed from regression)

Reload the three `.wrun.ts` files from the chat downloads or local artifacts into Kata.
