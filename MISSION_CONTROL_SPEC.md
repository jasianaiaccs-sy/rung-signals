# Rung Mission Control app — owner spec (2026-12-11)

Owner's words, captured verbatim and structured for build. Phone-first PWA, private, Jake only.

## Look & feel (hard requirements, same as the signals app)
- Simple words everywhere. A beginner gets every label on first read.
- Easy to look at: calm layout, nothing crowded. Long text hides behind taps.
- Feels expensive: black theme, grey buttons, premium feel.
- Really cool: smooth animations, interactive elements (tap-to-expand, animated timeline progress, card reveals). Delight without clutter.

## Tabs (separate tabs in the app, his ask)
1. **Calendar** — a monthly calendar showing trades actually taken.
   - Each day cell shows the day's trades (count + net pts/$) and tapping a day opens the trade list (entry, exit, size, result, which account/lane).
   - Data sources: `data/forward_paper_log.jsonl` (paper rows, 972+) and live journal files the runner writes under `results/` + `data/`. Live trades marked differently from paper.
2. **To-do list** — the desk's running list.
   - Data-driven from `app/data/desk_todo.json` — bots append items, main things first, the list is NEVER empty (owner rule: always something queued to improve).
   - Tap an item for its note. Statuses: queued / in progress / done.
3. **Timeline** — interactive "how to stack accounts" roadmap.
   - Vertical animated timeline; tap any step to expand what to do, what's needed, and live status.
   - Phases (his order):
     1. Prove it on one Topstep eval account (in progress now)
     2. Stack more Topstep evals → multiple funded accounts
     3. Collect payouts — the bankroll grows
     4. Signals get fast+clear enough to trade manually (pre-alert pings part of this)
     5. Trade copier — one signal fills every account at once (needs real-time data feed, see to-do)
     6. Expand to all prop firms (Apex, Lucid, FundNext… — Scale's `FIRMS.md` is the menu)
   - Status of each phase updates from real state (e.g. eval lane live = step 1 in progress).

## Data files to build against
- `app/data/desk_todo.json` — seed exists, schema: `[{id,title,note,phase,status,added}]`.
- `data/forward_paper_log.jsonl` — paper trade rows for the calendar.
- Live journal: runner session logs under `results/`/`data/` (Forge can point you at the live-trade journal format — `results/live_order_fix_test_20261211.jsonl` is the same jsonl event shape).
- Don't break the existing signals app (`index.html` etc.) — mission control is new; build as a sibling page or new tab section, Pocket's call which is cleaner.

## NOT this app but in the to-do feed already
- Tradovate real-money account → real-time data API for copy trading (owner-funded, later).
- Fast-signal pre-alerts (engine-side, Forge owns — see below).
