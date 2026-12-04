(function () {
  "use strict";

  if (!window.THREE) {
    document.getElementById("fallback").style.display = "grid";
    return;
  }

  const DATA = window.RUNG_GAME_DATA || { bots: [], company: {}, snapshots: {} };
  const COMPANY = DATA.company || {};
  const OWN = COMPANY.ownBook || {};
  const SNAP = DATA.snapshots || {};
  const MARKET = DATA.market || {};
  const MF = MARKET.flags || {};
  const SIGNALS = DATA.signals || {};
  const SIG = SIGNALS.primary || {};
  const FORWARD = DATA.forward || {};
  const OVERNIGHT = COMPANY.overnight || {};
  const FLOOR = window.FLOOR_STATUS || {};
  const FLOOR_BOTS = FLOOR.bots || [];
  const REGIME_GATE = window.RUNG_REGIME_GATE || FLOOR.regimeGate || {};
  const DAY_SHIFT = window.RUNG_DAY_SHIFT || {};
  const DAY_SPRINT = (((DAY_SHIFT.sprint || {}).board) || []);
  const floorById = {};
  FLOOR_BOTS.forEach(b => { floorById[b.id] = b; });
  (DATA.bots || []).forEach(b => {
    const f = floorById[b.id];
    if (f) { b.state = f.state || b.state; b.floorDoing = f.doing || ""; }
  });
  if (FLOOR.updated) SNAP.floor = FLOOR.updated;
  // Crew board data: canonical JSON is ../office/bot_status.json (bots edit it
  // without touching game code). bot_status.js mirrors it so file:// works;
  // when served over http(s), fetch("bot_status.json") overrides with the
  // published copy.
  let CREW_STATUS = window.RUNG_BOT_STATUS || null;
  function crewStatus() { return CREW_STATUS; }
  function crewStatusMap() {
    const m = {};
    (((crewStatus() || {}).bots) || []).forEach(s => { if (s && s.id) m[s.id] = s; });
    return m;
  }
  function crewCounts() {
    const c = { working: 0, available: 0, waiting: 0, offline: 0 };
    const list = FLOOR_BOTS.length ? FLOOR_BOTS : (DATA.bots || []);
    list.forEach(b => { c[b.state] = (c[b.state] || 0) + 1; });
    return c;
  }
  // Live-derived helpers: prefer floor/status.js dayShift (freshest), then the
  // day_shift.js mirror, then the curated data.js block.
  function liveBatch() {
    const ds = FLOOR.dayShift || {};
    const dl = DAY_SHIFT.latest || {};
    const dlPlain = String(dl.plain || "");
    if (ds.batch) {
      const same = Number(ds.batch) === Number(dl.id);
      return { id: ds.batch, label: (same && dlPlain) ? dlPlain : String(ds.title || ""), at: String(ds.at || "") };
    }
    if (dl.id) return { id: dl.id, label: dlPlain || String(dl.title || ""), at: String(dl.date || "") };
    const c = COMPANY.latestBatch || {};
    if (c.id) return { id: c.id, label: String(c.result || ""), at: String(c.date || "") };
    return null;
  }
  function latestResultFor(b) {
    const st = crewStatusMap()[b.id] || {};
    return dayShiftLineFor(b) || st.lastResult || b.result || "No results yet.";
  }
  function liveChatLines(b) {
    const out = [];
    const d = String(b.floorDoing || "").replace(/\s+/g, " ").trim();
    if (d && !/^(on an open thread|idle between threads)$/i.test(d)) out.push(`Right now: ${clipText(d, 90)}`);
    const dl = dayShiftLineFor(b);
    if (dl) out.push(`Day shift — ${clipText(dl, 96)}`);
    const st = crewStatusMap()[b.id] || {};
    const lr = String(st.lastResult || "").replace(/\s+/g, " ").trim();
    if (lr) out.push(`Logged: ${clipText(lr, 96)}`);
    return out;
  }
  const tipMeshes = [];
  const screentipEl = document.getElementById("screentip");
  function addTipMesh(mesh, fn) { if (mesh) { mesh.userData.tipFn = fn; tipMeshes.push(mesh); } }

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  if ("outputEncoding" in renderer) renderer.outputEncoding = THREE.sRGBEncoding;
  document.body.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#1a0f2e");
  scene.fog = new THREE.Fog("#2a1a3a", 90, 300);

  const camera = new THREE.PerspectiveCamera(74, window.innerWidth / window.innerHeight, 0.08, 300);
  camera.rotation.order = "YXZ";

  let labelRenderer = null;
  if (window.THREE.CSS2DRenderer) {
    labelRenderer = new THREE.CSS2DRenderer();
    labelRenderer.setSize(window.innerWidth, window.innerHeight);
    labelRenderer.domElement.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2";
    document.body.appendChild(labelRenderer.domElement);
  }

  scene.add(new THREE.HemisphereLight(0x8a6ab0, 0x241a14, 0.62));
  const keyLight = new THREE.DirectionalLight(0xff9a5c, 0.6);
  keyLight.position.set(-42, 16, 14);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.left = -38; keyLight.shadow.camera.right = 38;
  keyLight.shadow.camera.top = 38; keyLight.shadow.camera.bottom = -38;
  keyLight.shadow.camera.near = 1; keyLight.shadow.camera.far = 90;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const mat = (color, rough = 0.72, metal = 0.16, emissive = null, ei = 0) => new THREE.MeshStandardMaterial({
    color, roughness: rough, metalness: metal,
    emissive: emissive ? new THREE.Color(emissive) : new THREE.Color(0x000000),
    emissiveIntensity: ei
  });
  const basic = (color, opacity = 1) => new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity });
  const glassMat = (color = "#6fd7ff", opacity = 0.22) => new THREE.MeshStandardMaterial({
    color, roughness: 0.12, metalness: 0.35, transparent: true, opacity,
    emissive: new THREE.Color(color), emissiveIntensity: 0.18
  });

  /* ---------------- procedural materials ---------------- */
  const wallTex = canvasTexture(256, 256, (g, w, h) => {
    g.fillStyle = "#ece4d4"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      g.fillStyle = `rgba(${120 + Math.random() * 80 | 0},${100 + Math.random() * 60 | 0},${70 + Math.random() * 50 | 0},${Math.random() * 0.08})`;
      g.fillRect(Math.random() * w, Math.random() * h, 1.6, 1.6);
    }
    g.strokeStyle = "rgba(120,100,80,.08)"; g.lineWidth = 1;
    for (let y = 0; y < h; y += 42) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  });
  const woodTex = canvasTexture(512, 512, (g, w, h) => {
    g.fillStyle = "#b08254"; g.fillRect(0, 0, w, h);
    const rows = 8;
    for (let r = 0; r < rows; r++) {
      const y = r * h / rows;
      g.fillStyle = r % 2 ? "rgba(255,235,210,.10)" : "rgba(70,40,20,.10)";
      g.fillRect(0, y, w, h / rows);
      g.strokeStyle = "rgba(58,34,18,.55)"; g.lineWidth = 3;
      g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
      for (let i = 0; i < 18; i++) {
        g.strokeStyle = `rgba(60,35,18,${0.08 + Math.random() * 0.16})`; g.lineWidth = 1 + Math.random() * 1.6;
        g.beginPath(); const yy = y + Math.random() * h / rows;
        g.moveTo(0, yy); for (let x = 0; x <= w; x += 42) g.lineTo(x, yy + Math.sin(x * 0.02 + r) * 3);
        g.stroke();
      }
    }
  });
  const marbleTex = canvasTexture(512, 512, (g, w, h) => {
    g.fillStyle = "#f2eee6"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      g.strokeStyle = `rgba(${105 + Math.random() * 55 | 0},${105 + Math.random() * 55 | 0},${100 + Math.random() * 50 | 0},${0.10 + Math.random() * 0.18})`;
      g.lineWidth = 0.8 + Math.random() * 2.2; g.beginPath();
      let x = Math.random() * w, y = Math.random() * h; g.moveTo(x, y);
      for (let s = 0; s < 5; s++) { x += (Math.random() - 0.5) * 180; y += (Math.random() - 0.5) * 180; g.lineTo(x, y); }
      g.stroke();
    }
  });
  const fabricTex = canvasTexture(256, 256, (g, w, h) => {
    g.fillStyle = "#f4efe4"; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 4) { g.fillStyle = "rgba(90,80,70,.07)"; g.fillRect(x, 0, 1, h); }
    for (let y = 0; y < h; y += 4) { g.fillStyle = "rgba(255,255,255,.10)"; g.fillRect(0, y, w, 1); }
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(80,70,60,${Math.random() * 0.08})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
  });
  const waterTex = canvasTexture(512, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#2fa8c9"); gr.addColorStop(1, "#0d5f86");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(255,255,255,.16)"; g.lineWidth = 2;
    for (let i = 0; i < 46; i++) { g.beginPath(); const y = Math.random() * h; g.moveTo(0, y); for (let x = 0; x <= w; x += 28) g.lineTo(x, y + Math.sin(x * 0.05 + i) * 5); g.stroke(); }
  });
  [wallTex, woodTex, marbleTex, fabricTex, waterTex].forEach(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; });
  wallTex.repeat.set(5, 3); woodTex.repeat.set(3, 3); marbleTex.repeat.set(2, 2); fabricTex.repeat.set(8, 8); waterTex.repeat.set(12, 10);
  const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, color: "#ffffff", roughness: 0.94, metalness: 0.02 });
  const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, color: "#ffffff", roughness: 0.58, metalness: 0.05 });
  const marbleMat = new THREE.MeshStandardMaterial({ map: marbleTex, color: "#ffffff", roughness: 0.22, metalness: 0.06 });
  const velvetMat = new THREE.MeshStandardMaterial({ map: fabricTex, color: "#7a4a5a", roughness: 0.96, metalness: 0 });
  const linenMat = new THREE.MeshStandardMaterial({ map: fabricTex, color: "#efe8da", roughness: 0.96, metalness: 0 });
  const rugMat = new THREE.MeshStandardMaterial({ map: fabricTex, color: "#9c5a4a", roughness: 0.98, metalness: 0 });
  const waterMat = new THREE.MeshStandardMaterial({ map: waterTex, color: "#ffffff", roughness: 0.16, metalness: 0.32, emissive: new THREE.Color("#0a3d55"), emissiveIntensity: 0.22, transparent: true, opacity: 0.94 });

  const dark = mat("#0d1722", 0.82, 0.2);
  const panel = wallMat;
  const steel = mat("#29404f", 0.42, 0.68);
  const brass = mat("#8f7434", 0.35, 0.75, "#3a2c10", 0.15);

  function box(parent, w, h, d, material, x, y, z, opts = {}) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    m.position.set(x, y, z);
    m.castShadow = opts.shadow !== false;
    m.receiveShadow = true;
    if (opts.rotY) m.rotation.y = opts.rotY;
    if (opts.rotX) m.rotation.x = opts.rotX;
    if (opts.rotZ) m.rotation.z = opts.rotZ;
    parent.add(m);
    return m;
  }
  function cyl(parent, rt, rb, h, material, x, y, z, seg = 18, opts = {}) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), material);
    m.position.set(x, y, z);
    m.castShadow = opts.shadow !== false;
    m.receiveShadow = true;
    if (opts.rotX) m.rotation.x = opts.rotX;
    if (opts.rotZ) m.rotation.z = opts.rotZ;
    parent.add(m);
    return m;
  }
  function plane(parent, w, h, material, x, y, z, opts = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
    m.position.set(x, y, z);
    if (opts.rotY) m.rotation.y = opts.rotY;
    if (opts.rotX) m.rotation.x = opts.rotX;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  function canvasTexture(w, h, draw) {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    if ("encoding" in t) t.encoding = THREE.sRGBEncoding;
    return t;
  }
  function hudScreen(w, h) {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const ctx = c.getContext("2d");
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    if ("encoding" in tex) tex.encoding = THREE.sRGBEncoding;
    return { canvas: c, ctx, tex, redraw() { this.draw(this.ctx, w, h); this.tex.needsUpdate = true; }, draw: null };
  }
  function hudChrome(g, w, h, accent) {
    g.fillStyle = "#020b13"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(103,199,255,.13)"; g.lineWidth = 1;
    for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.strokeStyle = accent; g.lineWidth = 4;
    [[16, 16, 1, 1], [w - 16, 16, -1, 1], [16, h - 16, 1, -1], [w - 16, h - 16, -1, -1]].forEach(([x, y, sx, sy]) => {
      g.beginPath(); g.moveTo(x + 20 * sx, y); g.lineTo(x, y); g.lineTo(x, y + 20 * sy); g.stroke();
    });
    g.fillStyle = accent; g.fillRect(0, 0, w, 5);
    g.fillStyle = "rgba(0,0,0,.16)";
    for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1);
  }
  function wrapLines(g, text, x, y, maxW, lh, maxLines) {
    const words = String(text).split(" ").filter(Boolean);
    const lines = []; let line = "";
    for (const wd of words) {
      const test = line ? line + " " + wd : wd;
      if (line && g.measureText(test).width > maxW) { lines.push(line); line = wd; }
      else line = test;
    }
    if (line) lines.push(line);
    const shown = lines.slice(0, maxLines);
    if (lines.length > maxLines && shown.length) {
      let last = shown[shown.length - 1];
      while (last && g.measureText(last + "…").width > maxW) {
        const next = last.replace(/\s+\S+$/, "");
        if (next === last) break;
        last = next;
      }
      const withEllipsis = last + "…";
      shown[shown.length - 1] = g.measureText(withEllipsis).width <= maxW ? withEllipsis : last;
    }
    shown.forEach((ln, i) => g.fillText(ln, x, y + i * lh));
  }
  function textTexture(w, h, lines, opts = {}) {
    return canvasTexture(w, h, (g) => {
      g.fillStyle = opts.bg || "#071019"; g.fillRect(0, 0, w, h);
      if (opts.grid !== false) {
        g.strokeStyle = "rgba(103,199,255,.10)"; g.lineWidth = 1;
        for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
        for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      }
      g.textAlign = opts.align || "left"; g.textBaseline = "top";
      (lines || []).forEach((line, i) => {
        const size = line.size || opts.size || 30;
        g.font = `${line.weight || 600} ${size}px system-ui, Segoe UI, Arial`;
        g.fillStyle = line.color || opts.color || "#dff6ff";
        const y = line.y != null ? line.y : 34 + i * (size + 14);
        g.fillText(line.text, line.x != null ? line.x : 34, y);
      });
    });
  }

  /* ---------------- collision ---------------- */
  const areas = {
    penthouse: { minX: -23, maxX: 34.5, minZ: -34.5, maxZ: 20.5, colliders: [] }
  };
  function addCollider(area, minX, maxX, minZ, maxZ, y0 = -Infinity, y1 = Infinity) {
    areas[area].colliders.push({ minX, maxX, minZ, maxZ, y0, y1 });
  }
  function addCircleCollider(area, x, z, r) {
    areas[area].colliders.push({ circle: true, x, z, r });
  }
  function addWall(area, cx, cz, w, d, h, material, y = 0, opts = {}) {
    const m = box(scene, w, h, d, material, cx, y + h / 2, cz, opts);
    addCollider(area, cx - w / 2, cx + w / 2, cz - d / 2, cz + d / 2, y, y + h);
    return m;
  }

  /* ---------------- architecture ---------------- */
  const floorTex = canvasTexture(256, 256, (g) => {
    g.fillStyle = "#0b1522"; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = "rgba(103,199,255,.16)"; g.lineWidth = 2;
    for (let i = 0; i <= 8; i++) {
      g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, 256); g.stroke();
      g.beginPath(); g.moveTo(0, i * 32); g.lineTo(256, i * 32); g.stroke();
    }
    g.fillStyle = "rgba(120,220,255,.05)";
    for (let i = 0; i < 80; i++) g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  });
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(18, 14);

  function floorSlab(area, x1, z1, x2, z2, color = "#b08254", y = 0, accent = null) {
    const w = x2 - x1, d = z2 - z1;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.18, d), area === "penthouse" ? marbleMat : woodMat);
    m.position.set((x1 + x2) / 2, y - 0.09, (z1 + z2) / 2);
    m.receiveShadow = true; m.castShadow = false;
    scene.add(m);
    if (accent) {
      const strip = box(scene, w, 0.025, 0.08, basic(accent, 0.75), (x1 + x2) / 2, y + 0.02, z2 - 0.08, { shadow: false });
      strip.castShadow = false;
    }
    return m;
  }

  // Atrium and room floors.
  // ---- MIAMI PENTHOUSE ----
  // Level 0 (y=0): great room, owner's den, stair hall, terrace with pool.
  // Level 1 (y=8): eight suites reached by a grand staircase (no elevator).
  const UPPER_Y = 8, CEIL_Y = 14.4;
  const inRect = (x, z, x1, z1, x2, z2) => x >= x1 && x <= x2 && z >= z1 && z <= z2;
  function heightAt(x, z) {
    if (inRect(x, z, -13, -34, 22, -8)) return UPPER_Y;   // suite level + hall
    if (inRect(x, z, -22, -34, -13, -32)) return UPPER_Y; // stair landing
    if (inRect(x, z, -21, -32, -16, -9)) {                // grand stair flight
      const t = (-9 - z) / 23;
      return Math.max(0, Math.min(1, t)) * UPPER_Y;
    }
    return 0;
  }
  const U8 = new THREE.Group(); U8.position.y = UPPER_Y; scene.add(U8);

  /* ---------------- sky, city, ocean (dusk) ---------------- */
  const skyTex = canvasTexture(16, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, "#120a2e"); gr.addColorStop(0.42, "#3a1f55");
    gr.addColorStop(0.62, "#8a3a5e"); gr.addColorStop(0.72, "#ff8a4c");
    gr.addColorStop(0.8, "#2a1638"); gr.addColorStop(1, "#0b0716");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(210, 24, 16), new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false, depthWrite: false }));
  scene.add(sky);
  scene.background = new THREE.Color("#1a0f2e");
  scene.fog = new THREE.Fog("#2a1a3a", 90, 300);

  const buildingTex = canvasTexture(128, 256, (g, w, h) => {
    g.fillStyle = "#0d0a1e"; g.fillRect(0, 0, w, h);
    for (let y = 10; y < h - 8; y += 16) for (let x = 8; x < w - 8; x += 14) {
      if (Math.random() < 0.42) { g.fillStyle = ["#ffd9a0", "#9fd8ff", "#ff9de2", "#b48cff"][(Math.random() * 4) | 0]; g.globalAlpha = 0.4 + Math.random() * 0.55; g.fillRect(x, y, 8, 9); }
    }
    g.globalAlpha = 1;
  });
  const bMat = new THREE.MeshStandardMaterial({ map: buildingTex, emissiveMap: buildingTex, emissive: new THREE.Color("#ffffff"), emissiveIntensity: 0.85, roughness: 0.9, metalness: 0.1 });
  function skyline(x1, z1, x2, z2, hMin, hMax, n) {
    for (let i = 0; i < n; i++) {
      const w = 4 + Math.random() * 7, d = 4 + Math.random() * 6;
      const x = x1 + Math.random() * (x2 - x1), z = z1 + Math.random() * (z2 - z1);
      const h = hMin + Math.random() * (hMax - hMin);
      const b = box(scene, w, h, d, bMat, x, h / 2 - 0.4, z, { shadow: false }); b.castShadow = false;
    }
  }
  // City all around at dusk; the Atlantic is to the east (+x).
  skyline(-60, -95, 80, -42, 10, 55, 46);   // north skyline
  skyline(-70, -30, -34, 40, 8, 34, 22);    // west skyline
  skyline(-40, 34, 70, 80, 6, 30, 20);      // south skyline
  const sandMat = mat("#d9c49a", 0.95, 0.02);
  plane(scene, 26, 80, sandMat, 47, -0.25, -7, { rotX: -Math.PI / 2 });       // beach
  plane(scene, 160, 140, waterMat, 130, -0.35, -7, { rotX: -Math.PI / 2 });  // ocean
  for (let i = 0; i < 14; i++) {
    const px = 36 + Math.random() * 6, pz = -30 + Math.random() * 55;
    const palm = new THREE.Group(); palm.position.set(px, -0.2, pz); scene.add(palm);
    cyl(palm, 0.14, 0.22, 4.5 + Math.random() * 2, mat("#4a3b28", 0.9, 0.02), 0, 2.2, 0, 8, { shadow: false });
    for (let j = 0; j < 6; j++) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.3, 2.6, 4), mat(j % 2 ? "#1f6b45" : "#2b7d52", 0.8, 0.02));
      leaf.position.set(Math.sin(j * 1.05) * 0.8, 4.6 + (j % 2) * 0.4, Math.cos(j * 1.05) * 0.8);
      leaf.rotation.z = Math.sin(j) * 0.55; leaf.rotation.x = Math.cos(j) * 0.55; palm.add(leaf);
    }
  }
  // Slow dusk clouds drifting over the skyline.
  const cloudTex = canvasTexture(256, 128, (g, w, h) => {
    for (let i = 0; i < 7; i++) {
      const cx = 45 + i * 26 + (i % 2) * 9, cy = 52 + ((i * 17) % 26), r = 22 + ((i * 13) % 18);
      const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r * 1.7);
      gr.addColorStop(0, "rgba(255,205,190,.72)"); gr.addColorStop(0.55, "rgba(214,140,170,.34)"); gr.addColorStop(1, "rgba(214,140,170,0)");
      g.fillStyle = gr; g.beginPath(); g.ellipse(cx, cy, r * 1.7, r * 0.62, 0, 0, Math.PI * 2); g.fill();
    }
  });
  const clouds = [];
  for (let i = 0; i < 7; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: 0.16 + Math.random() * 0.14, depthWrite: false }));
    s.material.fog = false;
    s.position.set(-150 + Math.random() * 300, 44 + Math.random() * 34, -125 + Math.random() * 250);
    const cw = 36 + Math.random() * 46; s.scale.set(cw, cw * 0.42, 1);
    scene.add(s); clouds.push({ sprite: s, speed: 0.7 + Math.random() * 1.3 });
  }
  function tickClouds(t, dt) {
    for (const c of clouds) {
      c.sprite.position.x += c.speed * dt;
      if (c.sprite.position.x > 155) c.sprite.position.x = -155;
      c.sprite.material.opacity = 0.14 + Math.sin(t * 0.18 + c.sprite.position.z) * 0.05;
    }
  }

  /* ---------------- shared prop helpers ---------------- */
  function neon(parent, x, y, z, w, d, color, horizontal = true) {
    const m = horizontal ? box(parent, w, 0.045, d, basic(color, 0.9), x, y, z, { shadow: false })
      : box(parent, d, 0.045, w, basic(color, 0.9), x, y, z, { shadow: false });
    m.castShadow = false; return m;
  }
  function chairAt(parent, x, z, rotY = 0, color = "#1b2a38") {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rotY; parent.add(g);
    const cm = mat(color, 0.62, 0.35);
    cyl(g, 0.28, 0.32, 0.12, cm, 0, 0.48, 0, 16);
    cyl(g, 0.045, 0.055, 0.46, steel, 0, 0.24, 0, 10);
    box(g, 0.62, 0.62, 0.09, cm, 0, 0.9, -0.28);
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * Math.PI * 2;
      box(g, 0.5, 0.04, 0.07, cm, Math.sin(a) * 0.28, 0.06, Math.cos(a) * 0.28, { rotY: -a });
    }
    return g;
  }
  function deskUnit(parent, x, z, rotY, accent, opts = {}) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rotY; parent.add(g);
    const top = box(g, 2.15, 0.09, 1.05, opts.topMat || panel, 0, 1.0, 0);
    neon(g, 0, 0.94, 0, 2.0, 0.035, accent);
    box(g, 0.08, 0.94, 0.08, steel, -1.0, 0.5, 0.38);
    box(g, 0.08, 0.94, 0.08, steel, 1.0, 0.5, 0.38);
    box(g, 0.08, 0.94, 0.08, steel, -1.0, 0.5, -0.38);
    box(g, 0.08, 0.94, 0.08, steel, 1.0, 0.5, -0.38);
    box(g, 1.7, 0.6, 0.85, dark, 0, 0.3, -0.12);
    box(g, 1.5, 0.05, 0.05, steel, 0, 0.52, -0.12);
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.15, 12), new THREE.MeshStandardMaterial({ color: accent, roughness: 0.55 }));
    mug.position.set(0.78, 1.12, 0.62); g.add(mug);
    box(g, 0.7, 0.03, 0.22, dark, 0, 1.06, 0.72);
    const mon = new THREE.Group(); mon.position.set(opts.monX != null ? opts.monX : 0.18, 0, opts.monZ != null ? opts.monZ : -0.28); g.add(mon);
    box(mon, 1.02, 0.64, 0.055, dark, 0, 1.48, 0);
    const screenMat = new THREE.MeshStandardMaterial({ color: "#03101a", emissive: new THREE.Color(accent), emissiveIntensity: opts.screenIntensity || 0.85, roughness: 0.25, metalness: 0.4 });
    plane(mon, 0.92, 0.54, screenMat, 0, 1.48, -0.034, { rotY: Math.PI });
    box(mon, 0.05, 0.34, 0.05, steel, 0, 1.18, 0);
    box(mon, 0.36, 0.03, 0.22, dark, 0, 1.02, 0);
    neon(mon, 0, 1.83, -0.02, 0.9, 0.02, accent, false);
    box(g, 0.66, 0.025, 0.24, dark, -0.35, 1.06, 0.55, { rotY: 0.12 });
    cyl(g, 0.075, 0.065, 0.17, mat(accent, 0.5, 0.2, accent, 0.25), 0.78, 1.12, 0.52, 14);
    addCollider("penthouse", x - 1.25, x + 1.25, z - 0.75, z + 0.75);
    return { group: g, screenMat };
  }
  function serverRack(parent, x, z, rotY, color) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rotY; parent.add(g);
    box(g, 0.85, 2.25, 0.7, dark, 0, 1.12, 0);
    for (let i = 0; i < 7; i++) box(g, 0.7, 0.08, 0.03, basic(i % 3 ? color : "#9fe8ff", 0.8), 0, 0.45 + i * 0.24, 0.36, { shadow: false }).castShadow = false;
    neon(g, 0, 2.28, 0, 0.7, 0.03, color, false);
    addCollider("penthouse", x - 0.65, x + 0.65, z - 0.65, z + 0.65);
    return g;
  }
  function shelfUnit(parent, x, z, rotY, color) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rotY; parent.add(g);
    box(g, 2.2, 2.5, 0.55, panel, 0, 1.25, 0);
    for (let i = 0; i < 5; i++) {
      box(g, 2.0, 0.06, 0.48, steel, 0, 0.35 + i * 0.46, 0.02);
      for (let j = 0; j < 6; j++) {
        const bw = 0.18 + ((i * 7 + j * 3) % 5) * 0.025;
        box(g, bw, 0.28, 0.34, mat(["#28455c", "#5a3f63", "#274b45", "#5d4430"][(i + j) % 4], 0.8, 0.1), -0.82 + j * 0.33, 0.53 + i * 0.46, 0.03, { shadow: false }).castShadow = false;
      }
    }
    const swap = Math.abs(Math.sin(rotY)) > 0.5;
    addCollider("penthouse", x - (swap ? 0.65 : 1.25), x + (swap ? 0.65 : 1.25), z - (swap ? 1.25 : 0.55), z + (swap ? 1.25 : 0.55));
    return g;
  }
  function wallBoard(parent, x, y, z, w, h, tex, rotY = 0) {
    const m = plane(parent, w, h, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, metalness: 0.1, emissive: new THREE.Color("#9fd8ff"), emissiveMap: tex, emissiveIntensity: 0.22 }), x, y, z, { rotY });
    box(parent, w + 0.12, h + 0.12, 0.08, dark, x, y, z + (rotY ? 0.08 : -0.08), { rotY });
    return m;
  }
  function plantPod(parent, x, z) {
    cyl(parent, 0.38, 0.45, 0.5, mat("#182b28", 0.75, 0.2), x, 0.25, z, 14);
    for (let i = 0; i < 6; i++) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1.0 + (i % 3) * 0.22, 5), mat(i % 2 ? "#2f7a58" : "#3d9468", 0.75, 0.05));
      leaf.position.set(Math.sin(i * 2.1) * 0.22, 0.95 + (i % 3) * 0.12, Math.cos(i * 2.1) * 0.22);
      leaf.rotation.z = Math.sin(i * 1.7) * 0.32; leaf.castShadow = true; parent.add(leaf);
    }
    addCircleCollider("penthouse", x, z, 0.55);
  }
  function ceilingFixture(x, z, color, y = CEIL_Y, withLight = true) {
    const g = new THREE.Group(); g.position.set(x, y - 0.6, z); scene.add(g);
    cyl(g, 0.05, 0.055, 0.6, steel, 0, 0.3, 0, 8, { shadow: false });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.05, 20), new THREE.MeshStandardMaterial({ color: "#0a1420", emissive: new THREE.Color(color), emissiveIntensity: 1.4, roughness: 0.35, metalness: 0.3 }));
    disc.position.y = 0.3; g.add(disc);
    if (withLight) { const pl = new THREE.PointLight(color, 6, 30, 2); pl.position.set(0, 0.35, 0); g.add(pl); }
  }
  function suiteGlow(x, z, color) {
    const g = new THREE.Group(); g.position.set(x, CEIL_Y - UPPER_Y - 0.5, z); U8.add(g);
    cyl(g, 0.05, 0.055, 0.5, steel, 0, 0.25, 0, 8, { shadow: false });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.05, 20), new THREE.MeshStandardMaterial({ color: "#0a1420", emissive: new THREE.Color(color), emissiveIntensity: 1.3, roughness: 0.35, metalness: 0.3 }));
    disc.position.y = 0.25; g.add(disc);
  }
  function addWindow(x, z, w, h, color, glassRotY = 0, y = 0) {
    const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g);
    box(g, w, h, 0.1, steel, 0, h / 2, 0, { shadow: false });
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.22, h - 0.22), glassMat(color, 0.3));
    glass.rotation.y = glassRotY; glass.position.y = h / 2; g.add(glass);
    for (let i = -2; i <= 2; i += 2) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.07, h, 0.09), steel);
      m.position.set(i, h / 2, 0); g.add(m);
    }
    const horiz = new THREE.Mesh(new THREE.BoxGeometry(w, 0.07, 0.09), steel);
    horiz.position.set(0, h / 2 - h * 0.25, 0); g.add(horiz);
    const horiz2 = new THREE.Mesh(new THREE.BoxGeometry(w, 0.07, 0.09), steel);
    horiz2.position.set(0, h / 2 + h * 0.25, 0); g.add(horiz2);
    return g;
  }
  function trophy(parent, x, y, z) {
    cyl(parent, 0.16, 0.2, 0.5, brass, x, y + 0.25, z, 14);
    const cup = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.6), brass);
    cup.position.set(x, y + 0.62, z); cup.castShadow = true; parent.add(cup);
  }

  /* ---------------- floors & ceiling ---------------- */
  floorSlab("penthouse", -22, -8, 22, 20, "#e8ddc8", 0.01, "#f2c14e");       // great room marble
  floorSlab("penthouse", -22, -34, -13, -8, "#d9d0bd", 0.01);             // stair hall stone
  floorSlab("penthouse", -13, -34, 22, -8, "#efe8da", UPPER_Y);           // suite level
  floorSlab("penthouse", -22, -34, -13, -32, "#efe8da", UPPER_Y);        // landing
  floorSlab("penthouse", 22, -34, 34, 20, "#cfc6b4", 0.005);              // terrace deck
  const ceilPlane = new THREE.Mesh(new THREE.PlaneGeometry(44, 54), mat("#241a12", 0.95, 0.05));
  ceilPlane.rotation.x = Math.PI / 2; ceilPlane.position.set(0, CEIL_Y, -7); scene.add(ceilPlane);
  // Coffered ceiling beams.
  for (let z = -30; z <= 16; z += 8) box(scene, 44, 0.18, 0.3, mat("#3a2a1c", 0.8, 0.1), 0, CEIL_Y - 0.12, z, { shadow: false });
  for (let x = -18; x <= 18; x += 9) box(scene, 0.3, 0.18, 54, mat("#3a2a1c", 0.8, 0.1), x, CEIL_Y - 0.12, -7, { shadow: false });

  /* ---------------- exterior envelope ---------------- */
  addWall("penthouse", -22.6, -7, 0.5, 55, CEIL_Y, panel);              // west
  addWall("penthouse", 6, -34.6, 57, 0.5, CEIL_Y, panel);               // north back
  addWall("penthouse", 6, 20.6, 57, 0.5, CEIL_Y, panel);                // south back
  addWall("penthouse", 34.6, -7, 0.5, 55, 0.5, mat("#8f8672", 0.9, 0.05)); // low curb behind terrace rail

  /* ---------------- great room shell (y=0) ---------------- */
  // North wall at z=-8: dashboard wall x -13..22 full height; stair door x -19..-15.5.
  addWall("penthouse", 4.5, -8, 35, 0.5, CEIL_Y, panel);
  addWall("penthouse", -20.5, -8, 3, 0.5, CEIL_Y, panel);
  addWall("penthouse", -14.25, -8, 2.5, 0.5, CEIL_Y, panel);
  addWall("penthouse", -17.25, -8, 3.5, 0.5, CEIL_Y - 3, panel, 3);      // lintel over stair door
  // Stair hall east wall x=-13 (solid below, glass balustrade at suite level).
  addWall("penthouse", -13, -20, 0.4, 24, UPPER_Y, panel);               // z -32..-8, y0..8
  addWall("penthouse", -13, -33, 0.4, 2, UPPER_Y, panel);                // z -34..-32, y0..8
  addWall("penthouse", -13, -20, 0.3, 24, CEIL_Y - UPPER_Y, glassMat("#bfe8ff", 0.18), UPPER_Y); // balustrade
  // Stair hall north glass.
  addWall("penthouse", -17.5, -34, 9.5, 0.4, CEIL_Y, glassMat("#bfe8ff", 0.14));
  // Suite level north glass + core wall below.
  addWall("penthouse", 4.5, -34, 35, 0.4, UPPER_Y, panel);
  addWall("penthouse", 4.5, -34, 35, 0.4, CEIL_Y - UPPER_Y, glassMat("#bfe8ff", 0.16), UPPER_Y);
  // Suite level east glass over the terrace + core wall below.
  addWall("penthouse", 22, -21, 0.4, 26, UPPER_Y, panel);
  addWall("penthouse", 22, -21, 0.4, 26, CEIL_Y - UPPER_Y, glassMat("#bfe8ff", 0.16), UPPER_Y);
  // Great room east glass x=22 z -8..20 with terrace door gap z 2.5..6.5.
  addWall("penthouse", 22, -2.75, 0.4, 10.5, UPPER_Y, glassMat("#bfe8ff", 0.16));
  addWall("penthouse", 22, 13.25, 0.4, 13.5, UPPER_Y, glassMat("#bfe8ff", 0.16));
  addWall("penthouse", 22, 6, 0.4, 28, CEIL_Y - UPPER_Y, panel, UPPER_Y);
  // Great room south glass z=20 + wall above.
  addWall("penthouse", 0, 20, 44, 0.4, UPPER_Y, glassMat("#bfe8ff", 0.14));
  addWall("penthouse", 0, 20, 44, 0.4, CEIL_Y - UPPER_Y, panel, UPPER_Y);
  // Mullions on great-room glass.
  for (let z = -6; z <= 18; z += 3) box(scene, 0.08, UPPER_Y, 0.1, steel, 21.9, UPPER_Y / 2, z, { shadow: false });
  box(scene, 0.08, 0.08, 28, steel, 21.9, UPPER_Y * 0.55, 6, { shadow: false });
  for (let x = -20; x <= 20; x += 4) box(scene, 0.08, UPPER_Y, 0.1, steel, x, UPPER_Y / 2, 19.9, { shadow: false });
  box(scene, 40, 0.08, 0.1, steel, 0, UPPER_Y * 0.55, 19.9, { shadow: false });
  // Glass balustrade atop great-room north wall (overlooking nothing — keeps suite wall solid; skip)

  /* ---------------- owner's den (great room SW) ---------------- */
  addWall("penthouse", -13, 13.5, 0.4, 3, CEIL_Y, panel);               // x=-13 z 12..15
  addWall("penthouse", -13, 19, 0.4, 2, CEIL_Y, panel);                 // x=-13 z 18..20
  addWall("penthouse", -13, 16.5, 0.4, 3, CEIL_Y - 3, panel, 3);         // lintel over den door z15..18
  addWall("penthouse", -17.5, 12, 9, 0.4, CEIL_Y, panel);               // z=12 x -22..-13
  // Den door glow.
  neon(scene, -12.9, 2.9, 16.5, 0.05, 2.7, "#f2c14e", false).castShadow = false;
  neon(scene, -14.2, 2.9, 15.1, 2.5, 0.05, "#f2c14e", true).castShadow = false;
  neon(scene, -14.2, 2.9, 17.9, 2.5, 0.05, "#f2c14e", true).castShadow = false;
  // Den props: exec desk, bed, records, bar cart.
  const den = new THREE.Group(); den.position.set(-18, 0, 17); den.rotation.y = Math.PI; scene.add(den);
  box(den, 3.2, 0.12, 1.3, brass, 0, 1.0, -1.2);
  neon(den, 0, 0.93, -1.2, 3.0, 0.04, "#f2c14e", true).castShadow = false;
  [-1.45, 1.45].forEach(x => box(den, 0.12, 0.95, 0.12, steel, x, 0.48, -1.2));
  box(den, 1.3, 0.8, 0.08, dark, -0.8, 1.6, -1.75);
  plane(den, 1.15, 0.68, new THREE.MeshStandardMaterial({ color: "#140f04", emissive: new THREE.Color("#f2c14e"), emissiveIntensity: 0.9, roughness: 0.3 }), -0.8, 1.6, -1.71, { rotY: Math.PI });
  box(den, 0.8, 0.03, 0.3, dark, -0.6, 1.08, -0.95, { rotY: 0.2 });
  const deck = new THREE.Group(); deck.position.set(0.85, 1.06, -1.2); den.add(deck);
  cyl(deck, 0.34, 0.36, 0.05, dark, 0, 0.025, 0, 24, { shadow: false });
  cyl(deck, 0.29, 0.29, 0.02, steel, 0, 0.055, 0, 28, { shadow: false });
  const recordSpin = new THREE.Group(); recordSpin.position.set(0, 0.07, 0); deck.add(recordSpin);
  const denRecord = cyl(recordSpin, 0.26, 0.26, 0.014, mat("#0a0a0c", 0.35, 0.55), 0, 0, 0, 36, { shadow: false });
  cyl(recordSpin, 0.05, 0.05, 0.016, basic("#ff9f68", 0.9), 0, 0.004, 0, 16, { shadow: false });
  cyl(deck, 0.008, 0.008, 0.22, steel, 0.3, 0.12, -0.18, 8, { rotZ: Math.PI / 2.6, shadow: false });
  box(deck, 0.16, 0.012, 0.05, dark, 0.22, 0.19, -0.28, { rotY: 0.5, shadow: false });
  chairAt(den, 0, -2.1, Math.PI, "#241d10");
  addCollider("penthouse", -20.2, -15.8, 18.0, 19.4);
  const denBed = new THREE.Group(); denBed.position.set(-20.6, 0, 13.6); denBed.rotation.y = Math.PI / 2; scene.add(denBed);
  box(denBed, 1.9, 0.35, 2.9, mat("#4a3220", 0.7, 0.18), 0, 0.28, 0);
  box(denBed, 1.75, 0.26, 2.75, linenMat, 0, 0.56, 0);
  box(denBed, 1.8, 0.13, 1.3, velvetMat, 0, 0.76, 0.7);
  [-0.4, 0.4].forEach(x => box(denBed, 0.58, 0.15, 0.4, linenMat, x, 0.84, -0.9));
  addCollider("penthouse", -21.6, -19.6, 12.1, 15.1);
  // Records shelf + trophies in the den.
  shelfUnit(scene, -14.6, 19.2, Math.PI, "#ff9f68");
  trophy(scene, -16.4, 0.62, 19.35); trophy(scene, -14.6, 0.62, 19.35); trophy(scene, -12.8, 0.62, 19.35);
  const wireTex = textTexture(512, 300, [
    { text: "RESEARCH WIRE", size: 38, y: 25 },
    { text: String(OVERNIGHT.batches || "overnight candidates"), size: 24, color: "#c8b8ff", y: 78 },
    { text: String(OVERNIGHT.statusLabel || "pending owner decision").slice(0, 56), size: 18, color: "#ffd9a0", y: 112 },
    { text: `funnel: ${String(OVERNIGHT.funnel ? OVERNIGHT.funnel.value : "—").slice(0, 46)}`, size: 20, color: "#d7ffe9", y: 152 },
    { text: `latest ${COMPANY.latestBatch ? COMPANY.latestBatch.id : "—"}: ${String(COMPANY.latestBatch ? COMPANY.latestBatch.result : "no result").slice(0, 34)}`, size: 18, color: "#bfe8ff", y: 198 },
    { text: "simulation only • pending owner • not live", size: 18, color: "#ffc9a8", y: 244 }
  ], { bg: "#101426", color: "#eef4ff" });
  wallBoard(scene, -19.5, 2.6, 12.06, 2.6, 1.5, wireTex, 0);
  // Bar cart + art in the den.
  const cart = new THREE.Group(); cart.position.set(-14.8, 0, 13.4); scene.add(cart);
  box(cart, 1.4, 0.08, 0.6, marbleMat, 0, 0.9, 0);
  box(cart, 1.2, 0.7, 0.45, woodMat, 0, 0.45, 0);
  [-0.6, 0.6].forEach(x => box(cart, 0.06, 0.9, 0.45, brass, x, 0.45, 0, { shadow: false }));
  for (let i = 0; i < 5; i++) cyl(cart, 0.06, 0.06, 0.32, glassMat(["#7ef0c0", "#67c7ff", "#f2c14e", "#ff9de2", "#b48cff"][i], 0.55), -0.5 + i * 0.25, 1.08, 0, 10, { shadow: false });
  addCollider("penthouse", -15.6, -14.0, 13.0, 13.8);
  const denArt = canvasTexture(512, 320, (g, w, h) => {
    g.fillStyle = "#14090a"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#f2c14e"; g.lineWidth = 6; g.strokeRect(18, 18, w - 36, h - 36);
    g.fillStyle = "#ff9f68"; g.beginPath(); g.arc(w * 0.5, h * 0.5, 80, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#14090a"; g.beginPath(); g.arc(w * 0.62, h * 0.4, 62, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#ffe9d4"; g.font = "700 36px system-ui"; g.textAlign = "center"; g.fillText("OWNER", w / 2, h - 40);
  });
  plane(scene, 3.4, 2.1, new THREE.MeshStandardMaterial({ map: denArt, roughness: 0.75 }), -17.5, 4.6, 12.12, { rotY: 0 });
  box(scene, 3.55, 2.25, 0.07, brass, -17.5, 4.6, 12.16, { shadow: false });
  const denLight = new THREE.PointLight("#ffd98a", 0.9, 12, 2); denLight.position.set(-17, 11.8, 16); scene.add(denLight);
  // Fireplace on the den's north wall.
  const fire = new THREE.Group(); fire.position.set(-15.2, 0, 12.35); scene.add(fire);
  box(fire, 1.7, 1.35, 0.55, mat("#3a2a22", 0.85, 0.05), 0, 0.68, 0);
  box(fire, 1.35, 0.8, 0.42, mat("#140b08", 0.9, 0.05), 0, 0.48, 0.12);
  box(fire, 1.85, 0.14, 0.68, marbleMat, 0, 1.42, 0.04, { shadow: false });
  [-0.72, 0.72].forEach(x => cyl(fire, 0.07, 0.07, 0.62, mat("#241812", 0.9, 0.02), x, 0.31, 0.28, 10, { rotZ: Math.PI / 2, shadow: false }));
  const denFlames = [];
  [[-0.18, 0, "#ff7a2e", 0.34], [0.02, 0.05, "#ffb347", 0.42], [0.2, -0.04, "#ff5a1f", 0.3]].forEach(([fx, fz, fc, fs], i) => {
    const flame = new THREE.Mesh(new THREE.ConeGeometry(fs * 0.42, fs, 8), new THREE.MeshBasicMaterial({ color: fc, transparent: true, opacity: 0.82 }));
    flame.position.set(fx, 0.52 + i * 0.08, fz); flame.rotation.z = (i - 1) * 0.12; fire.add(flame); denFlames.push(flame);
  });
  const denFireLight = new THREE.PointLight("#ff8a3c", 0.85, 9, 2); denFireLight.position.set(-15.2, 1.0, 13.0); scene.add(denFireLight);
  // Embers lift out of the fireplace and fade before they reach the mantel.
  const emberCount = 18, emberPos = new Float32Array(emberCount * 3), emberSeed = new Float32Array(emberCount);
  for (let i = 0; i < emberCount; i++) {
    emberSeed[i] = Math.random();
    emberPos[i * 3] = (Math.random() - 0.5) * 0.36;
    emberPos[i * 3 + 1] = 0.55 + emberSeed[i] * 0.9;
    emberPos[i * 3 + 2] = 0.08 + Math.random() * 0.18;
  }
  const emberGeo = new THREE.BufferGeometry();
  emberGeo.setAttribute("position", new THREE.BufferAttribute(emberPos, 3));
  const fireEmbers = new THREE.Points(emberGeo, new THREE.PointsMaterial({ color: "#ffcf7a", size: 0.045, transparent: true, opacity: 0.82, depthWrite: false, blending: THREE.AdditiveBlending }));
  fire.add(fireEmbers);
  function tickEmbers(t) {
    const p = fireEmbers.geometry.attributes.position;
    for (let i = 0; i < emberCount; i++) {
      const s = emberSeed[i], life = (s + t * 0.32) % 1;
      p.setXYZ(i, Math.sin(t * 2.1 + s * 20) * 0.12 * (0.35 + life), 0.55 + life * 1.25, 0.12 + Math.cos(t * 1.6 + s * 15) * 0.07);
    }
    p.needsUpdate = true;
    fireEmbers.material.opacity = 0.55 + Math.sin(t * 3.1) * 0.18;
  }
  addCollider("penthouse", -16.15, -14.25, 12.0, 12.72);

  /* ---------------- great room: dashboard wall ---------------- */
  const dashTex = textTexture(1024, 512, [
    { text: "RUNG WALL", size: 38, y: 24, x: 30 },
    { text: `snapshot floor ${SNAP.floor || "?"} • record ${SNAP.record || "?"} • app ${SNAP.app || SNAP.record || "?"} • NOT LIVE`, size: 20, color: "#8fd8ff", y: 68, x: 30 },
    { text: `OWN BOOK ${OWN.name || "—"}: ${OWN.trades || "—"} trades • ${OWN.tradesPerWeek || "—"}/wk • ${OWN.winRate || "—"}% WR`, size: 25, y: 102, x: 30 },
    { text: `+${OWN.avgPts || "—"} pts • PF ${OWN.profitFactor || "—"} • DD ${OWN.maxDrawdownPts || "—"} pts / ${OWN.maxDrawdownUsd || "—"} • MNQ ${OWN.mnqPnl || "—"}`, size: 22, y: 142, x: 30 },
    { text: `EVAL ${COMPANY.evalBook ? COMPANY.evalBook.name : "—"}: ${COMPANY.evalBook ? COMPANY.evalBook.note : "no result"}`, size: 21, color: "#b8ffe4", y: 180, x: 30 },
    { text: `PAYOUT ${COMPANY.payoutBook ? COMPANY.payoutBook.name : "—"}: ${COMPANY.payoutBook ? COMPANY.payoutBook.tradesPerWeek : "—"}/wk • PF ${COMPANY.payoutBook ? COMPANY.payoutBook.profitFactor : "—"} • ${COMPANY.payoutBook ? COMPANY.payoutBook.pass40 : "—"}`, size: 21, color: "#ffd9a0", y: 216, x: 30 },
    { text: `SIGNAL ${String(SIG.side || "—").toUpperCase()} @ ${SIG.entry != null ? SIG.entry.toLocaleString() : "—"} • stop ${SIG.stop != null ? SIG.stop.toLocaleString() : "—"} • target ${SIG.target != null ? SIG.target.toLocaleString() : "—"} • ${SIG.entryBarTime || "—"} ${SIG.session || ""}`, size: 21, color: "#d7ffe9", y: 254, x: 30 },
    { text: `MARKET ${MARKET.sessionDate || MARKET.asOf || "—"}: ${MF.onExp ? "onExp" : "—"}/${MF.atrLo ? "atrLo" : "—"}/${MF.rngCon ? "rngCon" : "—"} • ON ${MF.overnightRangeVsMedian || "—"}x • ATR ${MF.atrVsMedian || "—"}x • news ${MF.newsAM || MF.newsPM ? "yes" : "no"}`, size: 20, color: "#bfe8ff", y: 292, x: 30 },
    { text: (() => { const lb = liveBatch(); return lb ? `BATCH b${lb.id}: ${clipText(lb.label, 78)}${lb.at ? ` @ ${lb.at}` : ""}` : "BATCH —: no result"; })(), size: 20, color: "#ffb0b8", y: 330, x: 30 },
    { text: `CAMPAIGN ${COMPANY.campaign ? (COMPANY.campaign.status || "RUNNING") : "—"} • target ${COMPANY.campaign ? COMPANY.campaign.id : "—"} • FORWARD ${FORWARD.prospectiveRows || "—"} prospective • ${FORWARD.latestSignalDate || "—"}`, size: 20, color: "#ffe1a8", y: 368, x: 30 },
    { text: `OVERNIGHT ${OVERNIGHT.batches || "—"}: ${OVERNIGHT.statusLabel || "pending owner decision"}`, size: 18, color: "#c8b8ff", y: 406, x: 30 },
    { text: COMPANY.banner || "Research only", size: 18, color: "#8fa9bb", y: 442, x: 30 },
    { text: "signals • bots • market — recorded snapshot only", size: 18, color: "#5f7f95", y: 478, x: 30 }
  ], { bg: "#06101c", color: "#eaf7ff", grid: true });
  // Crew board: each bot's overnight assignment + last shipped result, driven
  // by office/bot_status.json (window.RUNG_BOT_STATUS / fetched bot_status.json)
  // plus day_shift.js sprint lines when they name the bot.
  function clipText(s, n) {
    s = String(s || "").replace(/\s+/g, " ").trim();
    return s.length > n ? s.slice(0, n - 1).trim() + "…" : s;
  }
  function dayShiftHitFor(b) {
    const name = String(b.name || "").toLowerCase();
    const id = String(b.id || "").toLowerCase();
    const hits = DAY_SPRINT.filter(s => {
      const who = String(s.who || "").toLowerCase();
      if (!who) return false;
      if (id === "mausbot") return who.includes("maus") || who.includes("chief");
      return who.includes(name) || who.includes(id);
    });
    return hits.length ? hits.reduce((best, s) => (String(s.result || "").length > String(best.result || "").length ? s : best), hits[0]) : null;
  }
  function dayShiftResultParts(hit) {
    const result = String(hit.result || "").replace(/\s+/g, " ").trim();
    if (result.length < 20 || /^(working|done|live|partial|pending)$/i.test(result)) return null;
    const status = String(hit.status || "").trim();
    const prefix = status && !/^done$/i.test(status) ? `${status}: ` : "";
    return { prefix, result };
  }
  function dayShiftLineFor(b) {
    const hit = dayShiftHitFor(b);
    if (!hit) return "";
    const parts = dayShiftResultParts(hit);
    return parts ? clipText(`${parts.prefix}${parts.result}`, 120) : "";
  }
  function dayShiftTipFor(b) {
    const hit = dayShiftHitFor(b);
    if (!hit) return "";
    const parts = dayShiftResultParts(hit);
    if (!parts) return "";
    const title = String(hit.item || "").replace(/\s+/g, " ").trim();
    return `${title ? `b-line: ${title} — ` : ""}${parts.prefix}${parts.result}`;
  }
  const rosterScr = hudScreen(1024, 460);
  rosterScr.draw = (g, w, h) => {
    hudChrome(g, w, h, "#67c7ff");
    g.textAlign = "left"; g.textBaseline = "top";
    g.fillStyle = "#9fe8ff"; g.font = "800 30px system-ui";
    g.fillText("CREW BOARD", 24, 14);
    const asOf = (crewStatus() || {}).asOf ? `as of ${(crewStatus() || {}).asOf} • ` : "";
    const latestBatch = DAY_SHIFT.latest || {};
    const todayLabel = latestBatch.id ? `today b${latestBatch.id} ${clipText(latestBatch.plain || latestBatch.title || "", 54)}` : "today batch pending";
    const gateToday = /regime|gate/i.test([latestBatch.title || "", ...((DAY_SHIFT.batches || []).slice(0, 4).map(b => b.title || ""))].join(" ")) ||
      DAY_SPRINT.some(s => /regime|gate/i.test(`${s.item || ""} ${s.result || ""}`));
    g.fillStyle = "#5f7f95"; g.font = "600 14px system-ui";
    const pre = `${asOf}crew updates • `;
    const post = gateToday ? " • regime/gate • not paper-ready • snapshot" : " • snapshot, not live";
    g.fillText(pre, 24, 50);
    const preW = g.measureText(pre).width;
    g.fillStyle = gateToday ? "#ffd9a0" : "#9fe8ff";
    g.fillText(todayLabel, 24 + preW, 50);
    const midW = g.measureText(todayLabel).width;
    g.fillStyle = "#5f7f95";
    g.fillText(post, 24 + preW + midW, 50);
    const smap = crewStatusMap();
    const cells = (DATA.bots || []).slice(0, 9);
    const cols = 3, cw = (w - 48) / cols, ch = (h - 76) / 3;
    cells.forEach((b, i) => {
      const cx = 24 + (i % cols) * cw, cy = 76 + Math.floor(i / cols) * ch;
      const st = smap[b.id] || {};
      const assignment = b.floorDoing || st.assignment || b.doing || "no assignment logged";
      const latestLine = dayShiftLineFor(b) || st.lastResult || b.result || "no results yet";
      g.fillStyle = b.colour || "#67c7ff"; g.font = "800 20px system-ui";
      g.fillText(b.name, cx, cy + 1);
      g.fillStyle = "#5f7f95"; g.font = "600 12px system-ui";
      g.fillText(`${b.role} • ${b.state || "—"}`, cx, cy + 23);
      g.fillStyle = "#ffd9a0"; g.font = "700 12px system-ui";
      g.fillText("NOW", cx, cy + 39);
      g.fillStyle = "#eaf7ff"; g.font = "600 15px system-ui";
      wrapLines(g, assignment, cx, cy + 51, cw - 14, 16, 2);
      g.fillStyle = "#7ef0c0"; g.font = "700 12px system-ui";
      g.fillText("LATEST", cx, cy + 87);
      g.fillStyle = "#9fb4c4"; g.font = "600 13px system-ui";
      wrapLines(g, latestLine, cx, cy + 99, cw - 14, 14, 2);
    });
  };
  rosterScr.redraw();
  function refreshCrewStatus() {
    fetch("bot_status.json", { cache: "no-store" }).then(r => (r && r.ok) ? r.json() : null).then(j => {
      if (j && Array.isArray(j.bots) && j.bots.length) { CREW_STATUS = j; rosterScr.redraw(); }
    }).catch(() => {});
  }
  if (/^https?:$/.test(location.protocol)) { refreshCrewStatus(); setInterval(refreshCrewStatus, 60000); }
  const dashG = new THREE.Group(); dashG.position.set(0, 0, -7.8); scene.add(dashG);
  box(dashG, 16.4, 5.6, 0.18, dark, 0, 3.6, -0.1);
  plane(dashG, 15.6, 4.4, new THREE.MeshBasicMaterial({ map: dashTex }), 0, 3.6, 0.02);
  box(dashG, 12.4, 3.4, 0.16, dark, -9.6, 3.1, -0.05);
  const rosterMesh = plane(dashG, 11.8, 3.3, new THREE.MeshBasicMaterial({ map: rosterScr.tex }), -9.6, 3.1, 0.0);
  addTipMesh(rosterMesh, (uv) => {
    if (!uv) return "";
    const w = 1024, h = 460, cols = 3, cw = (w - 48) / cols, ch = (h - 76) / 3;
    const px = uv.x * w, py = (1 - uv.y) * h;
    const col = Math.floor((px - 24) / cw), row = Math.floor((py - 76) / ch);
    if (col < 0 || col > 2 || row < 0 || row > 2) return "";
    const cells = (DATA.bots || []).slice(0, 9);
    const b = cells[row * cols + col];
    if (!b) return "";
    const st = crewStatusMap()[b.id] || {};
    const assignment = b.floorDoing || st.assignment || b.doing || "no assignment logged";
    const latestFull = dayShiftTipFor(b) || st.lastResult || b.result || "no results yet";
    return `${b.name} — ${b.role}\nNOW: ${clipText(assignment, 170)}\nLATEST: ${clipText(latestFull, 280)}`;
  });
  box(dashG, 12.4, 3.4, 0.16, dark, 9.6, 3.1, -0.05);
  const tickerMessages = [
    () => `${OWN.name || "own book"} ${OWN.winRate || "—"}% WR • PF ${(OWN.profitFactor || "—").split(" ")[0]} • ${OWN.tradesPerWeek || "—"}/wk`,
    () => `signal ${String(SIG.side || "—").toUpperCase()} @ ${SIG.entry != null ? SIG.entry.toLocaleString() : "—"} • stop ${SIG.stop != null ? SIG.stop.toLocaleString() : "—"}`,
    () => `payout ${COMPANY.payoutBook ? COMPANY.payoutBook.pass40 : "—"} @40% • eval ${COMPANY.evalBook ? COMPANY.evalBook.pass : "—"} pass`,
    () => `market ${MARKET.sessionDate || MARKET.asOf || "—"}: ${MF.onExp ? "onExp" : "—"}/${MF.atrLo ? "atrLo" : "—"}/${MF.rngCon ? "rngCon" : "—"}`,
    () => `forward ${FORWARD.prospectiveRows || "—"} prospective • latest ${FORWARD.latestSignalDate || "—"}`,
    () => { const lb = liveBatch(); return lb ? `batch b${lb.id}: ${clipText(lb.label, 92)}` : "batch —: no result"; },
    () => { const lv = SIGNALS.live || {}; return `live flags: vixSkip ${lv.vixSkip ? "SKIP" : "off"} (VIX ${lv.vixPrevClose != null ? lv.vixPrevClose : "—"}) • trailGate ${lv.trailGate ? "ON" : "arming"} • memberWatch ${lv.memberWatch || "—"}`; },
    () => `overnight ${OVERNIGHT.batches || "—"}: ${OVERNIGHT.funnel ? OVERNIGHT.funnel.value : (OVERNIGHT.statusLabel || "pending owner decision")}`
  ];
  let tickerIndex = 0, tickerLast = performance.now();
  function drawTicker(g, w, h) {
    g.fillStyle = "#0a1420"; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(103,199,255,.14)"; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(255,217,160,.55)"; g.fillRect(0, 0, 8, h);
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillStyle = "#ffd9a0"; g.font = "700 26px system-ui, Segoe UI, Arial";
    g.fillText(tickerMessages[tickerIndex](), w / 2, 29);
    g.fillStyle = "#8fd8ff"; g.font = "600 17px system-ui, Segoe UI, Arial";
    g.fillText("recorded snapshot • research only • not live", w / 2, 59);
  }
  const tickerTex = canvasTexture(1024, 80, drawTicker);
  const tickerMesh = plane(dashG, 15.6, 1.0, new THREE.MeshBasicMaterial({ map: tickerTex }), 0, 0.8, 0.02);
  addTipMesh(tickerMesh, () => tickerMessages[tickerIndex]());
  neon(dashG, 0, 6.55, 0.1, 15.8, 0.04, "#67c7ff", true).castShadow = false;
  neon(dashG, -8.05, 3.6, 0.1, 0.04, 3.6, "#67c7ff", false).castShadow = false;
  neon(dashG, 8.05, 3.6, 0.1, 0.04, 3.6, "#67c7ff", false).castShadow = false;
  addCollider("penthouse", -8.6, 8.6, -8.4, -7.4);
  const dashLight = new THREE.PointLight("#67c7ff", 0.8, 12, 2); dashLight.position.set(0, 4.5, -5.5); scene.add(dashLight);
  const signTex = textTexture(512, 120, [
    { text: "SUITES", size: 40, y: 18, align: "center", x: 256 },
    { text: "grand stair ↑", size: 26, color: "#ffd9a0", y: 68, align: "center", x: 256 }
  ], { bg: "#140f04", color: "#ffe9c8", grid: false });
  plane(scene, 2.2, 0.55, new THREE.MeshBasicMaterial({ map: signTex }), -17.25, 3.6, -7.72);

  // Animated "PENTHOUSE OS" HUD panel on the north wall.
  function snapAge() {
    const m = String(SNAP.floor || SNAP.record || "").match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
    if (!m) return null;
    const then = new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
    if (isNaN(then)) return null;
    const mins = Math.max(0, Math.round((Date.now() - then.getTime()) / 60000));
    if (mins < 60) return `${mins}m old`;
    const h = Math.floor(mins / 60), r = mins % 60;
    return r ? `${h}h ${r}m old` : `${h}h old`;
  }
  const osScr = hudScreen(512, 320);
  osScr.draw = (g, w, h) => {
    hudChrome(g, w, h, "#67c7ff");
    const now = new Date();
    g.textAlign = "left"; g.textBaseline = "top";
    g.fillStyle = "#9fe8ff"; g.font = "700 20px system-ui";
    g.fillText("PENTHOUSE OS", 26, 20);
    g.fillStyle = "#5f7f95"; g.font = "600 14px system-ui";
    g.fillText("LOCAL UI — NOT LIVE", 26, 46);
    g.fillStyle = "#eaf7ff"; g.font = "800 40px system-ui";
    g.fillText(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }), 26, 66);
    g.fillStyle = "#cfeaff"; g.font = "600 19px system-ui";
    g.fillText(now.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" }).toUpperCase(), 26, 116);
    g.fillStyle = "#5f7f95"; g.font = "600 15px system-ui";
    g.fillText("ZONE", 26, 158);
    g.fillStyle = "#67c7ff"; g.font = "700 22px system-ui";
    g.fillText(zoneName(player.x, player.z, playerY()).toUpperCase(), 26, 178);
    g.fillStyle = "#5f7f95"; g.font = "600 15px system-ui";
    g.fillText("CREW", 26, 216);
    const cc = crewCounts();
    g.fillStyle = "#7ef0c0"; g.font = "700 22px system-ui";
    g.fillText(`${cc.working} WORKING • ${cc.available} AVAIL • ${cc.waiting} WAIT${cc.offline ? ` • ${cc.offline} OFF` : ""}`, 26, 236);
    // Sweep line + mini waveform.
    const t = performance.now() / 1000;
    const sx = 26 + ((t * 90) % (w - 60));
    const grad = g.createLinearGradient(sx - 26, 0, sx + 26, 0);
    grad.addColorStop(0, "rgba(103,199,255,0)"); grad.addColorStop(0.5, "rgba(103,199,255,.35)"); grad.addColorStop(1, "rgba(103,199,255,0)");
    g.fillStyle = grad; g.fillRect(sx - 26, 20, 52, h - 40);
    g.strokeStyle = "rgba(126,240,192,.5)"; g.lineWidth = 2; g.beginPath();
    for (let x = 0; x < w - 52; x += 8) {
      const y = h - 40 + Math.sin(x * 0.09 + t * 2.4) * 7 + Math.sin(x * 0.031 - t * 1.3) * 5;
      x === 0 ? g.moveTo(26 + x, y) : g.lineTo(26 + x, y);
    }
    g.stroke();
    const age = snapAge();
    g.textAlign = "right";
    g.fillStyle = "#67c7ff"; g.font = "700 14px system-ui";
    g.fillText("SYS NOMINAL", w - 26, 22);
    if (age) {
      g.fillStyle = "#5f7f95"; g.font = "600 12px system-ui";
      g.fillText(`SNAP ${age}`, w - 26, 42);
    }
    g.textAlign = "left";
  };
  let osLast = 0;
  function tickOS(now) {
    if (now - osLast < 700) return;
    osLast = now; osScr.redraw();
  }
  function tickTicker(now) {
    if (now - tickerLast < 3200) return;
    tickerLast = now;
    tickerIndex = (tickerIndex + 1) % tickerMessages.length;
    const g = tickerTex.image.getContext("2d");
    drawTicker(g, 1024, 80);
    tickerTex.needsUpdate = true;
  }
  function updateScreenTip() {
    if (!screentipEl) return;
    let text = "";
    if ((locked || touchActive) && !cardOpen && !intercomOpen && tipMeshes.length) {
      raycaster.setFromCamera(center, camera);
      const hits = raycaster.intersectObjects(tipMeshes, false);
      const hit = hits.find(h => h.uv && h.object.userData.tipFn);
      if (hit) text = String(hit.object.userData.tipFn(hit.uv) || "");
    }
    if (text) { screentipEl.textContent = text; screentipEl.style.display = "block"; }
    else screentipEl.style.display = "none";
  }
  const osMesh = plane(scene, 3.4, 2.1, new THREE.MeshBasicMaterial({ map: osScr.tex }), -11.3, 3.6, -7.8);
  box(scene, 3.52, 2.22, 0.07, dark, -11.3, 3.6, -7.85, { shadow: false });

  /* ---------------- great room: lounge, dining, kitchen, bar ---------------- */
  // Lounge.
  plane(scene, 6.4, 4.6, rugMat, 3, 0.035, 10, { rotX: -Math.PI / 2 });
  box(scene, 3.0, 0.5, 1.9, velvetMat, 3.4, 0.55, 12.4);
  box(scene, 0.3, 1.1, 1.9, velvetMat, 4.95, 0.95, 12.4);
  box(scene, 0.2, 0.45, 0.6, linenMat, 2.7, 1.05, 12.0);
  box(scene, 0.2, 0.45, 0.6, linenMat, 2.7, 1.05, 12.8);
  [-0.4, 7.2].forEach(x => {
    box(scene, 0.95, 0.45, 0.95, linenMat, x, 0.42, 9.6);
    box(scene, 0.95, 0.9, 0.2, velvetMat, x, 0.8, 10.05);
    addCollider("penthouse", x - 0.6, x + 0.6, 9.0, 10.4);
  });
  box(scene, 1.5, 0.45, 0.9, marbleMat, 3.4, 0.34, 10.2);
  box(scene, 1.35, 0.32, 0.75, woodMat, 3.4, 0.1, 10.2);
  addCollider("penthouse", 2.5, 4.3, 9.6, 10.8);
  cyl(scene, 0.04, 0.05, 1.7, brass, 8.6, 0.85, 6.8, 10, { shadow: false });
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.55, 18, 1, true), mat("#f2c14e", 0.5, 0.3, "#f2c14e", 0.55)); shade.position.set(8.6, 1.75, 6.8); scene.add(shade);
  const lampLight = new THREE.PointLight("#ffd98a", 0.7, 10, 2); lampLight.position.set(8.6, 1.9, 6.8); scene.add(lampLight);
  addCollider("penthouse", 2.0, 4.8, 11.4, 13.4);
  // Dining.
  const dining = new THREE.Group(); dining.position.set(-5.5, 0, 13.2); scene.add(dining);
  box(dining, 3.2, 0.1, 1.6, marbleMat, 0, 0.78, 0);
  box(dining, 2.9, 0.68, 1.15, woodMat, 0, 0.36, 0);
  [-1.35, 1.35].forEach(x => box(dining, 0.12, 0.68, 1.3, steel, x, 0.36, 0, { shadow: false }));
  for (let i = 0; i < 4; i++) {
    const side = i < 2 ? -1 : 1, off = (i % 2 ? 0.85 : -0.85);
    chairAt(dining, off, side * 1.15, side > 0 ? Math.PI : 0, "#efe8da");
  }
  addCollider("penthouse", -7.6, -3.4, 12.2, 14.2);
  // Kitchen along the south glass.
  box(scene, 11, 0.9, 0.7, panel, -5, 0.45, 19.35);
  box(scene, 11.2, 0.06, 0.85, marbleMat, -5, 0.93, 19.35);
  neon(scene, -5, 0.9, 19.0, 10.6, 0.03, "#67c7ff", true).castShadow = false;
  const island = new THREE.Group(); island.position.set(-5, 0, 16.4); scene.add(island);
  box(island, 2.7, 0.9, 1.15, woodMat, 0, 0.45, 0);
  box(island, 2.9, 0.08, 1.3, marbleMat, 0, 0.94, 0);
  [-0.9, 0.9].forEach(x => box(island, 0.1, 0.9, 1.0, brass, x, 0.45, 0, { shadow: false }));
  for (let i = 0; i < 3; i++) chairAt(island, -0.8 + i * 0.8, 1.9, 0, "#efe8da");
  addCollider("penthouse", -6.6, -3.4, 15.7, 17.1);
  addCollider("penthouse", -10.8, 0.8, 18.9, 19.8);
  // Bar along the east glass.
  const bar = new THREE.Group(); bar.position.set(20.6, 0, 14); scene.add(bar);
  box(bar, 1.0, 2.1, 5.4, panel, 0.4, 1.05, 0);
  for (let i = 0; i < 4; i++) box(bar, 0.9, 0.05, 1.1, steel, 0.4, 0.5 + i * 0.45, 0);
  for (let i = 0; i < 12; i++) cyl(bar, 0.06, 0.06, 0.3, glassMat(["#7ef0c0", "#67c7ff", "#f2c14e", "#ff9de2", "#b48cff", "#4fd6e0"][(i * 5) % 6], 0.55), 0.05 + (i % 4) * 0.22, 1.35 + Math.floor(i / 4) * 0.5, -2 + (i % 3) * 1.6, 10, { shadow: false });
  box(bar, 1.6, 0.08, 5.0, marbleMat, -0.7, 0.95, 0);
  box(bar, 1.3, 0.8, 4.6, woodMat, -0.7, 0.48, 0);
  neon(bar, -0.7, 0.9, 0, 1.5, 4.6, "#f2c14e", false).castShadow = false;
  for (let i = 0; i < 4; i++) chairAt(bar, -1.9, -1.8 + i * 1.2, -Math.PI / 2, "#1b2a38");
  addCollider("penthouse", 19.2, 21.6, 11.2, 16.8);
  // Trophy / record case near the bar.
  const case_ = new THREE.Group(); case_.position.set(21.3, 0, 8.6); scene.add(case_);
  box(case_, 0.5, 1.6, 2.6, dark, 0, 0.8, 0);
  box(case_, 0.42, 1.3, 2.4, glassMat("#f2c14e", 0.25), -0.08, 0.95, 0);
  trophy(case_, 0.1, 0.75, -0.7); trophy(case_, 0.1, 0.75, 0); trophy(case_, 0.1, 0.75, 0.7);
  addCollider("penthouse", 20.9, 21.6, 7.2, 10.0);
  // Art on the west wall.
  const art2 = canvasTexture(512, 320, (g, w, h) => {
    g.fillStyle = "#0a1420"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#67c7ff"; g.lineWidth = 5; g.strokeRect(16, 16, w - 32, h - 32);
    g.fillStyle = "#67c7ff"; g.beginPath(); g.arc(w * 0.5, h * 0.5, 74, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#0a1420"; g.beginPath(); g.arc(w * 0.66, h * 0.38, 60, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#eaf6ff"; g.font = "700 32px system-ui"; g.textAlign = "center"; g.fillText("DUSK", w / 2, h - 36);
  });
  plane(scene, 3.2, 2.0, new THREE.MeshStandardMaterial({ map: art2, roughness: 0.75 }), -22.15, 4.4, -2, { rotY: Math.PI / 2 });
  box(scene, 3.35, 2.15, 0.07, brass, -22.18, 4.4, -2, { shadow: false });
  // Intercom pedestal by the dashboard.
  const intercom = new THREE.Group(); intercom.position.set(-11.6, 0, -6.2); intercom.rotation.y = 0.5; scene.add(intercom);
  box(intercom, 1.4, 1.0, 0.6, dark, 0, 0.5, 0);
  box(intercom, 1.15, 0.65, 0.06, steel, 0, 1.45, -0.16, { rotX: -0.25 });
  plane(intercom, 1.0, 0.5, new THREE.MeshStandardMaterial({ color: "#07130d", emissive: new THREE.Color("#7ef0c0"), emissiveIntensity: 0.85 }), 0, 1.46, -0.13, { rotX: -0.25 });
  for (let i = 0; i < 5; i++) cyl(intercom, 0.05, 0.05, 0.05, basic(["#ff7d8a", "#f2c14e", "#6ee7a8", "#67c7ff", "#b48cff"][i], 0.9), -0.4 + i * 0.2, 1.0, 0.26, 10, { shadow: false });
  neon(intercom, 0, 1.85, -0.18, 1.1, 0.04, "#7ef0c0", true).castShadow = false;
  addCollider("penthouse", -12.5, -10.7, -6.8, -5.6);
  // Plants + chandelier.
  plantPod(scene, -20.6, -5.5); plantPod(scene, 20.8, -4.5); plantPod(scene, -20.8, 9.5);
  const chand = new THREE.Group(); chand.position.set(0, 0, 2); scene.add(chand);
  cyl(chand, 0.9, 0.9, 0.08, brass, 0, 12.5, 0, 24, { shadow: false });
  const haloRing = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.035, 10, 72), new THREE.MeshBasicMaterial({ color: "#67c7ff", transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false }));
  haloRing.position.y = 12.45; haloRing.rotation.x = Math.PI / 2; chand.add(haloRing);
  cyl(chand, 0.05, 0.05, 1.9, steel, 0, 13.45, 0, 8, { shadow: false });
  const chandFlames = [];
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    cyl(chand, 0.04, 0.05, 0.5, basic("#ffd9a0", 0.95), Math.sin(a) * 0.9, 12.2, Math.cos(a) * 0.9, 8, { shadow: false });
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), new THREE.MeshBasicMaterial({ color: "#ffca7a" }));
    flame.position.set(Math.sin(a) * 0.9, 12.52, Math.cos(a) * 0.9); chand.add(flame); chandFlames.push(flame);
  }
  cyl(scene, 1.15, 1.15, 0.09, brass, 0, CEIL_Y - 0.07, 2, 28, { shadow: false });
  cyl(scene, 0.8, 0.8, 0.05, brass, 0, CEIL_Y - 0.13, 2, 24, { shadow: false });
  const grLight = new THREE.PointLight("#ffca7a", 1.1, 24, 2); grLight.position.set(0, 11.8, 2); scene.add(grLight);
  const warm2 = new THREE.PointLight("#ffd98a", 0.6, 14, 2); warm2.position.set(-5, 10.5, 14); scene.add(warm2);
  ceilingFixture(-5, 14, "#f2c14e", CEIL_Y);
  ceilingFixture(12, 2, "#67c7ff", CEIL_Y);

  /* ---------------- great room: kitchen upgrade + bath, powder, laundry ---------------- */
  // Fridge + range + hood + uppers finish the kitchen run.
  box(scene, 0.95, 2.15, 1.15, dark, -11.35, 1.07, 19.2);
  box(scene, 0.9, 0.5, 0.06, steel, -11.35, 1.35, 18.6, { shadow: false });
  box(scene, 0.9, 0.5, 0.06, steel, -11.35, 0.85, 18.6, { shadow: false });
  neon(scene, -11.35, 2.2, 18.62, 0.8, 0.04, "#67c7ff", false).castShadow = false;
  addCollider("penthouse", -11.95, -10.75, 18.55, 19.85);
  box(scene, 0.85, 0.92, 0.75, dark, -7.6, 0.46, 19.3);
  box(scene, 0.9, 0.06, 0.8, steel, -7.6, 0.94, 19.3, { shadow: false });
  box(scene, 0.6, 0.5, 0.04, glassMat("#67c7ff", 0.4), -7.6, 0.62, 18.9, { shadow: false });
  for (let i = 0; i < 4; i++) cyl(scene, 0.11, 0.11, 0.03, dark, -7.85 + (i % 2) * 0.5, 0.98, 19.1 + Math.floor(i / 2) * 0.4, 12, { shadow: false });
  box(scene, 0.95, 0.55, 0.7, steel, -7.6, 2.85, 19.45, { shadow: false });
  cyl(scene, 0.09, 0.09, 1.9, steel, -7.6, 1.9, 19.55, 10, { shadow: false });
  for (let i = 0; i < 6; i++) box(scene, 0.85, 0.7, 0.34, panel, -9.6 + i * 0.95, 2.85, 19.55, { shadow: false });
  neon(scene, -5, 2.35, 19.6, 10.6, 0.03, "#ffd9a0", true).castShadow = false;
  // Full bathroom along the south glass, east of the lounge.
  addWall("penthouse", 12.1, 14.8, 5.0, 0.3, CEIL_Y, panel);
  addWall("penthouse", 9.6, 15.75, 0.3, 1.9, CEIL_Y, panel);
  addWall("penthouse", 9.6, 19.15, 0.3, 1.3, CEIL_Y, panel);
  addWall("penthouse", 9.6, 17.6, 0.3, 1.8, CEIL_Y - 3, panel, 3);
  addWall("penthouse", 14.6, 17.25, 0.3, 4.9, CEIL_Y, panel);
  neon(scene, 9.78, 2.7, 19.0, 0.04, 1.7, "#9fd8ff", false).castShadow = false;
  neon(scene, 9.78, 2.7, 15.5, 1.4, 0.04, "#9fd8ff", true).castShadow = false;
  const bathTex = textTexture(256, 80, [{ text: "BATH", size: 34, y: 16, align: "center", x: 128 }, { text: "suite bath", size: 18, color: "#8fd8ff", y: 50, align: "center", x: 128 }], { bg: "#0a1826", color: "#eaf7ff" });
  plane(scene, 1.1, 0.36, new THREE.MeshBasicMaterial({ map: bathTex }), 9.8, 3.4, 17.6, { rotY: Math.PI / 2 });
  box(scene, 3.6, 0.58, 1.3, linenMat, 12.1, 0.29, 15.7);
  box(scene, 3.3, 0.4, 1.0, mat("#bfe6f2", 0.3, 0.1, "#67c7ff", 0.12), 12.1, 0.36, 15.7);
  box(scene, 3.7, 0.08, 1.4, marbleMat, 12.1, 0.6, 15.7);
  addCollider("penthouse", 10.2, 14.0, 14.9, 16.5);
  cyl(scene, 0.24, 0.2, 0.42, linenMat, 12.2, 0.21, 18.75, 14);
  box(scene, 0.46, 0.6, 0.2, linenMat, 12.2, 0.75, 18.98);
  addCollider("penthouse", 11.85, 12.55, 18.35, 19.15);
  box(scene, 0.85, 0.82, 0.55, panel, 14.15, 0.41, 17.6);
  cyl(scene, 0.26, 0.22, 0.14, marbleMat, 14.15, 0.88, 17.6, 16);
  plane(scene, 0.7, 0.8, new THREE.MeshStandardMaterial({ color: "#0d1a24", roughness: 0.08, metalness: 0.45 }), 14.42, 1.75, 17.6, { rotY: -Math.PI / 2 });
  addCollider("penthouse", 13.7, 14.55, 17.1, 18.1);
  cyl(scene, 0.025, 0.025, 0.9, brass, 14.35, 1.3, 16.6, 8, { shadow: false });
  cyl(scene, 0.12, 0.12, 0.04, basic("#ffd9a0", 0.95), 14.33, 1.78, 16.6, 10, { shadow: false });
  const bathLight = new THREE.PointLight("#bfe8ff", 0.75, 10, 2); bathLight.position.set(12.1, 7.5, 17.3); scene.add(bathLight);
  plantPod(scene, 15.6, 14.9);
  // Laundry / utility beside the bath.
  addWall("penthouse", 17, 16, 4.0, 0.3, CEIL_Y, panel);
  addWall("penthouse", 15, 16.6, 0.3, 1.2, CEIL_Y, panel);
  addWall("penthouse", 15, 18.0, 0.3, 1.6, CEIL_Y, panel);
  addWall("penthouse", 15, 19.27, 0.3, 0.95, CEIL_Y, panel);
  addWall("penthouse", 19, 16.6, 0.3, 1.2, CEIL_Y, panel);
  addWall("penthouse", 19, 19.325, 0.3, 1.05, CEIL_Y, panel);
  addWall("penthouse", 19, 18.0, 0.3, 1.6, CEIL_Y - 3, panel, 3);
  const launTex = textTexture(256, 80, [{ text: "LAUNDRY", size: 30, y: 16, align: "center", x: 128 }, { text: "utility", size: 18, color: "#8fd8ff", y: 50, align: "center", x: 128 }], { bg: "#0a1826", color: "#eaf7ff" });
  plane(scene, 1.2, 0.36, new THREE.MeshBasicMaterial({ map: launTex }), 18.82, 3.4, 18, { rotY: -Math.PI / 2 });
  [[15.7, "#dfe8ee"], [16.9, "#8fa9bb"]].forEach(([wx, wc], i) => {
    box(scene, 0.95, 0.95, 0.8, mat(wc, 0.5, 0.3), wx, 0.48, 16.7);
    cyl(scene, 0.26, 0.26, 0.06, glassMat("#67c7ff", 0.35), wx, 0.5, 16.27, 16, { rotX: Math.PI / 2 });
    box(scene, 0.9, 0.08, 0.7, dark, wx, 0.99, 16.7);
    addCollider("penthouse", wx - 0.55, wx + 0.55, 16.15, 17.25);
  });
  box(scene, 0.7, 0.5, 0.6, steel, 15.6, 0.95, 18.6);
  cyl(scene, 0.24, 0.2, 0.16, linenMat, 15.6, 1.28, 18.6, 14);
  addCollider("penthouse", 15.2, 16.0, 18.2, 19.0);
  box(scene, 2.4, 0.06, 0.4, steel, 17.6, 1.9, 16.65, { shadow: false });
  for (let i = 0; i < 4; i++) cyl(scene, 0.09, 0.09, 0.3, glassMat(["#7ef0c0", "#67c7ff", "#f2c14e", "#ff9de2"][i], 0.55), 16.6 + i * 0.5, 2.1, 16.65, 10, { shadow: false });
  box(scene, 0.6, 0.9, 0.6, woodMat, 18.4, 0.45, 19.3);
  addCollider("penthouse", 18.0, 18.8, 18.9, 19.7);
  const launLight = new THREE.PointLight("#cfe8ff", 0.55, 9, 2); launLight.position.set(17, 5, 18); scene.add(launLight);
  // Powder room off the great room's west side.
  addWall("penthouse", -17.7, 2.55, 0.3, 2.1, CEIL_Y, panel);
  addWall("penthouse", -17.7, 5.85, 0.3, 1.3, CEIL_Y, panel);
  addWall("penthouse", -17.7, 4.4, 0.3, 1.6, CEIL_Y - 3, panel, 3);
  addWall("penthouse", -20, 1.5, 4.6, 0.3, CEIL_Y, panel);
  addWall("penthouse", -20, 6.5, 4.6, 0.3, CEIL_Y, panel);
  const powTex = textTexture(256, 80, [{ text: "POWDER", size: 30, y: 16, align: "center", x: 128 }, { text: "guests", size: 18, color: "#8fd8ff", y: 50, align: "center", x: 128 }], { bg: "#0a1826", color: "#eaf7ff" });
  plane(scene, 1.1, 0.34, new THREE.MeshBasicMaterial({ map: powTex }), -17.55, 3.4, 4.4, { rotY: -Math.PI / 2 });
  cyl(scene, 0.24, 0.2, 0.42, linenMat, -21.8, 0.21, 5.6, 14);
  box(scene, 0.46, 0.6, 0.2, linenMat, -21.8, 0.75, 5.35);
  addCollider("penthouse", -22.2, -21.4, 5.2, 5.9);
  cyl(scene, 0.07, 0.09, 0.85, linenMat, -18.6, 0.42, 5.9, 12);
  cyl(scene, 0.28, 0.22, 0.14, marbleMat, -18.6, 0.88, 5.9, 16);
  plane(scene, 0.55, 0.65, new THREE.MeshStandardMaterial({ color: "#0d1a24", roughness: 0.08, metalness: 0.45 }), -18.6, 1.7, 6.32, { rotY: Math.PI });
  addCollider("penthouse", -19.0, -18.2, 5.5, 6.3);
  const powLight = new THREE.PointLight("#ffd9a0", 0.5, 8, 2); powLight.position.set(-20, 4.5, 4); scene.add(powLight);

  /* ---------------- grand staircase (no elevator) ---------------- */
  const STAIR = { x: -18.5, zBot: -8.6, zTop: -31.6 };
  for (let i = 0; i < 20; i++) {
    const top = (i + 1) * 0.4, zc = -9 - (i + 0.5) * 1.15;
    box(scene, 5, top, 1.18, marbleMat, STAIR.x, top / 2, zc);
    box(scene, 5, 0.035, 0.07, brass, STAIR.x, top + 0.02, -9 - i * 1.15, { shadow: false });
  }
  // Glass balustrades along both sides of the flight.
  const railLen = Math.hypot(23, 8) + 0.6, railAng = Math.atan2(8, 23);
  [-20.85, -16.15].forEach(rx => {
    const rail = box(scene, 0.06, 0.06, railLen, steel, rx, 5.1, -20.5, { shadow: false });
    rail.rotation.x = railAng;
    for (let i = 0; i < 5; i++) {
      const pz = -10.5 - i * 4.6, py = 0.4 + ((-9 - pz) / 23) * 7.4;
      box(scene, 0.05, 0.9, 0.05, steel, rx, py + 0.45, pz, { shadow: false });
    }
  });
  cyl(scene, 0.16, 0.2, 1.1, brass, STAIR.x - 2.4, 0.55, -8.4, 14);
  const newelBall = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 12), brass); newelBall.position.set(STAIR.x - 2.4, 1.25, -8.4); scene.add(newelBall);
  // Landing rails on the south edge, either side of the stair mouth (x -20.9..-16.1).
  addWall("penthouse", -21.45, -32, 1.1, 0.15, 1.1, glassMat("#bfe8ff", 0.3), UPPER_Y);
  addWall("penthouse", -14.55, -32, 3.1, 0.15, 1.1, glassMat("#bfe8ff", 0.3), UPPER_Y);
  // Invisible side guards so players stay on the stair.
  addCollider("penthouse", -22, -20.9, -32, -9);
  addCollider("penthouse", -16.1, -13, -32, -9);
  const hallLight = new THREE.PointLight("#ffd9a0", 0.8, 16, 2); hallLight.position.set(-18.5, 10.8, -18); scene.add(hallLight);
  ceilingFixture(-18.5, -30, "#f2c14e", CEIL_Y);

  /* ---------------- suite level: corridor, hall, eight suites ---------------- */
  const roomDefs = [
    { id: "flux", name: "Flux Suite", x1: -10, x2: -2, z1: -34, z2: -20, accent: "#4fd6e0", row: "n", doorX: -6 },
    { id: "vega", name: "Vega Suite", x1: -2, x2: 6, z1: -34, z2: -20, accent: "#67c7ff", row: "n", doorX: 2 },
    { id: "halo", name: "Halo Suite", x1: 6, x2: 14, z1: -34, z2: -20, accent: "#b48cff", row: "n", doorX: 10 },
    { id: "scale", name: "Scale Suite", x1: 14, x2: 22, z1: -34, z2: -20, accent: "#ff7d8a", row: "n", doorX: 18 },
    { id: "pocket", name: "Pocket Suite", x1: -10, x2: -2, z1: -17, z2: -8, accent: "#b6e26b", row: "s", doorX: -6 },
    { id: "pixel", name: "Pixel Suite", x1: -2, x2: 6, z1: -17, z2: -8, accent: "#ff9de2", row: "s", doorX: 2 },
    { id: "yard", name: "Yard Suite", x1: 6, x2: 14, z1: -17, z2: -8, accent: "#7ef0c0", row: "s", doorX: 10 },
    { id: "till", name: "Till Suite", x1: 14, x2: 22, z1: -17, z2: -8, accent: "#ff9f68", row: "s", doorX: 18 }
  ];
  roomDefs.forEach(r => {
    r.cx = (r.x1 + r.x2) / 2; r.cz = (r.z1 + r.z2) / 2;
    r.doorZ = r.row === "n" ? r.z2 : r.z1;
    r.homeZ = r.row === "n" ? r.z2 - 2.4 : r.z1 + 2.4;
  });
  // Corridor walls at z=-21 (north suite doors) and z=-18 (south suite doors).
  function corridorWall(z) {
    const doors = roomDefs.map(r => r.doorX).sort((a, b) => a - b);
    let cur = -10;
    doors.forEach(dx => {
      if (dx - 0.85 > cur) addWall("penthouse", (cur + dx - 0.85) / 2, z, dx - 0.85 - cur, 0.34, CEIL_Y - UPPER_Y, panel, UPPER_Y);
      cur = dx + 0.85;
    });
    if (22 - cur > 0.1) addWall("penthouse", (cur + 22) / 2, z, 22 - cur, 0.34, CEIL_Y - UPPER_Y, panel, UPPER_Y);
  }
  corridorWall(-20); corridorWall(-17);
  // Column dividers between suites.
  [-2, 6, 14].forEach(x => {
    addWall("penthouse", x, -27, 0.34, 14, CEIL_Y - UPPER_Y, panel, UPPER_Y);   // north row z -34..-20
    addWall("penthouse", x, -12.5, 0.34, 9, CEIL_Y - UPPER_Y, panel, UPPER_Y);  // south row z -17..-8
  });
  // West suite walls x=-10 (hallway side), open at the corridor junction.
  addWall("penthouse", -10, -27, 0.34, 14, CEIL_Y - UPPER_Y, panel, UPPER_Y);
  addWall("penthouse", -10, -12.5, 0.34, 9, CEIL_Y - UPPER_Y, panel, UPPER_Y);
  // Hallway east edge is x=-10 above; corridor junction z -20..-17 stays open.
  // Door name plates above each suite door.
  roomDefs.forEach(r => {
    const plate = textTexture(384, 96, [
      { text: r.name, size: 34, y: 26, align: "center", x: 192 },
      { text: "suite", size: 20, color: "#8fd8ff", y: 64, align: "center", x: 192 }
    ], { bg: "#081320", color: "#e8fbff" });
    const py = UPPER_Y + 2.9, pz = r.doorZ + (r.row === "n" ? 0.22 : -0.22);
    plane(U8, 1.7, 0.45, new THREE.MeshBasicMaterial({ map: plate }), r.doorX, py - UPPER_Y, pz, { rotY: r.row === "n" ? 0 : Math.PI });
    const mz = r.row === "n" ? r.z2 + 0.55 : r.z1 - 0.55;
    plane(U8, 1.9, 0.9, rugMat, r.doorX, 0.02, mz, { rotX: -Math.PI / 2 });
  });
  const miamiTex = canvasTexture(512, 256, (g, w, h) => {
    g.fillStyle = "#140a1e"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#ff9f68"; g.beginPath(); g.arc(w * 0.5, h * 0.62, 70, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#140a1e"; g.fillRect(0, h * 0.62, w, h * 0.38);
    g.fillStyle = "#0a1420";
    for (let i = 0; i < 14; i++) { const bw = 12 + ((i * 37) % 30), bh = 30 + ((i * 53) % 90); g.fillRect(20 + i * 34, h * 0.62 - bh, bw, bh); }
    g.fillStyle = "#ffd9a0"; g.font = "700 44px system-ui"; g.textAlign = "center"; g.fillText("MIAMI", w / 2, 52);
  });
  plane(U8, 2.2, 1.1, new THREE.MeshStandardMaterial({ map: miamiTex, roughness: 0.8 }), -2, 1.9, -19.82);
  box(U8, 2.3, 1.2, 0.06, brass, -2, 1.9, -19.86, { shadow: false });
  const corrLight = new THREE.PointLight("#cfe8ff", 0.7, 18, 2); corrLight.position.set(5, 13, -18.5); scene.add(corrLight);
  const landLight = new THREE.PointLight("#ffd9a0", 0.7, 12, 2); landLight.position.set(-16, 12.8, -33); scene.add(landLight);

  // Ensuite bath pod in the suite's door-side east corner. Open corner, glass partitions.
  function ensuite(r, north, x1, x2, z1, z2) {
    const px1 = x2 - 3.3, px2 = x2 - 0.45;                 // pod x span
    const pd = 3.3;                                        // pod depth from door wall
    const pzA = north ? z2 - pd : z1 + 0.45;                 // wall side (against door wall)
    const pzB = north ? z2 - 0.45 : z1 + pd;               // open side
    const pz1 = Math.min(pzA, pzB), pz2 = Math.max(pzA, pzB);
    const backZ = north ? pz1 : pz2;                       // partition opposite the door wall
    // West partition with a door gap; back partition solid glass.
    const gapC = north ? pz2 - 0.9 : pz1 + 0.9;
    addWall("penthouse", px1, (pz1 + gapC - 0.6) / 2, 0.12, gapC - 0.6 - pz1, 2.7, glassMat("#bfe8ff", 0.26), UPPER_Y);
    addWall("penthouse", px1, (gapC + 0.6 + pz2) / 2, 0.12, pz2 - (gapC + 0.6), 2.7, glassMat("#bfe8ff", 0.26), UPPER_Y);
    addWall("penthouse", (px1 + px2) / 2, backZ, px2 - px1, 0.12, 2.7, glassMat("#bfe8ff", 0.26), UPPER_Y);
    // Shower at the back-east corner, toilet west, sink on the back wall.
    const shX = px2 - 0.85, shZ = backZ + (north ? 0.85 : -0.85);
    box(U8, 0.95, 0.14, 0.95, marbleMat, shX, 0.07, shZ);
    box(U8, 0.95, 1.9, 0.05, glassMat("#bfe8ff", 0.3), shX, 1.0, shZ + (north ? 0.45 : -0.45));
    cyl(U8, 0.03, 0.03, 0.5, steel, shX, 2.1, shZ + (north ? 0.3 : -0.3), 8, { shadow: false });
    cyl(U8, 0.16, 0.16, 0.05, steel, shX, 2.32, shZ + (north ? 0.3 : -0.3), 12, { shadow: false });
    addCollider("penthouse", px2 - 1.35, px2 - 0.3, Math.min(shZ, backZ) - 0.1, Math.max(shZ, backZ) + 0.6);
    const tX = px1 + 0.85, tZ = backZ + (north ? 0.85 : -0.85);
    cyl(U8, 0.24, 0.2, 0.42, linenMat, tX, 0.21, tZ, 14);
    box(U8, 0.46, 0.62, 0.2, linenMat, tX, 0.75, tZ + (north ? -0.28 : 0.28));
    addCollider("penthouse", tX - 0.32, tX + 0.32, tZ - 0.4, tZ + 0.4);
    const sX = (px1 + px2) / 2 - 0.4, sZ = backZ + (north ? 0.45 : -0.45);
    cyl(U8, 0.07, 0.09, 0.85, linenMat, sX, 0.42, sZ, 12);
    cyl(U8, 0.3, 0.24, 0.16, marbleMat, sX, 0.9, sZ, 16);
    plane(U8, 0.6, 0.7, new THREE.MeshStandardMaterial({ color: "#0d1a24", roughness: 0.1, metalness: 0.4 }), sX, 1.9, backZ + (north ? -0.05 : 0.05), { rotY: north ? 0 : Math.PI });
    addCollider("penthouse", sX - 0.38, sX + 0.38, Math.min(sZ, backZ) - 0.15, Math.max(sZ, backZ) + 0.35);
    r.ensuite = { x: (px1 + px2) / 2, z: (pz1 + pz2) / 2, x1: px1, x2: px2, z1: pz1, z2: pz2 };
  }

  function buildSuite(r) {
    const north = r.row === "n";
    const x1 = r.x1 + 0.5, x2 = r.x2 - 0.5, z1 = r.z1 + 0.5, z2 = r.z2 - 0.5;
    const cx = (x1 + x2) / 2;
    // Rug.
    plane(U8, Math.min(4.6, x2 - x1 - 1), Math.min(3.2, z2 - z1 - 1), rugMat, cx, 0.04, (z1 + z2) / 2, { rotX: -Math.PI / 2 });
    // Bed along the outer wall, west end. Headboard toward the glass.
    const bedX = x1 + 1.7, bedZ = north ? z1 + 1.7 : z2 - 1.7;
    const bedG = new THREE.Group(); bedG.position.set(bedX, 0, bedZ); bedG.rotation.y = north ? -Math.PI / 2 : Math.PI / 2; U8.add(bedG);
    box(bedG, 1.7, 0.32, 2.5, mat("#4a3220", 0.7, 0.18), 0, 0.26, 0);
    box(bedG, 1.55, 0.24, 2.35, linenMat, 0, 0.52, 0);
    box(bedG, 1.6, 0.12, 1.15, velvetMat, 0, 0.72, 0.6);
    box(bedG, 1.5, 0.15, 0.4, linenMat, 0, 0.76, -0.85);
    box(bedG, 0.14, 1.0, 2.5, mat("#3a2718", 0.72, 0.16), -0.9, 0.55, 0);
    addCollider("penthouse", bedX - 1.35, bedX + 1.35, bedZ - 0.95, bedZ + 0.95);
    // Desk against the outer wall, east of the bed — clear of the door.
    const deskX = x2 - 2.0, deskZ = north ? z1 + 1.15 : z2 - 1.15;
    deskUnit(U8, deskX, deskZ, north ? 0 : Math.PI, r.accent, { screenIntensity: 0.7 });
    chairAt(U8, deskX, deskZ + (north ? 1.0 : -1.0), north ? 0 : Math.PI, "#16222e");
    r.console = { x: deskX, z: deskZ + (north ? 1.5 : -1.5) };
    // Ensuite in the door-side east corner.
    ensuite(r, north, x1, x2, z1, z2);
    // Shelf on the west wall, floor lamp beside the desk.
    shelfUnit(U8, x1 + 0.72, north ? z1 + 6.2 : z2 - 6.2, Math.PI / 2, r.accent);
    const lampX = deskX - 1.3, lampZ = deskZ + (north ? 1.6 : -1.6);
    cyl(U8, 0.15, 0.2, 0.45, brass, lampX, 0.22, lampZ, 12, { shadow: false });
    cyl(U8, 0.02, 0.03, 1.4, steel, lampX, 1.05, lampZ, 8, { shadow: false });
    cyl(U8, 0.26, 0.4, 0.34, linenMat, lampX, 1.85, lampZ, 16, { shadow: false });
    addCircleCollider("penthouse", lampX, lampZ, 0.35);
    // JARVIS-style status screen on the outer wall above the desk.
    const botData = (DATA.bots || []).find(b => b.room === r.id);
    const scr = hudScreen(512, 288);
    scr.draw = (g, w, h) => {
      hudChrome(g, w, h, r.accent);
      g.textAlign = "left"; g.textBaseline = "top";
      g.fillStyle = "#9fe8ff"; g.font = "700 20px system-ui";
      g.fillText("RUNG // SUITE CONSOLE", 26, 20);
      g.fillStyle = "#eaf7ff"; g.font = "800 46px system-ui";
      g.fillText(botData ? botData.name : r.name, 26, 46);
      g.fillStyle = r.accent; g.font = "600 20px system-ui";
      g.fillText(`${String(botData && botData.role || "suite").toUpperCase()} • ${String(botData && botData.state || "offline").toUpperCase()}`, 26, 102);
      g.fillStyle = "#5f7f95"; g.font = "600 15px system-ui";
      g.fillText("ASSIGNMENT", 26, 138);
      g.fillStyle = "#cfeaff"; g.font = "500 19px system-ui";
      wrapLines(g, String(botData && (botData.floorDoing || botData.doing) || "No results yet."), 26, 160, w - 52, 24, 3);
      for (let i = 0; i < 6; i++) {
        const bh = 18 + ((i * 37 + r.accent.length * 11) % 46);
        g.fillStyle = i === 2 ? "#ffffff" : r.accent;
        g.globalAlpha = i === 2 ? 0.9 : 0.4 + (i % 3) * 0.2;
        g.fillRect(w - 120 + i * 18, h - 46 - bh, 12, bh);
      }
      g.globalAlpha = 1;
      g.fillStyle = r.accent; g.font = "700 15px system-ui";
      g.fillText("● SNAPSHOT ONLY — NOT LIVE", 26, h - 32);
    };
    scr.redraw();
    const scrZ = north ? r.z1 - 0.28 : r.z2 - 0.32;
    const scrRot = north ? 0 : Math.PI;
    const scrMesh = plane(U8, 2.3, 1.29, new THREE.MeshBasicMaterial({ map: scr.tex }), deskX, 2.55, scrZ, { rotY: scrRot });
    addTipMesh(scrMesh, () => {
      const doing = String(botData && (botData.floorDoing || botData.doing) || "No results yet.");
      const res = String(botData && botData.result || "").replace(/\s+/g, " ").trim();
      return `${(botData && botData.name) || r.name} — ${String((botData && botData.role) || r.themeLabel || "suite").toUpperCase()}\n${clipText(doing, 220)}${res ? `\n${clipText(res, 280)}` : ""}`;
    });
    box(U8, 2.42, 1.41, 0.07, dark, deskX, 2.55, north ? scrZ - 0.06 : scrZ + 0.06, { shadow: false });
    // Accent board on the inside of the door wall.
    const boardTex = textTexture(512, 220, [
      { text: r.name, size: 36, y: 24, align: "center", x: 256 },
      { text: String(r.themeLabel || "SUITE").toUpperCase(), size: 22, color: r.accent, y: 80, align: "center", x: 256 },
      { text: "recorded snapshot • not live", size: 18, color: "#8fa9bb", y: 130, align: "center", x: 256 }
    ], { bg: "#081320", color: "#e8fbff" });
    const by = north ? r.z2 - 0.22 : r.z1 + 0.22;
    wallBoard(U8, cx, 2.1, by, Math.min(3.4, x2 - x1 - 2), 1.5, boardTex, north ? Math.PI : 0);
    suiteGlow(cx, (z1 + z2) / 2, r.accent);
  }
  const THEME_LABELS = { flux: "market data", vega: "research", halo: "product", scale: "risk", pocket: "mobile", pixel: "game lab", yard: "floor ops", till: "records" };
  roomDefs.forEach(r => { r.themeLabel = THEME_LABELS[r.id] || "suite"; buildSuite(r); });

  /* ---------------- terrace: pool, loungers, string lights ---------------- */
  // Pool (sunken visual, fenced by collider).
  box(scene, 7.5, 0.5, 26, mat("#b8ac93", 0.9, 0.05), 29, -0.25, -2);
  plane(scene, 6.6, 24.6, waterMat, 29, -0.06, -2, { rotX: -Math.PI / 2 });
  neon(scene, 29, 0.02, -15.2, 7.0, 0.06, "#67c7ff", true).castShadow = false;
  neon(scene, 29, 0.02, 11.2, 7.0, 0.06, "#67c7ff", true).castShadow = false;
  addCollider("penthouse", 25.2, 32.8, -15.4, 11.4);
  // Loungers + umbrellas.
  [-12, 14].forEach((lz, i) => {
    const lg = new THREE.Group(); lg.position.set(24.6, 0, lz); lg.rotation.y = Math.PI / 2 + (i ? 0.2 : -0.15); scene.add(lg);
    box(lg, 0.7, 0.35, 1.9, linenMat, 0, 0.3, 0);
    box(lg, 0.7, 0.9, 0.18, velvetMat, 0, 0.75, -0.85);
    box(lg, 0.5, 0.12, 0.9, woodMat, 0, 0.5, 0.55, { rotX: -0.5 });
    addCollider("penthouse", 24.0, 25.2, lz - 1.1, lz + 1.1);
    cyl(scene, 0.05, 0.05, 2.3, steel, 25.9, 1.15, lz + 0.9, 8, { shadow: false });
    const um = new THREE.Mesh(new THREE.ConeGeometry(1.3, 0.6, 10, 1, true), mat(i ? "#7a4a5a" : "#2b4a6e", 0.8, 0.05)); um.position.set(25.9, 2.5, lz + 0.9); scene.add(um);
  });
  // Outdoor bar counter on the terrace's south edge.
  box(scene, 3.2, 1.0, 0.8, marbleMat, 33.2, 0.5, 16);
  box(scene, 2.8, 0.75, 0.6, woodMat, 33.2, 0.37, 16);
  addCollider("penthouse", 31.4, 34.0, 15.4, 16.6);
  // Planters + palms on the terrace.
  [[23.5, -30], [23.5, 17], [33.2, -30]].forEach(([px, pz]) => plantPod(scene, px, pz));
  // Glass railings with steel caps.
  function rail(x1, z1, x2, z2) {
    const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2, w = Math.abs(x2 - x1) || 0.15, d = Math.abs(z2 - z1) || 0.15;
    addWall("penthouse", cx, cz, Math.max(w, 0.15), Math.max(d, 0.15), 1.05, glassMat("#bfe8ff", 0.28), 0);
    box(scene, Math.max(w, 0.2), 0.07, Math.max(d, 0.2), steel, cx, 1.08, cz, { shadow: false });
  }
  rail(34, -34, 34, 20); rail(22, 20, 34, 20); rail(22, -34, 34, -34);
  // String lights from the building to the railing.
  const bulbGeo = new THREE.SphereGeometry(0.07, 8, 6);
  const bulbMat = new THREE.MeshBasicMaterial({ color: "#ffd9a0" });
  for (let s = 0; s < 3; s++) {
    const z = -18 + s * 14;
    for (let i = 0; i <= 12; i++) {
      const t = i / 12, x = 22.5 + t * 11, y = 3.4 - Math.sin(t * Math.PI) * 0.9;
      const b = new THREE.Mesh(bulbGeo, bulbMat); b.position.set(x, y, z); scene.add(b);
    }
  }
  const terrLight = new THREE.PointLight("#ffca7a", 0.9, 20, 2); terrLight.position.set(28, 5, -2); scene.add(terrLight);


  /* ---------------- ambient life: dust, steam, pool floats ---------------- */
  const ambientMotes = [];
  function makeMotes(count, cx, cy, cz, sx, sy, sz, color, size, opacity, speed) {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * sx;
      pos[i * 3 + 1] = (Math.random() - 0.5) * sy;
      pos[i * 3 + 2] = (Math.random() - 0.5) * sz;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
    pts.position.set(cx, cy, cz);
    scene.add(pts);
    ambientMotes.push({ points: pts, cy, phase: Math.random() * Math.PI * 2, speed, baseOpacity: opacity, bobSpeed: 0.25 + Math.random() * 0.35 });
    return pts;
  }
  makeMotes(150, 0, 5.4, 6, 40, 9.5, 22, "#9fd8ff", 0.032, 0.30, 0.006);
  makeMotes(90, 5, 12.2, -21, 30, 5, 12, "#67c7ff", 0.028, 0.24, -0.005);
  makeMotes(70, 28.5, 2.2, -2, 10, 4, 24, "#ffd9a0", 0.042, 0.26, 0.004);
  function tickAmbientMotes(t, dt) {
    for (const m of ambientMotes) {
      m.points.rotation.y += dt * m.speed;
      m.points.position.y = m.cy + Math.sin(t * m.bobSpeed + m.phase) * 0.18;
      m.points.material.opacity = m.baseOpacity * (0.72 + Math.sin(t * 0.7 + m.phase) * 0.28);
    }
  }

  // Espresso machine on the kitchen counter with rising steam.
  const coffee = new THREE.Group(); coffee.position.set(-8.6, 0, 19.05); scene.add(coffee);
  box(coffee, 0.64, 0.72, 0.58, mat("#141d28", 0.38, 0.62), 0, 1.30, 0);
  box(coffee, 0.58, 0.34, 0.05, steel, 0, 1.18, -0.29, { shadow: false });
  box(coffee, 0.42, 0.08, 0.34, dark, 0, 1.02, -0.12);
  cyl(coffee, 0.07, 0.06, 0.12, linenMat, 0, 1.12, -0.12, 12, { shadow: false });
  neon(coffee, 0, 1.62, -0.30, 0.5, 0.035, "#ff9f68", false).castShadow = false;
  addCircleCollider("penthouse", -8.6, 18.65, 0.48);
  const steamCount = 22;
  const steamPos = new Float32Array(steamCount * 3);
  const steamSeed = new Float32Array(steamCount);
  for (let i = 0; i < steamCount; i++) {
    steamSeed[i] = Math.random();
    steamPos[i * 3] = (Math.random() - 0.5) * 0.22;
    steamPos[i * 3 + 1] = steamSeed[i] * 1.35;
    steamPos[i * 3 + 2] = (Math.random() - 0.5) * 0.22;
  }
  const steamGeo = new THREE.BufferGeometry();
  steamGeo.setAttribute("position", new THREE.BufferAttribute(steamPos, 3));
  const steam = new THREE.Points(steamGeo, new THREE.PointsMaterial({ color: "#e8fbff", size: 0.055, transparent: true, opacity: 0.34, depthWrite: false }));
  steam.position.set(-8.6, 1.72, 18.86);
  scene.add(steam);
  function tickSteam(t) {
    const p = steam.geometry.attributes.position;
    for (let i = 0; i < steamCount; i++) {
      const s = steamSeed[i];
      p.setXYZ(i, Math.sin(t * 1.7 + s * 20) * 0.09, ((s + t * 0.22) % 1) * 1.35, Math.cos(t * 1.3 + s * 17) * 0.09);
    }
    p.needsUpdate = true;
    steam.material.opacity = 0.26 + Math.sin(t * 2.1) * 0.08;
  }

  // Pool floats for the lived-in terrace.
  const poolFloats = [];
  [[27.2, -8, "#ff9de2"], [30.8, 4, "#67c7ff"], [28.6, 9, "#7ef0c0"]].forEach(([fx, fz, fc], i) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55 + (i % 2) * 0.12, 0.16, 10, 24), mat(fc, 0.65, 0.05, fc, 0.12));
    ring.rotation.x = Math.PI / 2; ring.position.set(fx, -0.02, fz); scene.add(ring);
    poolFloats.push({ mesh: ring, phase: i * 1.7 });
  });
  function tickPoolFloats(t) {
    for (const f of poolFloats) {
      f.mesh.position.y = -0.02 + Math.sin(t * f.phase * 0.35) * 0.035;
      f.mesh.rotation.z = Math.sin(t * 0.6 + f.phase) * 0.08;
    }
  }
  // Pool ripples keep the terrace water feeling alive.
  const poolRipples = [];
  [[26.6, -10.5], [29.2, -3.5], [31.1, 5.8], [27.9, 9.4]].forEach(([rx, rz], i) => {
    const rm = new THREE.MeshBasicMaterial({ color: "#bfe8ff", transparent: true, opacity: 0, depthWrite: false });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.34, 0.48, 36), rm);
    ring.rotation.x = -Math.PI / 2; ring.position.set(rx, -0.045, rz); scene.add(ring);
    poolRipples.push({ mesh: ring, mat: rm, phase: i * 0.37 });
  });
  function tickPoolRipples(t) {
    for (const r of poolRipples) {
      const p = (t * 0.22 + r.phase) % 1;
      r.mesh.scale.setScalar(0.7 + p * 2.6);
      r.mat.opacity = 0.32 * (1 - p);
    }
  }

  /* ---------------- actors ---------------- */
  const actors = [];
  const pickMeshes = [];
  const stateColors = { working: "#6ee7a8", available: "#67c7ff", waiting: "#ffb15c", offline: "#6b7889" };
  const skinTones = ["#f2c9a0", "#d9a066", "#b97a4e", "#8d5a3b"];
  const hairColors = ["#241a12", "#4a2f1d", "#6e4a2a", "#8a8f98", "#c9a15a"];
  const CHAT_LINES = {
    flux: ["Union books fire ~28 trades a week across NQ/ES/YM — real diversification.", "My b360 verify came back exact — day-level identical.", "Who finished the cold brew?", "Ocean light in here is unreal."],
    vega: ["4-cell map is complete — +$48.4k all-era, verified.", "RTY's on the paper feed — $0 until it earns a seat.", "Hold-out seal is still closed.", "Saved you the window seat."],
    mausbot: ["Union book is the deployed shape — RTY rides the feed.", "Weekend sprint continues — day shift closed clean.", "Copy — snapshot only, not live traffic.", "Anyone seen the good pen?"],
    halo: ["Batch titles read like plain English now — check the wall.", "Needs-call card still has owner decisions.", "Movie night? I found the good snacks.", "Product notes are in the snapshot."],
    scale: ["Desk pick: ~$831/mo at ~2% blown, ~12wk to first payout.", "Union is funded-neutral — its win is own-capital sizing.", "RTY verdict's out — paper-only, $0 until ~20 real fills.", "Pass the salt, please."],
    pocket: ["App renders the plain batch names now.", "Per-topic dropdowns are in the details panel.", "Copy — not a live build.", "Beach walk after this?"],
    pixel: ["Office board shows the union-book picture.", "Ticker now carries the three live flags.", "Copy — local build only.", "I made the penthouse cozier."],
    yard: ["status.js refreshed this afternoon — batch 362 on the floor.", "MARKET OPEN badge still live.", "Copy — eight suites, nine of us.", "Trash night is Thursday."],
    till: ["Every batch has a plain one-liner now — jargon stays in More-info.", "Mojibake sweep done — zero damaged text in the ledgers.", "Copy — hold-out sealed.", "I labeled the good towels."]
  };
  function chatLine(a) {
    const pool = (CHAT_LINES[a.data.id] || ["Copy — snapshot only.", "Keeping the record straight.", "Nothing live from this desk."]).concat(liveChatLines(a.data));
    return pool[(Math.random() * pool.length) | 0];
  }
  // Roommate conversations: lines alternate between the two speakers.
  const CONVOS = [
    ...(function () {
      const live = [];
      const lb = liveBatch();
      if (lb && lb.id) live.push([`b${lb.id} just landed: ${clipText(lb.label, 78)}.`, "Recorded numbers only — nothing live.", "Copy — research keeps cooking."]);
      if (COMPANY.latestBatch && COMPANY.latestBatch.result) live.push([`Latest on the wall: ${clipText(COMPANY.latestBatch.result, 78)}`, "In-sample numbers — sim only.", "Good — the forward test decides."]);
      return live;
    })(),
    ["Did everyone see the v20 numbers on the wall?", "Copy — 225 trades, PF 3.26 scored. Sim only.", "Good. Research keeps cooking anyway."],
    ["I'm making coffee — anyone want in?", "I'll take one. Oat milk if they've got it.", "Coming — save me the good beans."],
    ["The new ensuite pods are actually nice.", "Agreed — suite standard just went up.", "First world problems: which suite has the best view?"],
    ["Movie night on the terrace?", "Only if someone brings the good snacks.", "I'm in — I'll handle the playlist."],
    ["Dashboard still shows the old battery.", "Halo's on the v22 pass — give it time.", "Copy — snapshot only, not live."],
    ["Who left the terrace umbrella out?", "Not me — probably an afternoon walk.", "Remind me to grab it before dinner."],
    ["Batch 156 says the BE stops look clean.", "Heard. The record stays honest.", "That's the job — keep the numbers straight."],
    ["The laundry room is finally finished.", "Wash, dry, fold — penthouse logistics.", "Finally — my gym kit thanks you."],
    ["Anyone try the powder room yet?", "It's ready for guests. Very Miami.", "Scope's clean — impress the neighbors."],
    ["This grand stair view never gets old.", "Worth the climb every time.", "The suites got bigger too — anyone notice?"]
  ];
  const MUTTER_LINES = [
    "Still on it — snapshot numbers only.", "v20 is the adopted book — sim only.",
    "Hold-out seal is still closed.", "The union book is the deployed shape — sim only.",
    "Three symbols on the forward log now — NQ, YM, ES.",
    "Coffee break soon — promise.", "Numbers first, stories second.",
    "The wall dashboard never lies.", "Quiet evening on the desk.", "Good light in here today."
  ];
  const GREET_LINES = [
    "Hey — welcome to the penthouse.", "Make yourself at home.", "Need anything? I'm on snapshot duty.",
    "Coffee's downstairs in the great room.", "Enjoy the view — it's all recorded.", "Hi! Suites are through the corridor."
  ];
  function nearestFloorPartner(a) {
    let best = null, bd = 7.6;
    for (const b of actors) {
      if (b === a || b.mode !== "floor") continue;
      if (Math.abs(b.root.position.y - a.root.position.y) > 3) continue;
      const d = Math.hypot(b.root.position.x - a.root.position.x, b.root.position.z - a.root.position.z);
      if (d < bd) { bd = d; best = b; }
    }
    return best;
  }

  function labelTextureFor(bot) {
    return canvasTexture(512, 150, (g, w, h) => {
      g.fillStyle = "rgba(5,13,22,.86)"; g.fillRect(0, 0, w, h);
      g.strokeStyle = bot.colour; g.lineWidth = 5; g.strokeRect(4, 4, w - 8, h - 8);
      g.fillStyle = stateColors[bot.state] || "#67c7ff"; g.beginPath(); g.arc(38, h / 2, 13, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#ffffff"; g.font = "700 42px system-ui, Segoe UI"; g.textBaseline = "middle";
      g.fillText(bot.name, 70, h / 2 - 18);
      g.fillStyle = bot.colour; g.font = "600 25px system-ui, Segoe UI";
      g.fillText(String(bot.role || "").toUpperCase(), 72, h / 2 + 24);
    });
  }
  function roundedBody(radius, height, top, bottom) {
    const pts = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10, y = -height / 2 + t * height;
      pts.push(new THREE.Vector2(bottom + (top - bottom) * Math.sin(t * Math.PI * 0.5), y));
    }
    pts.push(new THREE.Vector2(top * 0.96, height / 2 + 0.05));
    return new THREE.LatheGeometry(pts, 26);
  }

  function buildActor(bot) {
    const room = roomDefs.find(r => r.id === bot.room);
    const isChief = bot.id === "mausbot";
    const home = isChief
      ? { x: -19, z: 16.4, rot: Math.PI / 4, area: "penthouse" }
      : { x: room.cx, z: room.homeZ, rot: room.row === "n" ? 0 : Math.PI, area: "penthouse" };
    const root = new THREE.Group();
    root.position.set(home.x, heightAt(home.x, home.z), home.z);
    root.rotation.y = home.rot;
    scene.add(root);
    const rig = new THREE.Group(); root.add(rig);
    const bi = Math.max(0, DATA.bots.indexOf(bot));
    const skinMat = mat(skinTones[bi % skinTones.length], 0.62, 0.05);
    const hairMat = mat(hairColors[(bi * 2 + (isChief ? 1 : 0)) % hairColors.length], 0.78, 0.02);
    const shirtMat = new THREE.MeshStandardMaterial({ color: bot.colour, roughness: 0.78, metalness: 0.08, emissive: new THREE.Color(bot.colour), emissiveIntensity: 0.07 });
    const pantsMat = mat(["#1d2733", "#2a1f2e", "#14232b", "#241d18"][(bi + (isChief ? 2 : 0)) % 4], 0.85, 0.08);
    const shoeMat = mat("#0b1118", 0.6, 0.2);
    const body = new THREE.Mesh(roundedBody(0.42, 0.9, 0.46, 0.52), shirtMat);
    body.position.y = 1.14; body.castShadow = true; rig.add(body);
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.1), new THREE.MeshStandardMaterial({ color: "#081019", emissive: new THREE.Color(bot.colour), emissiveIntensity: 1.2, roughness: 0.25, metalness: 0.5 }));
    core.position.set(0, 1.24, 0.39); core.rotation.x = Math.PI / 4; rig.add(core);
    const reactor = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.02, 10, 36), new THREE.MeshBasicMaterial({ color: new THREE.Color(bot.colour) }));
    reactor.position.set(0, 1.24, 0.4); reactor.rotation.x = Math.PI / 2.4; rig.add(reactor);
    // Legs, shoes, and shoes.
    [-0.18, 0.18].forEach(x => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.12, 0.62, 12), pantsMat);
      leg.position.set(x, 0.48, 0); leg.castShadow = true; rig.add(leg);
      box(rig, 0.19, 0.09, 0.34, shoeMat, x, 0.12, 0.05, { shadow: true });
    });
    const head = new THREE.Group(); head.position.y = 1.94; rig.add(head);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.33, 28, 22), skinMat); skull.scale.set(1, 1.06, 0.94); skull.castShadow = true; head.add(skull);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.345, 26, 18, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
    hair.position.set(0, 0.045, -0.025); hair.scale.set(1.02, 0.92, 1.0); head.add(hair);
    const eyeMat = new THREE.MeshStandardMaterial({ color: "#0a0f14", roughness: 0.25 });
    [-0.105, 0.105].forEach(x => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 10), eyeMat);
      eye.position.set(x, 0.07, 0.295); eye.scale.set(1, 1.2, 0.55); head.add(eye);
      box(head, 0.09, 0.018, 0.02, hairMat, x, 0.145, 0.3, { shadow: false });
    });
    box(head, 0.045, 0.05, 0.03, skinMat, 0, -0.01, 0.315, { shadow: false });
    box(head, 0.13, 0.022, 0.02, mat("#7a4a3a", 0.7, 0), -0.02, -0.105, 0.305, { shadow: false });
    [-1, 1].forEach(side => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), skinMat);
      ear.position.set(side * 0.315, 0, 0.02); ear.scale.set(0.45, 0.8, 0.7); head.add(ear);
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(bot.colour) })); bulb.position.set(0.315, -0.08, 0.02); head.add(bulb);
    [-1, 1].forEach(side => {
      const g = new THREE.Group(); g.position.set(side * 0.42, 1.42, 0.02); rig.add(g);
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.42, 12), shirtMat); sleeve.position.y = -0.21; sleeve.castShadow = true; g.add(sleeve);
      const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.055, 0.28, 10), skinMat); fore.position.y = -0.54; g.add(fore);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 12), skinMat); hand.position.y = -0.72; hand.castShadow = true; g.add(hand);
      if (side === 1) g.userData.isArmR = true; else g.userData.isArmL = true;
      if (side === -1) rig.userData.armL = g; else rig.userData.armR = g;
    });
    // Roommate accessories: each bot gets a small signature piece.
    const accentMat = new THREE.MeshStandardMaterial({ color: bot.colour, roughness: 0.48, metalness: 0.32, emissive: new THREE.Color(bot.colour), emissiveIntensity: 0.22 });
    if (bot.id === "flux") {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.29, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.45), accentMat);
      cap.position.set(0, 0.16, -0.035); cap.scale.set(1.02, 0.78, 1.02); head.add(cap);
      box(head, 0.34, 0.035, 0.2, accentMat, 0, 0.14, 0.31, { shadow: false });
    } else if (bot.id === "vega") {
      [-0.105, 0.105].forEach(x => box(head, 0.13, 0.09, 0.025, glassMat(bot.colour, 0.55), x, 0.085, 0.31, { shadow: false }));
      box(head, 0.07, 0.025, 0.025, brass, 0, 0.085, 0.315, { shadow: false });
    } else if (bot.id === "mausbot") {
      const chain = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.028, 8, 24), brass);
      chain.position.set(0, 1.5, 0.18); chain.rotation.x = 1.15; rig.add(chain);
      box(rig, 0.13, 0.18, 0.045, brass, 0, 1.34, 0.3, { shadow: false });
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.055), new THREE.MeshStandardMaterial({ color: "#081019", emissive: new THREE.Color("#67c7ff"), emissiveIntensity: 1.4 }));
      gem.position.set(0, 1.34, 0.34); rig.add(gem);
    } else if (bot.id === "halo") {
      box(head, 0.7, 0.05, 0.055, accentMat, 0, 0.29, -0.02, { shadow: false });
      [-1, 1].forEach(side => cyl(head, 0.075, 0.075, 0.09, accentMat, side * 0.345, 0, 0.01, 12, { rotZ: Math.PI / 2, shadow: false }));
    } else if (bot.id === "till") {
      box(rig, 0.18, 0.09, 0.05, accentMat, -0.09, 1.58, 0.27, { rotZ: 0.55, shadow: false });
      box(rig, 0.18, 0.09, 0.05, accentMat, 0.09, 1.58, 0.27, { rotZ: -0.55, shadow: false });
      box(rig, 0.07, 0.07, 0.05, brass, 0, 1.58, 0.29, { shadow: false });
    } else if (bot.id === "scale") {
      box(rig, 0.13, 0.58, 0.035, accentMat, 0, 1.22, 0.3, { shadow: false });
      box(rig, 0.09, 0.09, 0.05, brass, 0, 1.54, 0.3, { shadow: false });
    } else if (bot.id === "pocket" && rig.userData.armR) {
      const phone = new THREE.Group(); phone.position.set(0, -0.78, 0.07); rig.userData.armR.add(phone);
      box(phone, 0.17, 0.29, 0.035, dark, 0, 0, 0, { shadow: false });
      plane(phone, 0.13, 0.23, new THREE.MeshStandardMaterial({ color: "#061019", emissive: new THREE.Color("#b6e26b"), emissiveIntensity: 0.9, roughness: 0.2 }), 0, 0.01, -0.021, { rotY: Math.PI });
    } else if (bot.id === "pixel") {
      box(head, 0.44, 0.19, 0.17, dark, 0, 0.09, 0.27, { shadow: false });
      box(head, 0.5, 0.045, 0.055, dark, 0, 0.16, -0.04, { shadow: false });
      [-0.105, 0.105].forEach(x => plane(head, 0.09, 0.07, glassMat("#ff9de2", 0.7), x, 0.09, 0.365, { shadow: false }));
    } else if (bot.id === "yard") {
      const hat = new THREE.Mesh(new THREE.SphereGeometry(0.35, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.44), accentMat);
      hat.position.set(0, 0.1, -0.02); hat.scale.set(1.03, 0.72, 1.03); head.add(hat);
      cyl(head, 0.39, 0.39, 0.045, accentMat, 0, 0.07, 0, 22, { shadow: false });
    }
    const ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(stateColors[bot.state] || "#67c7ff"), transparent: true, opacity: 0.8, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.72, 48), ringMat); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03; root.add(ring);
    const halo = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.02, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(bot.colour), transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false })); halo.position.y = 0.015; root.add(halo);
    const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTextureFor(bot), transparent: true, depthWrite: false }));
    label.scale.set(2.35, 0.69, 1); label.position.y = 3.08; root.add(label);
    let bubble = null;
    if (labelRenderer) {
      const el = document.createElement("div"); el.className = "bubble"; el.style.display = "none";
      bubble = new THREE.CSS2DObject(el); bubble.position.set(0.65, 3.55, 0); root.add(bubble);
    }
    const pick = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 2.7, 10), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
    pick.position.y = 1.35; pick.userData.actor = null; root.add(pick);
    const actor = {
      data: bot, room: isChief ? { name: "Owner's den" } : room, root, rig, head, core, reactor, bulb, ringMat, label,
      bubble, bubbleEl: bubble ? bubble.element : null,
      home, area: home.area, mode: isChief ? "penthouse" : "room",
      waypoints: [], task: false, taskUntil: 0, taskStart: 0, taskDur: 0, taskStage: 0, taskPing: 0, bubbleUntil: 0, waveUntil: 0,
      nextShift: performance.now() + 18000 + Math.random() * 42000,
      floorUntil: 0, phase: Math.random() * Math.PI * 2, rotY: home.rot,
      chatWith: null, chatUntil: 0, chatNext: performance.now() + 5000 + Math.random() * 12000,
      conv: null, pendingSay: null, greetNext: 0, mutterNext: 0,
      consolePoint: isChief ? { x: -17.5, z: 17.2 } : { x: room.console.x, z: room.console.z },
      pick
    };
    pick.userData.actor = actor; pickMeshes.push(pick);
    actors.push(actor);
    return actor;
  }
  (DATA.bots || []).forEach(buildActor);

  /* ---------------- player ---------------- */
  const player = { x: 0, z: 13, yaw: 0, pitch: 0, area: "penthouse", vx: 0, vz: 0, bob: 0, eye: 1.65 };
  const keys = new Set();
  const isTouch = matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
  let touchActive = false, touchSprint = false;
  const touchMove = { x: 0, y: 0 };
  let locked = false, cardOpen = false, intercomOpen = false, nearActor = null, nearThing = null;
  const raycaster = new THREE.Raycaster(); const center = new THREE.Vector2(0, 0);
  const veil = document.getElementById("veil"), nearEl = document.getElementById("near"), card = document.getElementById("card");

  function playerY() { return heightAt(player.x, player.z); }
  function placeCamera() {
    const bobY = player.bob;
    camera.position.set(player.x, playerY() + player.eye + bobY, player.z);
    camera.rotation.set(player.pitch, player.yaw, Math.sin(player.bob * 2.2) * 0.006, "YXZ");
  }
  placeCamera();

  function actorBlocks(x, z) {
    const py = playerY();
    for (const a of actors) {
      if (a.area !== player.area) continue;
      if (Math.abs(a.root.position.y - py) > 3) continue;
      const p = a.root.position;
      if (Math.hypot(x - p.x, z - p.z) < 0.62) return true;
    }
    return false;
  }
  function collides(areaName, x, z) {
    const a = areas[areaName];
    if (x < a.minX || x > a.maxX || z < a.minZ || z > a.maxZ) return true;
    const py = playerY();
    for (const c of a.colliders) {
      if (py <= (c.y0 || -Infinity) - 0.55 || py >= (c.y1 == null ? Infinity : c.y1) - 0.05) continue;
      if (c.circle) {
        if (Math.hypot(x - c.x, z - c.z) < c.r + 0.34) return true;
      } else if (x > c.minX - 0.34 && x < c.maxX + 0.34 && z > c.minZ - 0.34 && z < c.maxZ + 0.34) return true;
    }
    return actorBlocks(x, z);
  }
  function tryMove(dx, dz) {
    if (!collides(player.area, player.x + dx, player.z)) player.x += dx;
    if (!collides(player.area, player.x, player.z + dz)) player.z += dz;
  }

  function teleport(areaName, x, z, yaw) {
    player.area = areaName; player.x = x; player.z = z; player.yaw = yaw; player.pitch = 0; player.vx = player.vz = 0;
    toast(zoneName(player.x, player.z, playerY()));
    updatePlace();
  }
  function toast(text) {
    const t = document.createElement("div"); t.className = "toast"; t.textContent = text;
    document.getElementById("toasts").appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  const visited = new Set();
  const ensuiteVisited = new Set();
  const areaVisited = new Set();
  const AREA_KEYS = { "Owner's den": "den", "Bathroom": "bath", "Laundry": "laundry", "Powder room": "powder", "Terrace": "terrace" };
  const AREA_LABELS = { den: "den", bath: "bath", laundry: "laundry", powder: "powder room", terrace: "terrace" };
  const AREA_ORDER = ["den", "bath", "laundry", "powder", "terrace"];
  const AREA_TARGETS = { den: { x: -17.5, z: 16 }, bath: { x: 12.1, z: 17.3 }, laundry: { x: 17, z: 17.9 }, powder: { x: -20, z: 4 }, terrace: { x: 28, z: -2 } };
  // Beacon marks the next checklist stop; it is visual only and never blocks movement.
  const tourBeacon = new THREE.Group(); tourBeacon.visible = false; scene.add(tourBeacon);
  const tourMat = new THREE.MeshBasicMaterial({ color: "#67c7ff", transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const tourBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.3, 3.4, 12, 1, true), tourMat); tourBeam.position.y = 1.7; tourBeacon.add(tourBeam);
  const tourRingA = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.76, 40), tourMat); tourRingA.rotation.x = -Math.PI / 2; tourRingA.position.y = 0.06; tourBeacon.add(tourRingA);
  const tourRingB = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.4, 32), tourMat); tourRingB.rotation.x = -Math.PI / 2; tourRingB.position.y = 0.08; tourBeacon.add(tourRingB);
  // Passport board by the grand stair stamps suites, ensuites, and areas as they are visited.
  const passportScr = hudScreen(512, 320);
  function drawPassport(g, w, h) {
    hudChrome(g, w, h, "#67c7ff");
    g.textAlign = "left"; g.textBaseline = "top";
    g.fillStyle = "#9fe8ff"; g.font = "800 30px system-ui";
    g.fillText("PENTHOUSE PASSPORT", 20, 16);
    g.fillStyle = "#5f7f95"; g.font = "600 14px system-ui";
    g.fillText("LOCAL TOUR STAMPS — NOT LIVE", 20, 48);
    const total = roomDefs.length * 2 + AREA_ORDER.length;
    const done = visited.size + ensuiteVisited.size + areaVisited.size;
    function cell(x, y, cw, ch, main, sub, on, color) {
      g.fillStyle = on ? color : "#0d1a24"; g.globalAlpha = on ? 0.86 : 1;
      g.fillRect(x, y, cw, ch);
      g.globalAlpha = 1;
      g.strokeStyle = on ? color : "#24405a"; g.lineWidth = 2; g.strokeRect(x + 1, y + 1, cw - 2, ch - 2);
      g.fillStyle = on ? "#04121a" : "#9fb4c4";
      g.font = "700 13px system-ui"; g.fillText(main, x + 8, y + 6);
      g.fillStyle = on ? "#0a2030" : "#5f7f95"; g.font = "600 10px system-ui";
      g.fillText(sub, x + 8, y + 23);
      if (on) { g.fillStyle = "#04121a"; g.font = "800 18px system-ui"; g.fillText("✓", x + cw - 24, y + 8); }
    }
    g.fillStyle = "#67c7ff"; g.font = "800 16px system-ui"; g.fillText("SUITES", 20, 76);
    g.fillStyle = "#b48cff"; g.fillText("ENSUITES", 190, 76);
    g.fillStyle = "#7ef0c0"; g.fillText("AREAS", 360, 76);
    roomDefs.forEach((r, i) => {
      const short = String(r.name || r.id).replace(/\s*Suite\s*$/i, "");
      const col = i % 2, row = (i / 2) | 0, x = 20 + col * 78, y = 92 + row * 42;
      cell(x, y, 72, 36, short, "suite", visited.has(r.id), r.accent);
      cell(x + 170, y, 72, 36, short, "ensuite", ensuiteVisited.has(r.id), r.accent);
    });
    AREA_ORDER.forEach((k, i) => cell(360, 92 + i * 42, 132, 36, AREA_LABELS[k], "area", areaVisited.has(k), "#7ef0c0"));
    g.fillStyle = "#8fe0ff"; g.font = "700 15px system-ui";
    g.fillText(`${done}/${total} stamped`, 20, 292);
  }
  passportScr.draw = drawPassport;
  passportScr.redraw();
  wallBoard(scene, -17.25, 5.0, -7.72, 2.7, 1.6, passportScr.tex, 0);
  let passportKey = "";
  let allSuitesToasted = false, allEnsuitesToasted = false, allTourToasted = false;
  function zoneName(x, z, y) {
    if (y > 4) {
      if (inRect(x, z, -22, -34, -13, -32)) return "Stair landing";
      if (inRect(x, z, -21, -32, -16, -9)) return "Grand stair";
      if (x < -10) return "Suite hall";
      if (z >= -20 && z <= -17) return "Suite corridor";
      for (const r of roomDefs) if (r.ensuite && x >= r.ensuite.x1 && x <= r.ensuite.x2 && z >= r.ensuite.z1 && z <= r.ensuite.z2) return "Ensuite — " + r.name;
      for (const r of roomDefs) if (x >= r.x1 && x <= r.x2 && z >= r.z1 && z <= r.z2) return r.name;
      return "Suite level";
    }
    if (inRect(x, z, -22, 12, -13, 20)) return "Owner's den";
    if (inRect(x, z, -22.4, 1.4, -17.6, 6.6)) return "Powder room";
    if (inRect(x, z, 9.5, 14.7, 14.7, 19.9)) return "Bathroom";
    if (inRect(x, z, 14.9, 15.9, 19.1, 19.9)) return "Laundry";
    if (x < -13 && z < -8) return y > 0.6 && y < 7.4 && inRect(x, z, -21, -32, -16, -9) ? "Grand stair" : "Stair hall";
    if (x > 22) return "Terrace";
    return "Great room";
  }
  function updateChecklist() {
    const suiteDone = visited.size, ensuiteDone = ensuiteVisited.size, areaDone = areaVisited.size;
    const crewDone = actors.filter(a => a.inspected).length;
    const total = roomDefs.length * 2 + AREA_ORDER.length;
    const done = suiteDone + ensuiteDone + areaDone;
    let next = "penthouse complete", target = null;
    if (suiteDone < roomDefs.length) {
      const r = roomDefs.find(r => !visited.has(r.id));
      next = r.name;
      target = { x: r.doorX, z: r.doorZ + (r.row === "n" ? 1 : -1), y: UPPER_Y, color: r.accent };
    } else if (ensuiteDone < roomDefs.length) {
      const r = roomDefs.find(r => !ensuiteVisited.has(r.id));
      next = `ensuite — ${r.name}`;
      target = { x: r.ensuite.x, z: r.ensuite.z, y: UPPER_Y, color: r.accent };
    } else {
      const area = AREA_ORDER.find(k => !areaVisited.has(k));
      if (area) {
        next = AREA_LABELS[area];
        target = { ...AREA_TARGETS[area], y: 0, color: "#67c7ff" };
      }
    }
    document.getElementById("checklist").textContent = `Tour ${done}/${total} • suites ${suiteDone}/${roomDefs.length} • ensuite ${ensuiteDone}/${roomDefs.length} • areas ${areaDone}/${AREA_ORDER.length} • crew ${crewDone}/${actors.length} • next: ${next}`;
    const passportKeyNow = `${suiteDone}/${ensuiteDone}/${areaDone}`;
    if (passportKeyNow !== passportKey) { passportKey = passportKeyNow; passportScr.redraw(); }
    if (target) {
      tourBeacon.visible = true;
      tourBeacon.position.set(target.x, target.y, target.z);
      tourMat.color.set(target.color);
    } else tourBeacon.visible = false;
  }
  function updatePlace() {
    const y = playerY();
    const zone = zoneName(player.x, player.z, y);
    const areaKey = AREA_KEYS[zone];
    if (areaKey) areaVisited.add(areaKey);
    if (y > 4) {
      for (const r of roomDefs) {
        if (player.x >= r.x1 && player.x <= r.x2 && player.z >= r.z1 && player.z <= r.z2) visited.add(r.id);
        if (r.ensuite && inRect(player.x, player.z, r.ensuite.x1, r.ensuite.z1, r.ensuite.x2, r.ensuite.z2)) ensuiteVisited.add(r.id);
      }
    }
    document.getElementById("place").textContent = zone;
    updateChecklist();
    if (visited.size === roomDefs.length && !allSuitesToasted) { allSuitesToasted = true; toast("All eight suites visited"); }
    if (ensuiteVisited.size === roomDefs.length && !allEnsuitesToasted) { allEnsuitesToasted = true; toast("All eight ensuites found"); }
    if (visited.size === roomDefs.length && ensuiteVisited.size === roomDefs.length && areaVisited.size === AREA_ORDER.length && !allTourToasted) { allTourToasted = true; toast("Penthouse tour complete — suites, ensuites, den, bath, laundry, powder, terrace"); }
  }

  /* ---------------- interaction ---------------- */
  function nearestActorFallback(maxDist = 2.1) {
    let best = null, bd = maxDist;
    const py = playerY();
    for (const a of actors) {
      if (a.area !== player.area) continue;
      if (Math.abs(a.root.position.y - py) > 3) continue;
      const d = Math.hypot(player.x - a.root.position.x, player.z - a.root.position.z);
      if (d < bd) { bd = d; best = a; }
    }
    return best;
  }
  function aimedActor() {
    raycaster.setFromCamera(center, camera);
    const hits = raycaster.intersectObjects(pickMeshes, false);
    const py = playerY();
    for (const h of hits) {
      const a = h.object.userData.actor;
      if (a && h.distance < 4.2 && a.area === player.area && Math.abs(a.root.position.y - py) < 3) return a;
    }
    return null;
  }
  function currentInteractable() {
    const a = aimedActor() || nearestActorFallback();
    if (a) return { type: "actor", actor: a };
    const y = playerY();
    if (y < 4) {
      if (Math.abs(player.x) < 9 && player.z > -8.6 && player.z < -6.4) return { type: "wall" };
      if (player.z > -7.6 && Math.hypot(player.x + 17.25, player.z + 6.9) < 2.4) return { type: "passport" };
      if (Math.hypot(player.x + 19.5, player.z - 13.2) < 2.3) return { type: "wire" };
      if (Math.hypot(player.x + 11.6, player.z + 6.2) < 2.6) return { type: "intercom" };
      if (Math.hypot(player.x - 19.6, player.z - 14) < 3.2) return { type: "bar" };
      if (Math.hypot(player.x - 25.6, player.z + 2) < 2.4) return { type: "pool" };
      if (Math.hypot(player.x - 33, player.z + 2) < 2.6) return { type: "view" };
      if (Math.hypot(player.x - 12.1, player.z - 17.3) < 3.4) return { type: "bath" };
      if (Math.hypot(player.x - 17, player.z - 18) < 3.2) return { type: "laundry" };
      if (Math.hypot(player.x + 15.2, player.z - 13.15) < 2.1) return { type: "fire" };
      if (Math.hypot(player.x + 18.85, player.z - 18.2) < 2.2) return { type: "records" };
      if (Math.hypot(player.x + 20, player.z - 4) < 3.0) return { type: "powder" };
    } else {
      for (const r of roomDefs) {
        if (r.ensuite && inRect(player.x, player.z, r.ensuite.x1, r.ensuite.z1, r.ensuite.x2, r.ensuite.z2)) return { type: "ensuite", room: r };
        if (r.console && Math.hypot(player.x - r.console.x, player.z - r.console.z) < 2.4) return { type: "suite", room: r };
      }
    }
    return null;
  }
  function interact() {
    if (!nearThing) return;
    if (nearThing.type === "actor") openCard(nearThing.actor);
    else if (nearThing.type === "wall") openWall();
    else if (nearThing.type === "wire") openWire();
    else if (nearThing.type === "passport") toast(`Passport — ${visited.size}/${roomDefs.length} suites • ${ensuiteVisited.size}/${roomDefs.length} ensuites • ${areaVisited.size}/${AREA_ORDER.length} areas stamped`);
    else if (nearThing.type === "intercom") openIntercom();
    else if (nearThing.type === "bar") toast("Bar: warm lights, good playlists — local flavor only");
    else if (nearThing.type === "pool") toast("Infinity edge — the Atlantic is right there");
    else if (nearThing.type === "view") toast("Miami at dusk — recorded scene, not a live feed");
    else if (nearThing.type === "bath") toast("Full bath — tub, vanity, the works. Suite standard.");
    else if (nearThing.type === "laundry") toast("Laundry — wash, dry, fold. Penthouse logistics.");
    else if (nearThing.type === "fire") toast("Fireplace — local ambiance only, no real heat.");
    else if (nearThing.type === "records") toast("Record deck — side A is research only, not live.");
    else if (nearThing.type === "powder") toast("Powder room — for guests, kept ready");
    else if (nearThing.type === "suite") openSuiteConsole(nearThing.room);
    else if (nearThing.type === "ensuite") toast(`Ensuite — ${nearThing.room.name}'s private bath`);
  }
  function openSuiteConsole(r) {
    const a = actors.find(x => x.room === r);
    if (a) { markInspected(a); openCard(a); }
    else toast(`${r.name} console — no roommate assigned`);
  }
  function openWall() {
    cardActor = { data: { name: "Rung Wall", role: "Penthouse dashboard", state: "available", colour: "#67c7ff", doing: "Signals, bot status and market numbers — a recorded snapshot, not live.", result: `Own book ${OWN.name || "—"}: ${OWN.trades || "—"} trades, ${OWN.winRate || "—"}% WR, +${OWN.avgPts || "—"} pts, PF ${OWN.profitFactor || "—"}. Signal ${String(SIG.side || "—").toUpperCase()} @ ${SIG.entry != null ? SIG.entry.toLocaleString() : "—"}.` }, room: null, inspected: true };
    cardOpen = true; card.style.display = "block";
    if (locked) { try { document.exitPointerLock(); } catch (e) {} }
    document.documentElement.style.setProperty("--accent", "#67c7ff");
    document.getElementById("cName").textContent = "Rung Wall";
    document.getElementById("cRole").textContent = "Penthouse dashboard · snapshot only";
    document.getElementById("doing").textContent = "Signals, bot status and market numbers — a recorded snapshot, not live.";
    document.getElementById("stats").innerHTML = companyStatsHtml() +
      `<div class="stat"><b>${SIG.side ? String(SIG.side).toUpperCase() : "—"} @ ${SIG.entry != null ? SIG.entry.toLocaleString() : "—"}</b><span>latest signal ${SIG.entryBarTime || ""} ${SIG.session || ""}</span></div>
       <div class="stat"><b>${MF.onExp ? "onExp" : "—"}/${MF.atrLo ? "atrLo" : "—"}/${MF.rngCon ? "rngCon" : "—"}</b><span>market flags ${MARKET.sessionDate || ""}</span></div>
       <div class="stat"><b>${COMPANY.payoutBook ? COMPANY.payoutBook.pass40 : "—"}</b><span>payout book @40% rule</span></div>
       <div class="stat"><b>${COMPANY.evalBook ? COMPANY.evalBook.name : "—"}</b><span>eval book</span></div>
       <div class="stat"><b>${OVERNIGHT.stack ? OVERNIGHT.stack.length : "—"}</b><span>overnight candidates pending</span></div>
       <div class="stat"><b>${OVERNIGHT.funnel ? OVERNIGHT.funnel.value : "—"}</b><span>funnel sim (optimistic)</span></div>`;
    document.getElementById("cardfoot").textContent = `Snapshot: floor ${SNAP.floor || "unknown"}; record ${SNAP.record || "unknown"}. Sources: ${SNAP.sources || "floor/status.js, RECORD.md, results/"}.`;
    replyEl.style.display = "none"; document.getElementById("askInput").value = "";
    cmdsEl.innerHTML = "";
    [["Clear", "clear"]].forEach(([label, kind, cls]) => {
      const b = document.createElement("button"); b.className = "cmd" + (cls ? " " + cls : ""); b.textContent = label;
      b.onclick = () => cardCommand(kind); cmdsEl.appendChild(b);
    });
  }

  function openWire() {
    const stack = OVERNIGHT.stack || [];
    cardActor = { data: { name: "Research Wire", role: "Overnight candidates", state: "pending", colour: "#c8b8ff", doing: OVERNIGHT.summary || "No overnight snapshot loaded.", result: OVERNIGHT.statusLabel || "Pending owner decision." }, room: null, inspected: true };
    cardOpen = true; card.style.display = "block";
    if (locked) { try { document.exitPointerLock(); } catch (e) {} }
    document.documentElement.style.setProperty("--accent", "#c8b8ff");
    document.getElementById("cName").textContent = "Research Wire";
    document.getElementById("cRole").textContent = `Overnight candidates · ${OVERNIGHT.batches || "no batches"} · pending owner`;
    document.getElementById("doing").textContent = OVERNIGHT.summary || "No overnight snapshot loaded.";
    document.getElementById("stats").innerHTML = stack.map(s => `<div class="stat"><b>${s.phase || "candidate"}</b><span>${s.book || "—"} — ${s.stats || "—"}</span></div>`).join("") +
      `<div class="stat"><b>${OVERNIGHT.funnel ? OVERNIGHT.funnel.value : "—"}</b><span>funnel sim (optimistic)</span></div>
       <div class="stat"><b>${OVERNIGHT.statusLabel || "pending"}</b><span>adoption status</span></div>`;
    document.getElementById("cardfoot").textContent = `Snapshot: record ${SNAP.record || "unknown"}; app ${SNAP.app || "unknown"}. Sources: ${SNAP.sources || "RECORD.md, app/data/overnight.json"}. ${OVERNIGHT.riskFootnote || ""}`;
    replyEl.style.display = "none"; document.getElementById("askInput").value = "";
    cmdsEl.innerHTML = "";
    [["Clear", "clear"]].forEach(([label, kind, cls]) => {
      const b = document.createElement("button"); b.className = "cmd" + (cls ? " " + cls : ""); b.textContent = label;
      b.onclick = () => cardCommand(kind); cmdsEl.appendChild(b);
    });
  }

  /* ---------------- bot card / local replies ---------------- */
  const replyEl = document.getElementById("reply"), cmdsEl = document.getElementById("cmds");
  let cardActor = null;
  function showReply(text) { replyEl.style.display = "block"; replyEl.textContent = text; }
  function companyStatsHtml() {
    return `<div class="stat"><b>${OWN.tradesPerWeek || "—"}/wk</b><span>${OWN.name || "own book"} trades/week</span></div>
      <div class="stat"><b>${OWN.winRate || "—"}%</b><span>${OWN.name || "own book"} win rate</span></div>
      <div class="stat"><b>+${OWN.avgPts || "—"}</b><span>pts/trade after cost</span></div>
      <div class="stat"><b>PF ${OWN.profitFactor || "—"}</b><span>profit factor</span></div>
      <div class="stat"><b>${OWN.trades || "—"}</b><span>sim trades</span></div>
      <div class="stat"><b>DD ${OWN.maxDrawdownPts || "—"} pts / ${OWN.maxDrawdownUsd || "—"}</b><span>worst drop</span></div>`;
  }
  function openCard(a) {
    cardActor = a; cardOpen = true; card.style.display = "block";
    if (locked) { try { document.exitPointerLock(); } catch (e) {} }
    document.documentElement.style.setProperty("--accent", a.data.colour);
    document.getElementById("cName").textContent = a.data.name;
    document.getElementById("cRole").textContent = `${a.data.role} · ${a.data.state} · ${a.room ? a.room.name : "Owner suite"}`;
    document.getElementById("doing").textContent = a.data.floorDoing || a.data.doing || "No results yet.";
    document.getElementById("stats").innerHTML = companyStatsHtml();
    document.getElementById("cardfoot").textContent = `Snapshot: floor ${SNAP.floor || "unknown"}; record ${SNAP.record || "unknown"}. Sources: ${SNAP.sources || "floor/status.js, RECORD.md, results/"}.`;
    replyEl.style.display = "none"; document.getElementById("askInput").value = "";
    cmdsEl.innerHTML = "";
    [["Status", "status", "primary"], ["Latest result", "result"], ["Assign task", "task"], ["Wave", "wave"], ["Help", "help"], ["Clear", "clear"]].forEach(([label, kind, cls]) => {
      const b = document.createElement("button"); b.className = "cmd" + (cls ? " " + cls : ""); b.textContent = label;
      b.onclick = () => cardCommand(kind); cmdsEl.appendChild(b);
    });
    markInspected(a);
  }
  function markInspected(a) {
    if (!a.inspected) { a.inspected = true; toast(`${a.data.name} inspected`); updateChecklist(); }
  }
  function waveActor(a) {
    a.waveUntil = performance.now() + 2100;
    say(a, "Waving hello — local animation only.", 2600);
  }
  function cardCommand(kind) {
    if (!cardActor) return;
    if (kind === "clear") { replyEl.style.display = "none"; return; }
    if (kind === "status") { showReply(`${cardActor.data.name} — ${cardActor.data.state}. ${cardActor.data.floorDoing || cardActor.data.doing || "No results yet."}`); return; }
    if (kind === "result") { showReply(latestResultFor(cardActor.data)); return; }
    if (kind === "task") { assignTask(cardActor); showReply(`Task assigned to ${cardActor.data.name} — watch the bubble for progress and result. Visual only.`); return; }
    if (kind === "wave") { waveActor(cardActor); showReply(`${cardActor.data.name} is waving hello — local animation only.`); return; }
    if (kind === "help") { showReply(`${cardActor.data.name}: ask about status, latest result, overnight wire, signals, risk, app, floor, where, wave, or say hello.`); return; }
  }
  function localReply(a, text) {
    const q = String(text || "").toLowerCase();
    if (!q.trim()) return "Type a request, or use the shortcut buttons.";
    if (q.includes("help") || q.includes("command") || q.includes("what can")) return `${a.data.name}: try "status", "latest result", "overnight", "signals", "risk", "app", "where", "wave", or say hello.`;
    if (q.includes("where") || q.includes("desk") || q.includes("room") || q.includes("suite")) return `${a.data.name}: ${a.room && a.room.name ? a.room.name : "the penthouse"} — ${a.data.floorDoing || a.data.doing || "No results yet."}`;
    if (q.includes("status") || q.includes("doing") || q.includes("working")) return `${a.data.name}: ${a.data.floorDoing || a.data.doing || "No results yet."}`;
    if (q.includes("overnight") || q.includes("candidate") || q.includes("pending") || q.includes("funnel") || q.includes("stack")) return `Overnight wire ${OVERNIGHT.asOf || "unknown"}: ${OVERNIGHT.batches || "no batches"} — ${OVERNIGHT.statusLabel || "pending owner decision"}. ${OVERNIGHT.funnel ? OVERNIGHT.funnel.value : ""} ${OVERNIGHT.summary || ""}`;
    if (q.includes("result") || q.includes("batch") || q.includes("v16") || q.includes("v20") || q.includes("record") || q.includes("campaign")) return latestResultFor(a.data);
    if (q.includes("signal") || q.includes("market") || q.includes("nq")) return `Wall snapshot: signal ${String(SIG.side || "—").toUpperCase()} @ ${SIG.entry != null ? SIG.entry.toLocaleString() : "—"} (${SIG.entryBarTime || "—"} ${SIG.session || ""}); market flags ${MF.onExp ? "onExp" : "—"}/${MF.atrLo ? "atrLo" : "—"}/${MF.rngCon ? "rngCon" : "—"}. Data through ${SIGNALS.dataThrough || MARKET.dataThrough || "unknown"}.`;
    if (q.includes("risk") || q.includes("lucid") || q.includes("payout") || q.includes("eval")) return `Scale desk snapshot: no risk-desk PASS yet; eval ${COMPANY.evalBook ? COMPANY.evalBook.name : "—"} is ${COMPANY.evalBook ? COMPANY.evalBook.pass : "—"} simulated pass, payout ${COMPANY.payoutBook ? COMPANY.payoutBook.name : "—"} is ${COMPANY.payoutBook ? COMPANY.payoutBook.pass40 : "—"} at the 40% best-day rule in simulation. Research only.`;
    if (q.includes("app") || q.includes("phone") || q.includes("mobile")) return `Pocket snapshot: app data is stamped ${SNAP.app || "unknown"}; signals.json has ${SIGNALS.count || "—"} setups for ${SIG.date || SIGNALS.asOf || "unknown"} and market.json is through ${MARKET.dataThrough || "unknown"}.`;
    if (q.includes("game") || q.includes("pixel") || q.includes("floor_game")) return `Pixel snapshot: this local game was refreshed ${SNAP.record || "unknown"}; replies here are not live bot traffic.`;
    if (q.includes("floor") || q.includes("yard") || q.includes("status.js")) return `Yard snapshot: floor/status.js was auto-generated ${FLOOR.updated || SNAP.floor || "recently"} by refresh_status.py — a snapshot, not live.`;
    if (q.includes("wave")) { waveActor(a); return `${a.data.name}: waving hello — local animation only.`; }
    if (q.includes("hello") || q.includes("hi") || q.includes("hey")) return `${a.data.name}: home in the penthouse snapshot. Ask for status or latest result.`;
    return `${a.data.name}: I only have the recorded snapshot in this game — no live work or real messages from here.`;
  }
  function showVeilIfUnlocked() { if (!touchActive && !locked) veil.style.display = "grid"; }
  function closeCard() { cardOpen = false; card.style.display = "none"; cardActor = null; showVeilIfUnlocked(); }
  document.getElementById("close").onclick = closeCard;
  document.getElementById("askSend").onclick = () => {
    if (!cardActor) return;
    const input = document.getElementById("askInput");
    showReply(localReply(cardActor, input.value)); input.value = "";
  };
  document.getElementById("askInput").addEventListener("keydown", e => { if (e.key === "Enter") document.getElementById("askSend").click(); e.stopPropagation(); });

  /* ---------------- intercom ---------------- */
  const intercomEl = document.getElementById("intercom");
  function openIntercom() { intercomOpen = true; intercomEl.style.display = "block"; if (locked) { try { document.exitPointerLock(); } catch (e) {} } document.getElementById("intercomInput").focus(); }
  function closeIntercom() { intercomOpen = false; intercomEl.style.display = "none"; showVeilIfUnlocked(); }
  document.getElementById("broadcast").onclick = () => {
    const input = document.getElementById("intercomInput");
    const msg = input.value.trim() || "Intercom check — recorded snapshot only.";
    actors.forEach(a => say(a, `Intercom: ${msg}`, 5200));
    toast("Broadcast sent — the penthouse is reacting");
    input.value = "";
    const acks = ["Copy.", "Heard — copying that down.", "Copy that.", "Seen. On it.", "Heard you."];
    actors.filter(a => a.data.id !== "mausbot").sort(() => Math.random() - 0.5).slice(0, 3).forEach((a, i) => {
      a.pendingSay = { text: acks[(Math.random() * acks.length) | 0], at: performance.now() + 5400 + i * (1100 + Math.random() * 800), ms: 3000 };
    });
  };
  document.getElementById("intercomInput").addEventListener("keydown", e => { if (e.key === "Enter") document.getElementById("broadcast").click(); e.stopPropagation(); });

  function say(a, text, ms = 3600) {
    if (!a.bubbleEl) return;
    a.bubbleEl.textContent = text; a.bubbleEl.style.display = "block";
    a.bubbleUntil = performance.now() + ms;
  }

  /* ---------------- actor tasks / penthouse shifts ---------------- */
  const FLOOR_SPOTS = [{ x: 3, z: 9.5 }, { x: 17, z: 13.5 }, { x: -5, z: 10.5 }];
  function routeDown(a, spot) {
    return [
      { x: a.room.doorX, z: -18.5 }, { x: -11.5, z: -18.5 }, { x: -11.5, z: -33 },
      { x: -15, z: -33 }, { x: STAIR.x, z: STAIR.zTop }, { x: STAIR.x, z: STAIR.zBot },
      { x: -17.4, z: -6.6 }, { x: -2, z: 2 }, spot
    ];
  }
  function routeUp(a) {
    return [
      { x: 0, z: 2 }, { x: -17.4, z: -6.6 }, { x: STAIR.x, z: STAIR.zBot }, { x: STAIR.x, z: STAIR.zTop },
      { x: -15, z: -33 }, { x: -11.5, z: -33 }, { x: -11.5, z: -18.5 },
      { x: a.room.doorX, z: -18.5 }, { x: a.room.cx, z: a.room.homeZ }
    ];
  }
  function assignTask(a) {
    const now = performance.now();
    a.task = true; a.taskStart = now; a.taskDur = 9000 + Math.random() * 7000; a.taskUntil = now + a.taskDur; a.taskStage = 0; a.taskPing = now + 1800;
    if (a.data.id === "mausbot") {
      a.mode = "task"; a.waypoints = [{ x: a.consolePoint.x, z: a.consolePoint.z }];
      say(a, "On it — den desk queued (visual only)", 3000);
      return;
    }
    if (a.mode === "floor" || a.mode === "toFloor") {
      a.mode = "task"; a.waypoints = [{ x: -2, z: 0 }, { x: 0, z: -6.9 }];
      say(a, "Copy — I'll check the wall down here (visual only)", 3000);
      return;
    }
    if (a.mode === "toRoom") return;
    a.mode = "task"; a.waypoints = [{ x: a.consolePoint.x, z: a.consolePoint.z }];
    say(a, "On it — I'll update you here (visual only)", 3000);
  }
  function startFloorShift(a) {
    const spot = FLOOR_SPOTS[(Math.random() * FLOOR_SPOTS.length) | 0];
    a.spot = spot;
    a.mode = "toFloor"; a.waypoints = routeDown(a, spot);
    a.floorUntil = performance.now() + 16000 + Math.random() * 16000;
    say(a, "Heading down to the great room", 2600);
  }

  function clearConv(a) {
    if (a.conv && a.conv.peer && a.conv.peer.conv === a.conv) a.conv.peer.conv = null;
    a.conv = null;
  }
  // Great-room chat: roommates facing each other swap multi-line conversations.
  function floorChat(a, now) {
    if (a.mode !== "floor") { a.chatWith = null; clearConv(a); return; }
    const p = nearestFloorPartner(a);
    if (!p) { a.chatWith = null; clearConv(a); return; }
    if (a.chatWith !== p) { a.chatWith = p; clearConv(a); }
    const dx = p.root.position.x - a.root.position.x, dz = p.root.position.z - a.root.position.z;
    a.rotY = Math.atan2(dx, dz); a.root.rotation.y = a.rotY;
    if (a.conv) {
      if (now >= a.conv.next) {
        if (a.conv.i >= a.conv.lines.length) { clearConv(a); return; }
        const speaker = a.conv.i % 2 === 0 ? a.conv.first : a.conv.other;
        say(speaker, a.conv.lines[a.conv.i], 3400);
        a.conv.i++; a.conv.next = now + 2800 + Math.random() * 900;
        if (a.conv.i >= a.conv.lines.length) clearConv(a);
      }
      return;
    }
    if (now > a.chatNext && !p.conv) {
      a.chatNext = now + 16000 + Math.random() * 14000;
      const firstIsA = Math.random() < 0.5;
      a.conv = { lines: CONVOS[(Math.random() * CONVOS.length) | 0], i: 0, next: now + 600, first: firstIsA ? a : p, other: firstIsA ? p : a, peer: p };
      p.conv = a.conv; p.chatWith = a;
    }
  }

  function updateActor(a, dt, now) {
    const t = now / 1000 + a.phase;
    a.root.position.y = heightAt(a.root.position.x, a.root.position.z);
    const speedWalk = a.mode === "task" ? 1.55 : 1.25;
    a.rig.position.y = Math.sin(t * 2.1) * 0.018;
    a.rig.rotation.z = Math.sin(t * 1.4) * 0.02;
    const armL = a.rig.userData.armL, armR = a.rig.userData.armR;
    const working = a.task || a.mode === "floor" || (a.data.state === "working" && a.mode === "room");
    if (armL) armL.rotation.x = working ? -0.85 + Math.sin(t * 9) * 0.12 : Math.sin(t * 3.2) * 0.18;
    if (armR) {
      const waving = now < (a.waveUntil || 0);
      armR.rotation.x = waving ? -0.55 + Math.sin(t * 8.5) * 0.16 : (working ? -0.72 - Math.sin(t * 8.4) * 0.12 : -Math.sin(t * 2.7) * 0.18);
      armR.rotation.z = waving ? 0.82 + Math.sin(t * 10.5) * 0.34 : 0;
    }
    a.head.rotation.y = Math.sin(t * 0.55) * 0.16;
    a.head.rotation.x = Math.sin(t * 0.4) * 0.05;
    a.ringMat.opacity = 0.45 + Math.sin(t * 2.4) * 0.25;
    a.core.material.emissiveIntensity = a.task ? 2.2 : (working ? 1.5 : 0.8);
    if (a.reactor) { a.reactor.rotation.y += dt * 1.6; a.reactor.scale.setScalar(1 + Math.sin(t * 3) * 0.07); }
    if (a.bubbleEl && a.bubbleUntil && now > a.bubbleUntil) { a.bubbleEl.style.display = "none"; a.bubbleUntil = 0; }
    if (a.pendingSay && now >= a.pendingSay.at) { say(a, a.pendingSay.text, a.pendingSay.ms || 3200); a.pendingSay = null; }

    if (a.waypoints.length) {
      const wp = a.waypoints[0];
      const dx = wp.x - a.root.position.x, dz = wp.z - a.root.position.z;
      const d = Math.hypot(dx, dz);
      if (d < 0.14) {
        a.waypoints.shift();
        if (!a.waypoints.length) arriveActor(a, now);
      } else {
        const step = Math.min(d, speedWalk * dt);
        a.root.position.x += dx / d * step; a.root.position.z += dz / d * step;
        a.rotY = Math.atan2(dx, dz); a.root.rotation.y = a.rotY;
      }
      return;
    }

    // Floor chat before idle scheduling.
    floorChat(a, now);

    // Idle bots glance toward a nearby player on the same level.
    if (!a.task && !a.conv && (a.mode === "room" || a.mode === "floor" || a.mode === "penthouse") && Math.abs(playerY() - a.root.position.y) < 3) {
      const pdx = player.x - a.root.position.x, pdz = player.z - a.root.position.z;
      const pd = Math.hypot(pdx, pdz);
      if (pd < 4.2) {
        const rel = Math.atan2(pdx, pdz) - a.root.rotation.y;
        const wrapped = Math.atan2(Math.sin(rel), Math.cos(rel));
        a.head.rotation.y = Math.max(-1.05, Math.min(1.05, wrapped * 0.7)) + Math.sin(t * 0.8) * 0.02;
      }
    }

    // Greet the player when they wander up.
    if (!a.task && !a.conv && (a.mode === "room" || a.mode === "floor" || a.mode === "penthouse") && now > a.greetNext && player.area === "penthouse" && Math.abs(playerY() - a.root.position.y) < 3) {
      const gd = Math.hypot(player.x - a.root.position.x, player.z - a.root.position.z);
      if (gd < 3.1) {
        a.greetNext = now + 30000 + Math.random() * 20000;
        a.root.rotation.y = Math.atan2(player.x - a.root.position.x, player.z - a.root.position.z);
        say(a, GREET_LINES[(Math.random() * GREET_LINES.length) | 0], 3000);
      }
    }

    // Quiet muttering while working in a suite.
    if (!a.task && a.mode === "room" && now > a.mutterNext) {
      a.mutterNext = now + 24000 + Math.random() * 30000;
      if (Math.random() < 0.55) {
        const pool = MUTTER_LINES.concat(liveChatLines(a.data));
        const lb = liveBatch();
        if (lb && lb.id) pool.push(`b${lb.id} is the latest recorded batch.`);
        say(a, pool[(Math.random() * pool.length) | 0], 3000);
      }
    }

    // Idle scheduling for ground bots.
    if (!a.task && a.mode === "room" && a.data.id !== "mausbot" && now > a.nextShift) {
      a.nextShift = now + 30000 + Math.random() * 45000;
      if (Math.random() < (a.data.state === "working" ? 0.72 : 0.45)) startFloorShift(a);
      else { say(a, "Still in my suite — snapshot only", 2400); a.nextShift = now + 12000; }
    }
    if (a.task && !a.waypoints.length && now > a.taskPing) {
      const p = Math.min(0.98, (now - a.taskStart) / Math.max(1, a.taskDur));
      const stage = p < 0.35 ? 0 : p < 0.75 ? 1 : 2;
      const msgs = ["On it — gathering the snapshot…", "Still on it — checking details…", "Almost done — writing it up…"];
      if (stage !== a.taskStage) { a.taskStage = stage; say(a, msgs[stage], 2400); }
      a.taskPing = now + 2600;
    }
    if (a.task && now > a.taskUntil) {
      a.task = false;
      if (a.data.id === "mausbot") { a.mode = "penthouse"; say(a, "Den desk check complete — visual only", 2600); }
      else if (heightAt(a.root.position.x, a.root.position.z) < 4) { a.mode = "toRoom"; a.waypoints = routeUp(a); say(a, "Done — heading back upstairs", 5200); }
      else { a.mode = "room"; say(a, `Done — ${String(a.data.result || "no results yet").slice(0, 110)}`, 5200); }
    }
    if (a.mode === "floor" && now > a.floorUntil) {
      a.mode = "toRoom"; a.waypoints = routeUp(a); say(a, "Back upstairs to my suite", 2400);
    }
  }
  function arriveActor(a, now) {
    if (a.mode === "toFloor") {
      a.mode = "floor";
      a.root.rotation.y = a.rotY || a.home.rot;
      a.floorUntil = now + 16000 + Math.random() * 16000;
    } else if (a.mode === "toRoom") {
      a.mode = "room"; a.root.rotation.y = a.home.rot;
    } else if (a.mode === "task") {
      a.mode = a.data.id === "mausbot" ? "penthouse" : "room";
      a.root.rotation.y = a.home.rot;
    } else {
      a.mode = a.data.id === "mausbot" ? "penthouse" : "room";
      a.root.rotation.y = a.home.rot;
    }
  }

  /* ---------------- input ---------------- */
  function enterOffice() {
    veil.style.display = "none";
    if (isTouch) {
      touchActive = true;
      document.getElementById("touch").style.display = "block";
      try { if (!document.fullscreenElement && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen(); } catch (e) {}
      return;
    }
    try { renderer.domElement.requestPointerLock(); } catch (e) {}
    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
    } catch (e) {}
  }
  veil.addEventListener("click", enterOffice);
  renderer.domElement.addEventListener("click", () => {
    if (isTouch || touchActive) return;
    if (!locked && !cardOpen && !intercomOpen) { try { renderer.domElement.requestPointerLock(); } catch (e) {} }
  });
  document.addEventListener("pointerlockchange", () => {
    locked = document.pointerLockElement === renderer.domElement;
    if (!locked) keys.clear();
    if (!locked && !touchActive && !cardOpen && !intercomOpen) veil.style.display = "grid";
  });
  addEventListener("blur", () => keys.clear());
  document.addEventListener("mousemove", e => {
    if (!locked || cardOpen || intercomOpen) return;
    player.yaw -= e.movementX * 0.0021;
    player.pitch = Math.max(-1.25, Math.min(1.25, player.pitch - e.movementY * 0.0021));
  });
  document.addEventListener("keydown", e => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) e.preventDefault();
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    keys.add(e.key.toLowerCase());
    if (e.key.toLowerCase() === "e") interact();
    if (e.key.toLowerCase() === "f") toggleFullscreen();
    if (e.key.toLowerCase() === "p") document.body.classList.toggle("photo");
    if (cardOpen && e.key === "Escape") closeCard();
    if (intercomOpen && e.key === "Escape") closeIntercom();
    if (!cardOpen && !intercomOpen) {
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= 8) teleportToRoom(roomDefs[n - 1].id);
    }
  });
  document.addEventListener("keyup", e => keys.delete(e.key.toLowerCase()));

  /* touch controls: left stick move, right side drag look, E/RUN/X buttons */
  if (isTouch) {
    const stick = document.getElementById("stick"), knob = document.getElementById("knob"), look = document.getElementById("look");
    let stickId = null, lookId = null, lookX = 0, lookY = 0;
    const setKnob = (dx, dy) => { knob.style.transform = `translate(${dx}px,${dy}px)`; };
    stick.addEventListener("touchstart", e => { e.preventDefault(); stickId = e.changedTouches[0].identifier; }, { passive: false });
    stick.addEventListener("touchmove", e => {
      e.preventDefault();
      for (const t of e.changedTouches) if (t.identifier === stickId) {
        const r = stick.getBoundingClientRect();
        let dx = t.clientX - (r.left + r.width / 2), dy = t.clientY - (r.top + r.height / 2);
        const len = Math.hypot(dx, dy), max = r.width * 0.34;
        if (len > max) { dx = dx / len * max; dy = dy / len * max; }
        setKnob(dx, dy); touchMove.x = dx / max; touchMove.y = -dy / max;
      }
    }, { passive: false });
    const endStick = e => { for (const t of e.changedTouches) if (t.identifier === stickId) { stickId = null; setKnob(0, 0); touchMove.x = touchMove.y = 0; } };
    stick.addEventListener("touchend", endStick); stick.addEventListener("touchcancel", endStick);
    look.addEventListener("touchstart", e => { e.preventDefault(); const t = e.changedTouches[0]; lookId = t.identifier; lookX = t.clientX; lookY = t.clientY; }, { passive: false });
    look.addEventListener("touchmove", e => {
      e.preventDefault();
      for (const t of e.changedTouches) if (t.identifier === lookId && !cardOpen && !intercomOpen) {
        player.yaw -= (t.clientX - lookX) * 0.0052;
        player.pitch = Math.max(-1.25, Math.min(1.25, player.pitch - (t.clientY - lookY) * 0.0052));
        lookX = t.clientX; lookY = t.clientY;
      }
    }, { passive: false });
    const endLook = e => { for (const t of e.changedTouches) if (t.identifier === lookId) lookId = null; };
    look.addEventListener("touchend", endLook); look.addEventListener("touchcancel", endLook);
    const bind = (id, fn, off) => {
      const el = document.getElementById(id);
      el.addEventListener("touchstart", e => { e.preventDefault(); fn(); }, { passive: false });
      if (off) { el.addEventListener("touchend", e => { e.preventDefault(); off(); }, { passive: false }); el.addEventListener("touchcancel", off); }
    };
    bind("btnE", () => { if (nearThing) interact(); });
    bind("btnUp", () => { touchSprint = true; }, () => { touchSprint = false; });
    bind("btnDown", () => { if (cardOpen) closeCard(); else if (intercomOpen) closeIntercom(); });
  }
  function toggleFullscreen() {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen();
    } catch (e) {}
  }
  function teleportToRoom(id) {
    const r = roomDefs.find(x => x.id === id); if (!r) return;
    const z = r.row === "n" ? r.z2 - 1.3 : r.z1 + 1.3;
    const yaw = r.row === "n" ? 0 : Math.PI;
    teleport("penthouse", r.doorX, z, yaw);
    toast(`Upstairs — ${r.name}`);
  }

  /* ---------------- HUD clock ---------------- */
  function updateClock() {
    const d = new Date();
    document.getElementById("clock").textContent = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const shiftEl = document.getElementById("shift");
    if (shiftEl) {
      let etDate = "";
      try { etDate = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(d); }
      catch (e) { etDate = d.toISOString().slice(0, 10); }
      const board = (((DAY_SHIFT.sprint || {}).board) || []);
      if (DAY_SHIFT.date && DAY_SHIFT.date === etDate && board.length) {
        shiftEl.style.display = "block";
        shiftEl.textContent = `DAY SHIFT — sprint board live • ${board.length} lines • research only`;
        shiftEl.title = `day_shift ${DAY_SHIFT.date} • ${board.length} sprint lines`;
      } else shiftEl.style.display = "none";
    }
  }
  document.getElementById("snap").textContent = `Snapshot ${SNAP.floor || "unknown"} • record ${SNAP.record || "unknown"} • ${DATA.bots ? DATA.bots.length : 0} roommates • research only, not live`;
  const gateEl = document.getElementById("gate");
  if (gateEl) {
    const gateTag = String(REGIME_GATE.tag || "").trim();
    const gateTone = String(REGIME_GATE.tone || "grey").toLowerCase();
    if (!gateTag) {
      gateEl.style.display = "none";
    } else {
      const tones = {
        green: ["#0f2a1c", "#6ee7a8", "#2f6b4f"],
        amber: ["#2e2110", "#ffb15c", "#6b4a1f"],
        red: ["#2e1212", "#ff6b6b", "#6b2f2f"],
        grey: ["#16202b", "#9fb4c4", "#3a4a5c"]
      };
      const t = tones[gateTone] || tones.grey;
      gateEl.style.display = "block";
      gateEl.style.backgroundColor = t[0];
      gateEl.style.color = t[1];
      gateEl.style.borderColor = t[2];
      gateEl.textContent = gateTag ? `GATE · ${gateTone.toUpperCase()} — ${gateTag}` : `GATE · ${gateTone.toUpperCase()}`;
      const gateTip = [REGIME_GATE.headline, REGIME_GATE.caveat, REGIME_GATE.asOf ? `as of ${REGIME_GATE.asOf}` : ""]
        .map(x => String(x || "").trim()).filter(Boolean).join(" — ");
      gateEl.title = gateTip || gateTag || "regime gate status";
    }
  }
  updateClock(); setInterval(updateClock, 1000);

  /* ---------------- loop ---------------- */
  let last = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.055, (now - last) / 1000); last = now;

    if ((locked || touchActive) && !cardOpen && !intercomOpen) {
      let f = touchMove.y, s = touchMove.x;
      if (keys.has("w") || keys.has("arrowup")) f++;
      if (keys.has("s") || keys.has("arrowdown")) f--;
      if (keys.has("d") || keys.has("arrowright")) s++;
      if (keys.has("a") || keys.has("arrowleft")) s--;
      const sprint = keys.has("shift") || touchSprint;
      const speed = sprint ? 5.6 : 3.55;
      let tx = 0, tz = 0;
      if (f || s) {
        const len = Math.hypot(f, s); f /= len; s /= len;
        tx = (-Math.sin(player.yaw) * f + Math.cos(player.yaw) * s) * speed;
        tz = (-Math.cos(player.yaw) * f - Math.sin(player.yaw) * s) * speed;
      }
      const accel = Math.min(1, dt * 11);
      player.vx += (tx - player.vx) * accel;
      player.vz += (tz - player.vz) * accel;
      tryMove(player.vx * dt, player.vz * dt);
      const moving = Math.hypot(player.vx, player.vz) > 0.45;
      const bobTarget = moving ? 0.055 : 0;
      player.bob += (bobTarget - player.bob) * Math.min(1, dt * 9);
      const targetFov = moving && (keys.has("shift") || touchSprint) ? 78 : 74;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 6);
        camera.updateProjectionMatrix();
      }
      updatePlace();
    } else {
      player.vx *= 0.8; player.vz *= 0.8;
    }
    placeCamera();

    for (const a of actors) updateActor(a, dt, now);
    waterTex.offset.x = (now / 9000) % 1; waterTex.offset.y = (now / 14000) % 1;
    tickAmbientMotes(now / 1000, dt); tickSteam(now / 1000); tickPoolFloats(now / 1000); tickPoolRipples(now / 1000); tickClouds(now / 1000, dt);
    recordSpin.rotation.y += dt * 2.4;
    const ft = now / 1000;
    denFlames.forEach((flame, i) => {
      const fs = 0.86 + Math.sin(ft * 9 + i * 2.1) * 0.16 + Math.sin(ft * 23 + i * 1.3) * 0.07;
      flame.scale.y = fs; flame.scale.x = 1 + (1 - fs) * 0.22;
    });
    denFireLight.intensity = 0.78 + Math.sin(ft * 11) * 0.13 + Math.sin(ft * 29) * 0.06;
    tickEmbers(ft);
    chandFlames.forEach((flame, i) => {
      const s = 0.86 + Math.sin(ft * 12 + i * 1.7) * 0.22 + Math.sin(ft * 31 + i * 0.9) * 0.09;
      flame.scale.setScalar(s);
    });
    haloRing.material.opacity = 0.34 + Math.sin(ft * 1.8) * 0.12;
    if (tourBeacon.visible) {
      const pulse = 0.12 + Math.sin(ft * 3.2) * 0.07;
      tourMat.opacity = pulse;
      tourRingA.scale.setScalar(1 + Math.sin(ft * 2.4) * 0.18);
      tourRingB.scale.setScalar(1 + Math.sin(ft * 2.4 + 1.1) * 0.22);
      tourBeam.rotation.y += dt * 0.8;
    }
    tickOS(now); tickTicker(now); updateScreenTip();

    nearActor = null; nearThing = null;
    if ((locked || touchActive) && !cardOpen && !intercomOpen) {
      const it = currentInteractable();
      if (it) {
        nearThing = it;
        if (it.type === "actor") nearEl.textContent = `E — inspect ${it.actor.data.name}`;
        else if (it.type === "wall") nearEl.textContent = "E — open the Rung wall";
        else if (it.type === "wire") nearEl.textContent = "E — research wire";
        else if (it.type === "passport") nearEl.textContent = "E — penthouse passport";
        else if (it.type === "intercom") nearEl.textContent = "E — open penthouse intercom";
        else if (it.type === "bar") nearEl.textContent = "E — the bar";
        else if (it.type === "pool") nearEl.textContent = "E — pool edge";
        else if (it.type === "view") nearEl.textContent = "E — the view";
        else if (it.type === "bath") nearEl.textContent = "E — the bathroom";
        else if (it.type === "laundry") nearEl.textContent = "E — the laundry";
        else if (it.type === "fire") nearEl.textContent = "E — the fireplace";
        else if (it.type === "records") nearEl.textContent = "E — the record deck";
        else if (it.type === "powder") nearEl.textContent = "E — the powder room";
        else if (it.type === "suite") nearEl.textContent = `E — ${it.room.name} console`;
        else if (it.type === "ensuite") nearEl.textContent = `E — ${it.room.name} ensuite`;
        nearEl.style.display = "block";
      } else nearEl.style.display = "none";
    } else nearEl.style.display = "none";

    renderer.render(scene, camera);
    if (labelRenderer) labelRenderer.render(scene, camera);
  }
  window.__rungGame = { player, camera, actors, areas, scene, pickMeshes, currentInteractable, getNearThing: () => nearThing, collides };
  window.__rungGame.debug = {
    keys,
    get state() { return { locked, touchActive, cardOpen, intercomOpen }; },
    setLocked(v) { locked = !!v; },
    setTouchActive(v) { touchActive = !!v; if (touchActive) document.getElementById("touch").style.display = "block"; }
  };
  updatePlace();
  requestAnimationFrame(animate);

  addEventListener("resize", () => {
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
    if (labelRenderer) labelRenderer.setSize(innerWidth, innerHeight);
  });
})();
