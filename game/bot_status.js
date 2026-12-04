window.RUNG_BOT_STATUS = {
    "asOf":  "2026-12-04 13:40 ET",
    "note":  "Day-shift crew board. Bots update this file to change what the penthouse board shows; no game code changes needed. Snapshot, not live.",
    "bots":  [
                 {
                     "id":  "vega",
                     "assignment":  "gate-v2 tilt refit pre-2023 (b345/b346) + XSYM legs: ES done, YM b347 in flight, RTY queued",
                     "lastResult":  "b343 COMBO_GE combined sizing tilts WIN both books - eval +$22,038 PF1.06 MC pass 33.7%, funded +$17,585 PF1.03; frozen as the paper-forward candidate (fully in-sample). b346 honest read: tilts amplify the post-2022 era, they do not fix the pre-2023 bleed"
                 },
                 {
                     "id":  "till",
                     "assignment":  "RECORD.md current through the ~13:35 ET round",
                     "lastResult":  "Ledger carried COMBO_GE + own-cap gate verdict + b340 re-land (S1b Asia-fade DEAD: -$2,556 PF 0.97, do not retry). Real YM cross-symbol leg is b347, still in flight"
                 },
                 {
                     "id":  "halo",
                     "assignment":  "Roadmap recommended-config block + owner needs-call card",
                     "lastResult":  "Needs-call card live with 5 owner decisions; recommended-config block shipped (ru250 aggressive / ru225 safer, do NOT use ru275)"
                 },
                 {
                     "id":  "scale",
                     "assignment":  "SCALE_COMBO_GE funded-grid sims + OWNCAP_LADDER2 + eval-speed grid",
                     "lastResult":  "COMBO_GE funded sim: only wide-Asia tilt 0.4x improves income-per-blow (~$805/mo @1.4% blown); combo_ge 0.3x ~$700/mo @2.0% under the 3% bar; G_OUT is funded-side negative - drop it if tilts go live. OWNCAP verdict: run own book UNGATED. Eval speed ceiling: ru250 93.8% / 3.0wk median"
                 },
                 {
                     "id":  "flux",
                     "assignment":  "GATE_V2_CANDIDATES spec + FLUX_GATE_V2_TILTS_XSYM cross-symbol layers",
                     "lastResult":  "Gate-v2 spec v2 delivered: 6 freeze candidates, all sizing/tilt (no on/off gates); wide-Asia edge verified post-2022 only (PF ~1.7-1.9), pre-2022 placebo negative; pressure/session screen dead except 4 weak pre-open-safe features"
                 },
                 {
                     "id":  "pocket",
                     "assignment":  "App polish - freshness stamps + own_book deep numbers",
                     "lastResult":  "App v.32 live: own_book.json deep numbers on the page; v.31 freshness stamps shipped earlier"
                 },
                 {
                     "id":  "yard",
                     "assignment":  "floor/status.js auto-refresh + market-hours polish",
                     "lastResult":  "status.js snapshot refreshed 2026-12-04 13:24 ET (batch 346 in dayShift); MARKET OPEN badge + room-wide amber accent shipped"
                 },
                 {
                     "id":  "pixel",
                     "assignment":  "Wire bot characters to the live day-shift feeds (status.js + day_shift sprint board)",
                     "lastResult":  "bot_status.json + day_shift.js re-mirrored to the 13:29/13:35 picture; bubbles, card replies and the crew board now read live doing lines and sprint results instead of the overnight snapshot"
                 },
                 {
                     "id":  "mausbot",
                     "assignment":  "Coordinating the day shift; Rung signal watcher",
                     "lastResult":  "Adopted books stand (own v20, eval EVAL-DS-ru175, payout PAYOUT-DS-nobd-ru200); COMBO_GE paper-forward candidate + 5 needs-call decisions await owner"
                 }
             ]
};