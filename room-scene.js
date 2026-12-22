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

  const cutsceneCam = { x: 0, y: 1.9, z: 3.95 };
  const dialogueCam = { x: 0.05, y: 1.5, z: 3.1 };
  const cutsceneLook = new THREE.Vector3(0.03, 0.93, 0.22);
  const dialogueLook = new THREE.Vector3(0.03, 1.02, -1.5);
  const currentLook = new THREE.Vector3().copy(cutsceneLook);
  const tmpLook = new THREE.Vector3();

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

  const edgeMaterial = new THREE.LineBasicMaterial({ color: 0x2b2320, transparent: true, opacity: 0.62 });
  function addEdges(mesh, threshold = 28) {
    const lines = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, threshold), edgeMaterial);
    mesh.add(lines);
    return mesh;
  }

  function addHullOutline(mesh, scale = 1.05) {
    const hull = new THREE.Mesh(
      mesh.geometry,
      new THREE.MeshBasicMaterial({ color: 0x1c1819, side: THREE.BackSide })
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
      ctx.fillStyle = '#a9764c';
      ctx.fillRect(0, 0, w, h);
      const rows = 8;
      const rowH = h / rows;
      for (let r = 0; r < rows; r++) {
        const y = r * rowH;
        const shade = r % 2 === 0 ? 'rgba(255,220,170,.07)' : 'rgba(70,40,20,.08)';
        ctx.fillStyle = shade;
        ctx.fillRect(0, y, w, rowH);
        ctx.fillStyle = 'rgba(58,34,18,.42)';
        ctx.fillRect(0, y, w, 3);
        const offset = (r % 3) * 140;
        for (let x = offset; x < w; x += 220) {
          ctx.fillStyle = 'rgba(58,34,18,.35)';
          ctx.fillRect(x, y, 3, rowH);
        }
        ctx.strokeStyle = 'rgba(90,55,28,.22)';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 6; i++) {
          const gy = y + 12 + (i * rowH) / 7;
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

  function rugTexture() {
    return canvasTexture(512, 384, (ctx, w, h) => {
      ctx.fillStyle = '#8e4a3c';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#d9a25e';
      ctx.lineWidth = 12;
      ctx.strokeRect(22, 22, w - 44, h - 44);
      ctx.strokeStyle = 'rgba(244,214,160,.55)';
      ctx.lineWidth = 4;
      ctx.strokeRect(42, 42, w - 84, h - 84);
      ctx.fillStyle = 'rgba(60,30,24,.28)';
      for (let x = 70; x < w - 60; x += 62) {
        for (let y = 74; y < h - 60; y += 58) {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(Math.PI / 4);
          ctx.fillRect(-13, -13, 26, 26);
          ctx.restore();
        }
      }
      ctx.fillStyle = '#d9a25e';
      for (let x = 78; x < w - 60; x += 62) {
        for (let y = 82; y < h - 60; y += 58) {
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    });
  }

  function windowSkyTexture() {
    return canvasTexture(256, 320, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#7cc4ea');
      g.addColorStop(0.55, '#c8e8f2');
      g.addColorStop(0.76, '#ffe6bf');
      g.addColorStop(1, '#f3c79a');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      const puffs = [[70, 90, 28], [100, 78, 36], [136, 92, 26], [182, 110, 30], [212, 100, 22]];
      for (const [x, y, r] of puffs) {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#7ba58a';
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, 244);
      ctx.lineTo(62, 212);
      ctx.lineTo(118, 238);
      ctx.lineTo(176, 204);
      ctx.lineTo(256, 242);
      ctx.lineTo(256, h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#5e8a70';
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, 272);
      ctx.lineTo(84, 248);
      ctx.lineTo(158, 274);
      ctx.lineTo(256, 252);
      ctx.lineTo(256, h);
      ctx.closePath();
      ctx.fill();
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

  function paintingTexture(kind) {
    return canvasTexture(256, 180, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      if (kind === 0) {
        g.addColorStop(0, '#f3d6a8');
        g.addColorStop(0.6, '#d88d63');
        g.addColorStop(1, '#7d4a3d');
      } else {
        g.addColorStop(0, '#a7d4d9');
        g.addColorStop(0.55, '#5c9b9a');
        g.addColorStop(1, '#2f5a5c');
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = kind === 0 ? '#6b3a2e' : '#274847';
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, 118);
      ctx.lineTo(64, 76);
      ctx.lineTo(122, 112);
      ctx.lineTo(182, 68);
      ctx.lineTo(w, 116);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255,248,228,.82)';
      ctx.beginPath();
      ctx.arc(kind === 0 ? 186 : 72, 46, 20, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  /* ---------- Furniture ---------- */
  function createSofa() {
    const group = new THREE.Group();
    group.position.set(0, 0, -2.55);
    const bodyMat = toon(0x5f8b82);
    const cushionMat = toon(0x6f9c92);
    const darkMat = toon(0x4d766e);
    const legMat = toon(0x3d2a1e);

    const base = mesh(new THREE.BoxGeometry(3.25, 0.38, 1.2), darkMat, 0, 0.35, 0.05);
    base.castShadow = true;
    base.receiveShadow = true;
    addEdges(base);
    group.add(base);

    const back = mesh(new THREE.BoxGeometry(3.25, 1.18, 0.28), bodyMat, 0, 1.02, -0.48);
    back.castShadow = true;
    back.receiveShadow = true;
    addEdges(back);
    group.add(back);

    for (const cx of [-1.03, 0, 1.03]) {
      const seat = mesh(new THREE.BoxGeometry(0.97, 0.2, 0.96), cushionMat, cx, 0.62, 0.08);
      seat.castShadow = true;
      seat.receiveShadow = true;
      addEdges(seat);
      group.add(seat);
      const backCushion = mesh(new THREE.BoxGeometry(0.94, 0.72, 0.16), cushionMat, cx, 1.15, -0.31);
      backCushion.castShadow = true;
      addEdges(backCushion);
      group.add(backCushion);
    }

    for (const side of [-1, 1]) {
      const arm = mesh(new THREE.BoxGeometry(0.26, 0.76, 1.2), bodyMat, side * 1.62, 0.67, 0.05);
      arm.castShadow = true;
      addEdges(arm);
      group.add(arm);
      const roll = mesh(new THREE.CylinderGeometry(0.15, 0.15, 1.22, 12), darkMat, side * 1.62, 1.06, 0.05);
      roll.rotation.x = Math.PI / 2;
      roll.castShadow = true;
      addEdges(roll, 40);
      group.add(roll);
      for (const lz of [-0.36, 0.44]) {
        const leg = mesh(new THREE.BoxGeometry(0.12, 0.16, 0.12), legMat, side * 1.44, 0.08, lz);
        group.add(leg);
      }
    }

    // warm throw pillow
    const pillow = mesh(new THREE.BoxGeometry(0.5, 0.42, 0.16), toon(0xd79a56), -1.12, 1.02, -0.16);
    pillow.rotation.z = 0.22;
    pillow.rotation.x = -0.18;
    pillow.castShadow = true;
    addEdges(pillow);
    group.add(pillow);

    return group;
  }

  function createTable() {
    const group = new THREE.Group();
    group.position.set(0, 0, 1.15);
    const topMat = toon(0x8b5736);
    const legMat = toon(0x6d4128);

    const top = mesh(new THREE.BoxGeometry(2.35, 0.09, 1.12), topMat, 0, 0.5, 0);
    top.castShadow = true;
    top.receiveShadow = true;
    addEdges(top);
    group.add(top);

    const apron = mesh(new THREE.BoxGeometry(2.08, 0.1, 0.88), legMat, 0, 0.42, 0);
    addEdges(apron);
    group.add(apron);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const leg = mesh(new THREE.BoxGeometry(0.09, 0.46, 0.09), legMat, sx * 1.05, 0.23, sz * 0.45);
        leg.castShadow = true;
        addEdges(leg);
        group.add(leg);
      }
    }

    const shelf = mesh(new THREE.BoxGeometry(1.98, 0.05, 0.8), legMat, 0, 0.16, 0);
    shelf.castShadow = true;
    addEdges(shelf);
    group.add(shelf);

    // will paper — only the title "Di chúc"
    const paperShadow = mesh(
      new THREE.PlaneGeometry(0.74, 0.98),
      new THREE.MeshBasicMaterial({ color: 0x1e140d, transparent: true, opacity: 0.3, depthWrite: false }),
      0.045,
      0.547,
      0.115
    );
    paperShadow.rotation.x = -Math.PI / 2;
    paperShadow.rotation.z = -0.06;
    group.add(paperShadow);

    const paperGroup = new THREE.Group();
    paperGroup.position.set(0.03, 0.553, 0.1);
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
    pen.position.set(0.58, 0.565, 0.3);
    pen.rotation.y = 0.55;
    const penBody = mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.36, 8), toon(0x24365e), 0, 0, 0);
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

    // tea cup + saucer
    const cupGroup = new THREE.Group();
    cupGroup.position.set(-0.72, 0.55, 0.2);
    const saucer = mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.02, 16), toon(0xe9dfcc), 0, 0.01, 0);
    addEdges(saucer, 45);
    cupGroup.add(saucer);
    const cup = mesh(new THREE.CylinderGeometry(0.08, 0.062, 0.1, 14), toon(0xf2ead9), 0, 0.07, 0);
    cup.castShadow = true;
    addEdges(cup, 45);
    cupGroup.add(cup);
    const tea = mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.012, 14), toon(0x6b3e22), 0, 0.121, 0);
    cupGroup.add(tea);
    const handle = mesh(new THREE.TorusGeometry(0.045, 0.012, 6, 14), toon(0xf2ead9), 0.085, 0.072, 0);
    cupGroup.add(handle);
    group.add(cupGroup);

    return group;
  }

  function createLawyer() {
    const group = new THREE.Group();
    group.position.set(0, 0, -2.42);

    const suit = toon(0x232329);
    const suitDark = toon(0x17171c);
    const creaseMat = toon(0x35353e);
    const shirt = toon(0xf5f1e7);
    const tie = toon(0x111116);
    const skin = toon(0xe2ac78);
    const skinShade = toon(0xc58f5d);
    const hair = toon(0x2e231c);
    const hairHi = toon(0x3c2e24);
    const shoe = toon(0x1d1613);
    const soleMat = toon(0x0f0c0a);
    const ink = new THREE.MeshBasicMaterial({ color: 0x14141a });
    const eyeWhite = new THREE.MeshBasicMaterial({ color: 0xfaf5ea });

    // seated hips
    const hips = mesh(new THREE.BoxGeometry(0.58, 0.28, 0.44), suitDark, 0, 0.76, -0.02);
    hips.castShadow = true;
    addHullOutline(hips, 1.04);
    group.add(hips);

    // broad-shouldered torso — black suit
    const torso = mesh(new THREE.BoxGeometry(0.8, 0.76, 0.4), suit, 0, 1.2, 0);
    torso.castShadow = true;
    addHullOutline(torso, 1.04);
    group.add(torso);

    for (const side of [-1, 1]) {
      const shoulder = mesh(new THREE.SphereGeometry(0.17, 14, 12), suit, side * 0.42, 1.44, 0);
      shoulder.scale.set(1.08, 0.84, 0.98);
      shoulder.castShadow = true;
      addHullOutline(shoulder, 1.05);
      group.add(shoulder);
    }

    // white shirt, collar and black tie
    const shirtFront = mesh(new THREE.BoxGeometry(0.27, 0.48, 0.025), shirt, 0, 1.32, 0.206);
    group.add(shirtFront);
    for (const side of [-1, 1]) {
      const collar = mesh(new THREE.BoxGeometry(0.115, 0.15, 0.022), shirt, side * 0.072, 1.52, 0.214);
      collar.rotation.z = side * -0.52;
      group.add(collar);
      const lapel = mesh(new THREE.BoxGeometry(0.125, 0.48, 0.03), suitDark, side * 0.17, 1.31, 0.214);
      lapel.rotation.z = side * 0.2;
      group.add(lapel);
    }
    const tieKnot = mesh(new THREE.BoxGeometry(0.08, 0.075, 0.032), tie, 0, 1.49, 0.229);
    group.add(tieKnot);
    const tieMesh = mesh(new THREE.BoxGeometry(0.06, 0.4, 0.024), tie, 0, 1.275, 0.226);
    group.add(tieMesh);
    const pocketWelt = mesh(new THREE.BoxGeometry(0.15, 0.016, 0.012), suitDark, 0.22, 1.35, 0.208);
    group.add(pocketWelt);

    // arms + white cuffs + hands resting on knees
    for (const side of [-1, 1]) {
      const upper = mesh(new THREE.CapsuleGeometry(0.118, 0.36, 5, 10), suit, side * 0.47, 1.2, 0.04);
      upper.rotation.z = side * 0.16;
      upper.castShadow = true;
      addHullOutline(upper, 1.06);
      group.add(upper);

      const forearm = mesh(new THREE.CapsuleGeometry(0.103, 0.34, 5, 10), suit, side * 0.34, 0.93, 0.3);
      forearm.rotation.x = Math.PI / 2 - 0.12;
      forearm.castShadow = true;
      addHullOutline(forearm, 1.06);
      group.add(forearm);

      const cuff = mesh(new THREE.CylinderGeometry(0.098, 0.098, 0.07, 10), shirt, side * 0.31, 0.905, 0.47);
      cuff.rotation.x = Math.PI / 2 - 0.12;
      group.add(cuff);

      const hand = mesh(new THREE.SphereGeometry(0.1, 12, 10), skin, side * 0.29, 0.9, 0.55);
      hand.scale.set(1, 0.82, 1.16);
      addHullOutline(hand, 1.07);
      group.add(hand);
      for (let f = -1; f <= 1; f++) {
        const finger = mesh(new THREE.CapsuleGeometry(0.024, 0.1, 4, 8), skin, side * 0.29 + f * 0.052, 0.878, 0.64);
        finger.rotation.x = Math.PI / 2 - 0.32;
        group.add(finger);
      }
    }

    // trouser legs — prominent in the cutscene
    for (const side of [-1, 1]) {
      const x = side * 0.21;
      const thigh = mesh(new THREE.CapsuleGeometry(0.15, 0.5, 6, 12), suit, x, 0.74, 0.34);
      thigh.rotation.x = Math.PI / 2;
      thigh.castShadow = true;
      addHullOutline(thigh, 1.06);
      group.add(thigh);

      const knee = mesh(new THREE.SphereGeometry(0.152, 14, 12), suit, x, 0.74, 0.71);
      knee.castShadow = true;
      addHullOutline(knee, 1.06);
      group.add(knee);

      const shin = mesh(new THREE.CylinderGeometry(0.135, 0.115, 0.56, 12), suit, x, 0.45, 0.71);
      shin.castShadow = true;
      addHullOutline(shin, 1.05);
      group.add(shin);

      const cuffLeg = mesh(new THREE.CylinderGeometry(0.128, 0.128, 0.09, 12), suitDark, x, 0.2, 0.71);
      addHullOutline(cuffLeg, 1.05);
      group.add(cuffLeg);

      const crease = mesh(new THREE.BoxGeometry(0.016, 0.42, 0.012), creaseMat, x, 0.46, 0.843);
      group.add(crease);

      const sock = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 10), toon(0xe8e2d6), x, 0.17, 0.72);
      group.add(sock);

      const shoeMesh = mesh(new THREE.CapsuleGeometry(0.09, 0.24, 5, 10), shoe, x, 0.1, 0.86);
      shoeMesh.rotation.x = Math.PI / 2;
      shoeMesh.castShadow = true;
      addHullOutline(shoeMesh, 1.07);
      group.add(shoeMesh);

      const sole = mesh(new THREE.BoxGeometry(0.2, 0.035, 0.42), soleMat, x, 0.035, 0.85);
      group.add(sole);
    }

    // neck + head
    const neck = mesh(new THREE.CylinderGeometry(0.1, 0.115, 0.17, 10), skin, 0, 1.62, 0.02);
    group.add(neck);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.8, 0.03);
    group.add(headGroup);
    lawyerHead = headGroup;

    const head = mesh(new THREE.SphereGeometry(0.21, 18, 14), skin, 0, 0, 0);
    head.scale.set(0.97, 1.06, 0.96);
    head.castShadow = true;
    addHullOutline(head, 1.05);
    headGroup.add(head);

    const jaw = mesh(new THREE.SphereGeometry(0.17, 16, 12), skin, 0, -0.105, 0.02);
    jaw.scale.set(1.08, 0.92, 0.98);
    addHullOutline(jaw, 1.04);
    headGroup.add(jaw);

    // short dark-brown hair, swept back
    const hairCap = mesh(new THREE.SphereGeometry(0.224, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), hair, 0, 0.04, -0.02);
    addHullOutline(hairCap, 1.04);
    headGroup.add(hairCap);

    const backHair = mesh(new THREE.SphereGeometry(0.2, 14, 10), hair, 0, 0.01, -0.085);
    backHair.scale.set(1.02, 0.95, 0.72);
    headGroup.add(backHair);

    const topHair = mesh(new THREE.SphereGeometry(0.228, 18, 12), hair, 0, 0.1, -0.01);
    topHair.scale.set(0.99, 0.66, 1.0);
    addHullOutline(topHair, 1.04);
    headGroup.add(topHair);
    const fringe = mesh(new THREE.BoxGeometry(0.31, 0.075, 0.13), hairHi, 0.025, 0.155, 0.108);
    fringe.rotation.x = -0.26;
    fringe.rotation.z = -0.1;
    addHullOutline(fringe, 1.05);
    headGroup.add(fringe);
    const fringeLock = mesh(new THREE.BoxGeometry(0.14, 0.06, 0.11), hair, 0.115, 0.14, 0.12);
    fringeLock.rotation.x = -0.3;
    fringeLock.rotation.z = 0.22;
    headGroup.add(fringeLock);
    const sidePart = mesh(new THREE.BoxGeometry(0.075, 0.14, 0.15), hair, -0.155, 0.115, 0.02);
    sidePart.rotation.z = 0.26;
    headGroup.add(sidePart);

    for (const side of [-1, 1]) {
      const sideburn = mesh(new THREE.BoxGeometry(0.036, 0.14, 0.06), hair, side * 0.195, 0.005, 0.025);
      headGroup.add(sideburn);
      const ear = mesh(new THREE.SphereGeometry(0.047, 10, 8), skinShade, side * 0.205, -0.005, 0.005);
      ear.scale.set(0.58, 1, 0.8);
      headGroup.add(ear);

      // stern, narrow eyes
      const sclera = mesh(new THREE.SphereGeometry(0.04, 10, 8), eyeWhite, side * 0.086, 0.005, 0.186);
      sclera.scale.set(1, 0.6, 0.42);
      headGroup.add(sclera);
      const eye = mesh(new THREE.SphereGeometry(0.017, 8, 8), ink, side * 0.082, 0.005, 0.201);
      eye.scale.set(1, 1.05, 0.5);
      headGroup.add(eye);
      const lid = mesh(new THREE.BoxGeometry(0.08, 0.009, 0.012), ink, side * 0.085, 0.034, 0.2);
      lid.rotation.z = side * 0.14;
      headGroup.add(lid);
      const brow = mesh(new THREE.BoxGeometry(0.1, 0.021, 0.018), hair, side * 0.09, 0.083, 0.197);
      brow.rotation.z = side * 0.16;
      headGroup.add(brow);
    }

    const nose = mesh(new THREE.BoxGeometry(0.034, 0.095, 0.05), skinShade, 0, -0.012, 0.202);
    nose.rotation.x = 0.12;
    headGroup.add(nose);
    const noseTip = mesh(new THREE.SphereGeometry(0.03, 8, 8), skinShade, 0, -0.052, 0.216);
    noseTip.scale.set(1, 0.8, 0.8);
    headGroup.add(noseTip);

    const mouth = mesh(new THREE.BoxGeometry(0.095, 0.014, 0.012), toon(0x8a5849), 0, -0.108, 0.2);
    headGroup.add(mouth);
    for (const side of [-1, 1]) {
      const corner = mesh(new THREE.BoxGeometry(0.024, 0.011, 0.012), toon(0x8a5849), side * 0.056, -0.111, 0.199);
      corner.rotation.z = side * 0.25;
      headGroup.add(corner);
    }

    lawyer = group;
    return group;
  }

  function createBriefcase() {
    const group = new THREE.Group();
    group.position.set(1.05, 0.79, -2.44);
    group.rotation.y = 0.24;
    const leather = toon(0x7a4a2b);
    const body = mesh(new THREE.BoxGeometry(0.56, 0.13, 0.42), leather, 0, 0, 0);
    body.castShadow = true;
    addEdges(body);
    group.add(body);
    const handle = mesh(new THREE.TorusGeometry(0.07, 0.016, 6, 12, Math.PI), toon(0x4a2c18), 0, 0.075, 0);
    handle.rotation.x = 0;
    group.add(handle);
    for (const sx of [-0.18, 0.18]) {
      const clasp = mesh(new THREE.BoxGeometry(0.05, 0.03, 0.02), toon(0xd8b25a), sx, 0.04, 0.212);
      group.add(clasp);
    }
    return group;
  }

  function createLamp() {
    const group = new THREE.Group();
    group.position.set(2.72, 0, -2.62);
    const metal = toon(0x3a3a3f);
    const base = mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.06, 16), metal, 0, 0.03, 0);
    addEdges(base, 40);
    group.add(base);
    const pole = mesh(new THREE.CylinderGeometry(0.028, 0.034, 1.6, 8), metal, 0, 0.85, 0);
    addEdges(pole, 40);
    group.add(pole);
    const shadeMat = new THREE.MeshToonMaterial({
      color: 0xf4d6a0,
      emissive: 0xffb65e,
      emissiveIntensity: 0.55,
      gradientMap,
      side: THREE.DoubleSide
    });
    const shade = mesh(new THREE.CylinderGeometry(0.24, 0.38, 0.42, 16, 1, true), shadeMat, 0, 1.82, 0);
    shade.castShadow = true;
    group.add(shade);
    const bulb = mesh(new THREE.SphereGeometry(0.08, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff1c8 }), 0, 1.76, 0);
    group.add(bulb);
    return group;
  }

  function createPlant() {
    const group = new THREE.Group();
    group.position.set(-2.82, 0, -2.45);
    const pot = mesh(new THREE.CylinderGeometry(0.22, 0.17, 0.38, 12), toon(0xb96c4c), 0, 0.19, 0);
    pot.castShadow = true;
    addEdges(pot, 40);
    group.add(pot);
    const rim = mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.07, 12), toon(0xa45c3e), 0, 0.39, 0);
    addEdges(rim, 40);
    group.add(rim);
    const leafMat = toon(0x4f8b57);
    const leafGeo = new THREE.IcosahedronGeometry(0.26, 1);
    const clusters = [[0, 0.72, 0], [-0.2, 0.64, 0.05], [0.22, 0.66, -0.04], [0.05, 0.98, 0.02], [-0.14, 0.9, -0.1], [0.18, 0.92, 0.08]];
    clusters.forEach(([dx, y, dz], i) => {
      const leaf = mesh(leafGeo, leafMat, dx, y, dz);
      leaf.scale.setScalar(i === 0 ? 1.05 : 0.8);
      leaf.castShadow = true;
      group.add(leaf);
    });
    return group;
  }

  function createWindow(x) {
    const group = new THREE.Group();
    group.position.set(x, 2.35, -3.58);
    const wood = toon(0x6d4a32);
    const frame = mesh(new THREE.BoxGeometry(1.44, 1.86, 0.1), wood, 0, 0, 0);
    addEdges(frame);
    group.add(frame);
    const glass = mesh(
      new THREE.PlaneGeometry(1.2, 1.62),
      new THREE.MeshBasicMaterial({ map: windowSkyTexture() }),
      0,
      0,
      0.061
    );
    group.add(glass);
    const vBar = mesh(new THREE.BoxGeometry(0.055, 1.62, 0.045), wood, 0, 0, 0.075);
    group.add(vBar);
    const hBar = mesh(new THREE.BoxGeometry(1.2, 0.055, 0.045), wood, 0, 0, 0.075);
    group.add(hBar);
    const sill = mesh(new THREE.BoxGeometry(1.62, 0.09, 0.24), toon(0x8a6144), 0, -0.98, 0.09);
    sill.castShadow = true;
    addEdges(sill);
    group.add(sill);
    const curtainMat = toon(0xd8b98f);
    for (const side of [-1, 1]) {
      const curtain = mesh(new THREE.CylinderGeometry(0.1, 0.15, 2.05, 10), curtainMat, side * 0.82, -0.02, 0.13);
      curtain.castShadow = true;
      addEdges(curtain, 40);
      group.add(curtain);
      const rod = mesh(new THREE.BoxGeometry(0.07, 0.07, 0.07), toon(0x4a3322), side * 0.82, 1.03, 0.13);
      group.add(rod);
    }
    const rod = mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.9, 8), toon(0x4a3322), 0, 1.03, 0.13);
    rod.rotation.z = Math.PI / 2;
    group.add(rod);
    return group;
  }

  function createFrames() {
    const group = new THREE.Group();
    const defs = [[-0.78, 0, 1.0, 0.72], [0.78, 1, 1.0, 0.72]];
    defs.forEach(([x, kind, w, h]) => {
      const frame = mesh(new THREE.BoxGeometry(w + 0.12, h + 0.12, 0.08), toon(0x5b3e2a), x, 2.85, -3.56);
      addEdges(frame);
      group.add(frame);
      const art = mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: paintingTexture(kind) }), x, 2.85, -3.515);
      group.add(art);
    });
    return group;
  }

  /* ---------- Scene ---------- */
  function buildScene() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x2a1c15);

    scene.add(new THREE.HemisphereLight(0xfff2df, 0x6b5849, 1.05));
    scene.add(new THREE.AmbientLight(0xfff0e0, 0.34));

    const sun = new THREE.DirectionalLight(0xfff0d2, 1.45);
    sun.position.set(-4.5, 8, 4.5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -6.5;
    sun.shadow.camera.right = 6.5;
    sun.shadow.camera.top = 6.5;
    sun.shadow.camera.bottom = -5;
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 28;
    sun.shadow.bias = -0.0007;
    sun.shadow.normalBias = 0.03;
    sun.target.position.set(0, 0.8, -0.6);
    scene.add(sun);
    scene.add(sun.target);

    const fill = new THREE.DirectionalLight(0xd9e9ff, 0.55);
    fill.position.set(5, 5, 7);
    scene.add(fill);

    const lampLight = new THREE.PointLight(0xffc481, 7, 6, 2);
    lampLight.position.set(2.6, 1.75, -2.45);
    scene.add(lampLight);

    // floor
    const floorMat = new THREE.MeshToonMaterial({ map: woodFloorTexture(), gradientMap });
    const floor = mesh(new THREE.BoxGeometry(10.4, 0.12, 10.6), floorMat, 0, -0.06, 1.2);
    floor.receiveShadow = true;
    scene.add(floor);

    // rug
    const rug = mesh(new THREE.BoxGeometry(4.5, 0.025, 3.0), new THREE.MeshToonMaterial({ map: rugTexture(), gradientMap }), 0, 0.012, 0.55);
    rug.receiveShadow = true;
    scene.add(rug);

    // walls
    const wallMat = toon(0xe8d5b5);
    const backWall = mesh(new THREE.BoxGeometry(10.4, 4.3, 0.22), wallMat, 0, 2.15, -3.72);
    backWall.receiveShadow = true;
    scene.add(backWall);

    for (const side of [-1, 1]) {
      const sideWall = mesh(new THREE.BoxGeometry(0.22, 4.3, 10.6), toon(0xe1ccab), side * 5.15, 2.15, 1.2);
      sideWall.receiveShadow = true;
      scene.add(sideWall);
    }
    const ceiling = mesh(new THREE.BoxGeometry(10.4, 0.15, 10.6), toon(0xf1e3cb), 0, 4.32, 1.2);
    scene.add(ceiling);

    // wainscot + baseboard on back wall
    const wainscot = mesh(new THREE.BoxGeometry(10.2, 1.05, 0.07), toon(0xc09265), 0, 0.55, -3.58);
    wainscot.receiveShadow = true;
    addEdges(wainscot);
    scene.add(wainscot);
    for (let x = -4.4; x <= 4.4; x += 1.1) {
      const panel = mesh(new THREE.BoxGeometry(0.045, 0.92, 0.03), toon(0xa77a50), x, 0.55, -3.535);
      scene.add(panel);
    }
    const baseboard = mesh(new THREE.BoxGeometry(10.3, 0.18, 0.12), toon(0x7a5a3d), 0, 0.09, -3.55);
    addEdges(baseboard);
    scene.add(baseboard);
    const chairRail = mesh(new THREE.BoxGeometry(10.25, 0.09, 0.12), toon(0x8f6846), 0, 1.1, -3.55);
    addEdges(chairRail);
    scene.add(chairRail);

    // windows + paintings
    scene.add(createWindow(-3.05));
    scene.add(createWindow(3.05));
    scene.add(createFrames());

    // furniture + lawyer
    scene.add(createSofa());
    scene.add(createTable());
    scene.add(createLawyer());
    scene.add(createBriefcase());
    scene.add(createLamp());
    scene.add(createPlant());

    // subtle light shafts from the windows
    const shaftMat = new THREE.MeshBasicMaterial({
      color: 0xffe7b8,
      transparent: true,
      opacity: 0.075,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    for (const side of [-1, 1]) {
      const shaft = mesh(new THREE.PlaneGeometry(1.15, 3.6), shaftMat, side * 2.75, 2.25, -1.4);
      shaft.rotation.x = -0.42;
      shaft.rotation.z = side * 0.16;
      scene.add(shaft);
    }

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
    const desiredX = cam.x + Math.sin(t * 0.32) * (useDialogue ? 0.03 : 0.05);
    const desiredY = cam.y + Math.sin(t * 0.46) * 0.018;
    const desiredZ = cam.z + camZOffset;
    const k = 1 - Math.exp(-dt * (useDialogue ? 2.4 : 1.6));
    camera.position.x += (desiredX - camera.position.x) * k;
    camera.position.y += (desiredY - camera.position.y) * k;
    camera.position.z += (desiredZ - camera.position.z) * k;

    tmpLook.copy(useDialogue ? dialogueLook : cutsceneLook);
    currentLook.lerp(tmpLook, k);
    camera.lookAt(currentLook);

    if (lawyer) {
      lawyer.position.y = Math.sin(t * 1.15) * 0.006;
    }
    if (lawyerHead) {
      lawyerHead.rotation.x = Math.sin(t * 0.7) * 0.025;
      lawyerHead.rotation.y = Math.sin(t * 0.45) * 0.04;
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
