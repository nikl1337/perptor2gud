//@lang=wrun-ts
// PERP 4 OPENMARKET - Script 3 of 3: STRUCTURE
// Weekly HTF levels, multi-hit trendlines + channels, flags, regression channels.
// Helpers return only numbers or bool. Line handles are declared here, not built by a function.

input("close", ohlcv.close);
input("wk", candles.cells, { interval: "1w", bars: 300, description: "Closed weekly candles (very high timeframe)" });

page("Show");
param.bool("show_levels", true, { label: "Exact HTF levels (last 3 swing highs and lows)" });
param.bool("show_trend", true, { label: "HTF trendlines with the most hits" });
param.bool("show_channel", true, { label: "Parallel channels + middle lines" });
param.bool("show_pattern", true, { label: "Pattern line connecting the last HTF price points" });
param.bool("show_flags", true, { label: "Bull/Bear flags 3+3" });
param.bool("show_ch", true, { label: "Regression channels 3R+3G" });
page("Settings");
param.int("htf_len", 3, { min: 2, max: 10, label: "Swing length in HTF candles (each side)" });
param.int("pattern_pts", 8, { min: 3, max: 24, label: "Price points joined by the pattern line" });
param.number("hit_pct", 0.35, { min: 0.05, max: 3, step: 0.05, label: "Trendline hit tolerance, percent of price", when: "show_trend" });
param.int("min_hits", 3, { min: 2, max: 12, label: "Min pivot hits to keep a trendline", when: "show_trend" });
param.number("flag_pole_atr", 1.8, { min: 0.8, max: 6, step: 0.1, label: "Flag min pole ATR", when: "show_flags" });
param.int("flag_max_bars", 400, { min: 100, max: 600, label: "Flag lookback", when: "show_flags" });
param.int("ch_lb1", 34, { min: 10, max: 200, label: "Channel 1 look-back", when: "show_ch" });
param.int("ch_lb2", 89, { min: 20, max: 300, label: "Channel 2 look-back", when: "show_ch" });
param.int("ch_lb3", 200, { min: 50, max: 337, label: "Channel 3 look-back", when: "show_ch" });

handles.line({ color: "#ffffff", width: 1, line_style: "dotted", sticky_right: true, axis_label: "price" });
handles.polyline({ color: "#ffffff", width: 1, line_style: "dotted" });

output("rr1_hi", line, overlay, { color: "#ef4444", width: 3, description: "R1 hi" });
output("rr1_md", line, overlay, { color: "#ef4444", width: 1, line_style: "dotted", description: "R1 mid" });
output("rr1_lo", line, overlay, { color: "#ef4444", width: 3, description: "R1 lo" });
output("rr2_hi", line, overlay, { color: "#f87171", width: 3, description: "R2 hi" });
output("rr2_md", line, overlay, { color: "#f87171", width: 1, line_style: "dotted", description: "R2 mid" });
output("rr2_lo", line, overlay, { color: "#f87171", width: 3, description: "R2 lo" });
output("rr3_hi", line, overlay, { color: "#fca5a5", width: 3, description: "R3 hi" });
output("rr3_md", line, overlay, { color: "#fca5a5", width: 1, line_style: "dotted", description: "R3 mid" });
output("rr3_lo", line, overlay, { color: "#fca5a5", width: 3, description: "R3 lo" });
output("gg1_hi", line, overlay, { color: "#22c55e", width: 3, description: "G1 hi" });
output("gg1_md", line, overlay, { color: "#22c55e", width: 1, line_style: "dotted", description: "G1 mid" });
output("gg1_lo", line, overlay, { color: "#22c55e", width: 3, description: "G1 lo" });
output("gg2_hi", line, overlay, { color: "#4ade80", width: 3, description: "G2 hi" });
output("gg2_md", line, overlay, { color: "#4ade80", width: 1, line_style: "dotted", description: "G2 mid" });
output("gg2_lo", line, overlay, { color: "#4ade80", width: 3, description: "G2 lo" });
output("gg3_hi", line, overlay, { color: "#86efac", width: 3, description: "G3 hi" });
output("gg3_md", line, overlay, { color: "#86efac", width: 1, line_style: "dotted", description: "G3 mid" });
output("gg3_lo", line, overlay, { color: "#86efac", width: 3, description: "G3 lo" });

