import * as THREE from './vendor/three.module.min.js';

(() => {
  const wrap = document.getElementById('roomCanvasWrap');
  const roomScreen = document.getElementById('roomScreen');
  if (!wrap || !roomScreen) return;

  let renderer, scene, camera, lawyer, lawyerHead;
  let initialized = false;
  let active = false;
  let rafId = 0;
  let startTime = 0;
  let mode = 'cutscene';
  let camZOffset = 0;
  let resizeHandler = null;

  const cutsceneCam = { x: 0, y: 1.88, z: 3.72 };
  const dialogueCam = { x: 0.04, y: 1.44, z: 2.35 };
  const cutsceneLook = new THREE.Vector3(0.03, 0.9, 0.3);
  const dialogueLook = new THREE.Vector3(0.03, 1.16, -1.8);
  const currentLook = new THREE.Vector3().copy(cutsceneLook);
  const tmpLook = new THREE.Vector3();
  const upVec = new THREE.Vector3(0, 1, 0);

  /* ---------- Anime / cel-shading helpers ---------- */
  const gradientMap = (() => {
    const steps = new Uint8Array([74, 138, 200, 255]);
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

  const edgeMaterial = new THREE.LineBasicMaterial({ color: 0x1e1a18, transparent: true, opacity: 0.55 });
  function addEdges(mesh, threshold = 28) {
    const lines = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, threshold), edgeMaterial);
    mesh.add(lines);
    return mesh;
  }

  function addHullOutline(mesh, scale = 1.05) {
    const hull = new THREE.Mesh(
      mesh.geometry,
      new THREE.MeshBasicMaterial({ color: 0x17151a, side: THREE.BackSide })
    );
    hull.scale.setScalar(scale);
    mesh.add(hull);
    return hull;
  }

  function mesh(geo, mat, x = 0, y = 0, z = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    return m;
  }

  function capsuleBetween(a, b, radius, mat, outline = 1.06) {
    const start = new THREE.Vector3(a[0], a[1], a[2]);
    const end = new THREE.Vector3(b[0], b[1], b[2]);
    const dir = end.clone().sub(start);
    const len = dir.length();
    const m = new THREE.Mesh(
      new THREE.CapsuleGeometry(radius, Math.max(0.02, len - radius * 2), 6, 12),
      mat
    );
    m.position.copy(start).add(end).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(upVec, dir.normalize());
    m.castShadow = true;
    if (outline) addHullOutline(m, outline);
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

  function woodFloorTexture() {
    const tex = canvasTexture(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#8e5f3c';
      ctx.fillRect(0, 0, w, h);
      const rows = 8;
      const rowH = h / rows;
      for (let r = 0; r < rows; r++) {
        const y = r * rowH;
        ctx.fillStyle = r % 2 === 0 ? 'rgba(255,220,170,.06)' : 'rgba(50,28,14,.08)';
        ctx.fillRect(0, y, w, rowH);
        ctx.fillStyle = 'rgba(48,28,15,.4)';
        ctx.fillRect(0, y, w, 3);
        const offset = (r % 3) * 140;
        for (let x = offset; x < w; x += 220) {
          ctx.fillStyle = 'rgba(48,28,15,.32)';
          ctx.fillRect(x, y, 3, rowH);
        }
        ctx.strokeStyle = 'rgba(76,46,24,.22)';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 5; i++) {
          const gy = y + 12 + (i * rowH) / 6;
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.bezierCurveTo(w * 0.3, gy + 3, w * 0.7, gy - 3, w, gy + 1);
          ctx.stroke();
        }
      }
    });
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    return tex;
  }

  function tableWoodTexture() {
    return canvasTexture(512, 256, (ctx, w, h) => {
      ctx.fillStyle = '#7c4a2b';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 46; i++) {
        const y = (i / 46) * h + Math.sin(i * 1.7) * 3;
        ctx.strokeStyle = i % 3 === 0 ? 'rgba(50,26,12,.28)' : 'rgba(255,196,140,.1)';
        ctx.lineWidth = 1 + (i % 2);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(w * 0.3, y + 4, w * 0.65, y - 4, w, y + 2);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(30,16,8,.22)';
      ctx.fillRect(0, 0, w, 8);
      ctx.fillRect(0, h - 8, w, 8);
    });
  }

  function willTexture() {
    return canvasTexture(512, 720, (ctx, w, h) => {
      ctx.fillStyle = '#f3e8cf';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 1500; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,.08)' : 'rgba(110,82,48,.07)';
        ctx.fillRect(x, y, 2, 2);
      }
      ctx.fillStyle = 'rgba(96,72,42,.16)';
      ctx.fillRect(0, h * 0.5 - 2, w, 4);
      ctx.fillStyle = 'rgba(255,255,255,.25)';
      ctx.fillRect(0, h * 0.5 + 2, w, 2);
      ctx.strokeStyle = 'rgba(92,70,44,.28)';
      ctx.lineWidth = 3;
      ctx.strokeRect(24, 24, w - 48, h - 48);
      ctx.fillStyle = '#2b2118';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '600 100px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('Di chúc', w / 2, 290);
      ctx.fillStyle = 'rgba(70,52,32,.55)';
      ctx.fillRect(w / 2 - 78, 352, 156, 3);
    });
  }

  /* ---------- Dark charcoal sofa (matching reference) ---------- */
  function createSofa() {
    const group = new THREE.Group();
    group.position.set(0, 0, -2.78);

    const fabric = toon(0x3d3f44);
    const cushionMat = toon(0x46484e);
    const darkMat = toon(0x2b2d32);
    const seamMat = toon(0x23252a);
    const legMat = toon(0x16171a);

    const base = mesh(new THREE.BoxGeometry(3.5, 0.34, 1.16), darkMat, 0, 0.25, 0.02);
    base.castShadow = true;
    base.receiveShadow = true;
    addEdges(base);
    group.add(base);

    const back = mesh(new THREE.BoxGeometry(3.5, 1.0, 0.28), fabric, 0, 0.9, -0.46);
    back.castShadow = true;
    back.receiveShadow = true;
    addEdges(back);
    group.add(back);

    for (const cx of [-1.12, 0, 1.12]) {
      const seat = mesh(new THREE.BoxGeometry(1.08, 0.2, 0.94), cushionMat, cx, 0.52, 0.1);
      seat.castShadow = true;
      seat.receiveShadow = true;
      addEdges(seat, 30);
      group.add(seat);

      const backCushion = mesh(new THREE.BoxGeometry(1.05, 0.78, 0.18), cushionMat, cx, 0.92, -0.28);
      backCushion.castShadow = true;
      addEdges(backCushion, 30);
      group.add(backCushion);

      const seam = mesh(new THREE.BoxGeometry(0.022, 0.78, 0.02), seamMat, cx + 0.54, 0.92, -0.185);
      group.add(seam);
      const seatSeam = mesh(new THREE.BoxGeometry(0.022, 0.02, 0.94), seamMat, cx + 0.54, 0.625, 0.1);
      group.add(seatSeam);
    }

    for (const side of [-1, 1]) {
      const arm = mesh(new THREE.BoxGeometry(0.22, 0.5, 1.16), fabric, side * 1.73, 0.5, 0.02);
      arm.castShadow = true;
      addEdges(arm);
      group.add(arm);
      const armTop = mesh(new THREE.BoxGeometry(0.26, 0.13, 1.2), darkMat, side * 1.73, 0.8, 0.02);
      addEdges(armTop);
      group.add(armTop);
      for (const lz of [-0.42, 0.46]) {
        const leg = mesh(new THREE.BoxGeometry(0.1, 0.14, 0.1), legMat, side * 1.58, 0.07, lz);
        group.add(leg);
      }
    }

    return group;
  }

  /* ---------- Coffee table with the will paper ---------- */
  function createTable() {
    const group = new THREE.Group();
    group.position.set(0, 0, 1.15);

    const topMat = new THREE.MeshToonMaterial({ map: tableWoodTexture(), gradientMap });
    const frameMat = toon(0x1b1b1e);

    const top = mesh(new THREE.BoxGeometry(2.4, 0.1, 1.16), topMat, 0, 0.5, 0);
    top.castShadow = true;
    top.receiveShadow = true;
    addEdges(top);
    group.add(top);

    const apronFront = mesh(new THREE.BoxGeometry(2.28, 0.09, 0.07), frameMat, 0, 0.41, 0.52);
    addEdges(apronFront);
    group.add(apronFront);
    const apronBack = mesh(new THREE.BoxGeometry(2.28, 0.09, 0.07), frameMat, 0, 0.41, -0.52);
    group.add(apronBack);
    for (const sx of [-1, 1]) {
      const apronSide = mesh(new THREE.BoxGeometry(0.07, 0.09, 1.02), frameMat, sx * 1.1, 0.41, 0);
      group.add(apronSide);
      for (const sz of [-1, 1]) {
        const leg = mesh(new THREE.BoxGeometry(0.075, 0.46, 0.075), frameMat, sx * 1.08, 0.23, sz * 0.46);
        leg.castShadow = true;
        addEdges(leg);
        group.add(leg);
      }
    }

    // will paper — only the title "Di chúc"
    const paperShadow = mesh(
      new THREE.PlaneGeometry(0.74, 0.98),
      new THREE.MeshBasicMaterial({ color: 0x1e140d, transparent: true, opacity: 0.3, depthWrite: false }),
      0.045,
      0.552,
      0.115
    );
    paperShadow.rotation.x = -Math.PI / 2;
    paperShadow.rotation.z = -0.06;
    group.add(paperShadow);

    const paperGroup = new THREE.Group();
    paperGroup.position.set(0.03, 0.558, 0.1);
    paperGroup.rotation.y = -0.06;
    const paper = mesh(
      new THREE.PlaneGeometry(0.66, 0.9),
      new THREE.MeshBasicMaterial({ map: willTexture() }),
      0,
      0,
      0
    );
    paper.rotation.x = -Math.PI / 2;
    paperGroup.add(paper);
    group.add(paperGroup);

    // pen beside the paper
    const pen = new THREE.Group();
    pen.position.set(0.58, 0.57, 0.3);
    pen.rotation.y = 0.55;
    const penBody = mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.36, 8), toon(0x1b1d24), 0, 0, 0);
    penBody.rotation.z = Math.PI / 2;
    addEdges(penBody, 40);
    pen.add(penBody);
    const penTip = mesh(new THREE.ConeGeometry(0.024, 0.08, 8), toon(0xd8b25a), 0.22, 0, 0);
    penTip.rotation.z = -Math.PI / 2;
    pen.add(penTip);
    const penCap = mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.1, 8), toon(0xd8b25a), -0.2, 0, 0);
    penCap.rotation.z = Math.PI / 2;
    pen.add(penCap);
    group.add(pen);

    return group;
  }

  /* ---------- Lawyer Trung — posed after the reference art ---------- */
  function createLawyer() {
    const group = new THREE.Group();
    group.position.set(0, 0, -2.34);

    const suit = toon(0x232327);
    const suitDark = toon(0x18181c);
    const creaseMat = toon(0x34343c);
    const shirt = toon(0xf4f0e6);
    const shirtShade = toon(0xd8d2c4);
    const tie = toon(0x121216);
    const beltMat = toon(0x141417);
    const buckleMat = toon(0x9a9da3);
    const skin = toon(0xd9a678);
    const skinShade = toon(0xbd8658);
    const skinLine = toon(0xa5714a);
    const hair = toon(0x2e241d);
    const hairHi = toon(0x3d3027);
    const shoe = toon(0x1b1512);
    const soleMat = toon(0x0e0c0b);
    const ink = new THREE.MeshBasicMaterial({ color: 0x131318 });
    const eyeWhite = new THREE.MeshBasicMaterial({ color: 0xfaf4e6 });

    // hips + belt
    const hips = mesh(new THREE.BoxGeometry(0.54, 0.28, 0.42), suitDark, 0, 0.72, -0.05);
    hips.castShadow = true;
    addHullOutline(hips, 1.04);
    group.add(hips);

    const belt = mesh(new THREE.BoxGeometry(0.56, 0.085, 0.44), beltMat, 0, 0.845, -0.03);
    addEdges(belt, 40);
    group.add(belt);
    const buckle = mesh(new THREE.BoxGeometry(0.12, 0.075, 0.03), buckleMat, 0, 0.845, 0.2);
    addEdges(buckle, 40);
    group.add(buckle);
    const buckleInner = mesh(new THREE.BoxGeometry(0.07, 0.04, 0.012), beltMat, 0, 0.845, 0.218);
    group.add(buckleInner);

    // leaning upper body
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 0.86, -0.07);
    torsoGroup.rotation.x = 0.26;
    group.add(torsoGroup);

    const torso = mesh(new THREE.BoxGeometry(0.78, 0.78, 0.42), suit, 0, 0.4, 0);
    torso.castShadow = true;
    addHullOutline(torso, 1.035);
    torsoGroup.add(torso);

    for (const side of [-1, 1]) {
      const shoulder = mesh(new THREE.SphereGeometry(0.15, 14, 12), suit, side * 0.41, 0.65, 0);
      shoulder.scale.set(1.18, 0.92, 1.02);
      shoulder.castShadow = true;
      addHullOutline(shoulder, 1.05);
      torsoGroup.add(shoulder);
    }

    // white shirt, collar, black tie, lapels, jacket button
    const shirtFront = mesh(new THREE.BoxGeometry(0.3, 0.52, 0.025), shirt, 0, 0.45, 0.215);
    torsoGroup.add(shirtFront);
    for (const side of [-1, 1]) {
      const collar = mesh(new THREE.BoxGeometry(0.125, 0.17, 0.022), shirt, side * 0.08, 0.69, 0.222);
      collar.rotation.z = side * -0.55;
      torsoGroup.add(collar);
      const lapel = mesh(new THREE.BoxGeometry(0.14, 0.52, 0.032), suitDark, side * 0.195, 0.47, 0.222);
      lapel.rotation.z = side * 0.22;
      torsoGroup.add(lapel);
      const lapelNotch = mesh(new THREE.BoxGeometry(0.1, 0.07, 0.034), suitDark, side * 0.26, 0.62, 0.221);
      lapelNotch.rotation.z = side * -0.35;
      torsoGroup.add(lapelNotch);
      const jacketFront = mesh(new THREE.BoxGeometry(0.2, 0.42, 0.03), suit, side * 0.2, 0.14, 0.22);
      jacketFront.rotation.z = side * -0.06;
      torsoGroup.add(jacketFront);
    }
    const tieKnot = mesh(new THREE.BoxGeometry(0.09, 0.085, 0.034), tie, 0, 0.66, 0.236);
    torsoGroup.add(tieKnot);
    const tieBody = mesh(new THREE.BoxGeometry(0.07, 0.44, 0.026), tie, 0, 0.42, 0.233);
    torsoGroup.add(tieBody);
    const tieTip = mesh(new THREE.ConeGeometry(0.05, 0.11, 4), tie, 0, 0.16, 0.233);
    tieTip.rotation.y = Math.PI / 4;
    torsoGroup.add(tieTip);
    const jacketButton = mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.014, 10), suitDark, 0, 0.02, 0.221);
    jacketButton.rotation.x = Math.PI / 2;
    torsoGroup.add(jacketButton);
    const pocketWelt = mesh(new THREE.BoxGeometry(0.17, 0.018, 0.014), suitDark, 0.23, 0.4, 0.218);
    torsoGroup.add(pocketWelt);
    const shirtShadeStrip = mesh(new THREE.BoxGeometry(0.02, 0.44, 0.012), shirtShade, -0.055, 0.44, 0.23);
    torsoGroup.add(shirtShadeStrip);

    // neck
    const neck = mesh(new THREE.CylinderGeometry(0.095, 0.115, 0.2, 12), skin, 0, 0.86, 0.03);
    neck.rotation.x = 0.12;
    torsoGroup.add(neck);
    const neckShade = mesh(new THREE.CylinderGeometry(0.098, 0.1, 0.1, 12, 1, true, 0, Math.PI), skinShade, 0, 0.88, 0.035);
    neckShade.rotation.x = 0.12;
    torsoGroup.add(neckShade);

    // head group (tilted back so he glares straight ahead)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.98, 0.02);
    headGroup.rotation.x = -0.2;
    torsoGroup.add(headGroup);
    lawyerHead = headGroup;

    const head = mesh(new THREE.SphereGeometry(0.205, 18, 14), skin, 0, 0, 0);
    head.scale.set(0.97, 1.08, 0.96);
    head.castShadow = true;
    addHullOutline(head, 1.05);
    headGroup.add(head);

    // angular jaw + strong chin
    const jaw = mesh(new THREE.SphereGeometry(0.17, 16, 12), skin, 0, -0.11, 0.015);
    jaw.scale.set(1.06, 0.94, 0.98);
    addHullOutline(jaw, 1.045);
    headGroup.add(jaw);
    const chin = mesh(new THREE.SphereGeometry(0.082, 12, 10), skin, 0, -0.19, 0.075);
    chin.scale.set(0.95, 0.82, 0.8);
    headGroup.add(chin);

    // cheek planes / shading
    for (const side of [-1, 1]) {
      const cheek = mesh(new THREE.BoxGeometry(0.035, 0.13, 0.03), skinShade, side * 0.14, -0.06, 0.14);
      cheek.rotation.z = side * 0.22;
      headGroup.add(cheek);
    }

    // short dark-brown textured hair with an exposed forehead
    const hairCap = mesh(new THREE.SphereGeometry(0.222, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.44), hair, 0, 0.045, -0.02);
    addHullOutline(hairCap, 1.04);
    headGroup.add(hairCap);
    const backHair = mesh(new THREE.SphereGeometry(0.2, 14, 10), hair, 0, 0.01, -0.085);
    backHair.scale.set(1.02, 0.95, 0.74);
    headGroup.add(backHair);
    const topHair = mesh(new THREE.SphereGeometry(0.226, 18, 12), hair, 0, 0.105, -0.015);
    topHair.scale.set(0.99, 0.64, 1.0);
    addHullOutline(topHair, 1.04);
    headGroup.add(topHair);

    // short spiky tufts swept back on top
    const tuftDefs = [
      [-0.12, 0.25, 0.0, -0.75, 0.42, 0.052],
      [-0.015, 0.262, 0.02, -0.7, 0.08, 0.056],
      [0.095, 0.25, 0.0, -0.8, -0.34, 0.052],
      [0.165, 0.19, -0.05, -1.05, -0.62, 0.046],
      [-0.17, 0.19, -0.04, -1.0, 0.62, 0.046],
      [0.02, 0.225, -0.12, -1.2, 0.05, 0.05]
    ];
    for (const [x, y, z, rx, rz, r] of tuftDefs) {
      const tuft = mesh(new THREE.ConeGeometry(r, 0.125, 5), hairHi, x, y, z);
      tuft.rotation.x = rx;
      tuft.rotation.z = rz;
      headGroup.add(tuft);
    }

    // swept fringe sitting high on the forehead
    const fringe = mesh(new THREE.BoxGeometry(0.26, 0.05, 0.105), hair, 0.02, 0.2, 0.105);
    fringe.rotation.x = -0.62;
    fringe.rotation.z = -0.18;
    addHullOutline(fringe, 1.05);
    headGroup.add(fringe);
    const fringeLock = mesh(new THREE.BoxGeometry(0.125, 0.045, 0.095), hairHi, 0.11, 0.185, 0.118);
    fringeLock.rotation.x = -0.66;
    fringeLock.rotation.z = 0.3;
    headGroup.add(fringeLock);
    const sidePart = mesh(new THREE.BoxGeometry(0.085, 0.17, 0.16), hair, -0.158, 0.125, 0.025);
    sidePart.rotation.z = 0.3;
    headGroup.add(sidePart);

    for (const side of [-1, 1]) {
      const sideburn = mesh(new THREE.BoxGeometry(0.036, 0.15, 0.06), hair, side * 0.195, 0.0, 0.025);
      headGroup.add(sideburn);
      const ear = mesh(new THREE.SphereGeometry(0.047, 10, 8), skinShade, side * 0.205, -0.005, 0.005);
      ear.scale.set(0.58, 1, 0.8);
      headGroup.add(ear);
      const earInner = mesh(new THREE.BoxGeometry(0.018, 0.05, 0.025), skinLine, side * 0.213, -0.005, 0.012);
      headGroup.add(earInner);

      // narrow, stern eyes under heavy brows
      const eyeSocket = mesh(new THREE.BoxGeometry(0.1, 0.045, 0.018), skinShade, side * 0.086, 0.02, 0.188);
      eyeSocket.rotation.z = side * 0.08;
      headGroup.add(eyeSocket);
      const sclera = mesh(new THREE.SphereGeometry(0.041, 10, 8), eyeWhite, side * 0.086, 0.022, 0.194);
      sclera.scale.set(1.06, 0.46, 0.36);
      headGroup.add(sclera);
      const irisMat = new THREE.MeshBasicMaterial({ color: 0x2b2019 });
      const iris = mesh(new THREE.SphereGeometry(0.02, 8, 8), irisMat, side * 0.083, 0.021, 0.205);
      iris.scale.set(0.88, 1.0, 0.5);
      headGroup.add(iris);
      const glint = mesh(new THREE.SphereGeometry(0.0055, 6, 6), eyeWhite, side * 0.077, 0.03, 0.211);
      headGroup.add(glint);
      const lid = mesh(new THREE.BoxGeometry(0.094, 0.016, 0.016), ink, side * 0.085, 0.042, 0.204);
      lid.rotation.z = side * 0.14;
      headGroup.add(lid);
      const lowerLid = mesh(new THREE.BoxGeometry(0.072, 0.008, 0.012), skinLine, side * 0.085, 0.004, 0.204);
      lowerLid.rotation.z = side * -0.06;
      headGroup.add(lowerLid);
      const brow = mesh(new THREE.BoxGeometry(0.105, 0.024, 0.02), hair, side * 0.09, 0.086, 0.197);
      brow.rotation.z = side * 0.17;
      headGroup.add(brow);
      const browInner = mesh(new THREE.BoxGeometry(0.032, 0.024, 0.018), hair, side * 0.036, 0.074, 0.199);
      browInner.rotation.z = side * 0.32;
      headGroup.add(browInner);
    }

    // nose bridge, tip and nasolabial lines
    const noseBridge = mesh(new THREE.BoxGeometry(0.036, 0.115, 0.05), skinShade, 0, -0.012, 0.204);
    noseBridge.rotation.x = 0.12;
    headGroup.add(noseBridge);
    const noseTip = mesh(new THREE.SphereGeometry(0.036, 8, 8), skin, 0, -0.066, 0.222);
    noseTip.scale.set(1, 0.78, 0.85);
    headGroup.add(noseTip);
    for (const side of [-1, 1]) {
      const nostril = mesh(new THREE.SphereGeometry(0.013, 6, 6), skinShade, side * 0.026, -0.078, 0.212);
      nostril.scale.set(1, 0.6, 0.6);
      headGroup.add(nostril);
    }
    for (const side of [-1, 1]) {
      const line = mesh(new THREE.BoxGeometry(0.012, 0.085, 0.012), skinShade, side * 0.058, -0.09, 0.196);
      line.rotation.z = side * -0.24;
      headGroup.add(line);
    }

    // firm downturned mouth
    const mouth = mesh(new THREE.BoxGeometry(0.092, 0.013, 0.012), toon(0x6b4036), 0, -0.122, 0.2);
    headGroup.add(mouth);
    for (const side of [-1, 1]) {
      const corner = mesh(new THREE.BoxGeometry(0.022, 0.011, 0.012), toon(0x6b4036), side * 0.052, -0.126, 0.198);
      corner.rotation.z = side * 0.2;
      headGroup.add(corner);
    }
    const lowerLip = mesh(new THREE.BoxGeometry(0.065, 0.01, 0.012), skinShade, 0, -0.141, 0.196);
    headGroup.add(lowerLip);
    const chinShadow = mesh(new THREE.BoxGeometry(0.055, 0.014, 0.012), skinShade, 0, -0.152, 0.19);
    headGroup.add(chinShadow);

    // arms: elbows out over knees, hands together between thighs
    const armPose = [
      { side: -1, shoulder: [-0.4, 1.5, 0.1], elbow: [-0.44, 0.87, 0.28], wrist: [-0.21, 0.69, 0.5], hand: [-0.115, 0.655, 0.56] },
      { side: 1, shoulder: [0.4, 1.5, 0.1], elbow: [0.44, 0.87, 0.28], wrist: [0.21, 0.69, 0.5], hand: [0.115, 0.655, 0.56] }
    ];
    for (const arm of armPose) {
      const { side } = arm;
      const upper = capsuleBetween(arm.shoulder, arm.elbow, 0.108, suit, 1.055);
      group.add(upper);
      const elbowCap = mesh(new THREE.SphereGeometry(0.112, 12, 10), suit, arm.elbow[0], arm.elbow[1], arm.elbow[2]);
      addHullOutline(elbowCap, 1.05);
      group.add(elbowCap);
      const forearm = capsuleBetween(arm.elbow, arm.wrist, 0.095, suit, 1.06);
      group.add(forearm);
      const forearmCrease = capsuleBetween(
        [arm.elbow[0] * 0.96, arm.elbow[1] + 0.02, arm.elbow[2] + 0.1],
        [arm.wrist[0] * 1.05, arm.wrist[1] + 0.02, arm.wrist[2] + 0.02],
        0.014,
        creaseMat,
        0
      );
      group.add(forearmCrease);

      // white shirt cuff
      const cuffDir = new THREE.Vector3(arm.wrist[0] - arm.elbow[0], arm.wrist[1] - arm.elbow[1], arm.wrist[2] - arm.elbow[2]).normalize();
      const cuffPos = new THREE.Vector3(arm.wrist[0], arm.wrist[1], arm.wrist[2]).addScaledVector(cuffDir, -0.02);
      const cuff = mesh(new THREE.CylinderGeometry(0.088, 0.092, 0.085, 12), shirt, cuffPos.x, cuffPos.y, cuffPos.z);
      cuff.quaternion.setFromUnitVectors(upVec, cuffDir);
      addHullOutline(cuff, 1.05);
      group.add(cuff);

      // hand + fingers resting on thigh
      const hand = mesh(new THREE.SphereGeometry(0.095, 12, 10), skin, arm.hand[0], arm.hand[1], arm.hand[2]);
      hand.scale.set(1.02, 0.72, 1.22);
      addHullOutline(hand, 1.06);
      group.add(hand);
      for (let f = 0; f < 4; f++) {
        const fx = arm.hand[0] + side * 0.005 + (f - 1.5) * 0.04;
        const finger = capsuleBetween(
          [fx, arm.hand[1] - 0.005, arm.hand[2] + 0.055],
          [fx - side * 0.022, arm.hand[1] - 0.042, arm.hand[2] + 0.125],
          0.0175,
          skin,
          1.04
        );
        group.add(finger);
      }
      const thumb = capsuleBetween(
        [arm.hand[0] - side * 0.072, arm.hand[1] + 0.002, arm.hand[2] - 0.01],
        [arm.hand[0] - side * 0.098, arm.hand[1] - 0.038, arm.hand[2] + 0.05],
        0.019,
        skin,
        1.04
      );
      group.add(thumb);
    }

    // legs: knees apart, feet planted on the floor
    for (const side of [-1, 1]) {
      const x = side * 0.35;
      const thigh = capsuleBetween([side * 0.19, 0.76, -0.04], [x, 0.62, 0.58], 0.148, suit, 1.055);
      group.add(thigh);

      const knee = mesh(new THREE.SphereGeometry(0.152, 14, 12), suit, x, 0.62, 0.58);
      addHullOutline(knee, 1.055);
      group.add(knee);

      const shin = capsuleBetween([x, 0.58, 0.58], [x, 0.14, 0.64], 0.128, suit, 1.055);
      group.add(shin);

      const crease = mesh(new THREE.BoxGeometry(0.016, 0.42, 0.012), creaseMat, x, 0.4, 0.752);
      group.add(crease);

      const legCuff = mesh(new THREE.CylinderGeometry(0.124, 0.128, 0.09, 12), suitDark, x, 0.165, 0.64);
      addHullOutline(legCuff, 1.05);
      group.add(legCuff);

      const shoeMesh = mesh(new THREE.CapsuleGeometry(0.09, 0.24, 5, 10), shoe, x, 0.09, 0.78);
      shoeMesh.rotation.x = Math.PI / 2;
      shoeMesh.castShadow = true;
      addHullOutline(shoeMesh, 1.07);
      group.add(shoeMesh);

      const sole = mesh(new THREE.BoxGeometry(0.2, 0.035, 0.42), soleMat, x, 0.03, 0.77);
      group.add(sole);
    }

    lawyer = group;
    return group;
  }

  /* ---------- Scene ---------- */
  function buildScene() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf2eee6);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x9a8a78, 1.15));
    scene.add(new THREE.AmbientLight(0xfff8ee, 0.42));

    const key = new THREE.DirectionalLight(0xfff4e4, 2.0);
    key.position.set(-3.6, 7.5, 6.2);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.left = -6.5;
    key.shadow.camera.right = 6.5;
    key.shadow.camera.top = 6.5;
    key.shadow.camera.bottom = -4.5;
    key.shadow.camera.near = 0.5;
    key.shadow.camera.far = 26;
    key.shadow.bias = -0.0006;
    key.shadow.normalBias = 0.03;
    key.target.position.set(0, 0.9, -0.6);
    scene.add(key);
    scene.add(key.target);

    const fill = new THREE.DirectionalLight(0xdde8ff, 0.5);
    fill.position.set(5, 4, 4.5);
    scene.add(fill);

    // floor
    const floorMat = new THREE.MeshToonMaterial({ map: woodFloorTexture(), gradientMap });
    const floor = mesh(new THREE.BoxGeometry(11, 0.12, 11), floorMat, 0, -0.06, 1.2);
    floor.receiveShadow = true;
    scene.add(floor);

    // plain bright wall like the reference
    const wallMat = toon(0xf4f1ea);
    const backWall = mesh(new THREE.BoxGeometry(11.4, 4.8, 0.22), wallMat, 0, 2.4, -3.55);
    backWall.receiveShadow = true;
    scene.add(backWall);

    for (const side of [-1, 1]) {
      const sideWall = mesh(new THREE.BoxGeometry(0.22, 4.8, 11), toon(0xefebe2), side * 5.55, 2.4, 1.2);
      sideWall.receiveShadow = true;
      scene.add(sideWall);
    }
    const ceiling = mesh(new THREE.BoxGeometry(11.4, 0.15, 11), toon(0xf8f6f1), 0, 4.82, 1.2);
    scene.add(ceiling);

    const baseboard = mesh(new THREE.BoxGeometry(11.3, 0.2, 0.12), toon(0xd9d4ca), 0, 0.1, -3.42);
    addEdges(baseboard);
    scene.add(baseboard);

    scene.add(createSofa());
    scene.add(createLawyer());
    scene.add(createTable());

    camera = new THREE.PerspectiveCamera(44, 1, 0.1, 60);
    camera.position.set(cutsceneCam.x, cutsceneCam.y, cutsceneCam.z);
    camera.lookAt(cutsceneLook);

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
    camZOffset = Math.max(0, 1.15 - aspect) * 6.5;
    camera.updateProjectionMatrix();
  }

  function renderFrame(time) {
    if (!active) return;
    const t = (time - startTime) * 0.001;
    const dt = Math.min(0.05, (time - (renderFrame.last || time)) * 0.001);
    renderFrame.last = time;

    const useDialogue = mode === 'dialogue';
    const cam = useDialogue ? dialogueCam : cutsceneCam;
    const desiredX = cam.x + Math.sin(t * 0.32) * (useDialogue ? 0.025 : 0.045);
    const desiredY = cam.y + Math.sin(t * 0.46) * 0.016;
    const desiredZ = cam.z + camZOffset;
    const k = 1 - Math.exp(-dt * (useDialogue ? 2.4 : 1.6));
    camera.position.x += (desiredX - camera.position.x) * k;
    camera.position.y += (desiredY - camera.position.y) * k;
    camera.position.z += (desiredZ - camera.position.z) * k;

    tmpLook.copy(useDialogue ? dialogueLook : cutsceneLook);
    currentLook.lerp(tmpLook, k);
    camera.lookAt(currentLook);

    if (lawyer) {
      lawyer.position.y = Math.sin(t * 1.15) * 0.004;
    }
    if (lawyerHead) {
      lawyerHead.rotation.x = -0.2 + Math.sin(t * 0.7) * 0.016;
      lawyerHead.rotation.y = Math.sin(t * 0.45) * 0.03;
    }

    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(renderFrame);
  }

  function startRoomScene() {
    if (!initialized) {
      try {
        buildScene();
      } catch (error) {
        console.error('Không thể khởi tạo cảnh phòng khách 3D:', error);
        roomScreen.classList.add('is-fallback');
        return;
      }
      initialized = true;
      resizeHandler = () => resize();
      window.addEventListener('resize', resizeHandler);
    }
    mode = 'cutscene';
    active = true;
    startTime = performance.now();
    renderFrame.last = startTime;
    if (camera) {
      camera.position.set(cutsceneCam.x, cutsceneCam.y, cutsceneCam.z + camZOffset);
      currentLook.copy(cutsceneLook);
      camera.lookAt(currentLook);
    }
    window.cancelAnimationFrame(rafId);
    rafId = window.requestAnimationFrame(renderFrame);
  }

  function setRoomDialogueMode(on) {
    mode = on ? 'dialogue' : 'cutscene';
  }

  function stopRoomScene() {
    active = false;
    window.cancelAnimationFrame(rafId);
  }

  window.startRoomScene = startRoomScene;
  window.setRoomDialogueMode = setRoomDialogueMode;
  window.stopRoomScene = stopRoomScene;
})();
