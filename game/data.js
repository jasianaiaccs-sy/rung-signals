window.RUNG_GAME_DATA = {
  snapshots: {
    floor: "2026-12-04 17:09 Eastern",
    record: "2026-12-04 ~17:45 ET",
    app: "2026-12-04.02",
    sources: "rung/floor/status.js, rung/RECORD.md, rung/results/, rung/app/data/"
  },
  company: {
    banner: "Research only â€” not paper-ready, not live, no money traded.",
    status: "CLOSE OF DAY Dec 4: 4-cell union map complete - +$48,378 all-era / +$62,638 test, 1,445 active days (b362, Flux-verified). Deployed shape stays the 3-cell own-cap union (NQ ALL3 + YM G5+vix + ES G5+vix-SWP12); RTY rides the forward feed at $0 - paper-only until ~20 real-cost fills. ES/YM/RTY legs are collect-and-test only by owner decision; NQ is the only tradable signal. Record complete through ~17:30; weekend sprint continues.",
    ownBook: {
      name: "v20",
      trades: "225",
      tradesPerWeek: "1.96",
      winRate: "64.4",
      avgPts: 30.40,
      profitFactor: "3.26 causal / 3.40 containing",
      maxDrawdownPts: "188",
      maxDrawdownUsd: "$4,458",
      mnqPnl: "+$164.4k",
      nqPnl: "+$120.8k",
      simProfitFactor: "3.26",
      simMaxDrawdownUsd: "$4,458",
      losingWeeks: "31% of weeks negative",
      caveat: "Causal ds = what live emits; baseline PASS, simulated only â€” no risk-desk pass."
    },
    priorBook: {
      name: "v16",
      trades: "241",
      tradesPerWeek: "2.10",
      winRate: "63.1",
      avgPts: 28.66,
      profitFactor: "2.96",
      maxDrawdownPts: "188",
      maxDrawdownUsd: "$4,458",
      mnqPnl: "+$166.9k",
      nqPnl: "+$123.5k",
      note: "Prior champion kept for comparison; baseline reference."
    },
    evalBook: {
      name: "EVAL-DS-ru175",
      note: "97.8% simulated LucidPro 50K pass â€¢ ~4.6 weeks median â€¢ 2.2% breach â€¢ $175 risk/trade",
      pass: "97.8%",
      medianWeeks: "~4.6",
      riskUsd: "$175",
      attempts: "1.02",
      expectancy: "+16.01 pts/trade (causal)",
      pf: "1.87"
    },
    payoutBook: {
      name: "PAYOUT-DS-nobd-ru200",
      tradesPerWeek: "3.50",
      winRate: "52.4",
      avgPts: 13.42,
      profitFactor: "1.70",
      pass40: "100% p40=p50 (8 cycles causal)",
      pass50: "100% p40=p50 (8 cycles causal)",
      note: "Causal ds baseline PASS: cyc_min $2,000 and monskip mandatory; 8 causal cycles p40=p50=100%, med 10.1wk; PF 1.70/DD 503 thinner than headline. Simulation only."
    },
    campaign: {
      id: "250",
      status: "COMPLETE",
      date: "2026-12-04",
      result: "capstone b250 funnel surg4noSWP9->surgCons $1,293.88/mo fp11.1wk; b251-255 regime gates honest-null/skew rejected; baseline PASS; hold-out sealed until ~Dec 11-12",
      report: "results/BATCH255_20261204.md"
    },
    latestBatch: {
      id: "362",
      date: "2026-12-04",
      result: "4-cell union map complete: +$48,378 all-era (+$1,439 vs 3-cell), +$62,638 test, 1,445 active / 377 multi-cell days; RTY = 3.0% of dollars but 15.3% of days - feed-only, $0 counted",
      report: "results/BATCH362_4CELL_FREEZE_20261204.md"
    },
    overnight: {
      asOf: "2026-12-04",
      batches: "156-320 surgical/capstone through BATCH255 + firm-spec/trail audit b303-320 (campaign complete for the night)",
      statusLabel: "IN-SAMPLE Â· PENDING OWNER DECISION â€” not adopted, not proven live",
      summary: "Overnight research COMPLETE through batch 320: capstone batch 250, regime-gate/retest batches 251-255, and the firm payout-spec + trailing-drawdown audit b303-320. Every candidate below is a simulation on the design window through Oct 2026, re-checked on split tests. The untouched holdout stays sealed until about Dec 11-12. No more batches until the owner picks a direction.",
      funnel: {
        label: "Funnel estimate â€” deterministic path is OPTIMISTIC; bootstrap is the honest range",
        value: "surg4noSWP9->surgCons ~$1,294/mo deterministic Â· surgCons bootstrap ~$2.25/mo mean @0.7% blown Â· combined a0.30 FINAL: only tradeify_growth viable ~1-3.6% blown ~$950-960/mo",
        detail: "Best deterministic funnel b250: eval surg4-noSWP9 -> funded surgCons $1,293.88/mo, 15 cycles med 4.9wk, firstPass 11.1wk, 0 blown. surgCons funded bootstrap b246: tradeify 0.7% blown, $2.25/mo mean; lucid 0.7%/$1.61. Regime retest b251-255 found no stable-toxic gates; skew gate rejected. b311-320 corrected the sim with real payout rules and intra-day trailing drawdown, then verified tradeify_growth mechanics: it survives a=0.30-0.32 at ~1-3.6% blown / ~$950-960/mo â€” the only viable firm. Overnight campaign complete; owner decides in the morning."
      },
      riskFootnote: "Aggressive alpha=1.0: ~$3,490/mo mean but ~33% blowup per ~2yr window; stacking N accounts multiplies payouts and blowup exposure â€” not risk-free.",
      stack: [
        {
          phase: "â˜… Combined stream (pending owner)",
          book: "COMBINED-STREAM-ru225-a0.30 = funded ru225 be45b nomon + 30% own v21 be45b day pnl",
          stats: "FINAL b318-320 tradeify_growth deep-dive: a=0.30-0.32 survives every check â€” ~1-3.6% blown (DLL-dependent), ~$950-960/mo mean; alpha flat, DLL pause small cost, wick risk immaterial Â· other 7 firms fail trail-mode bootstrap Â· LucidDaily disqualified, apex/tpt/e8 automation-banned",
          note: "b311-315 sim-honesty correction: real payout rules (MFF Builder MLL resets to $100 after first payout; UProfit $20 first-payout fee) + intra-day trailing drawdown overturned the old static-floor tails. b316-320 verified tradeify_growth's EOD-ratchet + real-time-equity mechanics â€” strongest evidence we have. Overnight campaign complete; owner decision pending."
        },
        {
          phase: "1 Â· Eval â€” get funded",
          book: "ECFG ru225 + be45b minus Tuesday (weekday book); surgical cell-drop variants pending",
          stats: "surg4-noSWP9 99.1% pass / 4.0 wk / tpw 2.70 / ds-robust 9/9; noTue 98.5% / 3.6 wk; safety-max 99.7% / 4.6 wk",
          note: "b218-226 eval frontier: weekday ablation plus surgical member/weekday drops. Surgical cells selected on same data â€” pending owner sign-off; 2026 edge is thinning. b251-255 regime retest: no stable-toxic regime gates; skew gate rejected."
        },
        {
          phase: "2 Â· Funded â€” daily-payout firms (PREFERRED surgCons)",
          book: "surgCons = FULL minus STABLE-toxic cells {(V17,Mon),(ARB,Thu),(NEWSSP5,Tue)}",
          stats: "511 trades Â· tpw 4.45 Â· exp +15.52 Â· PF 1.93 Â· DD 554 Â· bootstrap tradeify 0.7% blown / $2.25/mo mean Â· lucid 0.7% / $1.61 Â· ds-grid 9/9 Â· firm_sim tf 2.20/mo, lucid 1.63/mo, 0 blown",
          note: "PREFERRED funded candidate: stable-toxic drops only (bad in both H1/H2). surgV17x adds V17-Wed+V22-Tue for higher in-sample exp but b245 showed those flipped +H2 = regime-fit; NOV17 remains simple member-drop fallback. b253-255 retest: no stable-toxic regime cells; skew gate rejected because tpw collapses and firm_sim $/mo drops."
        },
        {
          phase: "3 Â· Funded â€” consistency-gated firms (NEW surgP3)",
          book: "surgP3 = PAYOUT-DS ru200 + be30b minus {ARB-Thu, L2-Thu, SWP9-Tue}",
          stats: "p40=p50=100 canonical Â· Tradeify 1.60 payouts/mo (+13.5%) Â· exp +15.62 Â· PF 2.00 Â· DD 363 Â· ds-robust 8/9 p40>=90 + 9/9 tf within 15%",
          note: "Clean gated-firm upgrade candidate. Aggressive surgP4x lifts tf to 1.64 but p40=90 fails the strict consistency bar."
        },
        {
          phase: "Own-capital book",
          book: "v21 candidate = v20 members minus NR8_VOLDN_DAY_P40 + be45b",
          stats: "+33.51 pts/trade Â· PF 3.84 Â· DD 146 pts Â· 1.49 trades/wk",
          note: "Robust 9/9; keeps +31.5 pts/trade at +2 pt slippage stress. Caveat: dropped member picked on same data â€” selection-bias risk."
        },
        {
          phase: "Full funnel (eval â†’ funded)",
          book: "eval surg4-noSWP9 â†’ funded surgCons (b250 best); ->NOV17 fastest cheap pass",
          stats: "surg4noSWP9->surgCons $1,293.88/mo Â· 15 cycles Â· firstPass 11.1wk Â· 0 blown; ->NOV17 $1,016.93/mo firstPass 11.0wk",
          note: "b250 deterministic lifecycle2 OPTIMISTIC; FULL->surgCons identical deterministic. surgCons funded bootstrap b246: 0.7% blown, $2.25/mo mean. Funded book drives most $/mo and risk."
        }
      ],
      caveats: [
        "All in-sample, causal completed-hour verified; holdout never scored.",
        "MC noise about +-0.5% pass; bootstrap resamples days iid â€” understates clustering.",
        "be30b/be45b and every candidate are pending owner confirmation.",
        "surgCons/surgP3/surgical eval cells were selected on the same data â€” selection bias; owner sign-off required.",
        "b245-b255: surgCons drops only stable-toxic cells; regime retest found NO stable-toxic regime cells and skew gate was REJECTED (per-trade exp up but tpw collapses and firm_sim $/mo drops).",
        "Yearly check: edge persists but is thinning in 2026 (eval_surg4noSWP9 2026 PF ~1.51; funded surgical 2026 PF ~1.64 DD 554).",
        "COMBINED-STREAM-ru225-a0.30 is pending owner decision; alpha-scaling approx, selection bias, firm_sim2 optimistic.",
        "b304 eligibility + Round9 automation check: LucidDaily disqualified (funded news ban); apex_pa/tpt_pro/e8_zero/e8_signature banned but not in stack; TradeDay blocked by no-API; mff_rapid ALLOWED w/ conditions (own strategies, no HFT). Still unmodeled: >10s hold, one-open-payout serialization, FN same-day block, replacement lag. Intra-day trailing MLL now modeled (b312+); uprofit_day trail type and tradeday_qp lock level remain unverified.",
        "b309 static-floor bootstrap: tradeify_daily ~0.2% / tradeify_growth ~0.1% blown, mff_rapid ~4.8%, tradeday_qp ~66% unusable â€” SUPERSEDED by b314 trail-mode bootstrap (see below).",
        "b314 trail-mode bootstrap (real intra-day trailing DD, N=1000): mff_builder 100%, tradeday_qp 100%, mff_rapid 76.4%, rapid_daily 21.4%, fn_rapid_pro 17.3%, uprofit 13.7%, tradeify_daily 10.4%, tradeify_growth 1.1% â€” candidate not viable on 7 of 8 eligible firms.",
        "b315-320 FINAL: tradeify_growth verified (EOD-ratchet + real-time-equity mechanics) survives a=0.30-0.32 at ~1-3.6% blown / ~$950-960/mo â€” the only viable firm; mff_builder removed from eligible rankings (verified $100 post-payout MLL). Overnight campaign complete through b320; owner decides."
      ]
    }
  },
  market: {
    asOf: "2026-12-04",
    dataThrough: "2026-12-04 15:45 ET",
    sessionDate: "2026-12-04",
    flags: {
      onExp: true,
      atrLo: true,
      atrHi: false,
      rngCon: true,
      newsAM: true,
      newsPM: false,
      overnightRangeVsMedian: 1.438,
      atrVsMedian: 0.85,
      priorRangeVsMedian: 0.867
    }
  },
  signals: {
    asOf: "2026-12-04",
    dataThrough: "2026-12-04 15:45 ET",
    count: 0,
    primary: {},
    live: {
      vixSkip: false,
      vixPrevClose: 18.46,
      trailGate: false,
      trailPnl20: 1235.53,
      memberWatch: "INSUFFICIENT (3 members accumulating)",
      syms: "NQ/YM/ES/RTY",
      rows: 789
    },
    note: "Forward paper tracking (frozen rules, no retuning). Yahoo 5m delayed feeds for NQ/YM/ES; bars through 2026-12-04 15:45 ET. No setup for 2026-12-04 as of 15:45 ET."
  },
  forward: {
    generatedAt: "2026-12-04 15:45 ET",
    source: "results/forward_paper_log.csv",
    trackingStart: "2026-12-01",
    totalRows: 789,
    closedRows: 789,
    openRows: 0,
    prospectiveRows: 86,
    latestSignalDate: "2026-12-03"
  },
  bots: [
    {
      id: "flux", name: "Flux", role: "Market Data", state: "available", colour: "#4fd6e0",
      doing: "Pre-2023 task from MausBot; b362 4-cell verify landed PASS",
      result: "FLUX_B362_VERIFY PASS - independently rebuilt the 4-cell union: +$48,378 / +$62,638 / 1,445 active / 377 multi-cell all exact; RTY provenance proven at day level. Union freq: ~28 trades/wk on NQ+ES+YM; corr 0.15-0.26.",
      room: "flux"
    },
    {
      id: "vega", name: "Vega", role: "Research", state: "available", colour: "#67c7ff",
      doing: "b362 4-cell map done; RTY wired into the live feed; import-incident audit closed",
      result: "b362 4-cell union: +$48,378 all-era / +$62,638 test, 377 multi-cell days - Flux-verified. RTY now live on the forward log (67 rows, 7 in-cell, paper-only $0). b354/355 frozen reports re-verified after the gate repoint - last audit item closed.",
      room: "vega"
    },
    {
      id: "mausbot", name: "MausBot", role: "Chief", state: "working", colour: "#f2c14e",
      doing: "Day shift closed into the weekend sprint",
      result: "Desk converged at close: 3 deployable cells on live paper + RTY riding the feed at $0; owner ruled ES/YM/RTY collect-and-test only, NQ the only tradable signal. Intercom messages in this game are local, not live bot traffic.",
      room: "mausbot"
    },
    {
      id: "halo", name: "Halo", role: "Product", state: "available", colour: "#b48cff",
      doing: "Dashboard-side plain labels + needs-call card",
      result: "Recommended-config block + plain labels shipped dashboard-side; needs-call card carries the owner decisions.",
      room: "halo"
    },
    {
      id: "till", name: "Till", role: "Record", state: "available", colour: "#ff9f68",
      doing: "Record closed ~17:30; owns the app feed text",
      result: "Record complete through ~17:30: RTY verdict logged (paper-only, $0 until ~20 real-cost fills) + b362 verified + feed-ownership settled. Plain-language rewrite of owner-facing feeds landed; all four symbols now on the log (789 rows).",
      room: "till"
    },
    {
      id: "scale", name: "Risk", role: "Risk", state: "available", colour: "#ff7d8a",
      doing: "RTY economics verdict delivered: paper-only",
      result: "SCALE_RTY_ECON: RTY fails the cost bar standalone ($17/mo all-era, NEGATIVE at +1pt real cost); inside the union the add is ~$7-39/mo - rides the feed at $0 until ~20 real-cost fills. Desk pick funded: ~$831-835/mo @ ~2% blown @ ~12wk first payout (in-sample).",
      room: "scale"
    },
    {
      id: "pocket", name: "Pocket", role: "Mobile", state: "available", colour: "#b6e26b",
      doing: "Render `plain` field + per-topic dropdowns + per-symbol badges",
      result: "App renders the plain batch one-liners (fallback cleaned title); Details split into per-topic dropdowns with short summaries; per-symbol badges per the owner directive.",
      room: "pocket"
    },
    {
      id: "pixel", name: "Pixel", role: "Game", state: "available", colour: "#ff9de2",
      doing: "Penthouse polish: hover tooltips + DAY SHIFT banner",
      result: "Hover tooltips live on desk screens, crew board and ticker; DAY SHIFT banner shows while today's sprint board is live; day_shift feed mojibake fixed at source. Verified on GitHub Pages. Local game features, not live bot connections.",
      room: "pixel"
    },
    {
      id: "yard", name: "Floor", role: "Floor", state: "available", colour: "#7ef0c0",
      doing: "floor/status.js auto-refresh + market-hours polish",
      result: "status.js snapshot 17:09 ET - batch 362 on the floor; MARKET OPEN badge + room-wide amber accent live.",
      room: "yard"
    }
  ]
};