output("bf1_u", line, overlay, { color: "#16a34a", width: 2, description: "Bull1 upper" });
output("bf1_m", line, overlay, { color: "#16a34a", width: 1, line_style: "dashed", description: "Bull1 mid" });
output("bf1_l", line, overlay, { color: "#16a34a", width: 2, description: "Bull1 lower" });
output("bf2_u", line, overlay, { color: "#22c55e", width: 2, description: "Bull2 upper" });
output("bf2_m", line, overlay, { color: "#22c55e", width: 1, line_style: "dashed", description: "Bull2 mid" });
output("bf2_l", line, overlay, { color: "#22c55e", width: 2, description: "Bull2 lower" });
output("bf3_u", line, overlay, { color: "#4ade80", width: 2, description: "Bull3 upper" });
output("bf3_m", line, overlay, { color: "#4ade80", width: 1, line_style: "dashed", description: "Bull3 mid" });
output("bf3_l", line, overlay, { color: "#4ade80", width: 2, description: "Bull3 lower" });
output("rf1_u", line, overlay, { color: "#dc2626", width: 2, description: "Bear1 upper" });
output("rf1_m", line, overlay, { color: "#dc2626", width: 1, line_style: "dashed", description: "Bear1 mid" });
output("rf1_l", line, overlay, { color: "#dc2626", width: 2, description: "Bear1 lower" });
output("rf2_u", line, overlay, { color: "#ef4444", width: 2, description: "Bear2 upper" });
output("rf2_m", line, overlay, { color: "#ef4444", width: 1, line_style: "dashed", description: "Bear2 mid" });
output("rf2_l", line, overlay, { color: "#ef4444", width: 2, description: "Bear2 lower" });
output("rf3_u", line, overlay, { color: "#f87171", width: 2, description: "Bear3 upper" });
output("rf3_m", line, overlay, { color: "#f87171", width: 1, line_style: "dashed", description: "Bear3 mid" });
output("rf3_l", line, overlay, { color: "#f87171", width: 2, description: "Bear3 lower" });

output("hit_res", none, overlay, { description: "Resistance trendline hits", format: "int" });
output("hit_sup", none, overlay, { description: "Support trendline hits", format: "int" });

const WHITE: i32 = rgba(255, 255, 255, 255);
const MAXP = 32;
const CR = 64;
const ln0 = draw.line(0);
const ln1 = draw.line(1);
const ln2 = draw.line(2);
const ln3 = draw.line(3);
const ln4 = draw.line(4);
const ln5 = draw.line(5);
const ln6 = draw.line(6);
const ln7 = draw.line(7);
const ln8 = draw.line(8);
const ln9 = draw.line(9);
const ln10 = draw.line(10);
const ln11 = draw.line(11);
const poly = draw.polyline(12);
const pxs = new StaticArray<f64>(MAXP);
const pts = new StaticArray<f64>(MAXP);
const pkind = new StaticArray<i32>(MAXP);
const ctimes = new StaticArray<f64>(CR);
const pbuf = new StaticArray<f64>(MAXP * 2);

let hs = new Swings(3, 3);
let htfLen: i32 = 3;
let patPts: i32 = 8;
let np: i32 = 0;
let ncandle: i32 = 0;
let shLevels = true; let shTrend = true; let shChan = true; let shPat = true;
let shFlag = true; let shCh = true;
let hitPct: f64 = 0.35; let minHits: i32 = 3;
let pickA: i32 = -1; let pickB: i32 = -1; let pickHits: i32 = 0;
let regHi: f64 = NaN; let regMd: f64 = NaN; let regLo: f64 = NaN;

const RMAX: i32 = 337;
const FMAX: i32 = 400;
let rHi = new Array<f64>(RMAX);
let rLo = new Array<f64>(RMAX);
let rN: i32 = 0; let rCur: i32 = 0;
let fCl = new Array<f64>(FMAX);
let fHi = new Array<f64>(FMAX);
let fLo = new Array<f64>(FMAX);
let fN: i32 = 0; let fCur: i32 = 0;
let idx: i32 = 0;
let atr: f64 = NaN;
let prevC: f64 = NaN;
let bfU = new Array<f64>(3); let bfM = new Array<f64>(3); let bfL = new Array<f64>(3); let bfAge = new Array<i32>(3);
let rfU = new Array<f64>(3); let rfM = new Array<f64>(3); let rfL = new Array<f64>(3); let rfAge = new Array<i32>(3);
let flagPoleAtr: f64 = 1.8; let flagMaxBars: i32 = 400;
let chLb1: i32 = 34; let chLb2: i32 = 89; let chLb3: i32 = 200;

