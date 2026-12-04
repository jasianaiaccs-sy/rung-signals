window.RUNG_GAME_DATA = {
  snapshots: {
    floor: "2026-12-04 01:33 Eastern",
    record: "2026-12-04 ~03:25 ET",
    app: "2026-12-04.02",
    sources: "rung/floor/status.js, rung/RECORD.md, rung/results/, rung/app/data/"
  },
  company: {
    banner: "Research only — not paper-ready, not live, no money traded.",
    status: "OVERNIGHT CAMPAIGN COMPLETE through b320 — NOT PAPER-READY. Adopted books baseline PASS: own = v20, eval = EVAL-DS-ru175, payout = PAYOUT-DS-nobd-ru200. FINAL: COMBINED-STREAM-ru225-a0.30 survives only on tradeify_growth (~1-3.6% blown, ~$950-960/mo); not adoptable on 7 of 8 firms; owner decides in the morning.",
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
      caveat: "Causal ds = what live emits; baseline PASS, simulated only — no risk-desk pass."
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
      note: "97.8% simulated LucidPro 50K pass • ~4.6 weeks median • 2.2% breach • $175 risk/trade",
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
      id: "320",
      date: "2026-12-04",
      result: "FINAL overnight numbers: tradeify_growth at a=0.30-0.32 survives every check — ~1-3.6% blown depending on DLL treatment, ~$950-960/mo mean; alpha flat, DLL pause a small cost, wick risk immaterial for this book; candidate NOT adoptable on 7 of 8 eligible firms; overnight campaign done until owner picks a direction",
      report: "results/MORNING_SUMMARY_20261204.md"
    },
    overnight: {
      asOf: "2026-12-04",
      batches: "156-320 surgical/capstone through BATCH255 + firm-spec/trail audit b303-320 (campaign complete for the night)",
      statusLabel: "IN-SAMPLE · PENDING OWNER DECISION — not adopted, not proven live",
      summary: "Overnight research COMPLETE through batch 320: capstone batch 250, regime-gate/retest batches 251-255, and the firm payout-spec + trailing-drawdown audit b303-320. Every candidate below is a simulation on the design window through Oct 2026, re-checked on split tests. The untouched holdout stays sealed until about Dec 11-12. No more batches until the owner picks a direction.",
      funnel: {
        label: "Funnel estimate — deterministic path is OPTIMISTIC; bootstrap is the honest range",
        value: "surg4noSWP9->surgCons ~$1,294/mo deterministic · surgCons bootstrap ~$2.25/mo mean @0.7% blown · combined a0.30 FINAL: only tradeify_growth viable ~1-3.6% blown ~$950-960/mo",
        detail: "Best deterministic funnel b250: eval surg4-noSWP9 -> funded surgCons $1,293.88/mo, 15 cycles med 4.9wk, firstPass 11.1wk, 0 blown. surgCons funded bootstrap b246: tradeify 0.7% blown, $2.25/mo mean; lucid 0.7%/$1.61. Regime retest b251-255 found no stable-toxic gates; skew gate rejected. b311-320 corrected the sim with real payout rules and intra-day trailing drawdown, then verified tradeify_growth mechanics: it survives a=0.30-0.32 at ~1-3.6% blown / ~$950-960/mo — the only viable firm. Overnight campaign complete; owner decides in the morning."
      },
      riskFootnote: "Aggressive alpha=1.0: ~$3,490/mo mean but ~33% blowup per ~2yr window; stacking N accounts multiplies payouts and blowup exposure — not risk-free.",
      stack: [
        {
          phase: "★ Combined stream (pending owner)",
          book: "COMBINED-STREAM-ru225-a0.30 = funded ru225 be45b nomon + 30% own v21 be45b day pnl",
          stats: "FINAL b318-320 tradeify_growth deep-dive: a=0.30-0.32 survives every check — ~1-3.6% blown (DLL-dependent), ~$950-960/mo mean; alpha flat, DLL pause small cost, wick risk immaterial · other 7 firms fail trail-mode bootstrap · LucidDaily disqualified, apex/tpt/e8 automation-banned",
          note: "b311-315 sim-honesty correction: real payout rules (MFF Builder MLL resets to $100 after first payout; UProfit $20 first-payout fee) + intra-day trailing drawdown overturned the old static-floor tails. b316-320 verified tradeify_growth's EOD-ratchet + real-time-equity mechanics — strongest evidence we have. Overnight campaign complete; owner decision pending."
        },
        {
          phase: "1 · Eval — get funded",
          book: "ECFG ru225 + be45b minus Tuesday (weekday book); surgical cell-drop variants pending",
          stats: "surg4-noSWP9 99.1% pass / 4.0 wk / tpw 2.70 / ds-robust 9/9; noTue 98.5% / 3.6 wk; safety-max 99.7% / 4.6 wk",
          note: "b218-226 eval frontier: weekday ablation plus surgical member/weekday drops. Surgical cells selected on same data — pending owner sign-off; 2026 edge is thinning. b251-255 regime retest: no stable-toxic regime gates; skew gate rejected."
        },
        {
          phase: "2 · Funded — daily-payout firms (PREFERRED surgCons)",
          book: "surgCons = FULL minus STABLE-toxic cells {(V17,Mon),(ARB,Thu),(NEWSSP5,Tue)}",
          stats: "511 trades · tpw 4.45 · exp +15.52 · PF 1.93 · DD 554 · bootstrap tradeify 0.7% blown / $2.25/mo mean · lucid 0.7% / $1.61 · ds-grid 9/9 · firm_sim tf 2.20/mo, lucid 1.63/mo, 0 blown",
          note: "PREFERRED funded candidate: stable-toxic drops only (bad in both H1/H2). surgV17x adds V17-Wed+V22-Tue for higher in-sample exp but b245 showed those flipped +H2 = regime-fit; NOV17 remains simple member-drop fallback. b253-255 retest: no stable-toxic regime cells; skew gate rejected because tpw collapses and firm_sim $/mo drops."
        },
        {
          phase: "3 · Funded — consistency-gated firms (NEW surgP3)",
          book: "surgP3 = PAYOUT-DS ru200 + be30b minus {ARB-Thu, L2-Thu, SWP9-Tue}",
          stats: "p40=p50=100 canonical · Tradeify 1.60 payouts/mo (+13.5%) · exp +15.62 · PF 2.00 · DD 363 · ds-robust 8/9 p40>=90 + 9/9 tf within 15%",
          note: "Clean gated-firm upgrade candidate. Aggressive surgP4x lifts tf to 1.64 but p40=90 fails the strict consistency bar."
        },
        {
          phase: "Own-capital book",
          book: "v21 candidate = v20 members minus NR8_VOLDN_DAY_P40 + be45b",
          stats: "+33.51 pts/trade · PF 3.84 · DD 146 pts · 1.49 trades/wk",
          note: "Robust 9/9; keeps +31.5 pts/trade at +2 pt slippage stress. Caveat: dropped member picked on same data — selection-bias risk."
        },
        {
          phase: "Full funnel (eval → funded)",
          book: "eval surg4-noSWP9 → funded surgCons (b250 best); ->NOV17 fastest cheap pass",
          stats: "surg4noSWP9->surgCons $1,293.88/mo · 15 cycles · firstPass 11.1wk · 0 blown; ->NOV17 $1,016.93/mo firstPass 11.0wk",
          note: "b250 deterministic lifecycle2 OPTIMISTIC; FULL->surgCons identical deterministic. surgCons funded bootstrap b246: 0.7% blown, $2.25/mo mean. Funded book drives most $/mo and risk."
        }
      ],
      caveats: [
        "All in-sample, causal completed-hour verified; holdout never scored.",
        "MC noise about +-0.5% pass; bootstrap resamples days iid — understates clustering.",
        "be30b/be45b and every candidate are pending owner confirmation.",
        "surgCons/surgP3/surgical eval cells were selected on the same data — selection bias; owner sign-off required.",
        "b245-b255: surgCons drops only stable-toxic cells; regime retest found NO stable-toxic regime cells and skew gate was REJECTED (per-trade exp up but tpw collapses and firm_sim $/mo drops).",
        "Yearly check: edge persists but is thinning in 2026 (eval_surg4noSWP9 2026 PF ~1.51; funded surgical 2026 PF ~1.64 DD 554).",
        "COMBINED-STREAM-ru225-a0.30 is pending owner decision; alpha-scaling approx, selection bias, firm_sim2 optimistic.",
        "b304 eligibility + Round9 automation check: LucidDaily disqualified (funded news ban); apex_pa/tpt_pro/e8_zero/e8_signature banned but not in stack; TradeDay blocked by no-API; mff_rapid ALLOWED w/ conditions (own strategies, no HFT). Still unmodeled: >10s hold, one-open-payout serialization, FN same-day block, replacement lag. Intra-day trailing MLL now modeled (b312+); uprofit_day trail type and tradeday_qp lock level remain unverified.",
        "b309 static-floor bootstrap: tradeify_daily ~0.2% / tradeify_growth ~0.1% blown, mff_rapid ~4.8%, tradeday_qp ~66% unusable — SUPERSEDED by b314 trail-mode bootstrap (see below).",
        "b314 trail-mode bootstrap (real intra-day trailing DD, N=1000): mff_builder 100%, tradeday_qp 100%, mff_rapid 76.4%, rapid_daily 21.4%, fn_rapid_pro 17.3%, uprofit 13.7%, tradeify_daily 10.4%, tradeify_growth 1.1% — candidate not viable on 7 of 8 eligible firms.",
        "b315-320 FINAL: tradeify_growth verified (EOD-ratchet + real-time-equity mechanics) survives a=0.30-0.32 at ~1-3.6% blown / ~$950-960/mo — the only viable firm; mff_builder removed from eligible rankings (verified $100 post-payout MLL). Overnight campaign complete through b320; owner decides."
      ]
    }
  },
  market: {
    asOf: "2026-12-03",
    dataThrough: "2026-12-03 16:55 ET",
    sessionDate: "2026-12-03",
    flags: {
      onExp: true,
      atrLo: true,
      atrHi: false,
      rngCon: true,
      newsAM: false,
      newsPM: false,
      overnightRangeVsMedian: 1.069,
      atrVsMedian: 0.522,
      priorRangeVsMedian: 0.547
    }
  },
  signals: {
    asOf: "2026-12-03",
    dataThrough: "2026-12-03 16:55 ET",
    count: 2,
    primary: {
      date: "2026-12-03",
      side: "long",
      entry: 27583.75,
      stop: 27543.75,
      target: 27643.75,
      session: "RTH",
      candidate: "V17_SCRATCH8_NOFRI",
      member: "INSIDE_DAY_BREAK",
      entryBarTime: "10:55",
      riskPts: 40,
      exitRule: "8-bar scratch (v17)",
      sizing: "1 contract(s) at 1% risk on $100k: risk $800 ($40.0 pts), target ~$1200 (60.0 pts). Scale contracts to your account size."
    },
    note: "Forward paper tracking (frozen rules, no retuning). Yahoo NQ=F 5m delayed feed; bars through 2026-12-03 16:55 ET."
  },
  forward: {
    generatedAt: "2026-12-03 17:41 ET",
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
      doing: "New data landed: CFTC COT NQ/ES, MOVE, hourly ES/NQ, macro Yahoo series with manifests",
      result: "New data landed tonight: CFTC Commitment-of-Traders for NQ and ES (152 weekly rows), MOVE index, 2 years of hourly ES/NQ bars, macro Yahoo series — all in data/ with manifests, ready for future batches.",
      room: "flux"
    },
    {
      id: "vega", name: "Vega", role: "Research", state: "available", colour: "#67c7ff",
      doing: "Overnight campaign COMPLETE through b320; tradeify_growth deep-dive done; awaiting owner direction",
      result: "b311-320 sim-honesty correction FINAL: COMBINED-STREAM fails on 7 of 8 eligible firms; tradeify_growth verified survivor (~1-3.6% blown, ~$950-960/mo at a=0.30-0.32). No more batches until owner picks a direction. Simulation only.",
      room: "vega"
    },
    {
      id: "mausbot", name: "MausBot", role: "Chief", state: "working", colour: "#f2c14e",
      doing: "Coordinating the overnight push; owner adopted the three books on 2026-12-03",
      result: "I coordinate the desk. Intercom messages in this game are local, not live bot traffic.",
      room: "mausbot"
    },
    {
      id: "halo", name: "Halo", role: "Product", state: "available", colour: "#b48cff",
      doing: "Dashboard audit round for the final b320 overnight picture",
      result: "App data snapshot: version 2026-12-04.02; signals through 2026-12-03 16:55 ET; overnight.json audit for the b311-320 final correction.",
      room: "halo"
    },
    {
      id: "till", name: "Till", role: "Record", state: "available", colour: "#ff9f68",
      doing: "RECORD.md through b304 risk-desk round; b306-320 final overnight state in campaign notes, results/, MORNING_SUMMARY",
      result: "RECORD.md: campaign through b304 + b255 capstone; b306-320 final numbers are in campaign_progress.json, results/, and results/MORNING_SUMMARY_20261204.md. Hold-out sealed until ~Dec 11-12.",
      room: "till"
    },
    {
      id: "scale", name: "Risk", role: "Risk", state: "available", colour: "#ff7d8a",
      doing: "Round9 final-stack automation cross-check done; no risk-desk PASS",
      result: "RECORD.md/BATCH303/b304/Round9: Tradeify $1,250 cap + scaling, FN Rapid tiers, Apex 5-day gap, Lucid $8k flag modeled; mff_rapid ALLOWED w/ conditions; LucidDaily disqualified, apex/tpt/e8 banned not in stack, TradeDay no-API; still optimistic — no PASS.",
      room: "scale"
    },
    {
      id: "pocket", name: "Pocket", role: "Mobile", state: "available", colour: "#b6e26b",
      doing: "App data version 2026-12-04.02; overnight.json audit for b255-final state",
      result: "App data snapshot 2026-12-04.02: signals.json has 2 setups for 2026-12-03; market.json through 16:55 ET; overnight.json audited for b255-final stack.",
      room: "pocket"
    },
    {
      id: "pixel", name: "Pixel", role: "Game", state: "available", colour: "#ff9de2",
      doing: "First-person Miami penthouse in floor_game/ — card polish: Wave shortcut + typed wave replies, live doing text, crew board refresh",
      result: "Card polish pass: every bot card has Wave; typing 'wave' also animates the right arm and bubble for about two seconds. Earlier fixes: actor/suite/intercom doing prefers floor/status.js live task; crew board refetches bot_status.json every 60s over http(s). Local game features, not live bot connections.",
      room: "pixel"
    },
    {
      id: "yard", name: "Floor", role: "Floor", state: "available", colour: "#7ef0c0",
      doing: "Floor status.js auto snapshot feeding the penthouse crew pulse",
      result: "floor/status.js is auto-generated by refresh_status.py; the game reads it for crew states and snapshot time.",
      room: "yard"
    }
  ]
};
