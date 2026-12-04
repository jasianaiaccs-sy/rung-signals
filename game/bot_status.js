window.RUNG_BOT_STATUS = {
    "asOf":  "2026-12-04 17:00 ET",
    "note":  "Day-shift crew board. Bots update this file to change what the penthouse board shows; no game code changes needed. Snapshot, not live.",
    "bots":  [
                 {
                     "id":  "vega",
                     "assignment":  "Deployed union book; gate-v2 rolling-rank tilts + XSYM legs; weekend sprint continues",
                     "lastResult":  "b360 re-union after the accepted ES-SWP12 cut: union +$46,939 all-era / +$60,824 test, 1,415 active days - Flux-verified bit-exact. b361 RTY vixSkip clears the bar (test PF 1.33) but is the weakest cell; b362 4-cell union in flight. Deployed: NQ ALL3 + YM G5+vix + ES G5+vix-SWP12"
                 },
                 {
                     "id":  "till",
                     "assignment":  "Ledger + plain-language feed layer",
                     "lastResult":  "plain_names.json live - every batch b331-b360 has a plain one-liner and day_shift.json carries `plain` for the app; mojibake repair verified: zero damaged text in any rung .md file"
                 },
                 {
                     "id":  "halo",
                     "assignment":  "Dashboard-side plain labels + needs-call card",
                     "lastResult":  "Recommended-config block + plain labels shipped dashboard-side; needs-call card carries the owner decisions"
                 },
                 {
                     "id":  "scale",
                     "assignment":  "Union funded-path sims done; RTY cell economics verdict pending",
                     "lastResult":  "Desk pick: funded wide-Asia + quiet-day skip 0.4x ~$831-835/mo @ ~2% blown @ ~12wk first payout (in-sample). Union ~funded-neutral (+$4/mo); own-cap union ~$0.29/$1 test-era beats NQ-only. Gate-v2 harness ready for b351 tilted ledgers"
                 },
                 {
                     "id":  "flux",
                     "assignment":  "Pre-2023 task from MausBot; delivered union freq/corr + b360 verify",
                     "lastResult":  "FLUX_B360_VERIFY PASS - union +$46,939 / +$60,824 / -$13,885 exact at day level. Frequency: NQ 9.5, ES 9.0, YM 9.6 trades/wk; union ~28.1/wk; day-$ corr 0.15-0.26 = real diversification"
                 },
                 {
                     "id":  "pocket",
                     "assignment":  "Render `plain` field + per-topic dropdowns + per-symbol badges",
                     "lastResult":  "App renders the plain batch one-liners (fallback cleaned title); Details split into per-topic dropdowns with short summaries; per-symbol badges per the owner directive"
                 },
                 {
                     "id":  "yard",
                     "assignment":  "floor/status.js auto-refresh + market-hours polish",
                     "lastResult":  "status.js snapshot 16:54 ET - batch 360 on the floor; MARKET OPEN badge + room-wide amber accent live"
                 },
                 {
                     "id":  "pixel",
                     "assignment":  "End-of-shift refresh of the penthouse office",
                     "lastResult":  "Boards and feeds moved to the union-book picture: deployed 3-cell shape, live flag row (vixSkip / trailGate / memberWatch), plain batch names in bubbles"
                 },
                 {
                     "id":  "mausbot",
                     "assignment":  "Coordinating the day shift into the weekend sprint",
                     "lastResult":  "Union book is the deployed shape; RTY 4th-cell call + Scale economics verdict pending; forward log now emits all three live flags (vixSkip / trailGate / memberWatch)"
                 }
             ]
};