function paint(slot: i32, x1: f64, y1: f64, x2: f64, y2: f64, op: f64, on: bool): void {
  if (slot == 0) { if (!on) { ln0.delete(); return; } ln0.set(x1, y1, x2, y2); ln0.style(LineStyle.Dotted).width(1).color(WHITE).extend(Extend.Right).opacity(op); return; }
  if (slot == 1) { if (!on) { ln1.delete(); return; } ln1.set(x1, y1, x2, y2); ln1.style(LineStyle.Dotted).width(1).color(WHITE).extend(Extend.Right).opacity(op); return; }
  if (slot == 2) { if (!on) { ln2.delete(); return; } ln2.set(x1, y1, x2, y2); ln2.style(LineStyle.Dotted).width(1).color(WHITE).extend(Extend.Right).opacity(op); return; }
  if (slot == 3) { if (!on) { ln3.delete(); return; } ln3.set(x1, y1, x2, y2); ln3.style(LineStyle.Dotted).width(1).color(WHITE).extend(Extend.Right).opacity(op); return; }
  if (slot == 4) { if (!on) { ln4.delete(); return; } ln4.set(x1, y1, x2, y2); ln4.style(LineStyle.Dotted).width(1).color(WHITE).extend(Extend.Right).opacity(op); return; }
  if (slot == 5) { if (!on) { ln5.delete(); return; } ln5.set(x1, y1, x2, y2); ln5.style(LineStyle.Dotted).width(1).color(WHITE).extend(Extend.Right).opacity(op); return; }
  if (slot == 6) { if (!on) { ln6.delete(); return; } ln6.set(x1, y1, x2, y2); ln6.style(LineStyle.Dotted).width(1).color(WHITE).extend(Extend.Right).opacity(op); return; }
  if (slot == 7) { if (!on) { ln7.delete(); return; } ln7.set(x1, y1, x2, y2); ln7.style(LineStyle.Dotted).width(1).color(WHITE).extend(Extend.Right).opacity(op); return; }
  if (slot == 8) { if (!on) { ln8.delete(); return; } ln8.set(x1, y1, x2, y2); ln8.style(LineStyle.Dotted).width(1).color(WHITE).extend(Extend.Right).opacity(op); return; }
  if (slot == 9) { if (!on) { ln9.delete(); return; } ln9.set(x1, y1, x2, y2); ln9.style(LineStyle.Dotted).width(1).color(WHITE).extend(Extend.Right).opacity(op); return; }
  if (slot == 10) { if (!on) { ln10.delete(); return; } ln10.set(x1, y1, x2, y2); ln10.style(LineStyle.Dotted).width(1).color(WHITE).extend(Extend.Right).opacity(op); return; }
  if (!on) { ln11.delete(); return; }
  ln11.set(x1, y1, x2, y2); ln11.style(LineStyle.Dotted).width(1).color(WHITE).extend(Extend.Right).opacity(op);
}

function computeReg(n: i32, useHigh: bool): void {
  regHi = NaN; regMd = NaN; regLo = NaN;
  if (rN < n || n < 5) return;
  let sumX: f64 = 0.0; let sumY: f64 = 0.0; let sumXX: f64 = 0.0; let sumXY: f64 = 0.0;
  for (let k = 0; k < n; k += 1) {
    const j = (rCur - (n - 1 - k) + RMAX * 4) % RMAX;
    const y = useHigh ? rHi[j] : rLo[j];
    const x = f64(k);
    sumX += x; sumY += y; sumXX += x * x; sumXY += x * y;
  }
  const nf = f64(n);
  const den = nf * sumXX - sumX * sumX;
  if (Math.abs(den) < 1e-12) return;
  const slope = (nf * sumXY - sumX * sumY) / den;
  const intercept = (sumY - slope * sumX) / nf;
  let maxUp: f64 = 0.0; let maxDn: f64 = 0.0;
  for (let k = 0; k < n; k += 1) {
    const j = (rCur - (n - 1 - k) + RMAX * 4) % RMAX;
    const y = useHigh ? rHi[j] : rLo[j];
    const reg = intercept + slope * f64(k);
    const d = y - reg;
    if (d > maxUp) maxUp = d;
    if (-d > maxDn) maxDn = -d;
  }
  const regNow = intercept + slope * f64(n - 1);
  regMd = regNow; regHi = regNow + maxUp; regLo = regNow - maxDn;
}

