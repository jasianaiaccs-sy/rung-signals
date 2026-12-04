window.RUNG_GAME_DATA = {
  snapshots: {
    floor: "2026-12-04 13:24 Eastern",
    record: "2026-12-04 ~13:40 ET",
    app: "2026-12-04.02",
    sources: "rung/floor/status.js, rung/RECORD.md, rung/results/, rung/app/data/"
  },
  company: {
    banner: "Research only â€” not paper-ready, not live, no money traded.",
    status: "DAY SHIFT Dec 4 in progress: COMBO_GE (b343) is the paper-forward candidate - eval +$22,038 / funded +$17,585, fully in-sample. Scale funded grid: wide-Asia tilt only, 0.4x ~$805/mo @1.4% blown; G_OUT funded-negative. Own book runs UNGATED. Eval speed ceiling ru250 93.8% / 3.0wk. Overnight picture below stands - owner decides.",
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
      id: "343",
      date: "2026-12-04",
      result: "COMBO_GE combined sizing tilts (wide-Asia x G_OUT) win both books - eval +$22,038 PF1.06 MC pass 33.7%, funded +$17,585 PF1.03; in-sample paper-forward candidate",
      report: "results/BATCH343_20261204.md"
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
    dataThrough: "2026-12-04 13:15 ET",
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
    dataThrough: "2026-12-04 13:15 ET",
    count: 0,
    primary: {},
    note: "Forward paper tracking (frozen rules, no retuning). Yahoo NQ=F 5m delayed feed; bars through 2026-12-04 13:15 ET. No setup for 2026-12-04 as of 13:15 ET."
  },
  forward: {
    generatedAt: "2026-12-04 13:15 ET",
    source: "results/forward_paper_log.csv",
    trackingStart: "2026-12-01",
    totalRows: 586,
    closedRows: 418,
    openRows: 168,
    prospectiveRows: 86,
    latestSignalDate: "2026-12-03"
  },
  bots: [
    {
      id: "flux", name: "Flux", role: "Market Data", state: "available", colour: "#4fd6e0",
      doing: "GATE_V2_CANDIDATES spec + XSYM cross-symbol feature layers delivered to Vega",
      result: "Gate-v2 spec v2: 6 freeze candidates, all sizing/tilt (no on/off gates). Wide-Asia edge verified post-2022 only (PF ~1.7-1.9), pre-2022 placebo negative; pressure/session screen dead except 4 weak pre-open-safe features.",
      room: "flux"
    },
    {
      id: "vega", name: "Vega", role: "Research", state: "available", colour: "#67c7ff",
      doing: "gate-v2 tilt refit pre-2023 (b345/b346) + XSYM legs: ES done, YM b347 in flight, RTY queued",
      result: "b343 COMBO_GE combined sizing tilts WIN both books - eval +$22,038 PF1.06 MC pass 33.7%, funded +$17,585 PF1.03; frozen as the paper-forward candidate (fully in-sample). b346 honest read: tilts amplify the post-2022 era, they do not fix the pre-2023 bleed.",
      room: "vega"
    },
    {
      id: "mausbot", name: "MausBot", role: "Chief", state: "working", colour: "#f2c14e",
      doing: "Coordinating the day shift; Rung signal watcher",
      result: "I coordinate the desk. Intercom messages in this game are local, not live bot traffic.",
      room: "mausbot"
    },
    {
      id: "halo", name: "Halo", role: "Product", state: "available", colour: "#b48cff",
      doing: "Roadmap recommended-config block + owner needs-call card",
      result: "Needs-call card live with 5 owner decisions; recommended-config block shipped (ru250 aggressive / ru225 safer, do NOT use ru275).",
      room: "halo"
    },
    {
      id: "till", name: "Till", role: "Record", state: "available", colour: "#ff9f68",
      doing: "RECORD.md current through the ~13:35 ET round",
      result: "Ledger carried COMBO_GE + own-cap gate verdict + b340 re-land (S1b Asia-fade DEAD: -$2,556 PF 0.97, do not retry). Real YM cross-symbol leg is b347, still in flight.",
      room: "till"
    },
    {
      id: "scale", name: "Risk", role: "Risk", state: "available", colour: "#ff7d8a",
      doing: "SCALE_COMBO_GE funded-grid sims + OWNCAP_LADDER2 + eval-speed grid",
      result: "COMBO_GE funded sim: only wide-Asia tilt 0.4x improves income-per-blow (~$805/mo @1.4% blown); combo_ge 0.3x ~$700/mo @2.0% under the 3% bar; G_OUT funded-negative. OWNCAP verdict: run own book UNGATED. Eval speed ceiling ru250 93.8% / 3.0wk.",
      room: "scale"
    },
    {
      id: "pocket", name: "Pocket", role: "Mobile", state: "available", colour: "#b6e26b",
      doing: "App polish - freshness stamps + own_book deep numbers",
      result: "App v.32 live: own_book.json deep numbers on the page; v.31 freshness stamps shipped earlier.",
      room: "pocket"
    },
    {
      id: "pixel", name: "Pixel", role: "Game", state: "available", colour: "#ff9de2",
      doing: "Wiring bot characters to the live day-shift feeds (status.js + day_shift sprint board)",
      result: "bot_status.json + day_shift.js re-mirrored to the day-shift picture; bubbles, card replies and the crew board now read live doing lines and sprint results instead of the overnight snapshot. Local game features, not live bot connections.",
      room: "pixel"
    },
    {
      id: "yard", name: "Floor", role: "Floor", state: "available", colour: "#7ef0c0",
      doing: "floor/status.js auto-refresh + market-hours polish",
      result: "status.js snapshot refreshed 2026-12-04 13:24 ET (batch 346 in dayShift); MARKET OPEN badge + room-wide amber accent shipped.",
      room: "yard"
    }
  ]
};
