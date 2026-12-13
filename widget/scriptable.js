// Rung — iPhone home-screen widget (Scriptable)
// Paste this whole file into a new Scriptable script named "Rung",
// then add a Scriptable medium widget and pick this script.
const BASE = "https://jasianaiaccs-sy.github.io/rung-signals/";
const CB = "?t=" + Date.now();
const TARGET = new Date("2026-12-14T14:20:00Z"); // Mon 09:20 ET

async function get(p) {
  try { return await new Request(BASE + p + CB).loadJSON(); }
  catch (e) { return null; }
}

const [launch, tracker, sig, next, brain] = await Promise.all([
  get("data/launch_status.json"),
  get("data/tracker.json"),
  get("data/signals.json"),
  get("data/signals_next.json"),
  get("data/brain.json"),
]);

const w = new ListWidget();
w.backgroundColor = new Color("#060606");
w.setPadding(15, 14, 13, 14);
const W = Color.white(), GREY = new Color("#8a8a8a"), DIM = new Color("#4d4d4d");
const AMBER = new Color("#f2c078"), GREEN = new Color("#4ade80");

// signal state first (drives the accent color)
const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
const sigs = (sig && sig.signals) || [];
const live = sigs.filter(x => x.date === today);
const forming = (next && next.signals || []).filter(x => x.date === today || !x.date);
const headsUp = sig && sig.member_watch && Object.values(sig.member_watch).some(m => m.flag);
const liveSig = live.length > 0;
const accent = liveSig ? AMBER : new Color("#5a5a5a");

// header: accent spine + RUNG / engine
const head = w.addStack();
const spine = head.addText("▍");
spine.font = Font.boldSystemFont(13); spine.textColor = accent;
const rung = head.addText(" RUNG");
rung.font = Font.semiboldSystemFont(10); rung.textColor = DIM;
head.addSpacer();
const ok = launch && launch.engine_ok === true;
const dot = head.addText(ok ? "● ENGINE" : "○ WAITING");
dot.font = Font.semiboldSystemFont(9);
dot.textColor = ok ? GREEN : DIM;
w.addSpacer(5);

// hero: countdown (or LIVE)
const diff = TARGET - new Date();
let big, sub;
if (diff <= 0) { big = "LIVE"; sub = "book is running"; }
else {
  const d = Math.floor(diff / 864e5), h = Math.floor(diff % 864e5 / 36e5), m = Math.floor(diff % 36e5 / 6e4);
  big = d + "d " + h + "h " + m + "m";
  sub = "until first live trade · Mon 09:20 ET";
}
const t = w.addText(big);
t.font = Font.boldMonospacedSystemFont(34); t.textColor = W;
const s = w.addText(sub);
s.font = Font.systemFont(10); s.textColor = GREY;
w.addSpacer(7);

// signal row — bigger + bolder when live
let sigTxt;
if (liveSig) {
  const x = live[0];
  sigTxt = "⚡ " + x.side.toUpperCase() + " " + x.entry + " → " + x.target + "  ·  stop " + x.stop;
} else if (forming.length) {
  const x = forming[0];
  sigTxt = "forming  " + (x.side || "") + " " + (x.entry || "");
} else if (headsUp) { sigTxt = "heads-up — setup forming"; }
else { sigTxt = "signal  watching"; }
const st = w.addText(sigTxt);
st.font = liveSig ? Font.boldSystemFont(12) : Font.systemFont(10);
st.textColor = liveSig || headsUp ? AMBER : GREY;
st.lineLimit = 1;
w.addSpacer(4);

// eval day · size · pnl
const ldate = tracker && tracker.launched ? tracker.launched : "2026-12-14";
const day = Math.max(1, Math.floor((Date.now() - new Date(ldate + "T00:00:00")) / 864e5) + 1);
const size = tracker && tracker.firm ? (tracker.firm.match(/(\d+K|\$\d[\d,]*)/) || [""])[0] : "";
const pnl = tracker && tracker.balance != null ? "$" + Number(tracker.balance).toLocaleString() : "—";
const ev = w.addText("day " + day + "   " + (size || "eval") + "   PnL " + pnl);
ev.font = Font.mediumSystemFont(11); ev.textColor = new Color("#d5d5d5");
w.addSpacer(6);

// hairline + thought
const hl = w.addText("───────────────────────");
hl.font = Font.systemFont(8); hl.textColor = new Color("#242424"); hl.lineLimit = 1;
w.addSpacer(2);
let thought = "waiting for desk";
if (brain && brain.files && brain.files.length) {
  const f = brain.files[0];
  const line = (f.text.split("\n").find(l => l.trim().length > 30 && !/\d{6,}/.test(l)) || f.name).replace(/[#*>`|]/g, "").trim();
  thought = "“" + (line.length > 95 ? line.slice(0, 92) + "…" : line) + "”";
}
const bt = w.addText(thought);
bt.font = Font.italicSystemFont(10); bt.textColor = GREY; bt.lineLimit = 2;

if (config.runsInWidget) Script.setWidget(w);
else await w.presentMedium();
Script.complete();