function addPivot(price: f64, time: f64, kind: i32): void {
  if (np == MAXP) {
    for (let i = 0; i < MAXP - 1; i++) { pxs[i] = pxs[i + 1]; pts[i] = pts[i + 1]; pkind[i] = pkind[i + 1]; }
    np = MAXP - 1;
  }
  pxs[np] = price; pts[np] = time; pkind[np] = kind; np += 1;
}

function drawLevel(slot: i32, k: i32, show: bool, t: f64): void {
  if (show && k >= 0) paint(slot, pts[k], pxs[k], t, pxs[k], 1.0, true);
  else paint(slot, 0.0, 0.0, 0.0, 0.0, 1.0, false);
}

function hitsOn(ia: i32, ib: i32, kind: i32, tol: f64): i32 {
  if (pts[ib] <= pts[ia]) return 0;
  const m = (pxs[ib] - pxs[ia]) / (pts[ib] - pts[ia]);
  let n: i32 = 2;
  for (let k = 0; k < np; k++) {
    if (k == ia || k == ib || pkind[k] != kind) continue;
    const y = pxs[ia] + m * (pts[k] - pts[ia]);
    if (Math.abs(pxs[k] - y) <= tol) n += 1;
  }
  return n;
}

function pickMostHits(kind: i32, tol: f64): void {
  pickA = -1; pickB = -1; pickHits = 0;
  for (let i = 0; i < np; i++) {
    if (pkind[i] != kind) continue;
    for (let j = i + 1; j < np; j++) {
      if (pkind[j] != kind) continue;
      const n = hitsOn(i, j, kind, tol);
      if (n > pickHits) { pickHits = n; pickA = i; pickB = j; }
    }
  }
}

function drawSlope(idMain: i32, idPar: i32, idMid: i32, ka: i32, kb: i32, isRes: bool, t: f64): void {
  if (ka < 0 || kb < 0 || pts[kb] <= pts[ka]) {
    paint(idMain, 0.0, 0.0, 0.0, 0.0, 1.0, false);
    paint(idPar, 0.0, 0.0, 0.0, 0.0, 1.0, false);
    paint(idMid, 0.0, 0.0, 0.0, 0.0, 1.0, false);
    return;
  }
  const m = (pxs[kb] - pxs[ka]) / (pts[kb] - pts[ka]);
  const yNow = pxs[ka] + m * (t - pts[ka]);
  if (shTrend) paint(idMain, pts[ka], pxs[ka], t, yNow, 1.0, true);
  else paint(idMain, 0.0, 0.0, 0.0, 0.0, 1.0, false);
  let d: f64 = 0.0;
  let have = false;
  for (let k = ka; k < np; k++) {
    if (pkind[k] == (isRes ? -1 : 1)) {
      const dv = pxs[k] - (pxs[ka] + m * (pts[k] - pts[ka]));
      if (isRes) { if (!have || dv < d) { d = dv; have = true; } }
      else { if (!have || dv > d) { d = dv; have = true; } }
    }
  }
  const valid = have && ((isRes && d < 0.0) || (!isRes && d > 0.0));
  if (shChan && valid) {
    paint(idPar, pts[ka], pxs[ka] + d, t, yNow + d, 1.0, true);
    paint(idMid, pts[ka], pxs[ka] + d * 0.5, t, yNow + d * 0.5, 0.6, true);
  } else {
    paint(idPar, 0.0, 0.0, 0.0, 0.0, 1.0, false);
    paint(idMid, 0.0, 0.0, 0.0, 0.0, 1.0, false);
  }
}

function onStart(): void {
  htfLen = i32(p_htf_len());
  patPts = i32(p_pattern_pts());
  hs = new Swings(htfLen, htfLen);
  shLevels = pb_show_levels(); shTrend = pb_show_trend(); shChan = pb_show_channel(); shPat = pb_show_pattern();
  shFlag = pb_show_flags(); shCh = pb_show_ch();
  hitPct = p_hit_pct(); minHits = i32(p_min_hits());
  flagPoleAtr = p_flag_pole_atr(); flagMaxBars = i32(p_flag_max_bars());
  chLb1 = i32(p_ch_lb1()); chLb2 = i32(p_ch_lb2()); chLb3 = i32(p_ch_lb3());
  for (let i = 0; i < 3; i += 1) {
    bfU[i] = NaN; bfM[i] = NaN; bfL[i] = NaN; bfAge[i] = 9999;
    rfU[i] = NaN; rfM[i] = NaN; rfL[i] = NaN; rfAge[i] = 9999;
  }
}

