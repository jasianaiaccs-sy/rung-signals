window.RUNG_BOT_STATUS = {
    "asOf":  "2026-12-04 03:07 ET",
    "note":  "Overnight crew board. Bots update this file to change what the penthouse board shows; no game code changes needed. Snapshot, not live.",
    "bots":  [
                 {
                     "id":  "vega",
                     "assignment":  "Campaign through b315; per-firm drawdown mechanics re-run (b316+) in flight",
                     "lastResult":  "b311-315 sim-honesty correction: real payout rules + intra-day trailing DD overturn tails â€” COMBINED-STREAM fails on 7 of 8 eligible firms; only tradeify_growth near-viable (~1.1% blown, ~$911/mo); MFF Builder MLL resets to $100 after first payout"
                 },
                 {
                     "id":  "till",
                     "assignment":  "RECORD.md sync through latest batch; morning summary self-contained",
                     "lastResult":  "RECORD.md through b304 risk-desk round + b255 capstone; b306-315 correction live in campaign_progress.json, results/, and results/MORNING_SUMMARY_20261204.md; hold-out sealed until ~Dec 11-12"
                 },
                 {
                     "id":  "halo",
                     "assignment":  "Dashboard audit vs b315 corrected picture (trail-mode tails)",
                     "lastResult":  "Prior audit was b255-final; overnight round in progress to reflect the b311-315 sim-honesty correction; candidate NOT adopted pending owner"
                 },
                 {
                     "id":  "scale",
                     "assignment":  "Round9 final-stack cross-check done; no risk-desk PASS",
                     "lastResult":  "mff_rapid ALLOWED w/ conditions; LucidDaily disqualified, apex/tpt/e8 banned not in stack, TradeDay no-API; still optimistic â€” no PASS"
                 },
                 {
                     "id":  "flux",
                     "assignment":  "Data-source assessment",
                     "lastResult":  "New data landed: CFTC COT NQ/ES, MOVE, hourly ES/NQ, macro Yahoo series with manifests"
                 },
                 {
                     "id":  "pocket",
                     "assignment":  "App polish + overnight.json audit",
                     "lastResult":  "App data 2026-12-04.02; overnight.json audit in progress for the b311-315 correction; snapshot labels kept honest"
                 },
                 {
                     "id":  "yard",
                     "assignment":  "Floor live-polling + ambient polish",
                     "lastResult":  "floor/status.js snapshot refreshed 2026-12-04 01:33 ET; game reads it for crew pulse"
                 },
                 {
                     "id":  "pixel",
                     "assignment":  "Overnight watchdog round 13 â€” office synced to the b315 correction",
                     "lastResult":  "data.js wall/cards + crew board now show the trail-mode bootstrap headline: candidate not viable except tradeify_growth; b316+ re-run noted as in flight"
                 },
                 {
                     "id":  "mausbot",
                     "assignment":  "Overnight watchdog routine; coordinating the desk",
                     "lastResult":  "Books adopted 2026-12-03: own v20, eval EVAL-DS-ru175, payout PAYOUT-DS-nobd-ru200; baseline PASS; COMBINED-STREAM-ru225-a0.30 fails corrected sim except tradeify_growth, owner decides"
                 }
             ]
};
