window.RUNG_GAME_DATA = {
  snapshots: {
    floor: "2026-12-04 00:54 Eastern",
    record: "2026-12-04 ~01:00 ET",
    app: "2026-12-03.48",
    sources: "rung/floor/status.js, rung/RECORD.md, rung/results/, rung/app/data/"
  },
  company: {
    banner: "Research only — not paper-ready, not live, no money traded.",
    status: "CAMPAIGN RUNNING past batch 224 toward 250 — NOT PAPER-READY. Books adopted 2026-12-03: own = v20, eval = EVAL-DS-ru175, payout = PAYOUT-DS-nobd-ru200. Pending: overnight stack plus COMBINED-STREAM-ru225-a0.30.",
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
      note: "97.8% simulated LucidPro 50K pass • ~4.6 weeks median • 2.2% breach • $175 risk/trade",
      pass: "97.8%",
      medianWeeks: "~4.6",
      riskUsd: "$175",
      attempts: "~1.02",
      expectancy: "+14.26 pts/trade (causal)",
      pf: "1.81"
    },
    payoutBook: {
      name: "PAYOUT-DS-nobd-ru200",
      tradesPerWeek: "3.50",
      winRate: "—",
      avgPts: 11.99,
      profitFactor: "1.66",
      pass40: "100% p40=p50 (8-10 cycles)",
      pass50: "100% p40=p50 (8-10 cycles)",
      note: "Causal ds: cyc_min $2,000 and monskip mandatory; best-cycle margin ~$39; PF 1.66/DD 503 thinner than headline. Simulation only."
    },
    campaign: {
      id: "250",
      status: "RUNNING",
      date: "2026-12-04",
      result: "past batch 224; adopted books wired; hold-out sealed until ~Dec 11-12",
      report: "results/OVERNIGHT_20261203.md"
    },
    latestBatch: {
      id: "224",
      date: "2026-12-04",
      result: "eval225 be45b surgical drops: surg3+noTue 99.2% pass/0.8% breach/3.4wk; surg4 98.2%/3.6wk",
      report: "results/BATCH224_20261204.md"
    },
    overnight: {
      asOf: "2026-12-04",
      batches: "156-224 (results through BATCH224, still running toward 250)",
      statusLabel: "IN-SAMPLE · PENDING OWNER DECISION — not adopted, not proven live",
      summary: "Overnight research run through batch 224. Every candidate below is a simulation on the design window, re-checked on split tests. The untouched holdout stays sealed until about Dec 11-12.",
      funnel: {
        label: "Funnel estimate — deterministic path is OPTIMISTIC; bootstrap is the honest range",
        value: "~$1,136/mo mean · 2.2% blown (FULL->FULL) vs ~$1,006/mo · 0% (NOV17->NOV17)",
        detail: "FULL->FULL $1,136/mo @2.2% blown vs NOV17->NOV17 $1,006/mo @0.0%; deterministic ceiling $1,164/mo, first pass ~12.4 wk; gated-firm variant about $609/mo."
      },
      stack: [
        {
          phase: "1 · Eval — get funded",
          book: "ECFG ru225 be45b (best: minus SWP9_RNGCON_P40_R175)",
          stats: "96.8% pass · ~4.0 wk median · 3.69 trades/wk · best variant 97.9%/4.4wk robust 9/9",
          note: "Fastest legal eval found. Safety-max variant (minus V17+SWP9): 99.3% pass / 5.2 wk."
        },
        {
          phase: "2 · Funded — daily-payout firms (Tradeify etc)",
          book: "ECFG ru225 (Monday-skip off) + be45b — NOV17 variant strictly better on risk",
          stats: "4.74 trades/wk · 2.10 payouts/mo on Tradeify (~$25.2k/yr) · 1.50/mo Lucid · 0 blown in sim",
          note: "NOV17 (drops V17_SCRATCH8_NOFRI): ~2.28 payouts/mo, blown 0.5% vs 2.9% of bootstrap resamples — less payout risk, slightly slower payout cycles."
        },
        {
          phase: "3 · Funded — consistency-gated firms",
          book: "PAYOUT-DS ru200 + be30b (alt: ru175 + be30b)",
          stats: "Best-day consistency p40=p50=100% in all 9 split tests · 1.41 payouts/mo Tradeify",
          note: "The fallback if a daily-payout firm is not used. Alt ru175 keeps the same payout rate with better expectancy/PF."
        },
        {
          phase: "Own-capital book",
          book: "v21 candidate = v20 members minus NR8_VOLDN_DAY_P40 + be45b",
          stats: "+33.51 pts/trade · PF 3.84 · DD 146 pts · 1.49 trades/wk",
          note: "Robust 9/9. Caveat: the dropped member was picked on the same data (selection bias). Alt v20+be45b: +31.27 PF 3.58 DD 187."
        },
        {
          phase: "Full funnel (eval → funded)",
          book: "eval ru225 be45b → funded ru225 be45b",
          stats: "~$1,164/mo net · first pass ~12.4 wk (deterministic single path — optimistic)",
          note: "Day-resample bootstrap: the funded book drives both risk and most of $/mo; NOV17 funded = 0.0% blown vs FULL 2.2%."
        },
        {
          phase: "6 · Combined stream (pending owner)",
          book: "COMBINED-STREAM-ru225-a0.30 = funded ru225 be45b nomon + 30% own v21 be45b day pnl",
          stats: "deterministic 0 blown all 6 daily firms · ~$1811/mo net (vs $1129 funded-only) · lifecycle2 funnel $1880/mo",
          note: "ds-robust 5/5, slip-robust 0 blown <=+1pt; alpha-scaling approx, own-book selection bias, firm_sim2 optimistic, automation/margin unverified."
        }
      ],
      caveats: [
        "All in-sample, causal completed-hour verified; holdout never scored.",
        "MC noise about +-0.5% pass; bootstrap understates clustering.",
        "be30b/be45b and every candidate are pending owner confirmation.",
        "COMBINED-STREAM-ru225-a0.30 is pending owner decision; alpha-scaling approx, selection bias, firm_sim2 optimistic."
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
      id: "vega", name: "Vega", role: "Research", state: "working", colour: "#67c7ff",
      doing: "Campaign running past batch 224 toward 250; adopted books wired; COMBINED-STREAM-ru225-a0.30 pending owner decision",
      result: "RECORD/OVERNIGHT through batch 224: adopted own v20 / EVAL-DS-ru175 / PAYOUT-DS-nobd-ru200 on causal ds; pending eval225 surgical 99.2%/3.4wk and COMBINED-STREAM-ru225-a0.30 ~$1811/mo deterministic 0 blown. Simulation only.",
      room: "vega"
    },
    {
      id: "mausbot", name: "MausBot", role: "Chief", state: "working", colour: "#f2c14e",
      doing: "Coordinating the overnight push; owner adopted the three books on 2026-12-03",
      result: "I coordinate the desk. Intercom messages in this game are local, not live bot traffic.",
      room: "mausbot"
    },
    {
      id: "halo", name: "Halo", role: "Product", state: "working", colour: "#b48cff",
      doing: "App data version 2026-12-03.48; overnight.json refreshed through batch 216",
      result: "App data snapshot: version 2026-12-03.48; signals through 2026-12-03 16:55 ET; overnight.json asOf 2026-12-04 batches 156-216; results/OVERNIGHT_20261203.md through batch 224.",
      room: "halo"
    },
    {
      id: "till", name: "Till", role: "Record", state: "available", colour: "#ff9f68",
      doing: "RECORD.md / OVERNIGHT_20261203.md through batch 224; hold-out sealed until ~Dec 11-12",
      result: "RECORD.md: campaign running past batch 224; adopted books causal; COMBINED-STREAM-ru225-a0.30 and eval225 surgical candidates pending owner; hold-out sealed.",
      room: "till"
    },
    {
      id: "scale", name: "Scale", role: "Risk", state: "available", colour: "#ff7d8a",
      doing: "No risk-desk PASS; TPT/E8/Apex ban automation; TradeDay Quick Pay blocks Tradovate API",
      result: "RECORD.md: automation constraint verified; payout cadence ~1.3-1.5/mo per account on daily plans; no PASS.",
      room: "scale"
    },
    {
      id: "pocket", name: "Pocket", role: "Mobile", state: "available", colour: "#b6e26b",
      doing: "App data version 2026-12-03.48; signals.json has 2 setups for 2026-12-03",
      result: "App data snapshot 2026-12-03: signals.json has 2 setups for 2026-12-03; market.json through 16:55 ET; overnight.json through batch 216.",
      room: "pocket"
    },
    {
      id: "pixel", name: "Pixel", role: "Game", state: "available", colour: "#ff9de2",
      doing: "First-person Miami penthouse in floor_game/ — refreshed 2026-12-04 with auto crew pulse + batch 224 wire",
      result: "This is the local game build. Movement, rooms, dashboard data, and bot replies here are game features, not live bot connections.",
      room: "pixel"
    },
    {
      id: "yard", name: "Yard", role: "Floor", state: "working", colour: "#7ef0c0",
      doing: "Floor room and this status file (2026-12-02 17:56)",
      result: "Floor status file updated 17:56 on Dec 2; it is a snapshot, not live.",
      room: "yard"
    }
  ]
};
