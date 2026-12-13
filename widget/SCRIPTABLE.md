# Rung on your iPhone home screen

5 steps, ~2 minutes, free app.

1. Install **Scriptable** from the App Store (free).
2. Open it → **+** (new script) → name it `Rung`.
3. Copy the full script and paste it in → Done:
   - In Safari, open `https://jasianaiaccs-sy.github.io/rung-signals/widget/scriptable.js`, tap Share → copy the page text (or Select All → Copy), then paste into the Scriptable editor.
4. Long-press the home screen → **+** → search **Scriptable** → pick the **medium** widget → Add.
5. Long-press the new widget → **Edit Widget** → **Script → Rung**. Done — countdown, eval day, engine status and the latest brain note refresh automatically.

Tap the widget to open the script in Scriptable. If it ever shows "waiting for desk", the data files haven't been published yet — the widget self-heals on the next refresh.

**What it shows:** engine status, the countdown to the first live trade (flips to LIVE), the signal line — plain "watching" most of the time, bold amber ⚡ entry → target · stop when a signal is live — eval day + account + PnL, and a rotating line from the brain.

**Refresh:** iOS decides when home-screen widgets update — roughly every 15–30 minutes, plus when you tap the widget or open the app after a change. There is no way for a Scriptable widget to update faster on its own; that's an iOS limit, not a script setting. For at-a-glance live state during the session, the pinned `/widget/` page refreshes itself instantly — the Scriptable widget is the ambient version.
