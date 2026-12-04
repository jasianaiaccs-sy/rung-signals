window.RUNG_BOT_STATUS = {
    "asOf":  "2026-12-04 10:17 ET",
    "note":  "Overnight crew board. Bots update this file to change what the penthouse board shows; no game code changes needed. Snapshot, not live.",
    "bots":  [
                 {
                     "id":  "vega",
                     "assignment":  "Overnight campaign COMPLETE through b320; tradeify_growth deep-dive done; awaiting owner direction",
                     "lastResult":  "FINAL b311-320 sim-honesty correction: COMBINED-STREAM fails on 7 of 8 eligible firms under real trailing DD; tradeify_growth verified survivor (~1-3.6% blown, ~$950-960/mo at a=0.30-0.32); no more batches until owner picks a direction"
                 },
                 {
                     "id":  "till",
                     "assignment":  "RECORD.md sync through latest batch; morning summary self-contained",
                     "lastResult":  "RECORD.md through b304 risk-desk round + b255 capstone; b306-320 final numbers live in campaign_progress.json, results/, and results/MORNING_SUMMARY_20261204.md; hold-out sealed until ~Dec 11-12"
                 },
                 {
                     "id":  "halo",
                     "assignment":  "Dashboard audit vs final b320 overnight picture",
                     "lastResult":  "App data 2026-12-04.02; overnight.json audit for the b311-320 final correction; candidate NOT adopted pending owner"
                 },
                 {
                     "id":  "scale",
                     "assignment":  "Round9 final-stack cross-check done; no risk-desk PASS",
                     "lastResult":  "mff_rapid ALLOWED w/ conditions; LucidDaily disqualified, apex/tpt/e8 banned not in stack, TradeDay no-API; still optimistic — no PASS"
                 },
                 {
                     "id":  "flux",
                     "assignment":  "Data-source assessment",
                     "lastResult":  "New data landed: CFTC COT NQ/ES, MOVE, hourly ES/NQ, macro Yahoo series with manifests"
                 },
                 {
                     "id":  "pocket",
                     "assignment":  "App polish + overnight.json audit",
                     "lastResult":  "App data 2026-12-04.02; overnight.json being patched to the b320 final picture; snapshot labels kept honest"
                 },
                 {
                     "id":  "yard",
                     "assignment":  "Floor live-polling + ambient polish",
                     "lastResult":  "floor/status.js snapshot refreshed 2026-12-04 03:39 ET; game reads it for crew pulse"
                 },
                 {
                     "id":  "pixel",
                     "assignment":  "Day-shift bug sweep — penthouse movement/cards/intercom polish",
                     "lastResult":  "Fixed actor/suite/intercom doing text to prefer floor/status.js live task; MausBot card now reads Owner's den; crew board refetches bot_status.json every 60s over http(s); game.js parses clean"
                 },
                 {
                     "id":  "mausbot",
                     "assignment":  "Overnight watchdog routine; coordinating the desk",
                     "lastResult":  "Books adopted 2026-12-03: own v20, eval EVAL-DS-ru175, payout PAYOUT-DS-nobd-ru200; baseline PASS; overnight campaign complete through b320 — owner decides direction"
                 }
             ]
};
