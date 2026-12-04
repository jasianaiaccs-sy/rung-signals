window.RUNG_BOT_STATUS = {
    "asOf":  "2026-12-04 17:45 ET",
    "note":  "Day-shift crew board. Bots update this file to change what the penthouse board shows; no game code changes needed. Snapshot, not live.",
    "bots":  [
                 {
                     "id":  "vega",
                     "assignment":  "b362 4-cell map done; RTY wired into the live feed; import-incident audit closed",
                     "lastResult":  "b362 4-cell union: +$48,378 all-era / +$62,638 test, 1,445 active / 377 multi-cell days - Flux-verified. RTY now live on the forward log (67 rows, 7 in-cell, paper-only $0). b354/355 frozen reports re-verified after the gate repoint - last audit item closed"
                 },
                 {
                     "id":  "till",
                     "assignment":  "Record closed ~17:30; owns the app feed text",
                     "lastResult":  "Record complete through ~17:30: RTY verdict logged (paper-only, $0 until ~20 real-cost fills), b362 verified, feed-ownership settled. Plain-language rewrite of owner-facing feeds landed; all four symbols on the log (789 rows)"
                 },
                 {
                     "id":  "halo",
                     "assignment":  "Dashboard-side plain labels + needs-call card",
                     "lastResult":  "Recommended-config block + plain labels shipped dashboard-side; needs-call card carries the owner decisions"
                 },
                 {
                     "id":  "scale",
                     "assignment":  "RTY economics verdict delivered: paper-only",
                     "lastResult":  "SCALE_RTY_ECON: RTY fails the cost bar standalone ($17/mo all-era, NEGATIVE at +1pt real cost); union add ~$7-39/mo - rides the feed at $0 until ~20 real-cost fills. Desk pick funded: ~$831-835/mo @ ~2% blown @ ~12wk first payout (in-sample)"
                 },
                 {
                     "id":  "flux",
                     "assignment":  "Pre-2023 task from MausBot; b362 4-cell verify landed PASS",
                     "lastResult":  "FLUX_B362_VERIFY PASS - independently rebuilt the 4-cell union: +$48,378 / +$62,638 / 1,445 active / 377 multi-cell all exact; RTY provenance proven at day level. Union freq ~28/wk on NQ+ES+YM; corr 0.15-0.26"
                 },
                 {
                     "id":  "pocket",
                     "assignment":  "Render `plain` field + per-topic dropdowns + per-symbol badges",
                     "lastResult":  "App renders the plain batch one-liners (fallback cleaned title); Details split into per-topic dropdowns with short summaries; per-symbol badges per the owner directive"
                 },
                 {
                     "id":  "yard",
                     "assignment":  "floor/status.js auto-refresh + market-hours polish",
                     "lastResult":  "status.js snapshot 17:09 ET - batch 362 on the floor; MARKET OPEN badge + room-wide amber accent live"
                 },
                 {
                     "id":  "pixel",
                     "assignment":  "Penthouse polish: hover tooltips + DAY SHIFT banner",
                     "lastResult":  "Hover tooltips live on desk screens, crew board and ticker; DAY SHIFT banner shows while today's sprint board is live; day_shift feed mojibake fixed at source. Verified on GitHub Pages"
                 },
                 {
                     "id":  "mausbot",
                     "assignment":  "Day shift closed into the weekend sprint",
                     "lastResult":  "Desk converged at close: 3 deployable cells on live paper + RTY riding the feed at $0; owner ruled ES/YM/RTY collect-and-test only - NQ is the only tradable signal"
                 }
             ]
};