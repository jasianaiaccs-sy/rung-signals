window.RUNG_DAY_SHIFT = {
    "generated":  "2026-12-04T17:52:38-05:00",
    "date":  "2026-12-04",
    "latest":  {
                   "id":  365,
                   "title":  "mff_builder funded re-sim under verified EOD-trail spec",
                   "date":  "2026-12-04",
                   "file":  "results/BATCH365_20261204.md",
                   "modified":  "2026-12-04T17:51:25-05:00",
                   "spec":  "",
                   "focus":  [
                                 "Verified spec applied",
                                 "Deterministic",
                                 "Bootstrap (combined, iid (pnl,dev) N=1000)",
                                 "Verdict — Builder does NOT beat tradeify_daily; pick unchanged",
                                 "Caveats"
                             ],
                   "plain":  null
               },
    "batches":  [
                    {
                        "id":  365,
                        "title":  "mff_builder funded re-sim under verified EOD-trail spec",
                        "date":  "2026-12-04",
                        "file":  "results/BATCH365_20261204.md",
                        "modified":  "2026-12-04T17:51:25-05:00",
                        "spec":  "",
                        "focus":  [
                                      "Verified spec applied",
                                      "Deterministic",
                                      "Bootstrap (combined, iid (pnl,dev) N=1000)",
                                      "Verdict — Builder does NOT beat tradeify_daily; pick unchanged",
                                      "Caveats"
                                  ],
                        "plain":  null
                    },
                    {
                        "id":  364,
                        "title":  "mff_rapid income under the verified ±2min news-flat ban",
                        "date":  "2026-12-04",
                        "file":  "results/BATCH364_20261204.md",
                        "modified":  "2026-12-04T17:48:38-05:00",
                        "spec":  "",
                        "focus":  [
                                      "Overlay construction",
                                      "Deterministic income (combined stream, $/mo)",
                                      "iid day-resample bootstrap (N=1000, combined stream)",
                                      "Verdict — the numbers the owner is choosing between",
                                      "Caveats"
                                  ],
                        "plain":  null
                    },
                    {
                        "id":  363,
                        "title":  "V22_SLOT_UNION drop-test on the post-SWP12 ES cell",
                        "date":  "2026-12-04",
                        "file":  "results/BATCH363_20261204.md",
                        "modified":  "2026-12-04T17:38:39-05:00",
                        "spec":  "",
                        "focus":  [
                                      "Sanity gate",
                                      "Results (net pts, 1-pt cost inside `net`)",
                                      "Verdict — KEEP (frozen criterion)",
                                      "Read (Vega, numbers already decided by the criterion)"
                                  ],
                        "plain":  "Re-tested one watch-list setup on the trimmed ES book - it stays on watch: a little weaker on the newest data but better overall quality; still in-sample."
                    },
                    {
                        "id":  362,
                        "title":  "BATCH362_4CELL_v1",
                        "date":  "2026-12-04",
                        "file":  "results/BATCH362_20261204.md",
                        "modified":  "2026-12-04T17:04:16-05:00",
                        "spec":  "",
                        "focus":  [
                                      "Union vs baselines",
                                      "Cell mix",
                                      "Verdict (Vega)"
                                  ],
                        "plain":  "Added the Russell 2000 book to the 3-market combo - the four-market book beats NQ alone in both eras; still needs live proof."
                    },
                    {
                        "id":  361,
                        "title":  "VIXSKIP_RTY_v1: vix\u003c14 skip on the RTY book",
                        "date":  "2026-12-04",
                        "file":  "results/BATCH361_20261204.md",
                        "modified":  "2026-12-04T16:59:59-05:00",
                        "spec":  "",
                        "focus":  [
                                      "day-level book (RTY pts)",
                                      "RTY G5 trades under the skip (RTY pts)",
                                      "Verdict (Vega)"
                                  ],
                        "plain":  "Skipped low-fear days on the Russell 2000 book - the filtered version beats the bar and could be a fourth market we trade; still in-sample."
                    },
                    {
                        "id":  360,
                        "title":  "BATCH360_REUNION_v1",
                        "date":  "2026-12-04",
                        "file":  "results/BATCH360_20261204.md",
                        "modified":  "2026-12-04T16:36:58-05:00",
                        "spec":  "",
                        "focus":  [
                                      "Union after prune vs b357 baseline",
                                      "Verdict (Vega)"
                                  ],
                        "plain":  "Re-ran the 3-market book after dropping a loser - the improvement carried over; still beats NQ alone."
                    },
                    {
                        "id":  359,
                        "title":  "BATCH359_DROP_v1",
                        "date":  "2026-12-04",
                        "file":  "results/BATCH359_20261204.md",
                        "modified":  "2026-12-04T16:29:05-05:00",
                        "spec":  "",
                        "focus":  [
                                      "Results",
                                      "Verdict (Vega)",
                                      "Desk-rule clarifying line (proposed)"
                                  ],
                        "plain":  "Tested dropping one setup that loses on ES in every era - it passed the check and comes out; book improves a little."
                    },
                    {
                        "id":  358,
                        "title":  "BATCH358_MEMBERMAP_v1",
                        "date":  "2026-12-04",
                        "file":  "results/BATCH358_20261204.md",
                        "modified":  "2026-12-04T16:18:22-05:00",
                        "spec":  "",
                        "focus":  [
                                      "Funded book, per member (fit / test / all)",
                                      "Deployable cell (G5+vix\u003e=14, RTH only), all-era",
                                      "Verdict (Vega)"
                                  ],
                        "plain":  "Mapped which setups carry the book on NQ/ES/YM - the same top-2 earn everywhere; below that each market is different."
                    }
                ],
    "batchCount":  216,
    "latestBatchId":  365,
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
                   "updated":  "~12:10 ET",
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
                                     "result":  "DONE ~11:09 — b331 ran the 9-member universe + canonical books on NQ 1m 2010→2026 (8,004 trades). RESULT: edge is REGIME-BOUND — positive only 2015/2020/2022→2026, negative 2010-14 \u0026 2016-19 \u0026 2021; eval MC pass 26.4% over full history (vs 99.1% on the 2.4y window). Phase-2 LANDED: splits + gate intersections (G5) + ON-VA tests + sizing tilt (b338-ONVA) + playbook replay + variants + proposal. b338G5 pseudo-OOS DONE ~12:01: G5 positive in BOTH halves (funded +$7.0k/+$19.8k; eval +$6.6k/+$13.5k) but gated lucid_daily 0.5x still 69% boot blown — consistency evidence only, NOT paper-ready. b339 pre-open G5 DONE ~12:15: prior-day proxies weaker, loses both-halves proof (funded +$1.7k but pre-half still -$6.3k). IN FLIGHT: ES/YM/RTY transfer test, V17 cut study, Scale gated-stream bootstrap DONE (b339-GFUND: gate fails funded - ungated 0.5x combined is the real path), ES/YM/RTY 2010 backfill pull (Flux, $10.74 approved)",
                                     "status":  "DONE — gate holds as consistency check; firm econ still fails"
                                 },
                                 {
                                     "item":  "Per-session strategy coverage (every session × strategy)",
                                     "who":  "Vega/Flux",
                                     "result":  "SPLITS LANDED: edge = RTH/New York hours only + choppy/high-range/high-vol regimes. G5 filter = funded +$26.8k 13/17yrs in-sample; ON-VA gate REJECTED (b337) but b338 sizing tilt flips book positive in-sample (V3 double-outside-VA +$7.3k vs -$1.6k). Flux delivered premarket_filter for ALL 4 symbols (nq/es/ym/rty, leakage-safe) + ASIA/POST scan. Full per-session matrix pending",
                                     "status":  "PARTIAL — gate fitting on premarket tables next"
                                 },
                                 {
                                     "item":  "Firm configs: fastest eval pass \u003e90%",
                                     "who":  "Scale",
                                     "result":  "DONE: FIRMS.md \"Speed-optimized eval configs\"; aggressive eval band ru250-275 = 91-94% pass / 13-14 days — UPDATED by b336-NEWS: news-flat costs ~1.8pts pass so ru275 falls to 89.4% (below bar); new aggressive setting = ru250 (~92%). b334 = LucidPro/Flex safest-but-capped. IN FLIGHT: owner-facing month-1 reality projection for FIRST_ACCOUNT.md",
                                     "status":  "DONE — scoreboard resolved; month-1 projection building"
                                 },
                                 {
                                     "item":  "Volume/orderflow proxies (no tick data bought)",
                                     "who":  "Flux",
                                     "result":  "DONE + EXTENDED: vp_session (20,940) + session_returns + regime ×4 + index_divergence + macro_event_days + DATA_QA passed + premarket_filter_nq.parquet (4,171×100 leakage-safe, the gate-fitting input) + ASIA/POST scan + vp_session handoff — DATA STACK COMPLETE, ES/YM/RTY premarket tables next",
                                     "status":  "DONE — cross-symbol extension running"
                                 },
                                 {
                                     "item":  "App/dashboard updates",
                                     "who":  "Halo/Pocket/Yard",
                                     "result":  "regime_gate.json card LIVE (b335 headline + honest in-sample caveat); first_account.json updated to $250 aggressive / $225 safer with \"do NOT use $275\" (b336-NEWS propagated); Pocket app v.23; Yard mobile HUD fix",
                                     "status":  "LIVE"
                                 }
                             ]
               },
    "today":  {
                  "signals":  0,
                  "asOf":  "2026-12-04",
                  "dataThrough":  "2026-12-04 16:55 ET",
                  "note":  "Forward paper tracking (frozen rules, no retuning). Primary: V17_SCRATCH8_NOFRI (v17: E_LQ70_IDB = deduplicated L20_Q70 + INSIDE_DAY_BREAK, 8-bar scratch exit, no Friday trades). Secondary: E_LQ70_IDB base, L20_Q70, E_ALL3. V20_ON_EXP, the V21_* session/regime candidates, V22_SLOT_UNION and the MINE_* mined variants are tracked in the forward log only (unvalidated conditioning/mined candidates, RULES_v20/RULES_v21/RULES_v22_SLOT_UNION/RULES_mine_batch01). Yahoo NQ=F 5m delayed feed; bars through 2026-12-04 16:55 ET. B5 signals are intraday events — this file reflects the latest bars only; rerun after each refresh. No setup for 2026-12-04 as of 2026-12-04 16:55 ET. vixSkip=False (prior VIX close 18.46 \u003c 14.0 = skip day, flagged not removed). trailGate=False (TRAIL_PN_v1: trailing-20-book-day production PnL 1235.5 pts — warming up, needs 20 logged book-days to arm).",
                  "sessionDate":  "2026-12-04",
                  "marketThrough":  "2026-12-04 16:55 ET",
                  "practiceRows":  789,
                  "practiceClosed":  789,
                  "journalRows":  789,
                  "journalClosed":  789
              },
    "pending":  {
                    "funnelLabel":  "Funnel estimate — deterministic path is OPTIMISTIC; bootstrap is the honest range",
                    "funnelValue":  "$1,293.88/mo new best funnel (surg4noSWP9 → surgCons) · first pass ~11.1 wk",
                    "combinedName":  "Combined-stream overlay (CORRECTED — fails on 7/8 firms)",
                    "combinedStats":  "NOT adoptable on 7/8 firms (b316/b317 corrected sim) · b321-322 verified rescore: uprofit_day 67.3% blown + tradeday_qp ~100% — effectively disqualified · tradeify_growth FINAL: only viable firm — ~2-3.5% blown with DLL pause (~0.2-1.3% without), ~$950-960/mo mean"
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