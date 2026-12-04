window.RUNG_GAME_DATA = {
  snapshots: {
    floor: "2026-12-04 00:54 Eastern",
    record: "2026-12-04 ~01:05 ET",
    app: "2026-12-04.02",
    sources: "rung/floor/status.js, rung/RECORD.md, rung/results/, rung/app/data/"
  },
  company: {
    banner: "Research only — not paper-ready, not live, no money traded.",
    status: "CAMPAIGN RUNNING past batch 303 — NOT PAPER-READY. Books adopted 2026-12-03: own = v20, eval = EVAL-DS-ru175, payout = PAYOUT-DS-nobd-ru200. Pending: overnight stack plus COMBINED-STREAM-ru225-a0.30 hardened firm_sim2.",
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
      result: "past batch 303; adopted books wired; hold-out sealed until ~Dec 11-12",
      report: "results/OVERNIGHT_20261203.md"
    },
    latestBatch: {
      id: "303",
      date: "2026-12-04",
      result: "firm_sim2 hardened: combined a0.30 0 blown all 15 firms; Tradeify daily ~$1,403/mo",
      report: "results/BATCH303_20261204.md"
    },
    overnight: {
      asOf: "2026-12-04",
      batches: "156-303 (latest batch 303)",
      statusLabel: "IN-SAMPLE · PENDING OWNER DECISION — not adopted, not proven live",
      summary: "Overnight research run through batch 303. Every candidate below is a simulation on the design window through Oct 2026, re-checked on split tests. The untouched holdout stays sealed until about Dec 11-12.",
      funnel: {
        label: "Funnel estimate — deterministic path is OPTIMISTIC; bootstrap is the honest range",
        value: "~$1,880/mo lifecycle2 approx (combined-stream pending) · ~$1,136/mo funded-only mean",
        detail: "Funded-only bootstrap: FULL->FULL $1,136/mo @2.2% blown vs NOV17->NOV17 $1,006/mo @0.0%. Combined-stream a0.30: ~$1,811/mo deterministic, lifecycle2 ~$1,880/mo, 0 blown in firm_sim2; b303 hardened payout caps still 0 blown but Tradeify daily ~$1,403 vs $824 funded-only. Still optimistic."
      },
      riskFootnote: "Aggressive alpha=1.0: ~$3,490/mo mean but ~33% blowup per ~2yr window; stacking N accounts multiplies payouts and blowup exposure — not risk-free.",
      stack: [
        {
          phase: "1 · Eval — get funded",
          book: "ECFG ru225 + be45b minus Tuesday (weekday book); surgical cell-drop variants pending",
          stats: "noTue 98.5% pass / 3.6 wk / ds-robust 9/9; surg4-noSWP9 99.1% / 4.0 wk / tpw 2.70; safety-max 99.7% / 4.6 wk",
          note: "b218-226 eval frontier: weekday ablation plus surgical member/weekday drops. Balanced pick noTue 2.55 tpw; surgical candidates selected on same data — pending owner sign-off."
        },
        {
          phase: "2 · Funded — daily-payout firms (Tradeify etc)",
          book: "ECFG ru225 (Monday-skip off) + be45b — FULL or NOV17",
          stats: "FULL 4.74 trades/wk · 2.10 payouts/mo · b303 hardened Tradeify daily $824/mo funded-only · NOV17 ~2.28/mo · 0.5% blown",
          note: "NOV17 is strictly better on risk; FULL wins deterministic funnel by finishing cycles faster. b303 added Tradeify $1,250 cap + contract scaling — funded-only Tradeify daily dropped from ~$1,129 to $824/mo."
        },
        {
          phase: "3 · Funded — consistency-gated firms",
          book: "PAYOUT-DS ru200 + be30b (alt ru175 + be30b)",
          stats: "Best-day consistency p40=p50=100% in all split tests · 1.41 payouts/mo Tradeify",
          note: "Fallback if a daily-payout firm is not used. b301: same combined-stream overlay also helps gated firms, 0 blown — tradeify_growth $529->$1,159/mo, mff_builder $595->$1,181/mo at a=0.30."
        },
        {
          phase: "Own-capital book",
          book: "v21 candidate = v20 members minus NR8_VOLDN_DAY_P40 + be45b",
          stats: "+33.51 pts/trade · PF 3.84 · DD 146 pts · 1.49 trades/wk",
          note: "Robust 9/9; improving every year in the breakdown. Caveat: dropped member picked on same data — selection-bias risk."
        },
        {
          phase: "Full funnel (eval → funded)",
          book: "eval surg4-noSWP9/noTue frontier → funded ru225 be45b",
          stats: "~$1,164/mo deterministic funded-only · lifecycle2 approx ~$1,880/mo with combined pending · first pass ~12.4 wk",
          note: "b227 lifecycle2: surg4noSWP9->FULL $1,163.52/mo, 0 blown, 14 cycles, firstPass 12.4 wk. Funded book drives most $/mo and risk."
        },
        {
          phase: "6 · Combined stream (pending owner)",
          book: "COMBINED-STREAM-ru225-a0.30 = funded ru225 be45b nomon + 30% own v21 be45b day pnl",
          stats: "b303 firm_sim2 hardened: 0 blown all 15 firms · LucidDaily/MFF ~$1,811/mo · Tradeify daily ~$1,403 vs $824 funded-only · FN Rapid capped ~$150-190/mo",
          note: "ds-robust 5/5, slip-robust 0 blown <=+1pt; alpha-scaling approx, own-book selection bias, automation/margin unverified, static floor/instant replacement still optimistic."
        }
      ],
      caveats: [
        "All in-sample, causal completed-hour verified; holdout never scored.",
        "MC noise about +-0.5% pass; bootstrap understates clustering.",
        "be30b/be45b and every candidate are pending owner confirmation.",
        "COMBINED-STREAM-ru225-a0.30 is pending owner decision; alpha-scaling approx, selection bias, firm_sim2 optimistic.",
        "b303 modeled Tradeify $1,250 cap + scaling, FN Rapid $1k->$1.25k tiers, Apex 5-day gap, Lucid $8k review flag; still unmodeled: >10s hold, one-open-payout serialization, FN same-day block, automation bans, trailing MLL, replacement lag."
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
      doing: "Campaign running past batch 303; overnight.json through 303; COMBINED-STREAM-ru225-a0.30 hardened firm_sim2 pending owner decision",
      result: "RECORD/OVERNIGHT through batch 303: adopted own v20 / EVAL-DS-ru175 / PAYOUT-DS-nobd-ru200 on causal ds; pending eval surgical/noTue frontier and COMBINED-STREAM-ru225-a0.30 ~$1,811/mo deterministic 0 blown, b303 hardened still 0 blown all 15 firms. Simulation only.",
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
      doing: "App data version 2026-12-04.02; overnight.json refreshed through batch 303",
      result: "App data snapshot: version 2026-12-04.02; signals through 2026-12-03 16:55 ET; overnight.json asOf 2026-12-04 batches 156-303; results through BATCH303.",
      room: "halo"
    },
    {
      id: "till", name: "Till", role: "Record", state: "available", colour: "#ff9f68",
      doing: "RECORD.md / OVERNIGHT_20261203.md through batch 303; hold-out sealed until ~Dec 11-12",
      result: "RECORD.md: campaign running past batch 303; adopted books causal; COMBINED-STREAM-ru225-a0.30 and eval surgical/noTue candidates pending owner; hold-out sealed.",
      room: "till"
    },
    {
      id: "scale", name: "Scale", role: "Risk", state: "available", colour: "#ff7d8a",
      doing: "b303 firm_sim2 hardened payout constraints checked; no risk-desk PASS; automation rules still unverified",
      result: "RECORD.md/BATCH303: Tradeify $1,250 cap + scaling, FN Rapid tiers, Apex 5-day gap, Lucid $8k flag modeled; combined-stream still 0 blown but still optimistic — no PASS.",
      room: "scale"
    },
    {
      id: "pocket", name: "Pocket", role: "Mobile", state: "available", colour: "#b6e26b",
      doing: "App data version 2026-12-04.02; signals.json has 2 setups for 2026-12-03",
      result: "App data snapshot 2026-12-04.02: signals.json has 2 setups for 2026-12-03; market.json through 16:55 ET; overnight.json through batch 303.",
      room: "pocket"
    },
    {
      id: "pixel", name: "Pixel", role: "Game", state: "available", colour: "#ff9de2",
      doing: "First-person Miami penthouse in floor_game/ — refreshed 2026-12-04 with auto crew pulse + batch 303 research wire",
      result: "This is the local game build. Movement, rooms, dashboard data, and bot replies here are game features, not live bot connections.",
      room: "pixel"
    },
    {
      id: "yard", name: "Yard", role: "Floor", state: "available", colour: "#7ef0c0",
      doing: "Floor status.js auto snapshot feeding the penthouse crew pulse",
      result: "floor/status.js is auto-generated by refresh_status.py; the game reads it for crew states and snapshot time.",
      room: "yard"
    }
  ]
};
