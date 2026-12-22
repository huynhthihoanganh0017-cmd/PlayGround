import * as THREE from './vendor/three.module.min.js';

(() => {
  const wrap = document.getElementById('streetCanvasWrap');
  const streetScreen = document.getElementById('streetScreen');
  const lids = document.getElementById('streetLids');
  const dialogue = document.getElementById('streetDialogue');
  if (!wrap || !streetScreen || !lids || !dialogue) return;

  let renderer, scene, camera, taxi;
  let initialized = false;
  let active = false;
  let rafId = 0;
  let startTime = 0;
  let timers = [];
  let baseCamera = { x: 0, y: 1.72, z: 9.6 };
  const lookTarget = new THREE.Vector3(0, 1.85, -14);
  let resizeHandler = null;

  /* ---------- Anime helpers ---------- */
  const gradientMap = (() => {
    const steps = new Uint8Array([70, 136, 200, 255]);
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

  const edgeMaterial = new THREE.LineBasicMaterial({ color: 0x28232b, transparent: true, opacity: 0.68 });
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

  /* ---------- Textures ---------- */
  function roofTileTexture() {
    return canvasTexture(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#444a50';
      ctx.fillRect(0, 0, w, h);
      const rows = 9;
      const cols = 14;
      const rowH = h / rows;
      const colW = w / cols;
      for (let r = 0; r < rows; r++) {
        const y = r * rowH;
        ctx.fillStyle = 'rgba(255,255,255,.055)';
        ctx.fillRect(0, y, w, 3);
        ctx.fillStyle = 'rgba(0,0,0,.3)';
        ctx.fillRect(0, y + rowH - 5, w, 5);
        for (let c = -1; c < cols + 1; c++) {
          const x = c * colW + (r % 2 ? colW * 0.5 : 0);
          ctx.fillStyle = 'rgba(18,22,26,.55)';
          ctx.fillRect(x, y, 3, rowH);
          ctx.strokeStyle = 'rgba(196,206,214,.18)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(x + colW * 0.5, y + rowH, colW * 0.42, Math.PI, 0);
          ctx.stroke();
        }
      }
    });
  }

  function latticeTexture(kind) {
    return canvasTexture(256, 256, (ctx, w, h) => {
      if (kind === 'upper') {
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, '#d9c59e');
        bg.addColorStop(1, '#c7b089');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
        for (let x = 4; x < w; x += 24) {
          ctx.fillStyle = '#4a3223';
          ctx.fillRect(x, 0, 3, h);
          ctx.fillStyle = '#7d5638';
          ctx.fillRect(x + 3, 0, 13, h);
          ctx.fillStyle = '#9b6c47';
          ctx.fillRect(x + 5, 0, 2, h);
          ctx.fillStyle = '#3e2b1e';
          ctx.fillRect(x + 16, 0, 4, h);
        }
        ctx.fillStyle = '#4a3223';
        ctx.fillRect(0, 0, w, 15);
        ctx.fillRect(0, h - 15, w, 15);
        ctx.fillRect(0, h / 2 - 6, w, 12);
      } else {
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, '#3f2e23');
        bg.addColorStop(1, '#2e2119');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
        for (let x = 0; x < w; x += 28) {
          ctx.fillStyle = '#6f4b31';
          ctx.fillRect(x + 4, 0, 16, h);
          ctx.fillStyle = '#8a5f3d';
          ctx.fillRect(x + 6, 0, 3, h);
          ctx.fillStyle = '#4d3424';
          ctx.fillRect(x + 20, 0, 4, h);
        }
        ctx.fillStyle = '#4c3424';
        ctx.fillRect(0, 0, w, 18);
        ctx.fillRect(0, h - 18, w, 18);
        ctx.fillRect(0, h * 0.48, w, 14);
        ctx.fillStyle = '#d6b06a';
        ctx.beginPath();
        ctx.arc(w * 0.78, h * 0.58, 8, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  function greenFenceTexture() {
    return canvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#5f8a5b';
      ctx.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 22) {
        ctx.fillStyle = 'rgba(25,50,30,.34)';
        ctx.fillRect(x, 0, 3, h);
        ctx.fillStyle = 'rgba(180,214,170,.16)';
        ctx.fillRect(x + 4, 0, 4, h);
        ctx.fillStyle = 'rgba(35,65,40,.18)';
        ctx.fillRect(x + 14, 0, 5, h);
      }
      ctx.fillStyle = 'rgba(30,55,35,.4)';
      ctx.fillRect(0, 0, w, 12);
      ctx.fillRect(0, h - 12, w, 12);
    });
  }

  function asphaltTexture() {
    const tex = canvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#6c6f74';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 2400; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,.055)' : 'rgba(20,22,26,.10)';
        ctx.fillRect(x, y, 1.5, 1.5);
      }
      ctx.fillStyle = 'rgba(30,32,36,.08)';
      for (let i = 0; i < 10; i++) ctx.fillRect(0, Math.random() * h, w, 2);
    });
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 24);
    return tex;
  }

  function mountainTexture() {
    return canvasTexture(1024, 512, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      // far ridge
      const farGrad = ctx.createLinearGradient(0, 120, 0, h);
      farGrad.addColorStop(0, '#79a78d');
      farGrad.addColorStop(1, '#5d8a71');
      ctx.fillStyle = farGrad;
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, 318);
      ctx.lineTo(110, 268);
      ctx.lineTo(235, 190);
      ctx.lineTo(340, 216);
      ctx.lineTo(460, 126);
      ctx.lineTo(548, 152);
      ctx.lineTo(672, 208);
      ctx.lineTo(782, 168);
      ctx.lineTo(900, 246);
      ctx.lineTo(1024, 282);
      ctx.lineTo(1024, h);
      ctx.closePath();
      ctx.fill();

      // atmospheric mist between ridges
      const mist = ctx.createLinearGradient(0, 280, 0, 440);
      mist.addColorStop(0, 'rgba(190,220,206,0)');
      mist.addColorStop(0.55, 'rgba(190,220,206,.34)');
      mist.addColorStop(1, 'rgba(190,220,206,0)');
      ctx.fillStyle = mist;
      ctx.fillRect(0, 260, w, 220);

      // near forested ridge
      const nearGrad = ctx.createLinearGradient(0, 190, 0, h);
      nearGrad.addColorStop(0, '#4f805b');
      nearGrad.addColorStop(0.55, '#3e6d4c');
      nearGrad.addColorStop(1, '#2e563d');
      ctx.fillStyle = nearGrad;
      const nearPath = () => {
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(0, 392);
        ctx.lineTo(150, 314);
        ctx.lineTo(300, 252);
        ctx.lineTo(430, 282);
        ctx.lineTo(540, 222);
        ctx.lineTo(640, 264);
        ctx.lineTo(780, 214);
        ctx.lineTo(890, 286);
        ctx.lineTo(1024, 330);
        ctx.lineTo(1024, h);
        ctx.closePath();
      };
      nearPath();
      ctx.fill();

      // forest texture clipped to near ridge
      ctx.save();
      nearPath();
      ctx.clip();
      let seed = 13;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
      };
      for (let i = 0; i < 3600; i++) {
        const x = rand() * w;
        const y = 220 + rand() * (h - 220);
        const r = 3 + rand() * 8;
        const shade = rand();
        ctx.fillStyle = shade > 0.66 ? 'rgba(128,172,120,.28)' : shade > 0.33 ? 'rgba(38,80,52,.36)' : 'rgba(22,58,38,.32)';
        ctx.beginPath();
        ctx.ellipse(x, y, r * 0.55, r * 1.15, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
  }

  function skyTexture() {
    return canvasTexture(16, 512, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#3f97a8');
      g.addColorStop(0.45, '#63b3b8');
      g.addColorStop(0.72, '#98d0c8');
      g.addColorStop(1, '#c6e3d8');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
  }

  function textTexture(text, opts = {}) {
    const { bg = '#f7f6ee', fg = '#0a8f43', font = '900 72px "DM Sans", Arial, sans-serif', border = null } = opts;
    return canvasTexture(512, 128, (ctx, w, h) => {
      if (bg) {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
      if (border) {
        ctx.strokeStyle = border;
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
      }
      ctx.fillStyle = fg;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = font;
      ctx.fillText(text, w / 2, h / 2 + 4);
    });
  }

  /* ---------- Machiya houses ---------- */
  const STREET_HALF = 2.75;
  const BODY_W = 3.2;
  const BODY_CENTER = STREET_HALF + BODY_W / 2;
  const roofTex = roofTileTexture();
  const roofMat = new THREE.MeshToonMaterial({ map: roofTex, gradientMap });
  const upperLatticeTex = latticeTexture('upper');
  const doorLatticeTex = latticeTexture('door');
  const upperLatticeMat = new THREE.MeshToonMaterial({ map: upperLatticeTex, gradientMap });
  const doorLatticeMat = new THREE.MeshToonMaterial({ map: doorLatticeTex, gradientMap });
  const woodBeam = toon(0x4d3729);
  const darkWood = toon(0x3d2d22);

  function addFacadePanel(group, side, x, y, z, widthZ, heightY, material) {
    const panel = mesh(new THREE.PlaneGeometry(widthZ, heightY), material, x, y, z);
    panel.rotation.y = -side * Math.PI / 2;
    group.add(panel);
    return panel;
  }

  function addFramedPanel(group, side, fx, y, z, widthZ, heightY, material, frameMat = darkWood) {
    addFacadePanel(group, side, fx(0.014), y, z, widthZ + 0.15, heightY + 0.15, frameMat);
    addFacadePanel(group, side, fx(0.028), y, z, widthZ, heightY, material);
  }

  function createMachiya(cfg) {
    const { side, z, len, h, wall } = cfg;
    const group = new THREE.Group();
    group.position.set(side * BODY_CENTER, 0, z);
    const frontX = -side * (BODY_W / 2);
    const fx = (offset) => frontX - side * offset;

    const body = mesh(new THREE.BoxGeometry(BODY_W, h, len), toon(wall), 0, h / 2, 0);
    body.castShadow = true;
    body.receiveShadow = true;
    addEdges(body);
    group.add(body);

    // stone foundation
    const base = mesh(new THREE.BoxGeometry(BODY_W + 0.08, 0.36, len + 0.02), toon(0x96928a), 0, 0.18, 0);
    base.receiveShadow = true;
    addEdges(base);
    group.add(base);

    // timber frame on street facade
    for (const pz of [-len / 2 + 0.09, 0, len / 2 - 0.09]) {
      const post = mesh(new THREE.BoxGeometry(0.1, h, 0.17), woodBeam, fx(0.035), h / 2, pz);
      post.castShadow = true;
      addEdges(post);
      group.add(post);
    }
    for (const by of [0.5, 2.45, h - 0.14]) {
      const beam = mesh(new THREE.BoxGeometry(0.12, 0.17, len), woodBeam, fx(0.04), by, 0);
      beam.castShadow = true;
      addEdges(beam);
      group.add(beam);
    }

    // ground floor bays: sliding lattice doors / wooden windows
    const bayW = len * 0.35;
    const bayH = 1.9;
    const bayY = 1.24;
    const bayZ = [-len * 0.22, len * 0.22];
    addFramedPanel(group, side, fx, bayY, bayZ[0], bayW, bayH, doorLatticeMat);
    addFramedPanel(group, side, fx, bayY, bayZ[1], bayW, bayH, (cfg.doorAlt && cfg.doorAlt !== 'door') ? upperLatticeMat : doorLatticeMat);

    // stone step in front of ground floor
    const step = mesh(new THREE.BoxGeometry(0.42, 0.1, bayW + 0.2), toon(0xb8b2a7), fx(0.22), 0.11, bayZ[0]);
    step.receiveShadow = true;
    addEdges(step);
    group.add(step);

    // upper floor lattice windows
    const upperTop = h - 0.42;
    const upperBottom = 2.62;
    const winH = Math.min(1.15, Math.max(0.85, (upperTop - upperBottom) * 0.62));
    const winY = (upperTop + upperBottom) / 2;
    const winW = Math.min(1.5, len * 0.32);
    for (const wz of [-len * 0.23, len * 0.23]) {
      addFramedPanel(group, side, fx, winY, wz, winW, winH, upperLatticeMat);
      const sill = mesh(new THREE.BoxGeometry(0.12, 0.08, winW + 0.18), darkWood, fx(0.06), winY - winH / 2 - 0.1, wz);
      group.add(sill);
    }

    // lower pent roof over the ground floor
    if (cfg.lowerRoof) {
      const eaveX = -side * 2.12;
      const attachX = -side * 1.6;
      const eaveY = 2.55;
      const attachY = 2.98;
      const slopeLen = Math.hypot(attachX - eaveX, attachY - eaveY);
      const pent = mesh(
        new THREE.BoxGeometry(slopeLen, 0.12, len + 0.34),
        roofMat,
        (eaveX + attachX) / 2,
        (eaveY + attachY) / 2,
        0
      );
      pent.rotation.z = Math.atan2(attachY - eaveY, attachX - eaveX);
      pent.castShadow = true;
      addEdges(pent, 30);
      group.add(pent);
      const fascia = mesh(new THREE.BoxGeometry(0.08, 0.14, len + 0.34), darkWood, eaveX - side * 0.02, eaveY - 0.02, 0);
      group.add(fascia);
    }

    // main tiled gable roof with wide street-side eave
    const eaveX = -side * 2.15;
    const ridgeY = h + 1.15;
    const eaveY = h + 0.05;
    const roofDepth = len + 0.72;
    const innerSlopeLen = Math.hypot(2.15, 1.1);
    const innerSlope = mesh(
      new THREE.BoxGeometry(innerSlopeLen, 0.16, roofDepth),
      roofMat,
      -side * 1.075,
      h + 0.6,
      0
    );
    innerSlope.rotation.z = side * Math.atan2(1.1, 2.15);
    innerSlope.castShadow = true;
    innerSlope.receiveShadow = true;
    addEdges(innerSlope, 30);
    group.add(innerSlope);

    const outerSlope = mesh(
      new THREE.BoxGeometry(innerSlopeLen, 0.16, roofDepth),
      roofMat,
      side * 1.075,
      h + 0.6,
      0
    );
    outerSlope.rotation.z = -side * Math.atan2(1.1, 2.15);
    outerSlope.castShadow = true;
    addEdges(outerSlope, 30);
    group.add(outerSlope);

    const ridge = mesh(new THREE.CylinderGeometry(0.13, 0.13, roofDepth + 0.06, 10), toon(0x3d4349), 0, ridgeY + 0.06, 0);
    ridge.rotation.x = Math.PI / 2;
    ridge.castShadow = true;
    addEdges(ridge, 40);
    group.add(ridge);

    const fascia = mesh(new THREE.BoxGeometry(0.12, 0.18, roofDepth), darkWood, eaveX - side * 0.02, eaveY - 0.04, 0);
    fascia.castShadow = true;
    addEdges(fascia);
    group.add(fascia);
    const tileEdge = mesh(new THREE.BoxGeometry(0.2, 0.055, roofDepth), toon(0x81888e), eaveX - side * 0.02, eaveY + 0.11, 0);
    group.add(tileEdge);

    // downspout
    if (cfg.pipe) {
      const pz = len / 2 - 0.34;
      const pipe = mesh(new THREE.CylinderGeometry(0.045, 0.045, h - 0.35, 8), toon(0x565960), fx(0.16), (h - 0.35) / 2 + 0.1, pz);
      pipe.castShadow = true;
      group.add(pipe);
      const elbow = mesh(new THREE.BoxGeometry(0.56, 0.07, 0.07), toon(0x565960), fx(0.16) - side * 0.2, h - 0.2, pz);
      group.add(elbow);
    }

    return group;
  }

  function createGreenFence(x, z, length) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    const tex = greenFenceTexture();
    const mat = new THREE.MeshToonMaterial({ map: tex, gradientMap });
    const wall = mesh(new THREE.BoxGeometry(0.09, 1.12, length), mat, 0, 0.64, 0);
    wall.castShadow = true;
    addEdges(wall);
    group.add(wall);
    const topRail = mesh(new THREE.BoxGeometry(0.15, 0.1, length + 0.08), toon(0x4b744c), 0, 1.24, 0);
    addEdges(topRail);
    group.add(topRail);
    const posts = Math.max(2, Math.round(length / 1.4));
    for (let i = 0; i <= posts; i++) {
      const pz = -length / 2 + (length * i) / posts;
      const post = mesh(new THREE.BoxGeometry(0.17, 1.34, 0.17), toon(0x466e48), 0, 0.67, pz);
      addEdges(post);
      group.add(post);
    }
    return group;
  }

  function createStoneWall(z) {
    const group = new THREE.Group();
    group.position.set(0, 0, z);
    const stone = toon(0xccc4b5);
    const lower = mesh(new THREE.BoxGeometry(6.4, 0.44, 0.22), stone, 0, 0.22, 0);
    lower.castShadow = true;
    lower.receiveShadow = true;
    addEdges(lower);
    group.add(lower);
    const rail = mesh(new THREE.BoxGeometry(6.4, 0.12, 0.28), toon(0xbdb4a4), 0, 0.84, 0);
    rail.castShadow = true;
    addEdges(rail);
    group.add(rail);
    for (const px of [-3, -1.5, 0, 1.5, 3]) {
      const post = mesh(new THREE.BoxGeometry(0.28, 0.98, 0.32), stone, px, 0.49, 0);
      post.castShadow = true;
      addEdges(post);
      group.add(post);
      const cap = mesh(new THREE.BoxGeometry(0.36, 0.1, 0.4), toon(0xded7c8), px, 1.03, 0);
      addEdges(cap);
      group.add(cap);
    }
    return group;
  }

  function createFarBuilding() {
    const group = new THREE.Group();
    group.position.set(0, 0, -25);

    const body = mesh(new THREE.BoxGeometry(10, 5.2, 3), toon(0xd9c7a3), 0, 2.6, -1.5);
    body.castShadow = true;
    body.receiveShadow = true;
    addEdges(body);
    group.add(body);

    const base = mesh(new THREE.BoxGeometry(10.08, 0.4, 3.04), toon(0x96928a), 0, 0.2, -1.5);
    addEdges(base);
    group.add(base);

    for (const by of [0.55, 2.45, 5.02]) {
      const beam = mesh(new THREE.BoxGeometry(10.05, 0.18, 0.14), woodBeam, 0, by, 0.06);
      addEdges(beam);
      group.add(beam);
    }
    for (const px of [-4.9, -2.45, 0, 2.45, 4.9]) {
      const post = mesh(new THREE.BoxGeometry(0.16, 5.2, 0.14), woodBeam, px, 2.6, 0.07);
      addEdges(post);
      group.add(post);
    }

    // upper windows
    for (const wx of [-3.65, -1.85, 1.85, 3.65]) {
      const frame = mesh(new THREE.PlaneGeometry(1.35, 1.15), darkWood, wx, 3.78, 0.015);
      group.add(frame);
      const panel = mesh(new THREE.PlaneGeometry(1.2, 1.0), upperLatticeMat, wx, 3.78, 0.03);
      group.add(panel);
    }

    // ground floor bays + central doorway
    for (const wx of [-3.75, -2.2, 2.2, 3.75]) {
      const frame = mesh(new THREE.PlaneGeometry(1.28, 1.85), darkWood, wx, 1.28, 0.015);
      group.add(frame);
      const panel = mesh(new THREE.PlaneGeometry(1.14, 1.7), doorLatticeMat, wx, 1.28, 0.03);
      group.add(panel);
    }
    const doorFrame = mesh(new THREE.PlaneGeometry(1.7, 2.25), darkWood, 0, 1.25, 0.015);
    group.add(doorFrame);
    const door = mesh(new THREE.PlaneGeometry(1.52, 2.08), doorLatticeMat, 0, 1.25, 0.032);
    group.add(door);

    // roof
    const roofDepth = Math.hypot(2.6, 1.3);
    const frontSlope = mesh(new THREE.BoxGeometry(10.9, 0.18, roofDepth), roofMat, 0, 5.9, -0.2);
    frontSlope.rotation.x = Math.atan2(1.3, 2.6);
    frontSlope.castShadow = true;
    addEdges(frontSlope, 30);
    group.add(frontSlope);
    const ridge = mesh(new THREE.CylinderGeometry(0.14, 0.14, 11, 10), toon(0x3d4349), 0, 6.58, -1.5);
    ridge.rotation.z = Math.PI / 2;
    addEdges(ridge, 40);
    group.add(ridge);
    const eave = mesh(new THREE.BoxGeometry(10.9, 0.17, 0.14), darkWood, 0, 5.2, 1.1);
    addEdges(eave);
    group.add(eave);

    return group;
  }

  function createTree(x, z, scale = 1) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.scale.setScalar(scale);
    const trunk = mesh(new THREE.CylinderGeometry(0.17, 0.27, 2.7, 8), toon(0x6a4a35), 0, 1.35, 0);
    trunk.castShadow = true;
    addEdges(trunk, 35);
    group.add(trunk);

    const leafGeo = new THREE.IcosahedronGeometry(1, 1);
    const greens = [toon(0x4f8b57), toon(0x447a4e), toon(0x5d9a62)];
    const clusters = [
      [0, 3.45, 0, 1.25], [-0.95, 3.15, 0.1, 0.95], [0.95, 3.2, -0.1, 1.0],
      [0.1, 4.35, 0.05, 1.05], [-0.55, 3.95, 0.35, 0.9], [0.6, 4.0, -0.35, 0.88],
      [-0.15, 3.1, -0.55, 0.9], [0.25, 3.25, 0.6, 0.85]
    ];
    clusters.forEach(([dx, y, dz, s], i) => {
      const leaf = mesh(leafGeo, greens[i % greens.length], dx, y, dz);
      leaf.scale.set(s, s * 0.9, s);
      leaf.castShadow = true;
      group.add(leaf);
    });
    return group;
  }

  /* ---------- Mai Linh taxi (front-facing) ---------- */
  function createTaxi() {
    const group = new THREE.Group();
    const green = 0x1fa64d;
    const greenDark = 0x147a37;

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

    const skirt = mesh(new THREE.BoxGeometry(3.88, 0.16, 1.76), toon(greenDark), 0, 0.42, 0);
    skirt.castShadow = true;
    group.add(skirt);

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

    // front windshield laid on the hood-to-roof slope
    const windshield = new THREE.Group();
    windshield.position.set(0.813, 1.271, 0);
    windshield.rotation.z = Math.atan2(0.46, -0.76);
    const windMain = mesh(new THREE.BoxGeometry(0.92, 0.04, 1.5), windowMat, 0, 0, 0);
    windshield.add(windMain);
    const windHi = mesh(new THREE.BoxGeometry(0.46, 0.02, 0.16), highlightMat, 0.08, 0.035, 0.36);
    windshield.add(windHi);
    const windHi2 = mesh(new THREE.BoxGeometry(0.28, 0.02, 0.1), highlightMat, -0.08, 0.035, -0.42);
    windshield.add(windHi2);
    for (const side of [-1, 1]) {
      const wiper = mesh(new THREE.BoxGeometry(0.03, 0.03, 0.5), toon(0x17181d), -0.24, 0.05, side * 0.3);
      wiper.rotation.y = side * 0.38;
      windshield.add(wiper);
    }
    group.add(windshield);

    // side windows (visible at a slight angle)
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
    const windowGeos = [new THREE.ShapeGeometry(rearWin), new THREE.ShapeGeometry(frontWin)];
    for (const side of [-1, 1]) {
      const wz = side * 0.902;
      windowGeos.forEach((geo) => group.add(mesh(geo, windowMat, 0, 0, wz)));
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

    // front bumper, grille, lights, plate
    const bumperMat = toon(0x30333b);
    group.add(mesh(new THREE.BoxGeometry(0.14, 0.18, 1.78), bumperMat, 2.13, 0.45, 0));
    group.add(mesh(new THREE.BoxGeometry(0.14, 0.18, 1.78), bumperMat, -2.12, 0.45, 0));
    group.add(mesh(new THREE.BoxGeometry(0.07, 0.17, 0.66), toon(0x1b1d21), 2.16, 0.68, 0));
    const chrome = toon(0x8d949c);
    for (const gy of [0.625, 0.68, 0.735]) {
      group.add(mesh(new THREE.BoxGeometry(0.075, 0.022, 0.6), chrome, 2.175, gy, 0));
    }
    const emblem = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.07, 12), chrome, 2.2, 0.68, 0);
    emblem.rotation.z = Math.PI / 2;
    group.add(emblem);

    const headlightMat = new THREE.MeshBasicMaterial({ color: 0xfff6c9 });
    const indicatorMat = new THREE.MeshBasicMaterial({ color: 0xff9a2e });
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xe8473f });
    for (const side of [-1, 1]) {
      group.add(mesh(new THREE.BoxGeometry(0.07, 0.16, 0.26), headlightMat, 2.16, 0.79, side * 0.47));
      group.add(mesh(new THREE.BoxGeometry(0.07, 0.16, 0.16), indicatorMat, 2.16, 0.79, side * 0.72));
      group.add(mesh(new THREE.BoxGeometry(0.07, 0.16, 0.3), tailMat, -2.14, 0.8, side * 0.55));
      const mirror = mesh(new THREE.BoxGeometry(0.22, 0.14, 0.16), toon(green), 0.9, 1.05, side * 1.02);
      addEdges(mirror);
      group.add(mirror);
      group.add(mesh(new THREE.BoxGeometry(0.22, 0.045, 0.03), toon(0xd8dde4), -0.02, 0.9, side * 0.92));
      group.add(mesh(new THREE.BoxGeometry(0.22, 0.045, 0.03), toon(0xd8dde4), -0.86, 0.9, side * 0.92));
    }

    const plateTex = textTexture('51A-2468', {
      bg: '#e9e6dc',
      fg: '#1b1d22',
      font: '800 70px "DM Sans", Arial, sans-serif',
      border: '#22252b'
    });
    const plate = mesh(new THREE.PlaneGeometry(0.52, 0.17), new THREE.MeshBasicMaterial({ map: plateTex }), 2.215, 0.5, 0);
    plate.rotation.y = Math.PI / 2;
    group.add(plate);

    // MAI LINH decals on doors
    const decalTex = textTexture('MAI LINH', { bg: null, fg: '#ffffff', font: '900 76px "DM Sans", Arial, sans-serif' });
    const decalMat = new THREE.MeshBasicMaterial({ map: decalTex, transparent: true, depthWrite: false });
    for (const side of [-1, 1]) {
      const decal = mesh(new THREE.PlaneGeometry(1.35, 0.34), decalMat, -0.35, 0.76, side * 0.918);
      if (side === -1) decal.rotation.y = Math.PI;
      group.add(decal);
    }

    // roof sign — wide face toward the front of the car
    group.add(mesh(new THREE.BoxGeometry(0.34, 0.1, 1.0), toon(0x0f7a38), 0, 1.55, 0));
    const signBox = mesh(new THREE.BoxGeometry(0.3, 0.24, 0.94), toon(0xf7f6ee), 0, 1.72, 0);
    signBox.castShadow = true;
    addEdges(signBox);
    group.add(signBox);
    const roofSignTex = textTexture('MAI LINH', { bg: '#f7f6ee', fg: '#0a8f43', font: '900 72px "DM Sans", Arial, sans-serif' });
    const roofSignMat = new THREE.MeshBasicMaterial({ map: roofSignTex });
    const signFace = mesh(new THREE.PlaneGeometry(0.86, 0.21), roofSignMat, 0.154, 1.72, 0);
    signFace.rotation.y = Math.PI / 2;
    group.add(signFace);
    const signFaceRear = mesh(new THREE.PlaneGeometry(0.86, 0.21), roofSignMat, -0.154, 1.72, 0);
    signFaceRear.rotation.y = -Math.PI / 2;
    group.add(signFaceRear);

    // contact shadow
    const shadowTex = canvasTexture(256, 128, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const g = ctx.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(12,14,22,.6)');
      g.addColorStop(0.55, 'rgba(12,14,22,.28)');
      g.addColorStop(1, 'rgba(12,14,22,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
    const blob = mesh(
      new THREE.PlaneGeometry(5.1, 2.3),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }),
      0,
      0.025,
      0
    );
    blob.rotation.x = -Math.PI / 2;
    group.add(blob);

    group.position.set(1.05, 0.02, -0.85);
    group.rotation.y = -Math.PI / 2 + 0.06;
    group.scale.setScalar(1.2);
    return group;
  }

  /* ---------- Scene ---------- */
  function buildScene() {
    scene = new THREE.Scene();
    scene.background = skyTexture();

    const hemi = new THREE.HemisphereLight(0xe9f8ff, 0x81786a, 1.28);
    scene.add(hemi);
    scene.add(new THREE.AmbientLight(0xfff4e6, 0.36));

    const sun = new THREE.DirectionalLight(0xfff3dd, 1.65);
    sun.position.set(6, 16, 11);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -11;
    sun.shadow.camera.right = 11;
    sun.shadow.camera.top = 16;
    sun.shadow.camera.bottom = -10;
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 60;
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.03;
    sun.target.position.set(0, 2, -8);
    scene.add(sun);
    scene.add(sun.target);

    const fill = new THREE.DirectionalLight(0xdcecff, 0.58);
    fill.position.set(-9, 8, 6);
    scene.add(fill);

    // distant mountains
    const mountains = mesh(
      new THREE.PlaneGeometry(44, 22),
      new THREE.MeshBasicMaterial({ map: mountainTexture(), transparent: true, depthWrite: false }),
      0,
      8.2,
      -40
    );
    scene.add(mountains);

    // road, gutters and sidewalks
    const road = mesh(
      new THREE.PlaneGeometry(4.3, 50),
      new THREE.MeshToonMaterial({ map: asphaltTexture(), gradientMap }),
      0,
      0,
      -12
    );
    road.rotation.x = -Math.PI / 2;
    road.receiveShadow = true;
    scene.add(road);

    const sidewalkMat = toon(0x9f9d97);
    const curbMat = toon(0xc3bfb6);
    for (const side of [-1, 1]) {
      const sidewalk = mesh(new THREE.BoxGeometry(0.62, 0.1, 50), sidewalkMat, side * 2.46, 0.05, -12);
      sidewalk.receiveShadow = true;
      scene.add(sidewalk);
      const curb = mesh(new THREE.BoxGeometry(0.13, 0.16, 50), curbMat, side * 2.17, 0.08, -12);
      curb.receiveShadow = true;
      addEdges(curb);
      scene.add(curb);
      const seam = mesh(new THREE.BoxGeometry(0.04, 0.012, 50), toon(0x6f6c67), side * 2.34, 0.106, -12);
      scene.add(seam);
    }
    for (let z = 12; z >= -18; z -= 1.5) {
      for (const side of [-1, 1]) {
        const joint = mesh(new THREE.BoxGeometry(0.58, 0.012, 0.035), toon(0x83807a), side * 2.46, 0.106, z);
        scene.add(joint);
      }
    }

    // tightly packed traditional houses on both sides
    const houses = [
      { side: -1, z: 6.9, len: 5.2, h: 5.65, wall: 0xd8c199, lowerRoof: true, pipe: true },
      { side: -1, z: 1.9, len: 4.6, h: 5.2, wall: 0xe4d2ad, lowerRoof: true, pipe: false },
      { side: -1, z: -2.8, len: 4.6, h: 4.98, wall: 0xcfb98f, lowerRoof: true, pipe: true },
      { side: -1, z: -7.5, len: 4.6, h: 5.15, wall: 0xe0cfac, lowerRoof: false, pipe: false },
      { side: -1, z: -12.2, len: 4.6, h: 4.78, wall: 0xd6c19a, lowerRoof: true, pipe: true },
      { side: -1, z: -16.0, len: 2.9, h: 4.56, wall: 0xccb68e, lowerRoof: false, pipe: false },

      { side: 1, z: 6.8, len: 5.2, h: 5.82, wall: 0xdec9a4, lowerRoof: true, pipe: true },
      { side: 1, z: 1.8, len: 4.6, h: 5.32, wall: 0xe6d4b1, lowerRoof: true, pipe: false },
      { side: 1, z: -2.9, len: 4.6, h: 5.06, wall: 0xd4bf99, lowerRoof: true, pipe: true },
      { side: 1, z: -7.6, len: 4.6, h: 5.2, wall: 0xe1cfad, lowerRoof: false, pipe: false },
      { side: 1, z: -12.3, len: 4.6, h: 4.8, wall: 0xd7c29b, lowerRoof: true, pipe: true },
      { side: 1, z: -16.0, len: 2.9, h: 4.58, wall: 0xcfb992, lowerRoof: false, pipe: false }
    ];
    houses.forEach((cfg, index) => {
      scene.add(createMachiya({ ...cfg, doorAlt: index % 2 ? 'door' : 'window' }));
    });

    // green fence along the left side
    scene.add(createGreenFence(-2.62, -2.2, 5.8));

    // end of street: stone wall, tree and far building
    scene.add(createStoneWall(-18.6));
    scene.add(createFarBuilding());
    scene.add(createTree(0.9, -20.8, 1.15));

    // Mai Linh taxi parked on the right side, facing the viewer
    taxi = createTaxi();
    scene.add(taxi);

    camera = new THREE.PerspectiveCamera(46, 1, 0.1, 140);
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
    baseCamera.z = Math.max(9.6, 6.02 / aspect - 0.06);
    camera.updateProjectionMatrix();
  }

  function renderFrame(time) {
    if (!active) return;
    const t = (time - startTime) * 0.001;
    camera.position.x = baseCamera.x + Math.sin(t * 0.3) * 0.035;
    camera.position.y = baseCamera.y + Math.sin(t * 0.42) * 0.012;
    camera.position.z = baseCamera.z;
    camera.lookAt(lookTarget);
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

    taxi.visible = false;
    dialogue.classList.remove('is-visible');
    lids.classList.remove('is-closed');

    // first blink: taxi appears while the eyes are closed
    schedule(() => lids.classList.add('is-closed'), 850);
    schedule(() => {
      taxi.visible = true;
      lids.classList.remove('is-closed');
    }, 1130);
    // second blink, then the dialogue floats up
    schedule(() => lids.classList.add('is-closed'), 1900);
    schedule(() => lids.classList.remove('is-closed'), 2170);
    schedule(() => {
      dialogue.classList.add('is-visible');
      streetScreen.classList.add('is-ready');
    }, 2460);
    schedule(() => window.dispatchEvent(new Event('gameplay-start')), 2600);

    window.cancelAnimationFrame(rafId);
    rafId = window.requestAnimationFrame(renderFrame);
  }

  function stopStreetScene() {
    clearTimers();
    active = false;
    window.cancelAnimationFrame(rafId);
    if (taxi) taxi.visible = false;
    lids.classList.remove('is-closed');
    dialogue.classList.remove('is-visible');
    streetScreen.classList.remove('is-ready');
    window.dispatchEvent(new Event('gameplay-end'));
  }

  window.startStreetScene = startStreetScene;
  window.stopStreetScene = stopStreetScene;
  window.addEventListener('street-scene-ready', () => {
    if (!streetScreen.classList.contains('is-hidden') && !initialized) startStreetScene();
  });
  window.dispatchEvent(new Event('street-scene-ready'));
})();
