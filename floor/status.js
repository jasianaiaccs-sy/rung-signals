/* Rung floor - who is on the floor and what they were doing when this was checked.
 *
 * Edit this file by hand, save, then reload index.html.
 * The floor reads it on load; nothing else is required and there is no server.
 *
 * This is a SNAPSHOT, not a live feed. "updated" says when it was last checked.
 * The page does not poll anything and no bot writes here: a status changes only
 * when someone edits this file. Keep every "doing" line tied to something you
 * can point at (a file, a run log, a handoff) or to the bot's standing role.
 * Do not write invented activity, and do not turn a backtest result into live P&L.
 *
 * state: "working"   = busy at the desk (typing, screen lit, green ring)
 *        "available" = free, idling at the desk (blue ring)
 *        "waiting"   = blocked on someone else (amber ring)
 *        "offline"   = not here (grey ring, dim)
 *        If activity is unknown, use "available"; do not guess "working".
 *
 * seat: [x, z] in metres for THIS floor's layout only. Desks face the front of
 *       the room (towards the viewer); add "facing": radians to turn one.
 *       Another scene (for example floor_game) should use its own room
 *       coordinates, not these.
 *
 * Roster order is the front row left to right, then the back row.
 */

window.FLOOR_STATUS = {
  updated: "2026-12-02 17:56 Eastern",
  snapshot: true,
  room: "Rung",

  bots: [
    {
      id: "flux",
      name: "Flux",
      role: "Market Data",
      state: "available",
      doing: "No new output today; last note 10:21 on Dec 1: NQ free-data audit and next-test feasibility",
      colour: "#4fd6e0",
      seat: [-8.8, 11.5]
    },
    {
      id: "vega",
      name: "Vega",
      role: "Research",
      state: "working",
      doing: "v22 slot-union run 17:48 passed its forward bar (pre n=44, +21.59 pts, PF 2.48); now fixing the RULES_v22 filename collision and starting independent strategies (v23)",
      colour: "#67c7ff",
      seat: [-4.4, 11.5]
    },
    {
      id: "mausbot",
      name: "MausBot",
      role: "Chief",
      state: "working",
      doing: "Coordinating the Rung desk; sent this floor status refresh at 17:51",
      colour: "#f2c14e",
      seat: [0, 11.5]
    },
    {
      id: "halo",
      name: "Halo",
      role: "Product",
      state: "working",
      doing: "Assigned the dashboard v22 update; dashboard/ still shows the v3 battery from Dec 1",
      colour: "#b48cff",
      seat: [4.4, 11.5]
    },
    {
      id: "till",
      name: "Till",
      role: "Record",
      state: "available",
      doing: "RECORD.md 17:51: v22 slot-union result and the RULES_v22 filename fix logged",
      colour: "#ff9f68",
      seat: [8.8, 11.5]
    },
    {
      id: "scale",
      name: "Scale",
      role: "Risk",
      state: "available",
      doing: "Lucid eval Monte Carlo done 17:41: no size is ready; OOS paths are not better than coin-flip (results/LUCID_MONTE_CARLO_2026-12-02.md)",
      colour: "#ff7d8a",
      seat: [-6.6, 5.8]
    },
    {
      id: "pocket",
      name: "Pocket",
      role: "Mobile",
      state: "available",
      doing: "Phone app shell in app/ last updated 14:40 today",
      colour: "#b6e26b",
      seat: [-2.2, 5.8]
    },
    {
      id: "pixel",
      name: "Pixel",
      role: "Game",
      state: "available",
      doing: "First-person office in floor_game/ (last edit 11:30 on Dec 1)",
      colour: "#ff9de2",
      seat: [2.2, 5.8]
    },
    {
      id: "yard",
      name: "Yard",
      role: "Floor",
      state: "working",
      doing: "Floor room and this status file (17:56)",
      colour: "#7ef0c0",
      seat: [6.6, 5.8]
    }
  ],

  note: "Snapshot, not live. Checked 17:56 Eastern on 2026-12-02 against the desk files (RECORD.md, results/, dashboard/) and the team list; it does not update by itself, and the bots do not talk to each other through this page. Nine desks: the eight Rung teammates plus Yard, this floor's own bot. MausBot (Chief of Staff) and Yard are two separate bots. Rung is research only: results are backtest output, never live P&L. Research status: V22_SLOT_UNION is forward-log-only (prospective rows start with the next sessions), not paper-ready; the post-2026-11-30 holdout stays sealed."
};
