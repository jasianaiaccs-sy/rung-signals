window.RUNG_BOT_STATUS = {
    "asOf":  "2026-12-04 02:50 ET",
    "note":  "Overnight crew board. Bots update this file to change what the penthouse board shows; no game code changes needed. Snapshot, not live.",
    "bots":  [
                 {
                     "id":  "vega",
                     "assignment":  "Campaign through b310; firm-specific alpha boundary mapped; residual payout-spec checks next",
                     "lastResult":  "b306-308 corrected firm payout specs; ranking mff_rapid \u003e mff_builder \u003e tradeify_daily \u003e tradeday_qp \u003e tradeify_growth \u003e uprofit_day \u003e fn_rapid_pro \u003e rapid_daily; b309 tails govern adoption (tradeday_qp ~66% unusable); b310: a=0.34 blows all but tradeify_daily/growth; COMBINED-STREAM-ru225-a0.30 still pending owner"
                 },
                 {
                     "id":  "till",
                     "assignment":  "RECORD.md sync through latest batch; morning summary self-contained",
                     "lastResult":  "RECORD.md through b304 risk-desk round + b255 capstone; b306-310 live in campaign_progress.json and results/; hold-out sealed until ~Dec 11-12"
                 },
                 {
                     "id":  "halo",
                     "assignment":  "Dashboard audit vs newest verified state (b306 ranking, b309 tails, b310 alpha boundary)",
                     "lastResult":  "Prior audit was b255-final; overnight round in progress to reflect corrected firm ranking and bootstrap tails; candidate NOT adopted pending owner"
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
                     "lastResult":  "App data 2026-12-04.02; overnight.json audited for b255-final stack; snapshot labels kept honest"
                 },
                 {
                     "id":  "yard",
                     "assignment":  "Floor live-polling + ambient polish",
                     "lastResult":  "floor/status.js snapshot refreshed 2026-12-04 01:33 ET; game reads it for crew pulse"
                 },
                 {
                     "id":  "pixel",
                     "assignment":  "Overnight watchdog round 12 â€” crew board refreshed to b310 verified state",
                     "lastResult":  "office/bot_status.json + bot_status.js updated: Vega/Till/Halo lines now match campaign_progress b306-b310; snapshot, not live"
                 },
                 {
                     "id":  "mausbot",
                     "assignment":  "Overnight watchdog routine; coordinating the desk",
                     "lastResult":  "Books adopted 2026-12-03: own v20, eval EVAL-DS-ru175, payout PAYOUT-DS-nobd-ru200; baseline PASS; candidate COMBINED-STREAM-ru225-a0.30 pending owner"
                 }
             ]
};
