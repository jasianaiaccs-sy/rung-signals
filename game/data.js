window.RUNG_GAME_DATA = {
  snapshots: {
    floor: "2026-12-02 17:56 Eastern",
    record: "2026-12-03",
    sources: "rung/floor/status.js, rung/RECORD.md, rung/results/"
  },
  company: {
    banner: "Research only — not paper-ready, not live, no money traded.",
    ownBook: {
      name: "v16",
      trades: 241,
      tradesPerWeek: 2.1,
      winRate: 63.1,
      avgPts: 27.29,
      profitFactor: 2.98,
      maxDrawdownPts: 186,
      mnqPnl: 166877,
      nqPnl: 123491,
      simProfitFactor: 3.05,
      simMaxDrawdownUsd: 4458,
      losingWeeks: "28/92 (30%)"
    },
    evalBook: {
      name: "v8mon",
      note: "v8mon_lb400@$300: 4.1 trades/wk, about 53% wins, +13.74 pts, PF 1.74; v8mon_lb600@$500: 4.0/wk, +13.86 pts, PF 1.75"
    },
    payoutBook: {
      name: "v8pay_dc550c5@$300",
      tradesPerWeek: 3.7,
      winRate: 50.0,
      avgPts: 9.79,
      profitFactor: 1.49,
      pass40: "8/11 cycles",
      pass50: "9/11 cycles"
    },
    latestBatch: {
      id: "77",
      date: "2026-12-03",
      result: "cool1 growth round 2: no adoption; v16 stands",
      report: "results/BATCH77_20261203.md"
    }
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
      doing: "v22 slot-union run 17:48 passed its forward bar (pre n=44, +21.59 pts, PF 2.48); now fixing the RULES_v22 filename collision and starting independent strategies (v23)",
      result: "Latest recorded batch 77 (2026-12-03): cool1 growth round 2 — no adoption; v16 stands. v16 scored OOS +27.29 pts, PF 2.98, DD 186.",
      room: "vega"
    },
    {
      id: "mausbot", name: "MausBot", role: "Chief", state: "working", colour: "#f2c14e",
      doing: "Coordinating the Rung desk; sent this floor status refresh at 17:51",
      result: "I coordinate the desk. Intercom messages in this game are local, not live bot traffic.",
      room: "mausbot"
    },
    {
      id: "halo", name: "Halo", role: "Product", state: "working", colour: "#b48cff",
      doing: "Assigned the dashboard v22 update; dashboard/ still shows the v3 battery from Dec 1",
      result: "Floor snapshot: dashboard v22 update is assigned; dashboard still shows the v3 battery from Dec 1.",
      room: "halo"
    },
    {
      id: "till", name: "Till", role: "Record", state: "available", colour: "#ff9f68",
      doing: "RECORD.md 17:51: v22 slot-union result and the RULES_v22 filename fix logged",
      result: "RECORD.md top section dated 2026-12-03: campaign complete; v16 own book has 241 trades, +27.29 pts, PF 2.98.",
      room: "till"
    },
    {
      id: "scale", name: "Scale", role: "Risk", state: "available", colour: "#ff7d8a",
      doing: "Lucid eval Monte Carlo done 17:41: no size is ready; OOS paths are not better than coin-flip (results/LUCID_MONTE_CARLO_2026-12-02.md)",
      result: "Lucid eval Monte Carlo done 17:41: no size is ready; OOS paths are not better than coin-flip.",
      room: "scale"
    },
    {
      id: "pocket", name: "Pocket", role: "Mobile", state: "available", colour: "#b6e26b",
      doing: "Phone app shell in app/ last updated 14:40 today",
      result: "Phone app shell in app/ last updated 14:40 on Dec 2, per the floor snapshot.",
      room: "pocket"
    },
    {
      id: "pixel", name: "Pixel", role: "Game", state: "available", colour: "#ff9de2",
      doing: "First-person office in floor_game/ — upgraded 2026-12-03 with rooms, smooth movement, bot interaction, and intercom",
      result: "This is the local game build. Movement, rooms, and bot replies here are game features, not live bot connections.",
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
