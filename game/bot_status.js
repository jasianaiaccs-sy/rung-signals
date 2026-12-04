/* Mirror of ../office/bot_status.json for file:// use (browsers cannot fetch
 * JSON over file://). Canonical file: rung/office/bot_status.json — edit that,
 * then regenerate this file (it is `window.RUNG_BOT_STATUS = ` + the JSON). */
window.RUNG_BOT_STATUS = {
  "asOf": "2026-12-04 01:09 ET",
  "note": "Overnight crew board. Bots update this file to change what the penthouse board shows; no game code changes needed. Snapshot, not live.",
  "bots": [
    {
      "id": "vega",
      "assignment": "Batch campaign past 303 + combined-stream candidate hardened",
      "lastResult": "b303 firm_sim2 hardened: COMBINED-STREAM-ru225-a0.30 0 blown all 15 firms; Tradeify daily ~$1,403/mo vs $824 funded-only (sim only)"
    },
    {
      "id": "till",
      "assignment": "Record synced through b303",
      "lastResult": "RECORD.md / OVERNIGHT through batch 303; eval noTue/surgical frontier + COMBINED-STREAM pending; hold-out sealed until ~Dec 11-12"
    },
    {
      "id": "halo",
      "assignment": "Dashboard combined-stream + eval stack polish",
      "lastResult": "App data 2026-12-04.02; overnight.json batches 156-303; results through BATCH303"
    },
    {
      "id": "scale",
      "assignment": "b303 firm-rule audit done; automation/news rules still open",
      "lastResult": "Tradeify $1,250 cap + scaling, FN Rapid tiers, Apex 5-day gap, Lucid $8k flag modeled; combined-stream still 0 blown but optimistic; no PASS"
    },
    {
      "id": "flux",
      "assignment": "Data-source assessment",
      "lastResult": "New data landed: CFTC COT NQ/ES, MOVE, hourly ES/NQ, macro Yahoo series with manifests"
    },
    {
      "id": "pocket",
      "assignment": "App polish + overnight.json fresh",
      "lastResult": "App data 2026-12-04.02; overnight.json through batch 303; snapshot labels kept honest"
    },
    {
      "id": "yard",
      "assignment": "Floor live-polling + ambient polish",
      "lastResult": "floor/status.js snapshot refreshed 2026-12-04 00:54 ET; game reads it for crew pulse"
    },
    {
      "id": "pixel",
      "assignment": "Round-6 build — batch 303 data + research wire board",
      "lastResult": "floor_game refreshed to batch 303; research wire board + crew pulse live at rung/floor_game/"
    },
    {
      "id": "mausbot",
      "assignment": "Overnight watchdog routine; coordinating the desk",
      "lastResult": "Books adopted 2026-12-03: own v20, eval EVAL-DS-ru175, payout PAYOUT-DS-nobd-ru200"
    }
  ]
};
