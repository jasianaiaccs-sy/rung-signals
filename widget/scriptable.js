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

const launch = await get("data/launch_status.json");
const tracker = await get("data/tracker.json");
const brain = await get("data/brain.json");

const w = new ListWidget();
w.backgroundColor = new Color("#060606");
w.setPadding(14, 14, 12, 14);
const W = Color.white(), GREY = new Color("#8a8a8a"), DIM = new Color("#555555");

// header row
const head = w.addStack();
const rung = head.addText("RUNG");
rung.font = Font.boldSystemFont(9); rung.textColor = DIM;
head.addSpacer();
const ok = launch && launch.engine_ok === true;
const dot = head.addText(ok ? "● ON" : "○ WAITING");
dot.font = Font.boldSystemFont(9);
dot.textColor = ok ? new Color("#4ade80") : new Color("#f2c078");
w.addSpacer(4);

// countdown
const diff = TARGET - new Date();
let big, sub;
if (diff <= 0) { big = "LIVE"; sub = "the desk is running"; }
else {
  const d = Math.floor(diff / 864e5), h = Math.floor(diff % 864e5 / 36e5), m = Math.floor(diff % 36e5 / 6e4);
  big = d + "d " + h + "h " + m + "m";
  sub = "until launch · Mon 09:20 ET";
}
const t = w.addText(big);
t.font = Font.boldMonospacedSystemFont(32); t.textColor = W;
const s = w.addText(sub);
s.font = Font.systemFont(10); s.textColor = GREY;
w.addSpacer(8);

// eval day + account
const ldate = tracker && tracker.launched ? tracker.launched : "2026-12-14";
const day = Math.max(1, Math.floor((Date.now() - new Date(ldate + "T00:00:00")) / 864e5) + 1);
const ev = w.addText("Eval day " + day + " · " + (tracker && tracker.account ? "acct " + tracker.account : "waiting for desk"));
ev.font = Font.systemFont(11); ev.textColor = new Color("#d5d5d5");
if (launch && launch.next_run) {
  const nr = w.addText("next: " + launch.next_run);
  nr.font = Font.systemFont(9); nr.textColor = DIM;
}
w.addSpacer(6);

// today's thought from the brain
let thought = "waiting for desk";
if (brain && brain.files && brain.files.length) {
  const f = brain.files[0];
  const line = (f.text.split("\n").find(l => l.trim().length > 30) || f.name).replace(/[#*>`|]/g, "").trim();
  thought = "“" + (line.length > 95 ? line.slice(0, 92) + "…" : line) + "”";
}
const bt = w.addText(thought);
bt.font = Font.italicSystemFont(10); bt.textColor = GREY; bt.lineLimit = 2;

if (config.runsInWidget) Script.setWidget(w);
else await w.presentMedium();
Script.complete();
