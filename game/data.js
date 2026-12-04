window.RUNG_GAME_DATA = {
  snapshots: {
    floor: "2026-12-02 17:56 Eastern",
    record: "2026-12-03",
    app: "2026-12-03 17:41 ET",
    sources: "rung/floor/status.js, rung/RECORD.md, rung/results/, rung/app/data/"
  },
  company: {
    banner: "Research only — not paper-ready, not live, no money traded.",
    status: "CAMPAIGN COMPLETE at batch 150 — NOT PAPER-READY. Books adopted 2026-12-03: own = v20, eval = EVAL-DS-ru175, payout = PAYOUT-DS-ru200.",
    ownBook: {
      name: "v20",
      trades: "229",
      tradesPerWeek: "2.0",
      winRate: "65.1",
      avgPts: 30.24,
      profitFactor: "3.47 scored / 3.36 sim",
      maxDrawdownPts: "188",
      maxDrawdownUsd: "$4,458",
      mnqPnl: "+$171.4k",
      nqPnl: "+$124.8k",
      simProfitFactor: "3.36",
      simMaxDrawdownUsd: "$4,458",
      losingWeeks: "29% of weeks negative",
      caveat: "Simulated only — not proven; no risk-desk pass."
    },
    priorBook: {
      name: "v16",
      trades: "241",
      tradesPerWeek: "2.1",
      winRate: "63.1",
      avgPts: 27.29,
      profitFactor: "2.98 scored / 3.05 sim",
      maxDrawdownPts: "186",
      maxDrawdownUsd: "$4,458",
      mnqPnl: "+$166.9k",
      nqPnl: "+$123.5k",
      note: "Prior champion kept for comparison; v20 was adopted."
    },
    evalBook: {
      name: "EVAL-DS-ru175",
      note: "98.9% simulated LucidPro 50K pass • ~4.0 weeks median • 1.1% breach • $175 risk/trade",
      pass: "98.9%",
      medianWeeks: "~4.0",
      riskUsd: "$175"
    },
    payoutBook: {
      name: "PAYOUT-DS-ru200",
      tradesPerWeek: "3.43",
      winRate: "—",
      avgPts: 15.76,
      profitFactor: "1.92",
      pass40: "100% (10 sim cycles)",
      pass50: "100% (10 sim cycles)",
      note: "Thin margin (+$39 best cycle); cyc_min $2,000 and monskip are mandatory. Simulation only."
    },
    campaign: {
      id: "150",
      date: "2026-12-03",
      result: "campaign complete; owner adopted v20, EVAL-DS-ru175 and PAYOUT-DS-ru200",
      report: "results/CAMPAIGN_FINAL_FULL_2026-12-03.md"
    },
    latestBatch: {
      id: "156",
      date: "2026-12-03",
      result: "BE stops on adopted books: be30b keeps own_v20 PF 3.58/DD 166 and payout p40/p50 100",
      report: "results/BATCH156_20261203.md"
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
      doing: "No new output today; last note 10:21 on Dec 1: NQ free-data audit and next-test feasibility",
      result: "No new output today; last note Dec 1 10:21: NQ free-data audit and next-test feasibility.",
      room: "flux"
    },
    {
      id: "vega", name: "Vega", role: "Research", state: "working", colour: "#67c7ff",
      doing: "Campaign complete at batch 150; v20 adopted as own book and forward paper tracking continues on frozen rules",
      result: "CAMPAIGN FINAL FULL 2026-12-03: own v20 +30.24 pts, PF 3.47 scored / 3.36 sim, DD 188; eval EVAL-DS-ru175 98.9% simulated pass; payout PAYOUT-DS-ru200 p40/p50 100% in 10 sim cycles. Simulated only — not proven.",
      room: "vega"
    },
    {
      id: "mausbot", name: "MausBot", role: "Chief", state: "working", colour: "#f2c14e",
      doing: "Coordinating the Rung desk; owner adopted the new books on 2026-12-03",
      result: "I coordinate the desk. Intercom messages in this game are local, not live bot traffic.",
      room: "mausbot"
    },
    {
      id: "halo", name: "Halo", role: "Product", state: "working", colour: "#b48cff",
      doing: "Dashboard/app data is stamped 2026-12-03; version.json is 2026-12-03.39",
      result: "App data snapshot 2026-12-03: signals through 16:55 ET, market flags recorded, forward log generated 17:41 ET.",
      room: "halo"
    },
    {
      id: "till", name: "Till", role: "Record", state: "available", colour: "#ff9f68",
      doing: "CAMPAIGN FINAL FULL and BATCH156 are in results/; RECORD.md carries the adopted-book status",
      result: "RECORD.md / results/CAMPAIGN_FINAL_FULL_2026-12-03.md: campaign complete at batch 150; books adopted 2026-12-03; hold-out still sealed.",
      room: "till"
    },
    {
      id: "scale", name: "Scale", role: "Risk", state: "available", colour: "#ff7d8a",
      doing: "Risk desk has signed no PASS; eval and payout numbers remain simulated Monte Carlo/cycle results",
      result: "No risk-desk PASS yet. EVAL-DS-ru175 is 98.9% simulated pass; PAYOUT-DS-ru200 is 100% simulated consistency pass with a thin +$39 margin.",
      room: "scale"
    },
    {
      id: "pocket", name: "Pocket", role: "Mobile", state: "available", colour: "#b6e26b",
      doing: "Phone app shell in app/; app data version 2026-12-03.39",
      result: "App data snapshot 2026-12-03: signals.json has 2 setups for 2026-12-03 and market.json is stamped through 16:55 ET.",
      room: "pocket"
    },
    {
      id: "pixel", name: "Pixel", role: "Game", state: "available", colour: "#ff9de2",
      doing: "First-person Miami penthouse in floor_game/ — local game build with recorded Rung snapshots",
      result: "This is the local game build. Movement, rooms, dashboard data, and bot replies here are game features, not live bot connections.",
      room: "pixel"
    },
    {
      id: "yard", name: "Yard", role: "Floor", state: "working", colour: "#7ef0c0",
      doing: "Floor room and this status file (17:56)",
      result: "Floor status file updated 17:56 on Dec 2; it is a snapshot, not live.",
      room: "yard"
    }
  ]
};
