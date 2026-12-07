# Rung Terminal — design + feasibility note

_Scope asked for: a private trading dashboard — candle charts, order-flow panels from tick data, offline/replay OK, not real-time. This note says what to build, what works today, and what waits on data. Written 2026-12-07. Research only — nothing here trades._

## Short answer

Yes, it's possible and cheap. A static page inside the existing app folder, reading pre-cut data files from disk. The candle chart with replay works **today** on the 1-minute bars we already own. The real order-flow panels (footprint, delta, book heatmap) wait on Flux's tick-data pull — the UI just needs the files to show up in a known format.

A working prototype is already in this folder: `index.html` + `data/` — NQ days with candle chart, New York session shading, volume, volume profile, replay slider, and (on tick days) delta, CVD and footprint panels.

## Where it lives

`rung\app\terminal\` — a second page inside the signal app, same token gate. `terminal/` is added to the GitHub Pages upload like `data/`, so it inherits HTTPS hosting and phone install for free. It stays reachable from the main page via a link in the app (one line change to `index.html` later).

```
rung\app\terminal\
  index.html          — the terminal page (prototype shipped)
  DESIGN.md           — this note
  data\days.json      — index of available days
  data\nq_YYYY-MM-DD.json — one file per day, compact arrays [epochSec,o,h,l,c,v]
```

## Chart library — recommendation

**lightweight-charts (TradingView, Apache-2.0)**, vendored as a single local `.js` file (~200 KB, no CDN). Fully offline, fast on a phone, handles candles/volume/crosshair/time-scale sync out of the box, and its v5 "custom series / primitives" API lets us bolt on footprint and profile panes sharing the same time axis.

The shipped prototype uses a zero-dependency canvas renderer instead (~150 lines) — fine for the 3 panels it has, and proves the concept. When we add real order-flow panes we swap to vendored lightweight-charts rather than growing the custom renderer.

| Option | Verdict |
|---|---|
| lightweight-charts (vendored) | **Pick.** Offline, phone-fast, right feature set. |
| Custom canvas (prototype) | Good for ≤3 simple panes; we'd outgrow it at footprint. |
| ECharts / D3 | Too heavy, no native candle+time-scale sync. |
| Chart.js | No candlesticks natively. |
| Anything from a CDN | Breaks offline/PWA promise — ruled out. |

## How files get loaded

One small Python prep step (the script used today, ~15 lines) reads `data\databento\nq_1m_campaign.parquet` (1-min bars, Jan 2025 → Nov 2026) and writes one JSON per day plus `days.json` index. A day of 1-min bars is ~60–80 KB — trivial on a phone. Same pattern for higher-res data when it lands: one file per day, name says what it is, index file lists what's available. No database, no server, no API — matches the app's static-only rule.

**Update 2026-12-08 — tick tier landed.** Flux's 3-month `trades` pull (`data\ticks\nq_trades_20260901_20261130.parquet`, 30.7M prints) was sliced by `engine\build_terminal_ticks.py` into the same `data/` layout — 79 ET days:

```
nq_YYYY-MM-DD.json      {symbol,date,barSec,tz,src,flag,bars:[[t,o,h,l,c,v,buy,sell],...]}   ~60–80 KB
nq_YYYY-MM-DD_fp.json   {date,tick,bars,fp:[[[tickIdx,buy,sell],...] per bar]}               sparse, ~0.2–1.6 MB
nq_ticks_YYYY-MM-DD.json  combined: bars(6-col) + d:[delta] + fp:[[t0,[sell,buy,...]]]       ~0.1–0.7 MB
days.json               [{date,file,fp,ticks,bars,flag?}]   flag = roll | degraded (⚠ in label)
```

Day convention: the label is the America/New_York calendar date (Globex session framing — Sunday reopen prints carry Sunday's date). Prices = tickIdx × 0.25. Days flagged in `data\ticks\MANIFEST.md` (Sep 16–18 roll, 4 degraded Sundays) carry `flag` and a ⚠ in the picker.

The UI prefers the combined `ticks` file per day (one fetch gets candles + delta + CVD + footprint); it falls back to the plain `file` and can derive delta from inline buy/sell columns.

## Panels, by data tier

| Tier | Data needed | Panels that unlock | Status |
|---|---|---|---|
| **0 — 1-min bars (have it)** | `nq_1m_*.parquet` | Candles, session shading (Asia / London / NY AM / PM), volume histogram, session volume profile, replay/scrub, day picker | **Buildable now** — prototype works |
| **1 — 10-sec bars (have a sample)** | `historicalfuturesdata_nq_10s_sample` (Nov 2026 only) | Same as tier 0 at finer zoom; near-tape replay feel; trade-count column | Buildable now, one month only |
| **2 — Trades/tick (have it)** | `data\ticks\nq_trades_20260901_20261130.parquet` (30.7M CME trades, real aggressor flags) | Per-bar **delta** (buy vol − sell vol), cumulative delta line, footprint (sell×buy per price per bar) | **Built 2026-12-07** — `engine\build_terminal_ticks.py` emits per-day `nq_*.json` (OHLCV+buy/sell), `nq_*_fp.json` (per-price levels) and `nq_ticks_*.json` (delta+footprint) into `terminal\data\`; 79 ET days, Sep–Nov 2026. Roll days 09-16/17/18 and degraded Sundays 11-01/08/15/22 flagged `⚠` in days.json |
| **3 — MBP-10 book (maybe later)** | Databento `mbp-10` | Order-book heatmap (depth over time) — the expensive one; spec only, defer | Blocked, costly |

Non-negotiables kept from the signal app: everything static, everything offline, plain words, "research only" labeling, no invented data — a day with no file shows a plain "no data" state.

## Replay design

A scrub slider + play/pause + speed (1x/5x/20x bars-per-tick) is the whole mechanism. `pos` = how many bars are "visible"; every panel renders `bars.slice(0, pos)`. That's already working in the prototype. With tick data the same `pos` index drives footprint and delta — one clock, all panels.

## What the prototype proves / doesn't

- ✅ Loads local JSON, draws candles + volume + session shading + volume profile, replays real NQ days (Aug 31–Nov 30 2026, 1-min).
- ✅ Tick panels live: per-bar delta histogram, CVD line, footprint ladder (contiguous 0.25-tick sell×buy cells centered on the bar's busiest level, "38/57 lvls" caption when truncated). Verified against the parquet (buy/sell totals match exchange aggressor flags).
- ✅ Fixed a pre-existing H/L swap: the old readout printed the high as "L" and low as "H" (range math coincidentally self-corrected on trending days).
- ⚠️ Runs when the folder is served over HTTP (same as the PWA) — `file://` can't fetch `data/`; that's a browser rule, not a bug. Fine once it's inside the hosted app.
- ⚠️ Bars are drawn with uniform spacing (time gaps collapse). Acceptable for replay; lightweight-charts gives true time-scale if we want it.
- ⚠️ No token check in the prototype yet — when it joins the app it reuses `app.js`'s verifier before rendering.

## Build order, when green-lit

1. Vendor `lightweight-charts.standalone.production.js`, rebuild the prototype on it (candles + volume + sessions + replay). ~half a session.
2. Per-day prep script into `data/` (done, just formalize it) + day picker.
3. Volume profile + cumulative-delta placeholder panes wired to the replay clock.
4. ~~When Flux's tick pull lands: footprint pane + per-bar delta.~~ Done — tier-2 panels live (delta hist + CVD + footprint ladder at the replay position). MBP-10 heatmap last, only if we actually buy that data.
