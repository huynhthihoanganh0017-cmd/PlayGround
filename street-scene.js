import * as THREE from './vendor/three.module.min.js';

(() => {
  const wrap = document.getElementById('streetCanvasWrap');
  const streetScreen = document.getElementById('streetScreen');
  const lids = document.getElementById('streetLids');
  const dialogue = document.getElementById('streetDialogue');
  if (!wrap || !streetScreen || !lids || !dialogue) return;

  let renderer, scene, camera, taxi, clouds = [];
  let initialized = false;
  let active = false;
  let rafId = 0;
  let startTime = 0;
  let timers = [];
  let baseCamera = { x: 0, y: 1.95, z: 16.5 };
  let lookTarget = new THREE.Vector3(0, 2.65, 0);
  let resizeHandler = null;

  /* ---------- Anime helpers ---------- */
  const gradientMap = (() => {
    const steps = new Uint8Array([72, 138, 202, 255]);
    const tex = new THREE.DataTexture(steps, steps.length, 1, THREE.RedFormat);
    tex.minFilter = THREE.NearestFilter;
    tex.magFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
    tex.needsUpdate = true;
    return tex;
  })();

  const toonCache = new Map();
  function toon(color, extra = {}) {
    const key = `${color}|${JSON.stringify(extra)}`;
    if (!toonCache.has(key)) {
      toonCache.set(key, new THREE.MeshToonMaterial({ color, gradientMap, ...extra }));
    }
    return toonCache.get(key);
  }

  const edgeMaterial = new THREE.LineBasicMaterial({ color: 0x27232f, transparent: true, opacity: 0.72 });
  function addEdges(mesh, threshold = 28) {
    const lines = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, threshold), edgeMaterial);
    mesh.add(lines);
    return mesh;
  }

  function addHullOutline(mesh, scale = 1.035) {
    const hull = new THREE.Mesh(
      mesh.geometry,
      new THREE.MeshBasicMaterial({ color: 0x1b1822, side: THREE.BackSide })
    );
    hull.scale.set(scale, scale, scale);
    mesh.add(hull);
    return hull;
  }

  function mesh(geo, mat, x = 0, y = 0, z = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    return m;
  }

  function canvasTexture(w, h, draw) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    draw(ctx, w, h);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  function signTexture(text, bg, fg, accent) {
    return canvasTexture(512, 128, (ctx, w, h) => {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 8;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.fillStyle = fg;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '700 56px "DM Sans", Arial, sans-serif';
      ctx.fillText(text, w / 2, h / 2 + 3);
    });
  }

  function stripeTexture(colorA, colorB) {
    return canvasTexture(256, 64, (ctx, w, h) => {
      const count = 8;
      const stripeW = w / count;
      for (let i = 0; i < count; i++) {
        ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
        ctx.fillRect(i * stripeW, 0, stripeW + 1, h);
      }
      ctx.fillStyle = 'rgba(20,22,34,.12)';
      ctx.fillRect(0, h - 10, w, 10);
    });
  }

  function cloudTexture() {
    return canvasTexture(512, 256, (ctx) => {
      ctx.clearRect(0, 0, 512, 256);
      const puffs = [
        [120, 150, 72], [205, 122, 92], [300, 132, 88], [382, 158, 66], [250, 172, 110], [160, 178, 78], [335, 182, 82]
      ];
      ctx.fillStyle = 'rgba(172,205,230,.55)';
      for (const [x, y, r] of puffs) {
        ctx.beginPath();
        ctx.arc(x, y + 16, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#ffffff';
      for (const [x, y, r] of puffs) {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      ctx.fillRect(82, 168, 340, 58);
    });
  }

  function makeSkyTexture() {
    return canvasTexture(16, 512, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#3f9de6');
      g.addColorStop(0.36, '#79c2ef');
      g.addColorStop(0.58, '#c7e4f3');
      g.addColorStop(0.72, '#ffe3be');
      g.addColorStop(0.82, '#f6c59d');
      g.addColorStop(1, '#6f7d92');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
  }

  /* ---------- Building blocks ---------- */
  function addWindow(group, x, y, w, h, opts = {}) {
    const frameColor = opts.frame ?? 0x4c3b35;
    const frame = mesh(new THREE.BoxGeometry(w + 0.18, h + 0.18, 0.1), toon(frameColor), x, y, 0.05);
    frame.castShadow = true;
    group.add(frame);

    const glassMat = new THREE.MeshToonMaterial({
      color: opts.glass ?? 0x8ed3ee,
      emissive: 0x1f5670,
      emissiveIntensity: 0.28,
      gradientMap
    });
    group.add(mesh(new THREE.BoxGeometry(w, h, 0.06), glassMat, x, y, 0.115));

    const barMat = toon(frameColor);
    group.add(mesh(new THREE.BoxGeometry(0.055, h, 0.04), barMat, x, y, 0.152));
    group.add(mesh(new THREE.BoxGeometry(w, 0.055, 0.04), barMat, x, y, 0.152));

    const sill = mesh(new THREE.BoxGeometry(w + 0.3, 0.09, 0.24), toon(0xeee4d6), x, y - h / 2 - 0.11, 0.12);
    sill.castShadow = true;
    group.add(sill);

    const hi = mesh(
      new THREE.PlaneGeometry(w * 0.26, h * 0.82),
      new THREE.MeshBasicMaterial({ color: 0xdff7ff, transparent: true, opacity: 0.34, depthWrite: false }),
      x - w * 0.16,
      y,
      0.154
    );
    hi.rotation.z = -0.3;
    group.add(hi);

    if (opts.shutters) {
      const shutterMat = toon(opts.shutters);
      for (const side of [-1, 1]) {
        const sh = mesh(new THREE.BoxGeometry(0.17, h + 0.14, 0.09), shutterMat, x + side * (w / 2 + 0.19), y, 0.09);
        addEdges(sh);
        sh.castShadow = true;
        group.add(sh);
      }
    }

    if (opts.flowers) {
      const box = mesh(new THREE.BoxGeometry(w + 0.12, 0.18, 0.24), toon(0x8a5a3b), x, y - h / 2 - 0.24, 0.2);
      addEdges(box);
      group.add(box);
      const leafGeo = new THREE.IcosahedronGeometry(0.11, 0);
      const leafMat = toon(0x4f9b58);
      const bloomMat = toon(0xf08b95);
      const leafXs = [-0.34, -0.17, 0, 0.17, 0.34];
      leafXs.forEach((offset, i) => {
        const leaf = mesh(leafGeo, leafMat, x + offset * w, y - h / 2 - 0.11 + (i % 2) * 0.03, 0.26);
        leaf.scale.set(1.1, 0.95, 1);
        group.add(leaf);
        if (i % 2 === 0) {
          const bloom = mesh(new THREE.SphereGeometry(0.055, 7, 7), bloomMat, x + offset * w + 0.04, y - h / 2 + 0.02, 0.36);
          group.add(bloom);
        }
      });
    }
  }

  function addFlowerPot(group, x, z = 0.46, scale = 1) {
    const pot = mesh(new THREE.CylinderGeometry(0.19, 0.13, 0.3, 10), toon(0xb96c4c), x, 0.15, z);
    pot.scale.setScalar(scale);
    pot.castShadow = true;
    addEdges(pot, 40);
    group.add(pot);

    const leafMat = toon(0x4c9a57);
    const leafGeo = new THREE.IcosahedronGeometry(0.18, 0);
    const spots = [[0, 0.48, 0], [-0.13, 0.42, 0.04], [0.13, 0.44, -0.02], [0, 0.63, 0.02]];
    spots.forEach(([dx, y, dz]) => {
      const leaf = mesh(leafGeo, leafMat, x + dx * scale, y * scale, z + dz);
      leaf.scale.setScalar(scale);
      group.add(leaf);
    });
  }

  function addBalcony(group, x, y, w) {
    const slab = mesh(new THREE.BoxGeometry(w, 0.12, 0.72), toon(0xe9dfd0), x, y, 0.36);
    slab.castShadow = true;
    addEdges(slab);
    group.add(slab);

    const railMat = toon(0x39424b);
    const topRail = mesh(new THREE.BoxGeometry(w, 0.06, 0.06), railMat, x, y + 0.68, 0.7);
    group.add(topRail);
    const bottomRail = mesh(new THREE.BoxGeometry(w, 0.05, 0.05), railMat, x, y + 0.28, 0.7);
    group.add(bottomRail);
    const count = Math.max(5, Math.round(w / 0.22));
    for (let i = 0; i <= count; i++) {
      const bx = x - w / 2 + (w * i) / count;
      group.add(mesh(new THREE.BoxGeometry(0.035, 0.66, 0.035), railMat, bx, y + 0.35, 0.7));
    }
    for (const side of [-1, 1]) {
      const sideRail = mesh(new THREE.BoxGeometry(0.04, 0.66, 0.72), railMat, x + side * (w / 2), y + 0.35, 0.35);
      group.add(sideRail);
    }
  }

  function addAC(group, x, y) {
    const unit = mesh(new THREE.BoxGeometry(0.62, 0.42, 0.32), toon(0xe8e6df), x, y, 0.2);
    unit.castShadow = true;
    addEdges(unit);
    group.add(unit);
    const ventMat = toon(0x9fa3a8);
    for (let i = 0; i < 3; i++) {
      group.add(mesh(new THREE.BoxGeometry(0.42, 0.035, 0.03), ventMat, x, y - 0.1 + i * 0.1, 0.37));
    }
    const pipe = mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.7, 6), toon(0x9a8f82), x + 0.36, y + 0.1, 0.12);
    group.add(pipe);
  }

  function addAwning(group, x, y, width, colorA, colorB) {
    const tex = stripeTexture(colorA, colorB);
    const mat = new THREE.MeshToonMaterial({ map: tex, gradientMap });
    const awning = mesh(new THREE.BoxGeometry(width, 0.07, 1.0), mat, x, y, 0.56);
    awning.rotation.x = 0.24;
    awning.castShadow = true;
    addEdges(awning);
    group.add(awning);
    const valance = mesh(new THREE.BoxGeometry(width, 0.2, 0.05), mat, x, y - 0.18, 1.03);
    group.add(valance);
  }

  function addSign(group, x, y, width, text, bgCss, fgCss, accentCss, bgHex) {
    const board = mesh(new THREE.BoxGeometry(width, 0.64, 0.14), toon(bgHex), x, y, 0.12);
    board.castShadow = true;
    addEdges(board);
    group.add(board);
    const face = mesh(
      new THREE.PlaneGeometry(width - 0.08, 0.55),
      new THREE.MeshBasicMaterial({ map: signTexture(text, bgCss, fgCss, accentCss) }),
      x,
      y,
      0.2
    );
    group.add(face);
  }

  function addRoof(group, cfg) {
    const { w, h } = cfg;
    if (cfg.roof === 'pitch') {
      const shape = new THREE.Shape();
      shape.moveTo(-w / 2 - 0.18, 0);
      shape.lineTo(w / 2 + 0.18, 0);
      shape.lineTo(0, 1.15);
      shape.closePath();
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 6.5, bevelEnabled: false });
      geo.translate(0, 0, -6.5);
      const roof = mesh(geo, toon(cfg.roofColor ?? 0xa84a3c), 0, h, 0);
      roof.castShadow = true;
      addEdges(roof, 30);
      group.add(roof);
      // ridge highlight
      const ridge = mesh(new THREE.BoxGeometry(0.08, 0.06, 6.4), toon(0xe2a27f), 0, h + 1.17, -3.25);
      group.add(ridge);
    } else {
      const parapetMat = toon(cfg.trim ?? 0xd7c8b8);
      const front = mesh(new THREE.BoxGeometry(w + 0.08, 0.36, 0.22), parapetMat, 0, h + 0.18, 0.0);
      addEdges(front);
      front.castShadow = true;
      group.add(front);
      const back = mesh(new THREE.BoxGeometry(w + 0.08, 0.36, 0.22), parapetMat, 0, h + 0.18, -6.35);
      group.add(back);
      for (const side of [-1, 1]) {
        const wall = mesh(new THREE.BoxGeometry(0.18, 0.36, 6.5), parapetMat, side * (w / 2), h + 0.18, -3.25);
        group.add(wall);
      }
      if (cfg.tank) {
        const tank = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.8, 12), toon(0xd9dde0), w * 0.22, h + 0.72, -2.4);
        tank.castShadow = true;
        addEdges(tank, 40);
        group.add(tank);
        const lid = mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.08, 12), toon(0x8fa3b1), w * 0.22, h + 1.14, -2.4);
        group.add(lid);
        for (const dx of [-0.25, 0.25]) {
          group.add(mesh(new THREE.BoxGeometry(0.06, 0.4, 0.06), toon(0x6b727a), w * 0.22 + dx, h + 0.2, -2.4));
        }
      }
    }
  }

  function createHouse(cfg) {
    const group = new THREE.Group();
    group.position.set(cfg.x, 0, cfg.z ?? 0);
    const { w, h } = cfg;
    const depth = 6.2;

    const body = mesh(new THREE.BoxGeometry(w, h, depth), toon(cfg.color), 0, h / 2, -depth / 2);
    body.castShadow = true;
    body.receiveShadow = true;
    addEdges(body);
    group.add(body);

    // side shading strip + base plinth
    const shadeColor = new THREE.Color(cfg.color).multiplyScalar(0.8).getHex();
    const plinth = mesh(new THREE.BoxGeometry(w + 0.05, 0.42, 0.14), toon(shadeColor), 0, 0.21, 0.04);
    addEdges(plinth);
    group.add(plinth);

    // horizontal floor trim
    const trim = mesh(new THREE.BoxGeometry(w + 0.04, 0.13, 0.1), toon(shadeColor), 0, 2.86, 0.05);
    addEdges(trim);
    group.add(trim);

    addRoof(group, cfg);

    // upper-floor windows
    const topY = h - 1.15;
    const bottomY = 3.35;
    const rows = Math.max(1, Math.floor((h - 4.2) / 1.45) + 1);
    const step = rows > 1 ? Math.min(1.55, (topY - bottomY) / (rows - 1)) : 0;
    const startY = rows > 1 ? (bottomY + topY - step * (rows - 1)) / 2 : Math.min(3.7, h - 1.45);
    const winW = w * 0.29;
    const winH = 0.96;
    const winXs = w > 2.82 ? [-w * 0.23, w * 0.23] : [-w * 0.21, w * 0.21];

    for (let r = 0; r < rows; r++) {
      const y = startY + step * r;
      winXs.forEach((wx, idx) => {
        addWindow(group, wx, y, winW, winH, {
          frame: cfg.frame ?? 0x4c3b35,
          glass: cfg.glass ?? 0x8ed3ee,
          shutters: cfg.shutters && (idx + r) % 2 === 0 ? cfg.shutters : null,
          flowers: cfg.flowers && r === 0 && idx === 0
        });
      });
    }

    if (cfg.balcony) {
      addBalcony(group, 0, startY - winH / 2 - 0.2, w * 0.72);
    }

    // ground floor: door + shop window
    const doorX = cfg.doorX ?? -w * 0.2;
    const frame = mesh(new THREE.BoxGeometry(1.14, 2.22, 0.09), toon(0xefe5d6), doorX, 1.12, 0.03);
    group.add(frame);
    const door = mesh(new THREE.BoxGeometry(0.95, 2.05, 0.12), toon(cfg.doorColor ?? 0x5b3d31), doorX, 1.06, 0.08);
    door.castShadow = true;
    addEdges(door);
    group.add(door);
    // door panels
    const panelMat = toon(new THREE.Color(cfg.doorColor ?? 0x5b3d31).multiplyScalar(0.82).getHex());
    for (let i = 0; i < 2; i++) {
      group.add(mesh(new THREE.BoxGeometry(0.64, 0.68, 0.03), panelMat, doorX, 0.62 + i * 0.8, 0.15));
    }
    group.add(mesh(new THREE.SphereGeometry(0.048, 10, 10), new THREE.MeshBasicMaterial({ color: 0xf4d27a }), doorX + 0.33, 1.06, 0.16));
    const doorStep = mesh(new THREE.BoxGeometry(1.35, 0.12, 0.5), toon(0xd8cdbe), doorX, 0.06, 0.35);
    doorStep.receiveShadow = true;
    group.add(doorStep);

    const shopX = cfg.doorX && cfg.doorX > 0 ? -w * 0.23 : w * 0.22;
    const shopW = w * 0.4;
    const shopFrame = mesh(new THREE.BoxGeometry(shopW + 0.18, 1.52, 0.1), toon(cfg.frame ?? 0x4c3b35), shopX, 1.35, 0.06);
    shopFrame.castShadow = true;
    group.add(shopFrame);
    const shopGlassMat = new THREE.MeshToonMaterial({
      color: 0xffdf9f,
      emissive: 0x9a6426,
      emissiveIntensity: 0.45,
      gradientMap
    });
    group.add(mesh(new THREE.BoxGeometry(shopW, 1.32, 0.06), shopGlassMat, shopX, 1.35, 0.12));
    group.add(mesh(new THREE.BoxGeometry(0.06, 1.32, 0.04), toon(cfg.frame ?? 0x4c3b35), shopX, 1.35, 0.16));
    group.add(mesh(new THREE.BoxGeometry(shopW, 0.06, 0.04), toon(cfg.frame ?? 0x4c3b35), shopX, 1.4, 0.16));
    const shopSill = mesh(new THREE.BoxGeometry(shopW + 0.26, 0.1, 0.24), toon(0xe9dfd0), shopX, 0.57, 0.16);
    group.add(shopSill);

    if (cfg.sign) {
      addSign(group, 0, 2.52, w * 0.78, cfg.sign, cfg.signBg, cfg.signFg, cfg.signAccent, cfg.signHex);
    }

    if (cfg.awning) {
      addAwning(group, (doorX + shopX) / 2, 2.28, w * 0.72, cfg.awning[0], cfg.awning[1]);
    }

    if (cfg.flowers) {
      addFlowerPot(group, doorX + 0.78, 0.42, 0.9);
      addFlowerPot(group, doorX - 0.74, 0.42, 0.72);
    }

    if (cfg.ac) {
      addAC(group, cfg.acX ?? w * 0.32, cfg.acY ?? 3.0);
    }

    return group;
  }

  function createTree(x, z, scale = 1) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.scale.setScalar(scale);
    const trunk = mesh(new THREE.CylinderGeometry(0.14, 0.22, 2.6, 8), toon(0x6b4a37), 0, 1.3, 0);
    trunk.castShadow = true;
    addEdges(trunk, 35);
    group.add(trunk);
    const leafGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const leafMat = toon(0x4c9c5d);
    const clusters = [
      [0, 3.05, 0, 1.15], [-0.75, 2.75, 0.15, 0.85], [0.75, 2.8, -0.1, 0.9], [0.1, 3.75, 0.1, 0.8], [-0.35, 3.35, -0.4, 0.78]
    ];
    clusters.forEach(([dx, y, dz, s]) => {
      const leaf = mesh(leafGeo, leafMat, dx, y, dz);
      leaf.scale.setScalar(s);
      leaf.castShadow = true;
      addEdges(leaf, 45);
      group.add(leaf);
    });
    return group;
  }

  function createStreetLamp(x, z) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    const metal = toon(0x33414a);
    const pole = mesh(new THREE.CylinderGeometry(0.055, 0.075, 4.7, 8), metal, 0, 2.35, 0);
    pole.castShadow = true;
    addEdges(pole, 40);
    group.add(pole);
    group.add(mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.24, 8), metal, 0, 0.12, 0));
    const arm = mesh(new THREE.BoxGeometry(0.07, 0.07, 0.95), metal, 0, 4.68, 0.42);
    group.add(arm);
    const head = mesh(new THREE.BoxGeometry(0.3, 0.14, 0.44), toon(0x2c3a42), 0, 4.6, 0.9);
    addEdges(head);
    group.add(head);
    const glow = mesh(
      new THREE.BoxGeometry(0.22, 0.05, 0.32),
      new THREE.MeshBasicMaterial({ color: 0xfff0b5 }),
      0,
      4.52,
      0.9
    );
    group.add(glow);
    return group;
  }

  function createUtilityPole(x, z) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    const wood = toon(0x5d4b3f);
    const pole = mesh(new THREE.CylinderGeometry(0.085, 0.11, 7.3, 8), wood, 0, 3.65, 0);
    pole.castShadow = true;
    addEdges(pole, 40);
    group.add(pole);
    const bar = mesh(new THREE.BoxGeometry(1.9, 0.1, 0.1), wood, 0, 6.55, 0);
    addEdges(bar);
    group.add(bar);
    for (const dx of [-0.72, -0.24, 0.24, 0.72]) {
      group.add(mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.16, 7), toon(0xd8d8d0), dx, 6.68, 0));
    }
    return group;
  }

  function createWires() {
    const wireMat = new THREE.MeshBasicMaterial({ color: 0x25242d });
    const heights = [6.78, 6.6, 6.42];
    heights.forEach((y, idx) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-16, y, 1.95 - idx * 0.1),
        new THREE.Vector3(-6, y - 0.38, 1.9 - idx * 0.1),
        new THREE.Vector3(3, y - 0.56, 1.95 - idx * 0.1),
        new THREE.Vector3(16, y - 0.2, 1.9 - idx * 0.1)
      ]);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 42, 0.017, 5, false), wireMat);
      scene.add(tube);
    });
  }

  /* ---------- Mai Linh taxi ---------- */
  function createTaxi() {
    const group = new THREE.Group();
    const green = 0x16a34a;
    const greenDark = 0x0e7a37;

    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.0, 0.38);
    bodyShape.lineTo(-2.12, 0.52);
    bodyShape.lineTo(-2.1, 0.86);
    bodyShape.quadraticCurveTo(-2.05, 0.98, -1.72, 1.0);
    bodyShape.lineTo(-1.42, 1.02);
    bodyShape.quadraticCurveTo(-1.2, 1.42, -0.86, 1.48);
    bodyShape.lineTo(0.42, 1.48);
    bodyShape.quadraticCurveTo(0.8, 1.44, 1.18, 1.02);
    bodyShape.lineTo(1.72, 0.94);
    bodyShape.quadraticCurveTo(2.02, 0.9, 2.12, 0.7);
    bodyShape.lineTo(2.14, 0.46);
    bodyShape.quadraticCurveTo(2.08, 0.36, 1.92, 0.36);
    bodyShape.lineTo(-1.9, 0.36);
    bodyShape.closePath();

    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 1.68,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.06,
      bevelSegments: 2,
      curveSegments: 12,
      steps: 1
    });
    bodyGeo.translate(0, 0, -0.84);
    bodyGeo.computeBoundingBox();
    const center = new THREE.Vector3();
    bodyGeo.boundingBox.getCenter(center);
    bodyGeo.translate(-center.x, -center.y, -center.z);

    const body = mesh(bodyGeo, toon(green), center.x, center.y, center.z);
    body.castShadow = true;
    body.receiveShadow = true;
    addHullOutline(body, 1.035);
    group.add(body);

    // darker lower skirt
    const skirt = mesh(new THREE.BoxGeometry(3.9, 0.16, 1.74), toon(greenDark), 0, 0.42, 0);
    skirt.castShadow = true;
    group.add(skirt);

    // side windows (both sides)
    const windowMat = new THREE.MeshToonMaterial({
      color: 0x2f617d,
      emissive: 0x173a52,
      emissiveIntensity: 0.35,
      gradientMap,
      side: THREE.DoubleSide
    });
    const highlightMat = new THREE.MeshBasicMaterial({
      color: 0xcfeeff,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    const rearWin = new THREE.Shape();
    rearWin.moveTo(-1.26, 1.06);
    rearWin.lineTo(-0.83, 1.38);
    rearWin.lineTo(-0.36, 1.38);
    rearWin.lineTo(-0.36, 1.06);
    rearWin.closePath();
    const frontWin = new THREE.Shape();
    frontWin.moveTo(-0.22, 1.06);
    frontWin.lineTo(-0.22, 1.38);
    frontWin.lineTo(0.32, 1.38);
    frontWin.lineTo(0.95, 1.07);
    frontWin.closePath();

    const windowGeos = [
      new THREE.ShapeGeometry(rearWin),
      new THREE.ShapeGeometry(frontWin)
    ];

    for (const side of [-1, 1]) {
      const z = side * 0.902;
      windowGeos.forEach((geo, idx) => {
        const win = mesh(geo, windowMat, 0, 0, z);
        group.add(win);
        const hlShape = new THREE.Shape();
        if (idx === 0) {
          hlShape.moveTo(-1.08, 1.09);
          hlShape.lineTo(-0.86, 1.33);
          hlShape.lineTo(-0.7, 1.33);
          hlShape.lineTo(-0.92, 1.09);
        } else {
          hlShape.moveTo(0.02, 1.09);
          hlShape.lineTo(0.24, 1.33);
          hlShape.lineTo(0.4, 1.33);
          hlShape.lineTo(0.18, 1.09);
        }
        hlShape.closePath();
        group.add(mesh(new THREE.ShapeGeometry(hlShape), highlightMat, 0, 0, z + side * 0.004));
      });
    }

    // wheels + arches
    const tireMat = toon(0x202127);
    const hubMat = toon(0xc9ced6);
    const archMat = new THREE.MeshBasicMaterial({ color: 0x15161b, side: THREE.DoubleSide });
    const wheelPositions = [
      [-1.3, 0.34, 0.82], [1.3, 0.34, 0.82], [-1.3, 0.34, -0.82], [1.3, 0.34, -0.82]
    ];
    wheelPositions.forEach(([wx, wy, wz]) => {
      const tire = mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 18), tireMat, wx, wy, wz);
      tire.rotation.x = Math.PI / 2;
      tire.castShadow = true;
      group.add(tire);
      const hub = mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.255, 14), hubMat, wx, wy, wz);
      hub.rotation.x = Math.PI / 2;
      group.add(hub);
      const cap = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.265, 10), toon(0x6d7480), wx, wy, wz);
      cap.rotation.x = Math.PI / 2;
      group.add(cap);
      for (const side of [-1, 1]) {
        const arch = mesh(new THREE.RingGeometry(0.37, 0.47, 22, 1, 0, Math.PI), archMat, wx, wy, side * 0.912);
        group.add(arch);
      }
    });

    // bumpers, lights, grille
    const bumperMat = toon(0x30333b);
    const frontBumper = mesh(new THREE.BoxGeometry(0.14, 0.18, 1.78), bumperMat, 2.13, 0.45, 0);
    group.add(frontBumper);
    const rearBumper = mesh(new THREE.BoxGeometry(0.14, 0.18, 1.78), bumperMat, -2.12, 0.45, 0);
    group.add(rearBumper);
    const grille = mesh(new THREE.BoxGeometry(0.06, 0.14, 0.62), toon(0x1c1e24), 2.16, 0.68, 0);
    group.add(grille);
    const headlightMat = new THREE.MeshBasicMaterial({ color: 0xfff4bf });
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xe8473f });
    for (const side of [-1, 1]) {
      group.add(mesh(new THREE.BoxGeometry(0.07, 0.16, 0.3), headlightMat, 2.15, 0.79, side * 0.55));
      group.add(mesh(new THREE.BoxGeometry(0.07, 0.16, 0.3), tailMat, -2.14, 0.8, side * 0.55));
      // mirrors
      const mirror = mesh(new THREE.BoxGeometry(0.22, 0.14, 0.16), toon(green), 0.9, 1.05, side * 1.02);
      addEdges(mirror);
      group.add(mirror);
      // door handles
      group.add(mesh(new THREE.BoxGeometry(0.22, 0.045, 0.03), toon(0xd8dde4), -0.02, 0.9, side * 0.92));
      group.add(mesh(new THREE.BoxGeometry(0.22, 0.045, 0.03), toon(0xd8dde4), -0.86, 0.9, side * 0.92));
    }

    // MAI LINH door decals
    const decalTex = canvasTexture(512, 128, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 58px "DM Sans", Arial, sans-serif';
      ctx.fillText('MAI LINH', w / 2, 48);
      ctx.font = '700 28px "DM Sans", Arial, sans-serif';
      ctx.fillStyle = '#e7ffe9';
      ctx.fillText('TAXI', w / 2, 98);
    });
    const decalMat = new THREE.MeshBasicMaterial({ map: decalTex, transparent: true, depthWrite: false });
    for (const side of [-1, 1]) {
      const decal = mesh(new THREE.PlaneGeometry(1.4, 0.35), decalMat, -0.35, 0.76, side * 0.918);
      if (side === -1) decal.rotation.y = Math.PI;
      group.add(decal);
    }

    // roof sign
    const signBase = mesh(new THREE.BoxGeometry(1.0, 0.1, 0.36), toon(0x0f7a38), 0, 1.55, 0);
    group.add(signBase);
    const signBox = mesh(new THREE.BoxGeometry(0.94, 0.24, 0.3), toon(0xf7f6ee), 0, 1.72, 0);
    signBox.castShadow = true;
    addEdges(signBox);
    group.add(signBox);
    const roofSignTex = canvasTexture(512, 128, (ctx, w, h) => {
      ctx.fillStyle = '#f7f6ee';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#0a8f43';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 74px "DM Sans", Arial, sans-serif';
      ctx.fillText('MAI LINH', w / 2, h / 2 + 4);
    });
    const roofSignMat = new THREE.MeshBasicMaterial({ map: roofSignTex });
    for (const side of [-1, 1]) {
      const face = mesh(new THREE.PlaneGeometry(0.88, 0.21), roofSignMat, 0, 1.72, side * 0.153);
      if (side === -1) face.rotation.y = Math.PI;
      group.add(face);
    }

    // contact shadow
    const shadowTex = canvasTexture(256, 128, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const g = ctx.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(12,14,22,.62)');
      g.addColorStop(0.55, 'rgba(12,14,22,.3)');
      g.addColorStop(1, 'rgba(12,14,22,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
    const blob = mesh(
      new THREE.PlaneGeometry(5.1, 2.25),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }),
      0,
      0.025,
      0
    );
    blob.rotation.x = -Math.PI / 2;
    group.add(blob);

    group.position.set(0.25, 0.02, 4.02);
    group.rotation.y = 0.1;
    group.scale.setScalar(1.08);
    return group;
  }

  /* ---------- Scene ---------- */
  function buildScene() {
    scene = new THREE.Scene();
    scene.background = makeSkyTexture();

    const hemi = new THREE.HemisphereLight(0xe8f6ff, 0x8d7d6c, 1.15);
    scene.add(hemi);
    const ambient = new THREE.AmbientLight(0xfff4e6, 0.32);
    scene.add(ambient);
    const sun = new THREE.DirectionalLight(0xfff1d8, 1.75);
    sun.position.set(-6, 12, 9);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -14;
    sun.shadow.camera.right = 14;
    sun.shadow.camera.top = 13;
    sun.shadow.camera.bottom = -7;
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 45;
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.03;
    sun.target.position.set(0, 2.2, 0);
    scene.add(sun);
    scene.add(sun.target);

    // clouds
    const cloudMat = new THREE.SpriteMaterial({
      map: cloudTexture(),
      transparent: true,
      opacity: 0.92,
      depthWrite: false
    });
    const cloudDefs = [
      [-8.5, 18.8, -27, 10, 4.8, 0.9],
      [8.5, 21, -30, 12, 5.6, 1.25],
      [1.5, 17.4, -34, 8, 3.6, 1.6]
    ];
    cloudDefs.forEach(([x, y, z, sx, sy, speed], i) => {
      const sprite = new THREE.Sprite(cloudMat.clone());
      sprite.position.set(x, y, z);
      sprite.scale.set(sx, sy, 1);
      sprite.userData.baseX = x;
      sprite.userData.speed = speed * 0.22;
      sprite.userData.phase = i * 2.1;
      scene.add(sprite);
      clouds.push(sprite);
    });

    // distant skyline
    const distantColors = [0x93a4c1, 0x8195b5, 0xa2b1c8, 0x8a9cba];
    const distant = [
      [-7.5, 9.0, 2.8], [-2.4, 8.2, 2.5], [3.2, 9.6, 3.0], [8.2, 8.5, 2.6], [12.5, 9.2, 2.8], [-12.5, 8.4, 2.6]
    ];
    distant.forEach(([x, h, w], i) => {
      const b = mesh(new THREE.BoxGeometry(w, h, 3), toon(distantColors[i % distantColors.length]), x, h / 2, -10.5);
      scene.add(b);
      // a few tiny windows on skyline towers
      const winMat = new THREE.MeshBasicMaterial({ color: 0xd9ecf5 });
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 2; c++) {
          const win = mesh(new THREE.PlaneGeometry(0.35, 0.5), winMat, x - w * 0.22 + c * w * 0.44, h - 1.1 - r * 1.05, -8.98);
          scene.add(win);
        }
      }
    });

    // ground: road + sidewalk
    const road = mesh(new THREE.PlaneGeometry(44, 22), toon(0x50545f), 0, 0, 7.2);
    road.rotation.x = -Math.PI / 2;
    road.receiveShadow = true;
    scene.add(road);

    const sidewalk = mesh(new THREE.BoxGeometry(30, 0.18, 2.8), toon(0xcfc5b6), 0, 0.09, 1.4);
    sidewalk.receiveShadow = true;
    addEdges(sidewalk);
    scene.add(sidewalk);

    const curb = mesh(new THREE.BoxGeometry(30, 0.22, 0.24), toon(0xe4dbcd), 0, 0.11, 2.86);
    curb.receiveShadow = true;
    addEdges(curb);
    scene.add(curb);

    // sidewalk joint lines
    const jointMat = toon(0xa79d90);
    for (let x = -13; x <= 13; x += 2.1) {
      const joint = mesh(new THREE.BoxGeometry(0.035, 0.012, 2.55), jointMat, x, 0.185, 1.42);
      scene.add(joint);
    }

    // road markings
    const paint = new THREE.MeshBasicMaterial({ color: 0xf4efe2 });
    for (let x = -18; x <= 18; x += 3.4) {
      const dash = mesh(new THREE.BoxGeometry(1.7, 0.015, 0.16), paint, x, 0.012, 8.3);
      scene.add(dash);
    }
    // crosswalk
    for (let i = 0; i < 8; i++) {
      const stripe = mesh(new THREE.BoxGeometry(0.38, 0.015, 2.6), paint, -10.2 + i * 0.62, 0.013, 5.6);
      scene.add(stripe);
    }
    // curb drain
    const drain = mesh(new THREE.BoxGeometry(0.8, 0.02, 0.3), toon(0x33363d), 4.3, 0.025, 3.15);
    scene.add(drain);

    // houses — tightly packed row
    const houses = [
      {
        x: -9.02, w: 2.86, h: 6.45, color: 0xf2c39b, roof: 'pitch', roofColor: 0xa94b3b,
        doorX: -0.55, doorColor: 0x5a3c30, frame: 0x4f3d35, shutters: 0x6b9b91,
        sign: 'TIỆM HOA', signBg: '#fbf0d7', signFg: '#7c3f38', signAccent: '#b55e4c', signHex: 0xfbf0d7,
        awning: ['#e9796b', '#fff2df'], flowers: true, ac: true, acX: -0.95, acY: 4.5
      },
      {
        x: -6.03, w: 2.92, h: 5.55, color: 0x9fd4cd, roof: 'flat', trim: 0xdce9e4, tank: true,
        doorX: 0.58, doorColor: 0x3f5d63, frame: 0x3e5559, glass: 0x9be0ef,
        sign: 'CÀ PHÊ', signBg: '#27494c', signFg: '#fff1cf', signAccent: '#e4b56d', signHex: 0x27494c,
        awning: ['#3e7b77', '#f2e7ce'], flowers: true, balcony: true
      },
      {
        x: -3.05, w: 2.78, h: 7.15, color: 0xf3d78c, roof: 'flat', trim: 0xe9d7a2, tank: true,
        doorX: -0.52, doorColor: 0x6d4637, frame: 0x584238, shutters: 0x8c6a4f,
        sign: 'TIỆM SÁCH', signBg: '#5b3a2e', signFg: '#ffe6ae', signAccent: '#d8a45d', signHex: 0x5b3a2e,
        awning: ['#c65c48', '#f6e3c5'], ac: true, acX: 0.95, acY: 5.15
      },
      {
        x: -0.08, w: 3.02, h: 5.95, color: 0xeba08c, roof: 'flat', trim: 0xf1d8cb,
        doorX: 0.4, doorColor: 0x4f3932, frame: 0x46332e, glass: 0x9ad8ea, flowers: true,
        sign: 'BÁNH MÌ', signBg: '#fff3da', signFg: '#a14337', signAccent: '#d68d55', signHex: 0xfff3da,
        awning: ['#d95c4b', '#fff0d4'], balcony: true, ac: true, acX: -1.05, acY: 4.55
      },
      {
        x: 2.9, w: 2.76, h: 6.8, color: 0xb9c9ea, roof: 'pitch', roofColor: 0x4c5b79,
        doorX: -0.48, doorColor: 0x3f4660, frame: 0x3e4660, shutters: 0x5f79a2,
        sign: 'TẠP HÓA', signBg: '#2f4b78', signFg: '#f8edc9', signAccent: '#e5c06f', signHex: 0x2f4b78,
        awning: ['#446fa9', '#f0ead7'], flowers: true
      },
      {
        x: 5.68, w: 2.86, h: 5.65, color: 0xd8b6d7, roof: 'flat', trim: 0xecdceb,
        doorX: 0.55, doorColor: 0x583e4b, frame: 0x4d3944, glass: 0x9dd7e9,
        sign: 'HOA TƯƠI', signBg: '#fff0e9', signFg: '#7d4768', signAccent: '#cb7ea5', signHex: 0xfff0e9,
        awning: ['#b36b9a', '#f9eadf'], flowers: true, ac: true, acX: -0.95, acY: 4.4
      },
      {
        x: 8.55, w: 2.9, h: 6.35, color: 0xefc7a4, roof: 'pitch', roofColor: 0x9c4f3d,
        doorX: -0.55, doorColor: 0x5d4033, frame: 0x4c3830, shutters: 0x7c9a78,
        sign: 'SỬA ĐỒ', signBg: '#314b40', signFg: '#f6e7c1', signAccent: '#c8a868', signHex: 0x314b40,
        awning: ['#3e7560', '#f1e8cf']
      }
    ];
    houses.forEach((cfg) => scene.add(createHouse(cfg)));

    // street furniture
    scene.add(createStreetLamp(-4.55, 2.35));
    scene.add(createStreetLamp(4.4, 2.35));
    scene.add(createUtilityPole(-8.15, 2.35));
    createWires();
    scene.add(createTree(-11.1, 1.7, 1.02));
    scene.add(createTree(10.8, 1.6, 0.94));

    // taxi parked at the curb, in front of the central house
    taxi = createTaxi();
    scene.add(taxi);

    camera = new THREE.PerspectiveCamera(40, 1, 0.1, 120);
    camera.position.set(baseCamera.x, baseCamera.y, baseCamera.z);
    camera.lookAt(lookTarget);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    wrap.appendChild(renderer.domElement);
    resize();
  }

  function resize() {
    if (!renderer || !camera) return;
    const w = wrap.clientWidth || window.innerWidth;
    const h = wrap.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    camera.aspect = aspect;
    baseCamera.z = aspect < 1.05 ? 17 + (1.05 - aspect) * 16 : 16.5;
    camera.updateProjectionMatrix();
  }

  function renderFrame(time) {
    if (!active) return;
    const t = (time - startTime) * 0.001;
    // gentle camera breathing for a hand-held anime shot
    camera.position.x = baseCamera.x + Math.sin(t * 0.32) * 0.1;
    camera.position.y = baseCamera.y + Math.sin(t * 0.48) * 0.028;
    camera.position.z = baseCamera.z;
    camera.lookAt(lookTarget);

    clouds.forEach((cloud) => {
      cloud.position.x = cloud.userData.baseX + Math.sin(t * cloud.userData.speed + cloud.userData.phase) * 0.85;
    });

    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(renderFrame);
  }

  function clearTimers() {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
  }

  function schedule(fn, delay) {
    timers.push(window.setTimeout(fn, delay));
  }

  function startStreetScene() {
    if (!initialized) {
      try {
        buildScene();
      } catch (error) {
        console.error('Không thể khởi tạo cảnh 3D:', error);
        streetScreen.classList.add('is-fallback');
        return;
      }
      initialized = true;
      resizeHandler = () => resize();
      window.addEventListener('resize', resizeHandler);
    }

    clearTimers();
    active = true;
    startTime = performance.now();

    // reset sequence state
    taxi.visible = false;
    dialogue.classList.remove('is-visible');
    lids.classList.remove('is-closed');

    // blink once -> taxi appears while eyes are shut
    schedule(() => lids.classList.add('is-closed'), 850);
    schedule(() => {
      taxi.visible = true;
      lids.classList.remove('is-closed');
    }, 1130);
    // second blink, then the dialogue floats up
    schedule(() => lids.classList.add('is-closed'), 1900);
    schedule(() => lids.classList.remove('is-closed'), 2170);
    schedule(() => dialogue.classList.add('is-visible'), 2460);

    window.cancelAnimationFrame(rafId);
    rafId = window.requestAnimationFrame(renderFrame);
  }

  window.startStreetScene = startStreetScene;
  window.addEventListener('street-scene-ready', () => {
    if (!streetScreen.classList.contains('is-hidden') && !initialized) startStreetScene();
  });
  window.dispatchEvent(new Event('street-scene-ready'));
})();
