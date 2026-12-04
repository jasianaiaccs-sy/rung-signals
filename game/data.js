window.RUNG_GAME_DATA = {
  snapshots: {
    floor: "2026-12-04 01:33 Eastern",
    record: "2026-12-04 ~02:50 ET",
    app: "2026-12-04.02",
    sources: "rung/floor/status.js, rung/RECORD.md, rung/results/, rung/app/data/"
  },
  company: {
    banner: "Research only — not paper-ready, not live, no money traded.",
    status: "OVERNIGHT CAMPAIGN through b310 — NOT PAPER-READY. Adopted books baseline PASS: own = v20, eval = EVAL-DS-ru175, payout = PAYOUT-DS-nobd-ru200. Pending owner: COMBINED-STREAM-ru225-a0.30 candidate; corrected-spec bootstrap tails govern adoption.",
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
      id: "310",
      date: "2026-12-04",
      result: "corrected-spec payout audit thru b308; b309 iid bootstrap tails (tradeify ~0.1-0.2% blown, mff_rapid ~4.8%, tradeday_qp ~66% unusable); b310 firm-specific alpha boundary: a=0.34 blows all eligible firms except tradeify_daily/growth",
      report: "results/BATCH310_20261204.md"
    },
    overnight: {
      asOf: "2026-12-04",
      batches: "156-310 surgical/capstone through BATCH255 + firm-spec audit b303-310",
      statusLabel: "IN-SAMPLE · PENDING OWNER DECISION — not adopted, not proven live",
      summary: "Overnight research run through capstone batch 250, regime-gate/retest batches 251-255, and the firm payout-spec audit b303-310. Every candidate below is a simulation on the design window through Oct 2026, re-checked on split tests. The untouched holdout stays sealed until about Dec 11-12.",
      funnel: {
        label: "Funnel estimate — deterministic path is OPTIMISTIC; bootstrap is the honest range",
        value: "surg4noSWP9->surgCons ~$1,294/mo deterministic · surgCons bootstrap ~$2.25/mo mean @0.7% blown · combined a0.30 ~$1,811/mo mff_rapid top eligible",
        detail: "Best deterministic funnel b250: eval surg4-noSWP9 -> funded surgCons $1,293.88/mo, 15 cycles med 4.9wk, firstPass 11.1wk, 0 blown. surgCons funded bootstrap b246: tradeify 0.7% blown, $2.25/mo mean; lucid 0.7%/$1.61. Regime retest b251-255 found no stable-toxic gates; skew gate rejected. b306 corrected eligible-firm ranking puts mff_rapid first (~$1,811/mo); b309 corrected-spec bootstrap tails govern adoption; b310 alpha boundary is firm-specific. Combined-stream a0.30 remains pending owner."
      },
      riskFootnote: "Aggressive alpha=1.0: ~$3,490/mo mean but ~33% blowup per ~2yr window; stacking N accounts multiplies payouts and blowup exposure — not risk-free.",
      stack: [
        {
          phase: "★ Combined stream (pending owner)",
          book: "COMBINED-STREAM-ru225-a0.30 = funded ru225 be45b nomon + 30% own v21 be45b day pnl",
          stats: "b306 corrected ranking: mff_rapid ~$1,811 > mff_builder ~$1,464 > tradeify_daily ~$1,403 > tradeday_qp ~$1,089 > tradeify_growth ~$910 > uprofit ~$287 > fn_rapid_pro ~$186 > rapid_daily ~$150 · b309 tails: tradeify ~0.1-0.2% blown, mff_rapid ~4.8%, tradeday_qp ~66% unusable · LucidDaily disqualified, apex/tpt/e8 automation-banned",
          note: "ds-robust 5/5, slip-robust 0 blown <=+1pt; alpha-scaling approx, own-book selection bias. b310: a=0.34 blows all eligible firms except tradeify_daily/growth — alpha boundary is firm-specific; tails still govern adoption."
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
        "b304 eligibility + Round9 automation check: LucidDaily disqualified (funded news ban); apex_pa/tpt_pro/e8_zero/e8_signature banned but not in stack; TradeDay blocked by no-API; mff_rapid ALLOWED w/ conditions (own strategies, no HFT). Still unmodeled: >10s hold, one-open-payout serialization, FN same-day block, trailing MLL, replacement lag.",
        "b309 corrected-spec bootstrap: tradeify_daily ~0.2% / tradeify_growth ~0.1% blown, mff_rapid ~4.8%, tradeday_qp ~66% unusable — tails govern adoption, not the deterministic ranking.",
        "b310: alpha boundary is firm-specific — a=0.34 blows every eligible firm except tradeify_daily and tradeify_growth; a=0.32 stays deterministic 0-blown on all."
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
      doing: "Campaign through b310; firm-specific alpha boundary mapped; residual payout-spec checks next",
      result: "b306-308 corrected firm payout specs; b309 bootstrap tails govern adoption (tradeday_qp ~66% unusable); b310: a=0.34 blows all eligible firms except tradeify_daily/growth. Simulation only.",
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
      doing: "Dashboard audit round for the newest verified state (b306 ranking, b309 tails, b310 boundary)",
      result: "App data snapshot: version 2026-12-04.02; signals through 2026-12-03 16:55 ET; overnight.json audit in progress for the b306-b310 corrected state.",
      room: "halo"
    },
    {
      id: "till", name: "Till", role: "Record", state: "available", colour: "#ff9f68",
      doing: "RECORD.md through b304 risk-desk round; b306-310 live in campaign notes and results/",
      result: "RECORD.md: campaign through b304 + b255 capstone; b306-310 firm-spec audit and alpha boundary are in campaign_progress.json and results/. Hold-out sealed until ~Dec 11-12.",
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
      doing: "First-person Miami penthouse in floor_game/ — round-12 watchdog refreshed the crew board to b310",
      result: "This is the local game build. Movement, rooms, dashboard data, and bot replies here are game features, not live bot connections.",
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
