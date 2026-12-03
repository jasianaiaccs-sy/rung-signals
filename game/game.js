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

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  if ("outputEncoding" in renderer) renderer.outputEncoding = THREE.sRGBEncoding;
  document.body.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#9fd0f0");
  scene.fog = new THREE.Fog("#cfe6f5", 55, 170);

  const camera = new THREE.PerspectiveCamera(74, window.innerWidth / window.innerHeight, 0.08, 220);
  camera.rotation.order = "YXZ";

  let labelRenderer = null;
  if (window.THREE.CSS2DRenderer) {
    labelRenderer = new THREE.CSS2DRenderer();
    labelRenderer.setSize(window.innerWidth, window.innerHeight);
    labelRenderer.domElement.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2";
    document.body.appendChild(labelRenderer.domElement);
  }

  scene.add(new THREE.HemisphereLight(0xcfeaff, 0x9a7b52, 1.12));
  const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.18);
  keyLight.position.set(18, 34, 22);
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
    ground: { minX: -26.45, maxX: 26.45, minZ: -21.45, maxZ: 21.45, colliders: [] },
    penthouse: { minX: -10.45, maxX: 10.45, minZ: -38.45, maxZ: -25.55, floorY: 6, colliders: [] }
  };
  function addCollider(area, minX, maxX, minZ, maxZ) {
    areas[area].colliders.push({ minX, maxX, minZ, maxZ });
  }
  function addCircleCollider(area, x, z, r) {
    areas[area].colliders.push({ circle: true, x, z, r });
  }
  function addWall(area, cx, cz, w, d, h, material, y = 0, opts = {}) {
    const m = box(scene, w, h, d, material, cx, y + h / 2, cz, opts);
    addCollider(area, cx - w / 2, cx + w / 2, cz - d / 2, cz + d / 2);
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
  const atriumFloor = new THREE.Mesh(new THREE.PlaneGeometry(52, 16), woodMat);
  atriumFloor.rotation.x = -Math.PI / 2; atriumFloor.position.set(0, 0.01, 0); atriumFloor.receiveShadow = true; scene.add(atriumFloor);
  [
    [-26, -21, -13, -8, "#4fd6e0"], [-13, -21, 0, -8, "#67c7ff"], [0, -21, 13, -8, "#b48cff"], [13, -21, 26, -8, "#ff7d8a"],
    [-26, 8, -13, 21, "#b6e26b"], [-13, 8, 0, 21, "#ff9de2"], [0, 8, 13, 21, "#7ef0c0"], [13, 8, 26, 21, "#ff9f68"]
  ].forEach((r, i) => floorSlab("ground", r[0], r[1], r[2], r[3], i < 4 ? "#0e1c2b" : "#101c2a", 0.005, r[4]));

  // Exterior shell. East/west atrium faces are glass for the city view.
  addWall("ground", 0, -21, 52.4, 0.5, 4.8, panel);
  addWall("ground", 0, 21, 52.4, 0.5, 4.8, panel);
  addWall("ground", -26, -14.5, 0.5, 13.2, 4.8, panel);
  addWall("ground", -26, 14.5, 0.5, 13.2, 4.8, panel);
  addWall("ground", 26, -14.5, 0.5, 13.2, 4.8, panel);
  addWall("ground", 26, 14.5, 0.5, 13.2, 4.8, panel);
  addWall("ground", -26, 0, 0.35, 16.2, 4.8, glassMat("#67c7ff", 0.16), 0, { shadow: false });
  addWall("ground", 26, 0, 0.35, 16.2, 4.8, glassMat("#67c7ff", 0.16), 0, { shadow: false });

  // Atrium/room partitions with four doors on each side.
  function partitionZ(z, gaps) {
    const pts = [-26.2].concat(gaps.flatMap(g => [g - 1.45, g + 1.45])).concat([26.2]);
    for (let i = 0; i < pts.length; i += 2) {
      const a = pts[i], b = pts[i + 1];
      if (b - a > 0.1) addWall("ground", (a + b) / 2, z, b - a, 0.34, 4.8, panel);
    }
  }
  const doorXs = [-19.5, -6.5, 6.5, 19.5];
  partitionZ(-8, doorXs);
  partitionZ(8, doorXs);

  // Atrium windows (city view) with frames and mullions. Decorative only;
  // the building walls keep their colliders.
  addWindow(-12, -20.42, 12, 3.4, "#67c7ff", 0, 0);
  addWindow(12, -20.42, 12, 3.4, "#67c7ff", 0, 0);
  addWindow(-12, 20.42, 12, 3.4, "#67c7ff", Math.PI, 0);
  addWindow(12, 20.42, 12, 3.4, "#67c7ff", Math.PI, 0);

  // Room dividers.
  [-13, 0, 13].forEach(x => {
    addWall("ground", x, -14.5, 0.35, 13.1, 4.8, panel);
    addWall("ground", x, 14.5, 0.35, 13.1, 4.8, panel);
  });

  // Shared ceiling and light slots.
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(53, 43), mat("#0a1420", 0.9, 0.25));
  ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 4.82, 0); scene.add(ceil);
  for (let x = -22; x <= 22; x += 11) {
    box(scene, 5.2, 0.05, 0.5, basic("#9fe8ff", 0.85), x, 4.72, -4, { shadow: false }).castShadow = false;
    box(scene, 5.2, 0.05, 0.5, basic("#9fe8ff", 0.65), x, 4.72, 4, { shadow: false }).castShadow = false;
  }
  for (let x = -19.5; x <= 19.5; x += 13) {
    box(scene, 0.45, 0.05, 8.5, basic("#67c7ff", 0.55), x, 4.72, -14.5, { shadow: false }).castShadow = false;
    box(scene, 0.45, 0.05, 8.5, basic("#67c7ff", 0.55), x, 4.72, 14.5, { shadow: false }).castShadow = false;
  }

  function neon(parent, x, y, z, w, d, color, horizontal = true) {
    const m = horizontal ? box(parent, w, 0.045, d, basic(color, 0.9), x, y, z, { shadow: false })
      : box(parent, d, 0.045, w, basic(color, 0.9), x, y, z, { shadow: false });
    m.castShadow = false; return m;
  }

  /* ---------------- props ---------------- */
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
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rotY; scene.add(g);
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
    addCollider("ground", x - 1.25, x + 1.25, z - 0.75, z + 0.75);
    return { group: g, screenMat };
  }
  function serverRack(parent, x, z, rotY, color) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rotY; parent.add(g);
    box(g, 0.85, 2.25, 0.7, dark, 0, 1.12, 0);
    for (let i = 0; i < 7; i++) box(g, 0.7, 0.08, 0.03, basic(i % 3 ? color : "#9fe8ff", 0.8), 0, 0.45 + i * 0.24, 0.36, { shadow: false }).castShadow = false;
    neon(g, 0, 2.28, 0, 0.7, 0.03, color, false);
    addCollider("ground", x - 0.65, x + 0.65, z - 0.65, z + 0.65);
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
    addCollider("ground", x - 1.25, x + 1.25, z - 0.55, z + 0.55);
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
      leaf.position.set(x + Math.sin(i * 2.1) * 0.22, 0.95 + (i % 3) * 0.12, z + Math.cos(i * 2.1) * 0.22);
      leaf.rotation.z = Math.sin(i * 1.7) * 0.32; leaf.castShadow = true; scene.add(leaf);
    }
    addCircleCollider("ground", x, z, 0.55);
  }
  function ceilingFixture(x, z, color, y = 4.82) {
    const g = new THREE.Group(); g.position.set(x, y - 0.6, z); scene.add(g);
    cyl(g, 0.05, 0.055, 0.6, steel, 0, 0.3, 0, 8, { shadow: false });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.05, 20), new THREE.MeshStandardMaterial({ color: "#0a1420", emissive: new THREE.Color(color), emissiveIntensity: 1.4, roughness: 0.35, metalness: 0.3 }));
    disc.position.y = 0.3; g.add(disc);
    const pl = new THREE.PointLight(color, 6, 30, 2); pl.position.set(0, 0.35, 0); g.add(pl);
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

  /* ---------------- rooms ---------------- */
  const roomDefs = [
    { id: "flux", name: "Flux Suite", cx: -19.5, cz: -14.5, side: "north", accent: "#4fd6e0", theme: "flux" },
    { id: "vega", name: "Vega Suite", cx: -6.5, cz: -14.5, side: "north", accent: "#67c7ff", theme: "vega" },
    { id: "halo", name: "Halo Suite", cx: 6.5, cz: -14.5, side: "north", accent: "#b48cff", theme: "halo" },
    { id: "scale", name: "Scale Suite", cx: 19.5, cz: -14.5, side: "north", accent: "#ff7d8a", theme: "scale" },
    { id: "pocket", name: "Pocket Suite", cx: -19.5, cz: 14.5, side: "south", accent: "#b6e26b", theme: "pocket" },
    { id: "pixel", name: "Pixel Suite", cx: -6.5, cz: 14.5, side: "south", accent: "#ff9de2", theme: "pixel" },
    { id: "yard", name: "Yard Suite", cx: 6.5, cz: 14.5, side: "south", accent: "#7ef0c0", theme: "yard" },
    { id: "till", name: "Till Suite", cx: 19.5, cz: 14.5, side: "south", accent: "#ff9f68", theme: "till" }
  ];

  function suiteProps(r) {
    const north = r.side === "north";
    const midZ = north ? -13.9 : 13.9;
    const bedX = r.cx - 5.05;
    plane(scene, 4.8, 3.4, rugMat, r.cx, 0.035, north ? -11.4 : 11.4, { rotX: -Math.PI / 2 });
    box(scene, 1.6, 0.35, 2.3, mat("#4a3220", 0.7, 0.18), bedX, 0.32, midZ);
    box(scene, 1.45, 0.22, 2.1, linenMat, bedX, 0.58, midZ);
    box(scene, 1.5, 0.12, 1.2, velvetMat, bedX, 0.72, midZ + 0.42);
    box(scene, 1.4, 0.16, 0.45, linenMat, bedX, 0.76, midZ - 0.78);
    box(scene, 1.6, 1.0, 0.14, mat("#3a2718", 0.72, 0.16), bedX, 0.95, midZ - 1.18);
    addCollider("ground", bedX - 0.9, bedX + 0.9, midZ - 1.32, midZ + 1.32);
    const lampX = r.cx + 5.0, lampZ = midZ + 1.7;
    cyl(scene, 0.17, 0.22, 0.5, brass, lampX, 0.28, lampZ, 14);
    cyl(scene, 0.025, 0.025, 1.55, steel, lampX, 1.15, lampZ, 8, { shadow: false });
    cyl(scene, 0.3, 0.46, 0.38, linenMat, lampX, 2.0, lampZ, 18, { shadow: false });
    addCircleCollider("ground", lampX, lampZ, 0.38);
  }

  function roomShell(r) {
    const x1 = r.cx - 6.5, x2 = r.cx + 6.5;
    ceilingFixture(r.cx, r.side === "north" ? -14.6 : 14.6, r.accent);
    const z1 = r.side === "north" ? -21 : 8, z2 = r.side === "north" ? -8 : 21;
    neon(scene, r.cx, 3.15, r.side === "north" ? z2 - 0.22 : z1 + 0.22, 8.5, 0.05, r.accent, true).castShadow = false;
    neon(scene, r.side === "north" ? x1 + 0.22 : x2 - 0.22, 3.15, r.cz, 0.05, 8.5, r.accent, false).castShadow = false;
    // Door frame.
    const dz = r.side === "north" ? -8 : 8;
    box(scene, 3.1, 0.18, 0.55, steel, r.cx, 3.0, dz, { shadow: false });
    box(scene, 0.18, 3.0, 0.55, steel, r.cx - 1.55, 1.5, dz, { shadow: false });
    box(scene, 0.18, 3.0, 0.55, steel, r.cx + 1.55, 1.5, dz, { shadow: false });
    neon(scene, r.cx - 1.45, 2.92, dz, 0.08, 2.9, r.accent, false).castShadow = false;
    neon(scene, r.cx + 1.45, 2.92, dz, 0.08, 2.9, r.accent, false).castShadow = false;
    // Back-wall identification panel.
    const backZ = r.side === "north" ? -20.65 : 20.65;
    const tex = textTexture(640, 180, [
      { text: r.name, size: 44, y: 45 },
      { text: "SUITE • RECORDED SNAPSHOT", size: 22, color: "#8fd8ff", y: 112 }
    ], { bg: "#081320", color: "#e8fbff", align: "center" });
    wallBoard(scene, r.cx, 2.75, backZ, 5.4, 1.5, tex, r.side === "north" ? 0 : Math.PI);
    plantPod(scene, x1 + 1.15, r.side === "north" ? z2 - 1.0 : z1 + 1.0);
    suiteProps(r);
  }

  function themeRoom(r) {
    const north = r.side === "north";
    const deskZ = north ? -16.0 : 16.0;
    const actorZ = north ? -17.55 : 17.55;
    const st = deskUnit(scene, r.cx, deskZ, north ? 0 : Math.PI, r.accent, { screenIntensity: 0.75 });
    chairAt(scene, r.cx, north ? -18.45 : 18.45, north ? 0 : Math.PI, "#16222e");
    const outerZ = north ? -20.2 : 20.2;
    if (r.theme === "flux") {
      for (let i = 0; i < 3; i++) serverRack(scene, r.cx - 4.2 + i * 1.1, outerZ, 0, r.accent);
      const stream = textTexture(512, 256, [
        { text: "NQ=F DATA STREAM", size: 28, y: 25 },
        { text: "snapshot only • no live feed", size: 20, color: "#8fe8ff", y: 75 },
        { text: "audit + feasibility notes", size: 20, color: "#bffcff", y: 115 }
      ], { bg: "#04141d", color: "#dffcff" });
      wallBoard(scene, r.cx + 3.4, 2.35, outerZ, 3.2, 1.6, stream, north ? 0 : Math.PI);
    } else if (r.theme === "vega") {
      const board = textTexture(640, 360, [
        { text: "V16 FROZEN BOOK", size: 38, y: 28 },
        { text: "241 trades • 2.1/wk • 63.1% WR", size: 27, y: 92 },
        { text: "+27.29 pts • PF 2.98 • DD 186", size: 27, y: 142 },
        { text: "MNQ +$166,877 • NQ +$123,491", size: 27, y: 192 },
        { text: "research only • not paper-ready", size: 22, color: "#8fd8ff", y: 268 }
      ], { bg: "#07182b", color: "#e6f7ff" });
      wallBoard(scene, r.cx - 3.2, 2.2, outerZ, 4.8, 2.7, board, north ? 0 : Math.PI);
      shelfUnit(scene, r.cx + 4.5, outerZ, 0, "#67c7ff");
      for (let i = 0; i < 3; i++) cyl(scene, 0.12, 0.12, 0.8, glassMat("#67c7ff", 0.5), r.cx + 1.4 + i * 0.5, 1.0, outerZ + 0.8, 10, { shadow: false });
    } else if (r.theme === "halo") {
      const palette = ["#b48cff", "#67c7ff", "#4fd6e0", "#f2c14e", "#ff9de2"];
      palette.forEach((c, i) => neon(scene, r.cx - 4 + i * 1.4, 2.45, outerZ - 0.12, 0.9, 0.05, c, true).castShadow = false);
      for (let i = 0; i < 4; i++) {
        const px = r.cx - 4.6 + i * 2.8;
        box(scene, 0.75, 1.25, 0.08, glassMat("#b48cff", 0.35), px, 1.55, outerZ - 0.15, { shadow: false });
        box(scene, 0.55, 0.9, 0.03, basic(palette[i], 0.8), px, 1.45, outerZ - 0.19, { shadow: false }).castShadow = false;
      }
      shelfUnit(scene, r.cx + 4.7, outerZ, 0, "#b48cff");
    } else if (r.theme === "scale") {
      const vault = cyl(scene, 1.15, 1.25, 0.25, brass, r.cx - 4.2, 0.13, outerZ - 0.4, 28);
      const door = cyl(scene, 1.05, 1.05, 0.18, steel, r.cx - 4.2, 1.35, outerZ - 0.42, 28, { rotX: Math.PI / 2 });
      neon(scene, r.cx - 4.2, 2.15, outerZ - 0.5, 1.6, 0.05, "#ff7d8a", false).castShadow = false;
      const rules = textTexture(512, 300, [
        { text: "RISK DESK", size: 36, y: 25 },
        { text: "no size ready • Monte Carlo 17:41", size: 24, color: "#ffb0b8", y: 90 },
        { text: "OOS not better than coin-flip", size: 24, color: "#ffd4d8", y: 140 },
        { text: "paper gate: FAIL standing", size: 24, color: "#ffc2c8", y: 205 }
      ], { bg: "#1c0d12", color: "#ffe9ec" });
      wallBoard(scene, r.cx + 2.8, 2.25, outerZ, 4.1, 2.35, rules, north ? 0 : Math.PI);
      shelfUnit(scene, r.cx + 5.1, outerZ, 0, "#ff7d8a");
      addCollider("ground", r.cx - 5.4, r.cx - 2.9, outerZ - 1.2, outerZ + 0.4);
    } else if (r.theme === "pocket") {
      for (let i = 0; i < 5; i++) {
        const px = r.cx - 4.8 + i * 1.7;
        box(scene, 0.55, 1.05, 0.08, dark, px, 1.45, outerZ - 0.12);
        plane(scene, 0.42, 0.78, new THREE.MeshStandardMaterial({ color: "#08131d", emissive: new THREE.Color(["#b6e26b", "#67c7ff", "#ff9de2", "#f2c14e", "#4fd6e0"][i]), emissiveIntensity: 0.75 }), px, 1.47, outerZ - 0.17, { rotY: north ? 0 : Math.PI });
      }
      const app = textTexture(512, 256, [
        { text: "POCKET APP SHELL", size: 32, y: 28 },
        { text: "app/ updated 14:40 Dec 2", size: 24, color: "#d9ffb0", y: 92 },
        { text: "snapshot • not a live build", size: 22, color: "#efffd9", y: 150 }
      ], { bg: "#0d1a10", color: "#f4ffe4" });
      wallBoard(scene, r.cx + 3.6, 2.2, outerZ, 3.4, 1.7, app, north ? 0 : Math.PI);
    } else if (r.theme === "pixel") {
      const px = canvasTexture(512, 512, (g, w, h) => {
        g.fillStyle = "#12061d"; g.fillRect(0, 0, w, h);
        const cols = ["#ff9de2", "#67c7ff", "#b6e26b", "#f2c14e", "#4fd6e0"];
        for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
          if ((x * 7 + y * 11) % 5 === 0) { g.fillStyle = cols[(x + y) % cols.length]; g.fillRect(20 + x * 29, 20 + y * 29, 24, 24); }
        }
        g.fillStyle = "#ffd9f2"; g.font = "700 44px system-ui"; g.fillText("GAME LAB", 110, 455);
      });
      wallBoard(scene, r.cx - 3.4, 2.45, outerZ, 4.8, 4.8, px, north ? 0 : Math.PI);
      // Arcade cabinet.
      const cab = new THREE.Group(); cab.position.set(r.cx + 4.4, 0, outerZ - 0.9); scene.add(cab);
      box(cab, 1.0, 1.9, 0.8, mat("#241426", 0.55, 0.4), 0, 0.95, 0);
      plane(cab, 0.75, 0.55, new THREE.MeshStandardMaterial({ color: "#12061d", emissive: new THREE.Color("#ff9de2"), emissiveIntensity: 0.9 }), 0, 1.35, 0.42, { rotY: 0 });
      box(cab, 0.8, 0.08, 0.5, dark, 0, 0.85, 0.55, { rotX: -0.35 });
      neon(cab, 0, 1.92, 0.42, 0.8, 0.04, "#ff9de2", false).castShadow = false;
      addCollider("ground", r.cx + 3.8, r.cx + 5.0, outerZ - 1.5, outerZ - 0.3);
    } else if (r.theme === "yard") {
      const map = textTexture(640, 420, [
        { text: "FLOOR CONTROL", size: 38, y: 28 },
        { text: "snapshot 2026-12-02 17:56 ET", size: 26, color: "#b8ffe4", y: 96 },
        { text: "9 rooms • 8 Rung + Yard", size: 26, color: "#d9fff2", y: 150 },
        { text: "status.js is edited by hand", size: 24, color: "#9fe8d0", y: 225 },
        { text: "not live activity", size: 24, color: "#ffb0b8", y: 300 }
      ], { bg: "#071a16", color: "#eafff7" });
      wallBoard(scene, r.cx - 3.2, 2.2, outerZ, 4.8, 3.1, map, north ? 0 : Math.PI);
      for (let i = 0; i < 3; i++) {
        const mx = r.cx + 1.2 + i * 1.5;
        box(scene, 1.15, 0.75, 0.08, dark, mx, 1.65, outerZ - 0.12);
        plane(scene, 1.0, 0.62, new THREE.MeshStandardMaterial({ color: "#03130f", emissive: new THREE.Color(["#7ef0c0", "#67c7ff", "#f2c14e"][i]), emissiveIntensity: 0.8 }), mx, 1.65, outerZ - 0.17, { rotY: north ? 0 : Math.PI });
      }
      cyl(scene, 1.3, 1.4, 0.12, steel, r.cx + 4.2, 0.06, outerZ - 1.2, 24);
      neon(scene, r.cx + 4.2, 0.14, outerZ - 1.2, 2.2, 0.04, "#7ef0c0", true).castShadow = false;
      addCollider("ground", r.cx + 2.9, r.cx + 5.5, outerZ - 2.1, outerZ - 0.3);
    } else if (r.theme === "till") {
      shelfUnit(scene, r.cx - 4.4, outerZ, 0, "#ff9f68");
      shelfUnit(scene, r.cx - 1.6, outerZ, 0, "#ff9f68");
      for (let i = 0; i < 5; i++) box(scene, 0.55, 0.38, 0.45, mat(["#3b2a20", "#274b45", "#2c3f5c"][(i + r.cx) % 3 | 0], 0.85, 0.1), r.cx + 0.8 + (i % 3) * 0.75, 0.22 + Math.floor(i / 3) * 0.42, outerZ - 1.0 + (i % 2) * 0.5, { shadow: false }).castShadow = false;
      const rec = textTexture(512, 300, [
        { text: "TILL ARCHIVE", size: 36, y: 25 },
        { text: "RECORD.md • campaign complete", size: 25, color: "#ffd9bd", y: 95 },
        { text: "v16 final own book", size: 25, color: "#ffe9d4", y: 150 },
        { text: "hold-out sealed", size: 24, color: "#ffc9a8", y: 220 }
      ], { bg: "#1d130c", color: "#fff0df" });
      wallBoard(scene, r.cx + 3.7, 2.25, outerZ, 3.7, 2.15, rec, north ? 0 : Math.PI);
    }
    return { desk: st, actorZ, deskZ };
  }

  roomDefs.forEach(r => { roomShell(r); r.build = themeRoom(r); });

  /* ---------------- atrium / great room ---------------- */
  // Central market pillar with sourced headline numbers.
  const marketTex = textTexture(1024, 640, [
    { text: "RUNG PENTHOUSE", size: 40, y: 30, align: "center", x: 512 },
    { text: `Roommates • ${COMPANY.banner || "Research only"}`, size: 28, color: "#8fd8ff", y: 92, align: "center", x: 512 },
    { text: `Own book ${OWN.name || "v16"}: ${OWN.trades || "—"} trades • ${OWN.tradesPerWeek || "—"}/wk • ${OWN.winRate || "—"}% WR`, size: 30, y: 180, align: "center", x: 512 },
    { text: `+${OWN.avgPts || "—"} pts/trade • PF ${OWN.profitFactor || "—"} • DD ${OWN.maxDrawdownPts || "—"} pts`, size: 30, y: 240, align: "center", x: 512 },
    { text: `Year sim MNQ +$${(OWN.mnqPnl || 0).toLocaleString()} • NQ +$${(OWN.nqPnl || 0).toLocaleString()}`, size: 30, y: 310, align: "center", x: 512 },
    { text: `Sim PF ${OWN.simProfitFactor || "—"} • sim DD $${(OWN.simMaxDrawdownUsd || 0).toLocaleString()} • losing weeks ${OWN.losingWeeks || "—"}`, size: 28, color: "#b8ffe4", y: 380, align: "center", x: 512 },
    { text: `Latest batch ${COMPANY.latestBatch ? COMPANY.latestBatch.id : "—"}: ${COMPANY.latestBatch ? COMPANY.latestBatch.result : "no result"}`, size: 26, color: "#ffd9a0", y: 470, align: "center", x: 512 },
    { text: "snapshot • not live • not a profit claim", size: 22, color: "#8fa9bb", y: 565, align: "center", x: 512 }
  ], { bg: "#06101c", color: "#eaf7ff" });
  const marketGroup = new THREE.Group(); marketGroup.position.set(0, 0, 0); scene.add(marketGroup);
  cyl(marketGroup, 1.75, 1.9, 0.25, steel, 0, 0.12, 0, 32);
  const pillar = cyl(marketGroup, 1.45, 1.45, 3.1, new THREE.MeshStandardMaterial({ color: "#0a1626", roughness: 0.35, metalness: 0.55, emissive: new THREE.Color("#67c7ff"), emissiveIntensity: 0.12, transparent: true, opacity: 0.9 }), 0, 1.8, 0, 32);
  const faces = [];
  [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach((ry, i) => {
    const f = plane(marketGroup, 2.75, 1.7, new THREE.MeshBasicMaterial({ map: marketTex, transparent: false }), Math.sin(ry) * 1.52, 1.8, Math.cos(ry) * 1.52, { rotY: ry });
    faces.push(f);
  });
  cyl(marketGroup, 0.18, 0.18, 3.4, steel, 0, 1.8, 0, 12);
  neon(marketGroup, 0, 0.32, 0, 3.4, 0.05, "#67c7ff", true).castShadow = false;
  neon(marketGroup, 0, 3.45, 0, 3.4, 0.05, "#f2c14e", true).castShadow = false;
  addCircleCollider("ground", 0, 0, 2.05);
  const marketLight = new THREE.PointLight("#67c7ff", 0.9, 16, 2); marketLight.position.set(0, 3.2, 0); scene.add(marketLight);

  // Suite desks for the eight ground bots, clustered so roommates can talk.
  roomDefs.forEach((r, i) => {
    const north = r.side === "north";
    const podX = ((i % 4) - 1.5) * 6;
    const podZ = north ? -5.55 : 5.55;
    const deskZ = north ? -4.55 : 4.55;
    const pod = deskUnit(scene, podX, deskZ, north ? 0 : Math.PI, r.accent, { screenIntensity: 0.45, monX: -0.2 });
    chairAt(scene, podX, north ? -6.45 : 6.45, north ? 0 : Math.PI, "#101b28");
    neon(scene, podX, 0.035, north ? -7.0 : 7.0, 3.4, 0.06, r.accent, true).castShadow = false;
    r.pod = { x: podX, z: podZ, rot: north ? 0 : Math.PI, deskZ };
    r.deskScreen = pod.screenMat;
  });

  // City skyline outside the atrium glass.
  const buildingTex = canvasTexture(128, 256, (g, w, h) => {
    g.fillStyle = "#0a1424"; g.fillRect(0, 0, w, h);
    for (let y = 12; y < h - 10; y += 18) for (let x = 10; x < w - 10; x += 16) {
      if (Math.random() < 0.36) { g.fillStyle = ["#67c7ff", "#f2c14e", "#b48cff", "#4fd6e0"][(Math.random() * 4) | 0]; g.globalAlpha = 0.35 + Math.random() * 0.5; g.fillRect(x, y, 9, 11); }
    }
    g.globalAlpha = 1;
  });
  const bMat = new THREE.MeshStandardMaterial({ map: buildingTex, emissiveMap: buildingTex, emissive: new THREE.Color("#ffffff"), emissiveIntensity: 0.22, roughness: 0.9, metalness: 0.1 });
  for (let i = 0; i < 42; i++) {
    const side = i % 2 ? 1 : -1;
    if (side > 0) continue; // east side becomes beach/ocean below
    const x = side * (30 + Math.random() * 26);
    const z = -14 + Math.random() * 28;
    const h = 8 + Math.random() * 26;
    const b = box(scene, 5 + Math.random() * 7, h, 5 + Math.random() * 6, bMat, x, h / 2 - 0.5, z, { shadow: false });
    b.castShadow = false;
  }
  // Miami beach + ocean on the east side of the atrium.
  const sandMat = mat("#ead9b0", 0.95, 0.02);
  const oceanMat = waterMat;
  plane(scene, 34, 46, sandMat, 45, -0.22, 0, { rotX: -Math.PI / 2 });
  plane(scene, 70, 90, oceanMat, 92, -0.28, 0, { rotX: -Math.PI / 2 });
  for (let i = 0; i < 10; i++) {
    const px = 30 + Math.random() * 22, pz = -18 + Math.random() * 36;
    cyl(scene, 0.12, 0.18, 3.4 + Math.random() * 2.2, mat("#4a3b28", 0.9, 0.02), px, 1.4, pz, 8, { shadow: false });
    for (let j = 0; j < 6; j++) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.28, 2.2, 4), mat(j % 2 ? "#1f6b45" : "#2b7d52", 0.8, 0.02));
      leaf.position.set(px + Math.sin(j * 1.05) * 0.7, 3.3 + (j % 2) * 0.4, pz + Math.cos(j * 1.05) * 0.7);
      leaf.rotation.z = Math.sin(j) * 0.5; leaf.rotation.x = Math.cos(j) * 0.5; scene.add(leaf);
    }
  }
  // Clouds.
  for (let i = 0; i < 10; i++) {
    const cl = new THREE.Mesh(new THREE.SphereGeometry(5 + Math.random() * 7, 14, 10), new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 1, transparent: true, opacity: 0.82 }));
    cl.scale.set(1.6, 0.32, 1); cl.position.set(-90 + Math.random() * 180, 42 + Math.random() * 26, -70 - Math.random() * 60); scene.add(cl);
  }

  // Elevator pad in the atrium.
  const elevatorPad = new THREE.Group(); elevatorPad.position.set(22.2, 0, 0); scene.add(elevatorPad);
  cyl(elevatorPad, 1.35, 1.45, 0.18, steel, 0, 0.09, 0, 28);
  neon(elevatorPad, 0, 0.2, 0, 2.1, 0.05, "#f2c14e", true).castShadow = false;
  const elevTex = textTexture(256, 160, [
    { text: "ELEVATOR", size: 34, y: 20, align: "center", x: 128 },
    { text: "Owner suite", size: 24, color: "#ffd98a", y: 78, align: "center", x: 128 }
  ], { bg: "#141007", color: "#fff2cf" });
  box(elevatorPad, 0.12, 1.0, 1.7, dark, -1.25, 1.35, 0);
  plane(elevatorPad, 1.55, 0.9, new THREE.MeshBasicMaterial({ map: elevTex }), -1.18, 1.35, 0, { rotY: -Math.PI / 2 });
  addCircleCollider("ground", 22.2, 0, 1.55);

  /* ---------------- penthouse ---------------- */
  const PH = areas.penthouse;
  floorSlab("penthouse", -10, -38, 10, -26, "#141126", 6, "#f2c14e");
  // Penthouse shell at y=6.
  function phWall(cx, cz, w, d, h, material) { addWall("penthouse", cx, cz, w, d, h, material, 6); }
  phWall(0, -38, 20.8, 0.5, 4.4, glassMat("#bfe8ff", 0.16));
  phWall(0, -25.8, 20.8, 0.5, 4.4, panel);
  phWall(-10, -31.9, 0.5, 12.6, 4.4, glassMat("#bfe8ff", 0.14));
  phWall(10, -31.9, 0.5, 12.6, 4.4, glassMat("#bfe8ff", 0.14));
  const phCeil = new THREE.Mesh(new THREE.PlaneGeometry(21, 13), mat("#0c0a1c", 0.9, 0.3)); phCeil.rotation.x = Math.PI / 2; phCeil.position.set(0, 10.55, -31.9); scene.add(phCeil);
  neon(scene, 0, 10.35, -34, 12, 0.06, "#f2c14e", true).castShadow = false;
  neon(scene, -8.5, 8.6, -30, 0.06, 7.5, "#67c7ff", false).castShadow = false;
  neon(scene, 8.5, 8.6, -30, 0.06, 7.5, "#67c7ff", false).castShadow = false;
  // Floor-to-ceiling mullions on the glass walls.
  for (let x = -9; x <= 9; x += 2.25) box(scene, 0.09, 4.35, 0.12, steel, x, 8.2, -37.72, { shadow: false });
  box(scene, 20.6, 0.09, 0.12, steel, 0, 8.25, -37.72, { shadow: false });
  box(scene, 20.6, 0.09, 0.12, steel, 0, 6.35, -37.72, { shadow: false });
  for (let z = -36; z <= -27; z += 2.25) { box(scene, 0.12, 4.35, 0.09, steel, -9.72, 8.2, z, { shadow: false }); box(scene, 0.12, 4.35, 0.09, steel, 9.72, 8.2, z, { shadow: false }); }
  box(scene, 0.12, 0.09, 12.4, steel, -9.72, 8.25, -31.9, { shadow: false }); box(scene, 0.12, 0.09, 12.4, steel, 9.72, 8.25, -31.9, { shadow: false });
  // Miami view beyond the penthouse glass: beach, ocean, palms, skyline.
  plane(scene, 160, 70, sandMat, 0, 5.72, -55, { rotX: -Math.PI / 2 });
  plane(scene, 220, 160, oceanMat, 0, 5.55, -120, { rotX: -Math.PI / 2 });
  for (let i = 0; i < 26; i++) {
    const x = -42 + Math.random() * 84, z = -48 - Math.random() * 14;
    const h = 10 + Math.random() * 38;
    const b = box(scene, 4 + Math.random() * 7, h, 4 + Math.random() * 6, bMat, x, 6 + h / 2 - 0.5, z, { shadow: false }); b.castShadow = false;
  }
  for (let i = 0; i < 18; i++) {
    const side = i % 2 ? 1 : -1, x = side * (34 + Math.random() * 30), z = -46 - Math.random() * 26;
    const h = 8 + Math.random() * 30;
    const b = box(scene, 4 + Math.random() * 6, h, 4 + Math.random() * 5, bMat, x, 6 + h / 2 - 0.5, z, { shadow: false }); b.castShadow = false;
  }
  for (let i = 0; i < 12; i++) {
    const px = -36 + Math.random() * 72, pz = -49 - Math.random() * 8;
    cyl(scene, 0.1, 0.16, 3 + Math.random() * 2, mat("#4a3b28", 0.9, 0.02), px, 7.4, pz, 8, { shadow: false });
    for (let j = 0; j < 6; j++) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.24, 2, 4), mat(j % 2 ? "#1f6b45" : "#2b7d52", 0.8, 0.02));
      leaf.position.set(px + Math.sin(j * 1.05) * 0.6, 8.7 + (j % 2) * 0.35, pz + Math.cos(j * 1.05) * 0.6);
      leaf.rotation.z = Math.sin(j) * 0.5; leaf.rotation.x = Math.cos(j) * 0.5; scene.add(leaf);
    }
  }
  // Executive desk, facing the north window.
  const exec = new THREE.Group(); exec.position.set(0, 6, -35.6); scene.add(exec);
  box(exec, 3.4, 0.12, 1.35, brass, 0, 1.0, 0);
  neon(exec, 0, 0.92, 0, 3.2, 0.04, "#f2c14e", true).castShadow = false;
  [-1.55, 1.55].forEach(x => box(exec, 0.12, 0.95, 0.12, steel, x, 0.48, 0));
  box(exec, 1.25, 0.75, 0.08, dark, -0.75, 1.55, -0.42);
  plane(exec, 1.12, 0.64, new THREE.MeshStandardMaterial({ color: "#140f04", emissive: new THREE.Color("#f2c14e"), emissiveIntensity: 0.9, roughness: 0.3 }), -0.75, 1.55, -0.37, { rotY: Math.PI });
  box(exec, 0.8, 0.03, 0.3, dark, -0.55, 1.08, 0.25, { rotY: 0.2 });
  cyl(exec, 0.09, 0.08, 0.2, mat("#f2c14e", 0.4, 0.5, "#f2c14e", 0.3), 0.95, 1.12, 0.25, 14);
  chairAt(exec, 0, 2.5, 0, "#241d10");
  addCollider("penthouse", -1.9, 1.9, -36.4, -34.8);
  // Intercom console.
  const intercom = new THREE.Group(); intercom.position.set(-7.2, 6, -31.5); intercom.rotation.y = Math.PI / 3; scene.add(intercom);
  box(intercom, 1.5, 1.05, 0.65, dark, 0, 0.52, 0);
  box(intercom, 1.25, 0.72, 0.06, steel, 0, 1.55, -0.18, { rotX: -0.25 });
  plane(intercom, 1.1, 0.58, new THREE.MeshStandardMaterial({ color: "#07130d", emissive: new THREE.Color("#7ef0c0"), emissiveIntensity: 0.85 }), 0, 1.56, -0.15, { rotX: -0.25 });
  for (let i = 0; i < 5; i++) cyl(intercom, 0.055, 0.055, 0.05, basic(["#ff7d8a", "#f2c14e", "#6ee7a8", "#67c7ff", "#b48cff"][i], 0.9), -0.45 + i * 0.22, 1.08, 0.28, 10, { shadow: false });
  neon(intercom, 0, 1.98, -0.2, 1.2, 0.04, "#7ef0c0", true).castShadow = false;
  addCollider("penthouse", -8.0, -6.4, -32.1, -30.9);
  // Return pad.
  const returnPad = new THREE.Group(); returnPad.position.set(0, 6, -27.6); scene.add(returnPad);
  cyl(returnPad, 1.1, 1.2, 0.16, steel, 0, 0.08, 0, 24);
  neon(returnPad, 0, 0.18, 0, 1.8, 0.05, "#67c7ff", true).castShadow = false;
  const retTex = textTexture(256, 140, [
    { text: "RETURN", size: 32, y: 22, align: "center", x: 128 },
    { text: "great room", size: 24, color: "#a8ecff", y: 76, align: "center", x: 128 }
  ], { bg: "#06121d", color: "#e8fbff" });
  box(returnPad, 1.5, 0.9, 0.1, dark, 0, 1.25, 0.9);
  plane(returnPad, 1.38, 0.78, new THREE.MeshBasicMaterial({ map: retTex }), 0, 1.25, 0.95, { rotY: Math.PI });
  // Luxury living corner: rug, sofa, chairs, coffee table, lamp, art.
  plane(scene, 5.4, 4.2, rugMat, 6.6, 6.03, -31.4, { rotX: -Math.PI / 2 });
  box(scene, 2.6, 0.5, 1.8, velvetMat, 8.2, 6.42, -31.6);
  box(scene, 0.3, 1.05, 1.8, velvetMat, 9.55, 6.85, -31.6);
  box(scene, 0.2, 0.4, 0.55, linenMat, 7.35, 6.9, -32.1);
  box(scene, 0.2, 0.4, 0.55, linenMat, 7.35, 6.9, -31.1);
  addCollider("penthouse", 6.8, 9.8, -32.6, -30.6);
  [-33.8, -29.0].forEach(z => {
    box(scene, 0.95, 0.45, 0.95, linenMat, 4.7, 6.4, z);
    box(scene, 0.95, 0.85, 0.2, velvetMat, 4.7, 6.78, z + 0.4);
    addCollider("penthouse", 4.1, 5.3, z - 0.6, z + 0.65);
  });
  box(scene, 1.5, 0.45, 0.9, marbleMat, 6.0, 6.3, -31.2);
  box(scene, 1.35, 0.34, 0.75, woodMat, 6.0, 6.06, -31.2);
  addCollider("penthouse", 5.1, 6.9, -31.8, -30.6);
  cyl(scene, 0.04, 0.05, 1.7, brass, 9.55, 6.85, -35.4, 10, { shadow: false });
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.55, 18, 1, true), mat("#f2c14e", 0.5, 0.3, "#f2c14e", 0.55)); shade.position.set(9.55, 7.8, -35.4); scene.add(shade);
  const lampLight = new THREE.PointLight("#ffd98a", 0.7, 9, 2); lampLight.position.set(9.55, 7.6, -35.4); scene.add(lampLight);
  // Dining nook and bar along the south side.
  const dining = new THREE.Group(); dining.position.set(-4.8, 6, -28.2); dining.rotation.y = 0.12; scene.add(dining);
  box(dining, 3.1, 0.1, 1.55, marbleMat, 0, 0.78, 0);
  box(dining, 2.8, 0.68, 1.1, woodMat, 0, 0.36, 0);
  [-1.25, 1.25].forEach(x => box(dining, 0.12, 0.68, 1.25, steel, x, 0.36, 0, { shadow: false }));
  for (let i = 0; i < 4; i++) {
    const side = i < 2 ? -1 : 1, off = (i % 2 ? 0.82 : -0.82);
    chairAt(dining, off, side * 1.05, side > 0 ? Math.PI : 0, "#efe8da");
  }
  addCollider("penthouse", -6.7, -2.9, -29.3, -27.1);
  const bar = new THREE.Group(); bar.position.set(4.6, 6, -26.7); scene.add(bar);
  box(bar, 2.4, 0.08, 0.65, marbleMat, 0, 0.92, 0);
  box(bar, 2.1, 0.72, 0.5, woodMat, 0, 0.46, 0);
  [-0.95, 0.95].forEach(x => box(bar, 0.07, 0.92, 0.5, brass, x, 0.46, 0, { shadow: false }));
  for (let i = 0; i < 6; i++) cyl(bar, 0.065, 0.065, 0.34, glassMat(["#7ef0c0", "#67c7ff", "#f2c14e", "#ff9de2"][i % 4], 0.55), -0.85 + i * 0.34, 1.12, 0, 10, { shadow: false });
  addCollider("penthouse", 3.3, 5.9, -27.1, -26.3);
  // Bedroom corner with a king bed and nightstands.
  const bed = new THREE.Group(); bed.position.set(-8.35, 6, -35.9); bed.rotation.y = Math.PI / 2; scene.add(bed);
  box(bed, 2.0, 0.35, 3.1, mat("#4a3220", 0.7, 0.18), 0, 0.28, 0);
  box(bed, 1.85, 0.28, 2.95, linenMat, 0, 0.58, 0);
  box(bed, 1.9, 0.14, 1.35, velvetMat, 0, 0.78, 0.72);
  [-0.42, 0.42].forEach(x => box(bed, 0.62, 0.16, 0.42, linenMat, x, 0.86, -0.95));
  box(bed, 0.16, 1.15, 3.1, mat("#3a2718", 0.72, 0.16), -1.0, 0.62, 0);
  addCollider("penthouse", -9.7, -7.0, -37.6, -34.2);
  [-34.3, -37.5].forEach(z => {
    box(scene, 0.62, 0.55, 0.62, woodMat, -9.45, 6.32, z);
    cyl(scene, 0.05, 0.06, 0.9, brass, -9.45, 6.95, z, 10, { shadow: false });
    cyl(scene, 0.24, 0.34, 0.3, linenMat, -9.45, 7.5, z, 16, { shadow: false });
    addCollider("penthouse", -9.85, -9.05, z - 0.35, z + 0.35);
  });
  const artTex = canvasTexture(512, 320, (g, w, h) => {
    g.fillStyle = "#0a1420"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#f2c14e"; g.lineWidth = 6; g.strokeRect(18, 18, w - 36, h - 36);
    g.fillStyle = "#67c7ff"; g.beginPath(); g.arc(w * 0.5, h * 0.48, 72, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#0a1420"; g.beginPath(); g.arc(w * 0.58, h * 0.42, 58, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#eaf6ff"; g.font = "700 34px system-ui"; g.textAlign = "center"; g.fillText("MIAMI", w / 2, h - 42);
  });
  plane(scene, 4.4, 2.7, new THREE.MeshStandardMaterial({ map: artTex, roughness: 0.75 }), -4.5, 8.1, -26.06, { rotY: Math.PI });
  // Penthouse lights.
  const phLight = new THREE.PointLight("#ffd98a", 1.0, 18, 2); phLight.position.set(0, 9.3, -31); scene.add(phLight);
  const phBlue = new THREE.PointLight("#67c7ff", 0.55, 14, 2); phBlue.position.set(-6, 8.5, -34); scene.add(phBlue);
  ceilingFixture(0, -31.9, "#f2c14e", 10.55);
  addWindow(0, -25.42, 9, 3, "#f2c14e", 0, 6);

  /* ---------------- actors ---------------- */
  const actors = [];
  const pickMeshes = [];
  const stateColors = { working: "#6ee7a8", available: "#67c7ff", waiting: "#ffb15c", offline: "#6b7889" };
  const skinTones = ["#f2c9a0", "#d9a066", "#b97a4e", "#8d5a3b"];
  const hairColors = ["#241a12", "#4a2f1d", "#6e4a2a", "#8a8f98", "#c9a15a"];
  const CHAT_LINES = {
    flux: ["Data feed is quiet — snapshot only.", "Who finished the cold brew?", "Ocean light in here is unreal.", "Batch notes are filed, nothing live."],
    vega: ["V16 book stays frozen; research continues.", "Saved you the window seat.", "Hold-out seal is still closed.", "Copy — numbers are recorded, not live."],
    halo: ["Dashboard still needs the v22 pass.", "Product notes are in the snapshot.", "Movie night? I found the good snacks.", "Copy — no live build from here."],
    scale: ["No size is ready on my desk.", "Monte Carlo said the same thing.", "Risk notes are filed — research only.", "Pass the salt, please."],
    pocket: ["App shell updated this afternoon.", "Phone layout is in the snapshot.", "Copy — not a live build.", "Beach walk after this?"],
    pixel: ["Movement bug is fixed — W is true forward now.", "Game lab is smoother after the pass.", "Copy — local build only.", "I made the penthouse cozier."],
    yard: ["Floor status is a snapshot, not live.", "status.js was edited by hand.", "Copy — eight suites, nine of us.", "Trash night is Thursday."],
    till: ["RECORD.md has the latest batch note.", "Archive is complete through the campaign.", "Copy — hold-out sealed.", "I labeled the good towels."]
  };
  function chatLine(a) {
    const pool = CHAT_LINES[a.data.id] || ["Copy — snapshot only.", "Keeping the record straight.", "Nothing live from this desk."];
    return pool[(Math.random() * pool.length) | 0];
  }
  function nearestFloorPartner(a) {
    let best = null, bd = 7.6;
    for (const b of actors) {
      if (b === a || b.mode !== "floor" || b.area !== a.area) continue;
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
      ? { x: 0, z: -34.2, rot: 0, area: "penthouse" }
      : { x: room.cx, z: room.build.actorZ, rot: room.side === "north" ? 0 : Math.PI, area: "ground" };
    const root = new THREE.Group();
    root.position.set(home.x, isChief ? 6 : 0, home.z);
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
      data: bot, room, root, rig, head, core, bulb, ringMat, label,
      bubble, bubbleEl: bubble ? bubble.element : null,
      home, area: home.area, mode: isChief ? "penthouse" : "room",
      waypoints: [], task: false, taskUntil: 0, taskStart: 0, taskDur: 0, taskStage: 0, taskPing: 0, bubbleUntil: 0,
      nextShift: performance.now() + 18000 + Math.random() * 42000,
      floorUntil: 0, phase: Math.random() * Math.PI * 2, rotY: home.rot,
      chatWith: null, chatUntil: 0, chatNext: performance.now() + 5000 + Math.random() * 12000,
      consolePoint: isChief ? { x: -6.2, z: -31.4 } : { x: room.cx, z: room.build.actorZ },
      pick
    };
    pick.userData.actor = actor; pickMeshes.push(pick);
    actors.push(actor);
    return actor;
  }
  (DATA.bots || []).forEach(buildActor);

  /* ---------------- player ---------------- */
  const player = { x: 0, z: 7.2, yaw: 0, pitch: 0, area: "ground", vx: 0, vz: 0, bob: 0, eye: 1.65 };
  const keys = new Set();
  const isTouch = matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
  let touchActive = false, touchSprint = false;
  const touchMove = { x: 0, y: 0 };
  let locked = false, cardOpen = false, intercomOpen = false, nearActor = null, nearThing = null;
  const raycaster = new THREE.Raycaster(); const center = new THREE.Vector2(0, 0);
  const veil = document.getElementById("veil"), nearEl = document.getElementById("near"), card = document.getElementById("card");

  function floorY() { return player.area === "penthouse" ? 6 : 0; }
  function placeCamera() {
    const bobY = player.bob;
    camera.position.set(player.x, floorY() + player.eye + bobY, player.z);
    camera.rotation.set(player.pitch, player.yaw, Math.sin(player.bob * 2.2) * 0.006, "YXZ");
  }
  placeCamera();

  function actorBlocks(x, z) {
    for (const a of actors) {
      if (a.area !== player.area) continue;
      const p = a.root.position;
      if (Math.hypot(x - p.x, z - p.z) < 0.62) return true;
    }
    return false;
  }
  function collides(areaName, x, z) {
    const a = areas[areaName];
    if (x < a.minX || x > a.maxX || z < a.minZ || z > a.maxZ) return true;
    for (const c of a.colliders) {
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
    toast(areaName === "penthouse" ? "Owner suite" : "Great room");
    updatePlace();
  }
  function toast(text) {
    const t = document.createElement("div"); t.className = "toast"; t.textContent = text;
    document.getElementById("toasts").appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  const roomOrder = ["flux", "vega", "halo", "scale", "pocket", "pixel", "yard", "till"];
  const visited = new Set();
  let allRoomsToasted = false, allAreasToasted = false;
  function roomAt(x, z) {
    for (const r of roomDefs) {
      const x1 = r.cx - 6.4, x2 = r.cx + 6.4, z1 = r.side === "north" ? -20.8 : 8.2, z2 = r.side === "north" ? -8.2 : 20.8;
      if (x >= x1 && x <= x2 && z >= z1 && z <= z2) return r;
    }
    return null;
  }
  function updatePlace() {
    const r = player.area === "penthouse" ? null : roomAt(player.x, player.z);
    if (player.area === "penthouse") document.getElementById("place").textContent = "Owner suite";
    else if (r) { document.getElementById("place").textContent = r.name; visited.add(r.id); }
    else document.getElementById("place").textContent = "Great room";
    if (visited.size === roomDefs.length && player.area === "penthouse" && !allAreasToasted) { allAreasToasted = true; toast("All suites found — owner suite reached"); }
    else if (visited.size === roomDefs.length && !allRoomsToasted) { allRoomsToasted = true; toast("All eight suites visited"); }
  }

  /* ---------------- interaction ---------------- */
  function nearestActorFallback(maxDist = 2.1) {
    let best = null, bd = maxDist;
    for (const a of actors) {
      if (a.area !== player.area) continue;
      const d = Math.hypot(player.x - a.root.position.x, player.z - a.root.position.z);
      if (d < bd) { bd = d; best = a; }
    }
    return best;
  }
  function aimedActor() {
    raycaster.setFromCamera(center, camera);
    const hits = raycaster.intersectObjects(pickMeshes, false);
    for (const h of hits) {
      const a = h.object.userData.actor;
      if (a && h.distance < 4.2 && a.area === player.area) return a;
    }
    return null;
  }
  function currentInteractable() {
    const a = aimedActor() || nearestActorFallback();
    if (a) return { type: "actor", actor: a };
    if (player.area === "ground") {
      if (Math.hypot(player.x - 22.2, player.z - 0) < 2.6) return { type: "elevator" };
    } else {
      if (Math.hypot(player.x, player.z + 27.6) < 2.5) return { type: "return" };
      if (Math.hypot(player.x + 7.2, player.z + 31.5) < 2.8) return { type: "intercom" };
    }
    return null;
  }
  function interact() {
    if (!nearThing) return;
    if (nearThing.type === "actor") openCard(nearThing.actor);
    else if (nearThing.type === "elevator") teleport("penthouse", 0, -27.7, 0);
    else if (nearThing.type === "return") teleport("ground", 0, 6.8, 0);
    else if (nearThing.type === "intercom") openIntercom();
  }

  /* ---------------- bot card / local replies ---------------- */
  const replyEl = document.getElementById("reply"), cmdsEl = document.getElementById("cmds");
  let cardActor = null;
  function showReply(text) { replyEl.style.display = "block"; replyEl.textContent = text; }
  function companyStatsHtml() {
    return `<div class="stat"><b>${OWN.tradesPerWeek || "—"}/wk</b><span>v16 trades/week</span></div>
      <div class="stat"><b>${OWN.winRate || "—"}%</b><span>v16 win rate</span></div>
      <div class="stat"><b>+${OWN.avgPts || "—"}</b><span>pts/trade after cost</span></div>
      <div class="stat"><b>PF ${OWN.profitFactor || "—"}</b><span>profit factor</span></div>
      <div class="stat"><b>${OWN.trades || "—"}</b><span>year-sim trades</span></div>
      <div class="stat"><b>DD ${OWN.maxDrawdownPts || "—"} pts</b><span>worst drop, points</span></div>`;
  }
  function openCard(a) {
    cardActor = a; cardOpen = true; card.style.display = "block";
    if (locked) { try { document.exitPointerLock(); } catch (e) {} }
    document.documentElement.style.setProperty("--accent", a.data.colour);
    document.getElementById("cName").textContent = a.data.name;
    document.getElementById("cRole").textContent = `${a.data.role} · ${a.data.state} · ${a.room ? a.room.name : "Owner suite"}`;
    document.getElementById("doing").textContent = a.data.doing || "No results yet.";
    document.getElementById("stats").innerHTML = companyStatsHtml();
    document.getElementById("cardfoot").textContent = `Snapshot: floor ${SNAP.floor || "unknown"}; record ${SNAP.record || "unknown"}. Sources: ${SNAP.sources || "floor/status.js, RECORD.md, results/"}.`;
    replyEl.style.display = "none"; document.getElementById("askInput").value = "";
    cmdsEl.innerHTML = "";
    [["Status", "status", "primary"], ["Latest result", "result"], ["Assign task", "task"], ["Clear", "clear"]].forEach(([label, kind, cls]) => {
      const b = document.createElement("button"); b.className = "cmd" + (cls ? " " + cls : ""); b.textContent = label;
      b.onclick = () => cardCommand(kind); cmdsEl.appendChild(b);
    });
    markInspected(a);
  }
  function markInspected(a) {
    if (!a.inspected) { a.inspected = true; toast(`${a.data.name} inspected`); }
  }
  function cardCommand(kind) {
    if (!cardActor) return;
    if (kind === "clear") { replyEl.style.display = "none"; return; }
    if (kind === "status") { showReply(`${cardActor.data.name} — ${cardActor.data.state}. ${cardActor.data.doing || "No results yet."}`); return; }
    if (kind === "result") { showReply(cardActor.data.result || "No results yet."); return; }
    if (kind === "task") { assignTask(cardActor); showReply(`Task assigned to ${cardActor.data.name} — watch the bubble for progress and result. Visual only.`); return; }
  }
  function localReply(a, text) {
    const q = String(text || "").toLowerCase();
    if (!q.trim()) return "Type a request, or use the shortcut buttons.";
    if (q.includes("status") || q.includes("doing") || q.includes("working")) return `${a.data.name}: ${a.data.doing || "No results yet."}`;
    if (q.includes("result") || q.includes("batch") || q.includes("v16") || q.includes("record") || q.includes("campaign")) return a.data.result || "No results yet.";
    if (q.includes("risk") || q.includes("lucid") || q.includes("payout") || q.includes("eval")) return `Scale desk snapshot: Lucid Monte Carlo found no ready size; payout book v8pay_dc550c5@$300 is ${COMPANY.payoutBook ? COMPANY.payoutBook.pass40 : "—"} at the 40% best-day rule in simulation. Research only.`;
    if (q.includes("app") || q.includes("phone") || q.includes("mobile")) return "Pocket snapshot: phone app shell in app/ last updated 14:40 on Dec 2.";
    if (q.includes("game") || q.includes("pixel") || q.includes("floor_game")) return "Pixel snapshot: this local game was upgraded 2026-12-03; replies here are not live bot traffic.";
    if (q.includes("floor") || q.includes("yard") || q.includes("status.js")) return "Yard snapshot: floor/status.js was updated 17:56 on Dec 2 and is a hand-edited snapshot, not live.";
    if (q.includes("hello") || q.includes("hi") || q.includes("hey")) return `${a.data.name}: home in the penthouse snapshot. Ask for status or latest result.`;
    return `${a.data.name} only has the recorded snapshot in this game. I can't start live work or send real messages from here.`;
  }
  function closeCard() { cardOpen = false; card.style.display = "none"; cardActor = null; }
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
  function closeIntercom() { intercomOpen = false; intercomEl.style.display = "none"; }
  document.getElementById("broadcast").onclick = () => {
    const input = document.getElementById("intercomInput");
    const msg = input.value.trim() || "Intercom check — recorded snapshot only.";
    actors.forEach(a => say(a, `Intercom: ${msg}`, 5200));
    toast("Penthouse broadcast to all roommate bubbles");
    input.value = "";
  };
  document.getElementById("intercomInput").addEventListener("keydown", e => { if (e.key === "Enter") document.getElementById("broadcast").click(); e.stopPropagation(); });

  function say(a, text, ms = 3600) {
    if (!a.bubbleEl) return;
    a.bubbleEl.textContent = text; a.bubbleEl.style.display = "block";
    a.bubbleUntil = performance.now() + ms;
  }

  /* ---------------- actor tasks / floor shifts ---------------- */
  function waypointsHome(a) {
    if (a.room.side === "north") return [
      { x: a.room.cx, z: -7.3 }, { x: a.room.cx, z: -9.5 }, { x: a.room.cx, z: a.home.z }
    ];
    return [
      { x: a.room.cx, z: 7.3 }, { x: a.room.cx, z: 9.5 }, { x: a.room.cx, z: a.home.z }
    ];
  }
  function waypointsFloor(a) {
    if (a.room.side === "north") return [
      { x: a.room.cx, z: -9.5 }, { x: a.room.pod.x, z: a.room.pod.z }
    ];
    return [
      { x: a.room.cx, z: 9.5 }, { x: a.room.pod.x, z: a.room.pod.z }
    ];
  }
  function assignTask(a) {
    const now = performance.now();
    a.task = true; a.taskStart = now; a.taskDur = 9000 + Math.random() * 7000; a.taskUntil = now + a.taskDur; a.taskStage = 0; a.taskPing = now + 1800;
    if (a.data.id === "mausbot") {
      a.mode = "task"; a.waypoints = [{ x: a.consolePoint.x, z: a.consolePoint.z }];
      say(a, "On it — intercom check queued (visual only)", 3000);
      return;
    }
    if (a.mode === "floor" || a.mode === "toFloor") {
      a.mode = "toRoom"; a.waypoints = waypointsHome(a);
      say(a, "Copy — heading back to my suite first (visual only)", 3000);
      return;
    }
    if (a.mode === "toRoom") return;
    a.mode = "task"; a.waypoints = [{ x: a.consolePoint.x, z: a.consolePoint.z }];
    say(a, "On it — I'll update you here (visual only)", 3000);
  }
  function startFloorShift(a) {
    a.mode = "toFloor"; a.waypoints = waypointsFloor(a);
    a.floorUntil = performance.now() + 16000 + Math.random() * 16000;
    say(a, "Heading to the great room", 2600);
  }

  // Great-room chat: roommates facing each other swap chatter.
  function floorChat(a, now) {
    if (a.mode !== "floor") { a.chatWith = null; return; }
    const p = nearestFloorPartner(a);
    if (!p) { a.chatWith = null; return; }
    a.chatWith = p;
    const dx = p.root.position.x - a.root.position.x, dz = p.root.position.z - a.root.position.z;
    a.rotY = Math.atan2(dx, dz); a.root.rotation.y = a.rotY;
    if (now > a.chatNext) {
      a.chatNext = now + 3600 + Math.random() * 2600;
      say(a, chatLine(a), 3200);
      if (Math.random() < 0.45) say(p, chatLine(p), 3200);
    }
  }

  function updateActor(a, dt, now) {
    const t = now / 1000 + a.phase;
    const speedWalk = a.mode === "task" ? 1.55 : 1.25;
    a.rig.position.y = Math.sin(t * 2.1) * 0.018;
    a.rig.rotation.z = Math.sin(t * 1.4) * 0.02;
    const armL = a.rig.userData.armL, armR = a.rig.userData.armR;
    const working = a.task || a.mode === "floor" || (a.data.state === "working" && a.mode === "room");
    if (armL) armL.rotation.x = working ? -0.85 + Math.sin(t * 9) * 0.12 : Math.sin(t * 3.2) * 0.18;
    if (armR) armR.rotation.x = working ? -0.72 - Math.sin(t * 8.4) * 0.12 : -Math.sin(t * 2.7) * 0.18;
    a.head.rotation.y = Math.sin(t * 0.55) * 0.16;
    a.head.rotation.x = Math.sin(t * 0.4) * 0.05;
    a.ringMat.opacity = 0.45 + Math.sin(t * 2.4) * 0.25;
    a.core.material.emissiveIntensity = a.task ? 2.2 : (working ? 1.5 : 0.8);
    if (a.bubbleEl && a.bubbleUntil && now > a.bubbleUntil) { a.bubbleEl.style.display = "none"; a.bubbleUntil = 0; }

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
      if (a.data.id === "mausbot") { a.mode = "penthouse"; say(a, "Intercom check complete — visual only", 2600); }
      else { a.mode = "room"; say(a, `Done — ${String(a.data.result || "no results yet").slice(0, 110)}`, 5200); }
    }
    if (a.mode === "floor" && now > a.floorUntil) {
      a.mode = "toRoom"; a.waypoints = waypointsHome(a); say(a, "Back to my suite", 2400);
    }
  }
  function arriveActor(a, now) {
    if (a.mode === "toFloor") {
      a.mode = "floor";
      a.root.position.y = 0; a.root.rotation.y = a.room.pod.rot;
      a.floorUntil = now + 16000 + Math.random() * 16000;
    } else if (a.mode === "toRoom") {
      a.mode = "room"; a.root.position.y = 0; a.root.rotation.y = a.home.rot;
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
    if (cardOpen && e.key === "Escape") closeCard();
    if (intercomOpen && e.key === "Escape") closeIntercom();
    if (!cardOpen && !intercomOpen) {
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= 8) teleportToRoom(roomOrder[n - 1]);
      if (n === 9) {
        if (player.area === "ground") teleport("penthouse", 0, -27.7, 0);
        else teleport("ground", 0, 6.8, 0);
      }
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
    const z = r.side === "north" ? -9.7 : 9.7;
    const yaw = r.side === "north" ? 0 : Math.PI;
    teleport("ground", r.cx, z, yaw);
    toast(`Entered ${r.name}`);
  }

  /* ---------------- HUD clock ---------------- */
  function updateClock() {
    const d = new Date();
    document.getElementById("clock").textContent = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  document.getElementById("snap").textContent = `Snapshot ${SNAP.floor || "unknown"} • record ${SNAP.record || "unknown"} • ${DATA.bots ? DATA.bots.length : 0} roommates • research only, not live`;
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
      updatePlace();
    } else {
      player.vx *= 0.8; player.vz *= 0.8;
    }
    placeCamera();

    for (const a of actors) updateActor(a, dt, now);
    marketGroup.rotation.y = Math.sin(now / 14000) * 0.18;

    nearActor = null; nearThing = null;
    if ((locked || touchActive) && !cardOpen && !intercomOpen) {
      const it = currentInteractable();
      if (it) {
        nearThing = it;
        if (it.type === "actor") nearEl.textContent = `E — inspect ${it.actor.data.name}`;
        else if (it.type === "elevator") nearEl.textContent = "E — go to owner suite";
        else if (it.type === "return") nearEl.textContent = "E — return to great room";
        else if (it.type === "intercom") nearEl.textContent = "E — open penthouse intercom";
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
  requestAnimationFrame(animate);

  addEventListener("resize", () => {
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
    if (labelRenderer) labelRenderer.setSize(innerWidth, innerHeight);
  });
})();
