window.RUNG_DAY_SHIFT = {
    "generated":  "2026-12-04T11:55:03-05:00",
    "date":  "2026-12-04",
    "latest":  {
                   "id":  337,
                   "title":  "ON-VA gate on eval book",
                   "date":  "2026-12-04 11:50 ET",
                   "file":  "results/BATCH337_20261204.md",
                   "modified":  "2026-12-04T11:50:11-05:00",
                   "spec":  "RULES_mine_batch337.md",
                   "focus":  [
                                 "Gateable subset â€” base vs G_IN vs G_OUT",
                                 "Open-location buckets (gateable trades, $)",
                                 "Per-member ($sum base vs G_IN, gateable)"
                             ]
               },
    "batches":  [
                    {
                        "id":  337,
                        "title":  "ON-VA gate on eval book",
                        "date":  "2026-12-04 11:50 ET",
                        "file":  "results/BATCH337_20261204.md",
                        "modified":  "2026-12-04T11:50:11-05:00",
                        "spec":  "RULES_mine_batch337.md",
                        "focus":  [
                                      "Gateable subset â€” base vs G_IN vs G_OUT",
                                      "Open-location buckets (gateable trades, $)",
                                      "Per-member ($sum base vs G_IN, gateable)"
                                  ]
                    },
                    {
                        "id":  336,
                        "title":  "overnight value-area respect",
                        "date":  "2026-12-04 11:43 ET",
                        "file":  "results/BATCH336_20261204.md",
                        "modified":  "2026-12-04T11:43:38-05:00",
                        "spec":  "RULES_mine_batch336.md",
                        "focus":  [
                                      "Descriptives",
                                      "FADE (reclaim â†’ POC)",
                                      "FOLLOW (acceptance continuation)",
                                      "Per-year sums (fade_f / follow_o)"
                                  ]
                    },
                    {
                        "id":  335,
                        "title":  "regime-gate intersections",
                        "date":  "2026-12-04",
                        "file":  "results/BATCH335_20261204.md",
                        "modified":  "2026-12-04T11:26:29-05:00",
                        "spec":  "",
                        "focus":  [
                                      "funded_surgCons (n=5063)",
                                      "eval_surg4noSWP9 (n=3198)"
                                  ]
                    },
                    {
                        "id":  334,
                        "title":  "lucid_daily firm econ, Databento funded stream",
                        "date":  "",
                        "file":  "results/BATCH334_20261204.md",
                        "modified":  "2026-12-04T11:27:25-05:00",
                        "spec":  "",
                        "focus":  [
                                      "scale"
                                  ]
                    },
                    {
                        "id":  333,
                        "title":  "Topstep XFA funded + MFF Rapid EOD",
                        "date":  "2026-12-04 10:35 ET",
                        "file":  "results/BATCH333_20261204.md",
                        "modified":  "2026-12-04T10:37:30-05:00",
                        "spec":  "RULES_mine_batch333.md",
                        "focus":  [
                                      "firm/path",
                                      "xfa_std",
                                      "xfa_con",
                                      "mff_rapid_eod"
                                  ]
                    },
                    {
                        "id":  332,
                        "title":  "regime + session splits on Databento books",
                        "date":  "2026-12-04",
                        "file":  "results/BATCH332_20261204.md",
                        "modified":  "2026-12-04T11:18:43-05:00",
                        "spec":  "",
                        "focus":  [
                                      "eval_surg4noSWP9 (n=3198)",
                                      "funded_surgCons (n=5063)",
                                      "payout_ru200 (n=4055)"
                                  ]
                    },
                    {
                        "id":  331,
                        "title":  "Databento NQ long-history campaign books",
                        "date":  "2026-12-04 11:15 ET",
                        "file":  "results/BATCH331_20261204.md",
                        "modified":  "2026-12-04T11:15:10-05:00",
                        "spec":  "",
                        "focus":  [
                                      "Per-member (points, full span)",
                                      "eval_surg4noSWP9",
                                      "funded_surgCons",
                                      "payout_ru200"
                                  ]
                    },
                    {
                        "id":  327,
                        "title":  "lucid_daily size frontier (EOD trail)",
                        "date":  "2026-12-04 09:09 ET",
                        "file":  "results/BATCH327_20261204.md",
                        "modified":  "2026-12-04T09:09:25-05:00",
                        "spec":  "RULES_mine_batch327.md",
                        "focus":  [
                                      "funded-surgCons-NF",
                                      "combined-a0.30-NF"
                                  ]
                    }
                ],
    "batchCount":  190,
    "latestBatchId":  337,
    "campaign":  {
                     "updated":  "2026-12-04T04:05:00-04:00",
                     "batchesDone":  322,
                     "nextBatch":  323,
                     "targetBatches":  250,
                     "holdout":  "SEALED - 2/8 complete post-2026-11-30 sessions; rerun ~2026-12-11",
                     "statusShort":  "ADOPTED v20+eval_ds_ru175+payout_ds_ru200 live; overnight sweep done thru b322 (two concurrent sessions; collision at b202 recovered, b224=concurrent surgical-drops; b321/b322 corrected combined-stream verdicts). COMBINED-STREAM funded ru225 be45b nomon + 0.30*own v21 be45b - early deterministic 0-blown claim SUPERSEDED by b314-b322 (only tradeify_growth near-viable; see tail). Vega additions at b300-series to avoid "
                 },
    "sprint":  {
                   "file":  "results/SPRINT_20261204.md",
                   "updated":  "~11:55 ET",
                   "board":  [
                                 {
                                     "item":  "Databento bulk pull (NQ/ES/YM/RTY 1m)",
                                     "who":  "Vega/infra",
                                     "result":  "Done, verified vs TradingView",
                                     "status":  "DONE"
                                 },
                                 {
                                     "item":  "Engine rebuild on Databento 1m",
                                     "who":  "Vega",
                                     "result":  "DONE ~11:09 â€” b331 ran the 9-member universe + canonical books on NQ 1m 2010â†’2026 (8,004 trades). RESULT: edge is REGIME-BOUND â€” positive only 2015/2020/2022â†’2026, negative 2010-14 \u0026 2016-19 \u0026 2021; eval MC pass 26.4% over full history (vs 99.1% on the 2.4y window). Phase-2 LANDED: splits (b332-DB) + gate intersections (b335, G5 candidate) + ON-VA tests (b336-337, gate rejected) + playbook replay (gate works, flickery) + regime-gate proposal doc. IN FLIGHT: Flux pre-market filter table for gate fitting",
                                     "status":  "DONE â€” gate candidate G5 awaiting forward validation"
                                 },
                                 {
                                     "item":  "Per-session strategy coverage (every session Ã— strategy)",
                                     "who":  "Vega",
                                     "result":  "SPLITS LANDED: edge = RTH/New York hours only (London loses in all books) + choppy/high-range/high-vol regimes. G5 filter (RTH + hi-range + hi-vol) = funded +$26.8k 13/17yrs in-sample; ON-VA gate tested and REJECTED (b337). Full per-session matrix still pending",
                                     "status":  "PARTIAL â€” gate fitting next"
                                 },
                                 {
                                     "item":  "Firm configs: fastest eval pass \u003e90%",
                                     "who":  "Scale",
                                     "result":  "DONE: FIRMS.md \"Speed-optimized eval configs\" + FIRMS_CADENCE round-9; aggressive eval band ru250-275 = 91-94% pass / 13-14 days; payout-speed ranking published; flagged sims LANDED as b332 â€” lucid 0.5x viable (~$560-853/mo), mff_rapid 0.5x revived; b333 = Topstep XFA + MFF EOD trail; b334 = LucidPro/Flex funded EOD â€” safest paths on board (â‰¤0.9% combined blown) but ~5-payout cap",
                                     "status":  "DONE â€” scoreboard fully resolved"
                                 },
                                 {
                                     "item":  "Volume/orderflow proxies (no tick data bought)",
                                     "who":  "Flux",
                                     "result":  "DONE: FLUX_DATA_SOURCES_20261203.md + vp_session table built \u0026 verified (data/vp_session_nq.parquet, 20,940 rows) + session_returns_daily/baseline + daily regime Ã—4 symbols + index_divergence + macro_event_days/macro_events.parquet (11:21) + vp_session handoff doc for Vega (bin sensitivity, column map) â€” DATA STACK COMPLETE",
                                     "status":  "DONE"
                                 },
                                 {
                                     "item":  "App/dashboard updates",
                                     "who":  "Halo/Pocket",
                                     "result":  "Working",
                                     "status":  "LIVE"
                                 }
                             ]
               },
    "today":  {
                  "signals":  0,
                  "asOf":  "2026-12-04",
                  "dataThrough":  "2026-12-04 11:40 ET",
                  "note":  "Forward paper tracking (frozen rules, no retuning). Primary: V17_SCRATCH8_NOFRI (v17: E_LQ70_IDB = deduplicated L20_Q70 + INSIDE_DAY_BREAK, 8-bar scratch exit, no Friday trades). Secondary: E_LQ70_IDB base, L20_Q70, E_ALL3. V20_ON_EXP, the V21_* session/regime candidates, V22_SLOT_UNION and the MINE_* mined variants are tracked in the forward log only (unvalidated conditioning/mined candidates, RULES_v20/RULES_v21/RULES_v22_SLOT_UNION/RULES_mine_batch01). Yahoo NQ=F 5m delayed feed; bars through 2026-12-04 11:40 ET. B5 signals are intraday events â€” this file reflects the latest bars only; rerun after each refresh. No setup for 2026-12-04 as of 2026-12-04 11:40 ET.",
                  "sessionDate":  "2026-12-04",
                  "marketThrough":  "2026-12-04 11:40 ET",
                  "practiceRows":  586,
                  "practiceClosed":  418,
                  "journalRows":  586,
                  "journalClosed":  418
              },
    "pending":  {
                    "funnelLabel":  "Funnel estimate â€” deterministic path is OPTIMISTIC; bootstrap is the honest range",
                    "funnelValue":  "$1,293.88/mo new best funnel (surg4noSWP9 â†’ surgCons) Â· first pass ~11.1 wk",
                    "combinedName":  "Combined-stream overlay (CORRECTED â€” fails on 7/8 firms)",
                    "combinedStats":  "NOT adoptable on 7/8 firms (b316/b317 corrected sim) Â· b321-322 verified rescore: uprofit_day 67.3% blown + tradeday_qp ~100% â€” effectively disqualified Â· tradeify_growth FINAL: only viable firm â€” ~2-3.5% blown with DLL pause (~0.2-1.3% without), ~$950-960/mo mean"
                },
    "recordNote":  "Day update ~10:20 ET (overnight corrections + morning sprint): the firm-sim numbers in the candidate paragraphs below are SUPERSEDED. After real firm rules and real trailing drawdowns were modeled (b311-b322), the combined-stream candidate survives on only ONE firm: tradeify_growth, roughly 1-3.6% of resampled paths blown, about $950-960/month mean. uprofit_day, tradeday_qp and mff_builder are disqualified by verified rules; mff_rapid, fn_rapid_pro and rapid_daily fail the tails; tradeify_daily is marginal (~16% blown). Separately, LucidDaily (the user\u0027s first account type) only works at about HALF book size: funded-only ~0.5% blown / ~$560/mo, combined stream ~3.4% blown / ~$853/mo at 0.5x (b325-b327). New...",
    "sources":  [
                    "results/BATCH*.md",
                    "results/SPRINT_*.md",
                    "campaign_progress.json",
                    "RECORD.md",
                    "app/data/signals.json",
                    "app/data/market.json",
                    "app/data/progress.json",
                    "app/data/journal.json",
                    "app/data/pending.json"
                ]
};