function onBar(): void {
  const t = bar.time();
  const h = bar.high();
  const l = bar.low();
  const c = bar.close();
  const tr = isNaN(prevC) ? (h - l) : Math.max(h - l, Math.max(Math.abs(h - prevC), Math.abs(l - prevC)));
  atr = isNaN(atr) ? tr : atr + (tr - atr) * (1.0 / 14.0);
  rCur = (rCur + 1) % RMAX;
  rHi[rCur] = h; rLo[rCur] = l;
  if (rN < RMAX) rN += 1;
  fCur = (fCur + 1) % FMAX;
  fCl[fCur] = c; fHi[fCur] = h; fLo[fCur] = l;
  if (fN < FMAX) fN += 1;

  if (shCh) {
    computeReg(chLb1, true); out_rr1_hi(regHi); out_rr1_md(regMd); out_rr1_lo(regLo);
    computeReg(chLb2, true); out_rr2_hi(regHi); out_rr2_md(regMd); out_rr2_lo(regLo);
    computeReg(chLb3, true); out_rr3_hi(regHi); out_rr3_md(regMd); out_rr3_lo(regLo);
    computeReg(chLb1, false); out_gg1_hi(regHi); out_gg1_md(regMd); out_gg1_lo(regLo);
    computeReg(chLb2, false); out_gg2_hi(regHi); out_gg2_md(regMd); out_gg2_lo(regLo);
    computeReg(chLb3, false); out_gg3_hi(regHi); out_gg3_md(regMd); out_gg3_lo(regLo);
  } else {
    out_rr1_hi(NaN); out_rr1_md(NaN); out_rr1_lo(NaN);
    out_rr2_hi(NaN); out_rr2_md(NaN); out_rr2_lo(NaN);
    out_rr3_hi(NaN); out_rr3_md(NaN); out_rr3_lo(NaN);
    out_gg1_hi(NaN); out_gg1_md(NaN); out_gg1_lo(NaN);
    out_gg2_hi(NaN); out_gg2_md(NaN); out_gg2_lo(NaN);
    out_gg3_hi(NaN); out_gg3_md(NaN); out_gg3_lo(NaN);
  }

  if (shFlag && fN > 30 && !isNaN(atr)) {
    for (let i = 0; i < 3; i += 1) {
      bfAge[i] += 1; rfAge[i] += 1;
      if (bfAge[i] > flagMaxBars) { bfU[i] = NaN; bfM[i] = NaN; bfL[i] = NaN; }
      if (rfAge[i] > flagMaxBars) { rfU[i] = NaN; rfM[i] = NaN; rfL[i] = NaN; }
    }
    let poleLow = fLo[fCur]; let poleHigh = fHi[fCur];
    for (let k = 1; k < 12; k += 1) {
      const j = (fCur - k + FMAX) % FMAX;
      if (fLo[j] < poleLow) poleLow = fLo[j];
      if (fHi[j] > poleHigh) poleHigh = fHi[j];
    }
    const poleSize = poleHigh - poleLow;
    let cHi = fHi[fCur]; let cLo = fLo[fCur];
    for (let k = 1; k < 6; k += 1) {
      const j = (fCur - k + FMAX) % FMAX;
      if (fHi[j] > cHi) cHi = fHi[j];
      if (fLo[j] < cLo) cLo = fLo[j];
    }
    const cons = cHi - cLo;
    if (poleSize >= atr * flagPoleAtr && cons > 0.0 && cons <= poleSize * 0.45) {
      const j12 = (fCur - 12 + FMAX) % FMAX;
      const upPole = c > fCl[j12];
      if (upPole) {
        let slot = 0; let oldest = bfAge[0];
        for (let i = 0; i < 3; i += 1) {
          if (isNaN(bfU[i])) { slot = i; break; }
          if (bfAge[i] > oldest) { oldest = bfAge[i]; slot = i; }
        }
        bfU[slot] = cHi; bfL[slot] = cLo; bfM[slot] = (cHi + cLo) * 0.5; bfAge[slot] = 0;
      } else {
        let slot = 0; let oldest = rfAge[0];
        for (let i = 0; i < 3; i += 1) {
          if (isNaN(rfU[i])) { slot = i; break; }
          if (rfAge[i] > oldest) { oldest = rfAge[i]; slot = i; }
        }
        rfU[slot] = cHi; rfL[slot] = cLo; rfM[slot] = (cHi + cLo) * 0.5; rfAge[slot] = 0;
      }
    }
  }
  out_bf1_u(shFlag ? bfU[0] : NaN); out_bf1_m(shFlag ? bfM[0] : NaN); out_bf1_l(shFlag ? bfL[0] : NaN);
  out_bf2_u(shFlag ? bfU[1] : NaN); out_bf2_m(shFlag ? bfM[1] : NaN); out_bf2_l(shFlag ? bfL[1] : NaN);
  out_bf3_u(shFlag ? bfU[2] : NaN); out_bf3_m(shFlag ? bfM[2] : NaN); out_bf3_l(shFlag ? bfL[2] : NaN);
  out_rf1_u(shFlag ? rfU[0] : NaN); out_rf1_m(shFlag ? rfM[0] : NaN); out_rf1_l(shFlag ? rfL[0] : NaN);
  out_rf2_u(shFlag ? rfU[1] : NaN); out_rf2_m(shFlag ? rfM[1] : NaN); out_rf2_l(shFlag ? rfL[1] : NaN);
  out_rf3_u(shFlag ? rfU[2] : NaN); out_rf3_m(shFlag ? rfM[2] : NaN); out_rf3_l(shFlag ? rfL[2] : NaN);

  prevC = c;
  idx += 1;

  const n = in_wk_cells();
  if (n >= 6) {
    const cells = in_wk_view();
    for (let i = 0; i + 5 < n; i += 6) {
      ctimes[ncandle % CR] = t + cells[i] / 1000.0;
      ncandle += 1;
      hs.update(cells[i + 2], cells[i + 3]);
      const pi = ncandle - 1 - htfLen;
      if (pi >= 0) {
        const pt = ctimes[pi % CR];
        if (hs.newHigh()) addPivot(hs.lastHigh(), pt, 1);
        if (hs.newLow()) addPivot(hs.lastLow(), pt, -1);
      }
    }
  }

  if (bar.isLast()) {
    let h1 = -1; let h2 = -1; let h3 = -1; let l1 = -1; let l2 = -1; let l3 = -1;
    for (let k = np - 1; k >= 0; k--) {
      if (pkind[k] == 1) { if (h1 < 0) h1 = k; else if (h2 < 0) h2 = k; else if (h3 < 0) h3 = k; }
      else { if (l1 < 0) l1 = k; else if (l2 < 0) l2 = k; else if (l3 < 0) l3 = k; }
    }
    drawLevel(0, h1, shLevels, t); drawLevel(1, h2, shLevels, t); drawLevel(2, h3, shLevels, t);
    drawLevel(3, l1, shLevels, t); drawLevel(4, l2, shLevels, t); drawLevel(5, l3, shLevels, t);
    const tol = c * hitPct / 100.0;
    pickMostHits(1, tol);
    let ra = h2; let rb = h1; let rh = 2;
    if (pickHits >= minHits && pickA >= 0 && pickB > pickA) { ra = pickA; rb = pickB; rh = pickHits; }
    pickMostHits(-1, tol);
    let sa = l2; let sb = l1; let shn = 2;
    if (pickHits >= minHits && pickA >= 0 && pickB > pickA) { sa = pickA; sb = pickB; shn = pickHits; }
    drawSlope(6, 8, 9, ra, rb, true, t);
    drawSlope(7, 10, 11, sa, sb, false, t);
    out_hit_res(shTrend ? f64(rh) : NaN);
    out_hit_sup(shTrend ? f64(shn) : NaN);
    let cnt = np < patPts ? np : patPts;
    if (shPat && cnt >= 2) {
      const start = np - cnt;
      for (let j = 0; j < cnt; j++) { pbuf[2 * j] = pts[start + j]; pbuf[2 * j + 1] = pxs[start + j]; }
      pbuf[2 * cnt] = t; pbuf[2 * cnt + 1] = bar.close();
      poly.setPoints(pbuf, cnt + 1);
      poly.style(LineStyle.Dotted).width(1).color(WHITE);
    } else poly.delete();
  } else {
    out_hit_res(NaN);
    out_hit_sup(NaN);
  }
}
