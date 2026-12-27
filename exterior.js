import * as THREE from './vendor/three.module.min.js';

/* Building shell, rooftop terrace (tầng thượng), courtyard gate and street.
   Exterior dressing only: no new route, prompts or timing are added here. */
export function buildExterior(ctx, lowerFloors) {
  const { scene, addBox, addCyl, addSphere, addPlane, addCollider, std, labelPlane } = ctx;
  const F1 = lowerFloors.floors[1];
  const F2 = lowerFloors.floors[2];
  const F3 = 0;
  const ROOF = 3.08;
  const roofTop = ROOF + 0.22;
  const H = roofTop - F1;

  const facade = std('#c9d1d0', 0.9);
  const facadeDark = std('#9ea9a8', 0.92);
  const concrete = std('#b9b8b0', 0.95);
  const pale = std('#ece9e0', 0.86);
  const trim = std('#f3f1ea', 0.62);
  const metal = std('#3a4448', 0.55, { metalness: 0.35 });
  const wood = std('#7d5a40', 0.86);
  const leaf = std('#4f7c58', 0.94);
  const leafLight = std('#6d9a6d', 0.94);
  const asphalt = std('#5b6469', 0.96);
  const cloth = [std('#eadfcb', 0.96), std('#88b4b0', 0.94), std('#efc3a2', 0.95), std('#cfd8e6', 0.95)];
  const warm = (c = 0xffd58a) => std('#ffe2a8', 0.3, { emissive: c, emissiveIntensity: 1.1 });
  const glassDark = std('#243744', 0.18, { roughness: 0.2, metalness: 0.25, emissive: 0x0a1620, emissiveIntensity: 0.3 });
  const glassLit = std('#ffd894', 0.3, { emissive: 0xffb65c, emissiveIntensity: 0.85 });

  const win = (x, y, z, w, h, normal, lit = false, boxFlowers = false) => {
    const ry = normal === '+z' ? 0 : normal === '-z' ? Math.PI : normal === '+x' ? Math.PI / 2 : -Math.PI / 2;
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    scene.add(g);
    addPlane(w, h, lit ? glassLit : glassDark, 0, 0, 0.012, { parent: g });
    addBox(w, 0.045, 0.03, trim, 0, 0, 0.03, { parent: g, cast: false });
    addBox(0.045, h, 0.03, trim, 0, 0, 0.03, { parent: g, cast: false });
    const t = 0.085;
    addBox(w + t * 2, t, 0.1, trim, 0, h / 2 + t / 2, 0.045, { parent: g, cast: false });
    addBox(w + t * 2, t, 0.1, trim, 0, -h / 2 - t / 2, 0.045, { parent: g, cast: false });
    addBox(t, h, 0.1, trim, -w / 2 - t / 2, 0, 0.045, { parent: g, cast: false });
    addBox(t, h, 0.1, trim, w / 2 + t / 2, 0, 0.045, { parent: g, cast: false });
    addBox(w + 0.3, 0.07, 0.22, concrete, 0, -h / 2 - t - 0.035, 0.1, { parent: g, cast: false });
    if (boxFlowers) {
      addBox(w * 0.82, 0.2, 0.24, wood, 0, -h / 2 - t - 0.18, 0.16, { parent: g, cast: false });
      for (const fx of [-0.3, 0, 0.3]) {
        addSphere(w * 0.14, fx === 0 ? leafLight : leaf, fx * w * 0.72, -h / 2 - t - 0.04, 0.17, { parent: g, sx: 1.1, sy: 0.8, sz: 0.85, ws: 8, hs: 6, cast: false });
      }
    }
  };

  /* ── building shell (exterior cladding on all four faces) ── */
  // South face: two ground-floor wings leave the entrance opening clear.
  addBox(9.2, 2.9, 0.08, facade, -5.6, F1 + 1.45, 5.76, { cast: false });
  addBox(9.2, 2.9, 0.08, facade, 5.6, F1 + 1.45, 5.76, { cast: false });
  addBox(20.4, roofTop - (F1 + 2.9), 0.08, facade, 0, (F1 + 2.9 + roofTop) / 2, 5.76, { cast: false });
  // North, west and east faces.
  addBox(20.4, H, 0.08, facade, 0, F1 + H / 2, -5.36, { cast: false });
  addBox(0.08, H, 11.2, facade, -10.16, F1 + H / 2, 0.2, { cast: false });
  addBox(0.08, H, 11.2, facade, 10.16, F1 + H / 2, 0.2, { cast: false });
  // Corner pilasters and slab bands.
  for (const sx of [-10.16, 10.16]) {
    for (const sz of [-5.36, 5.76]) {
      addBox(0.3, H + 0.1, 0.3, facadeDark, sx, F1 + H / 2, sz, { cast: false });
    }
  }
  for (const y of [F2 - 0.16, F3 - 0.16, roofTop - 0.1]) {
    const out = y > 3 ? 0.36 : 0.22;
    addBox(20.62, 0.16, out, concrete, 0, y, 5.78, { cast: false });
    addBox(20.62, 0.16, out, concrete, 0, y, -5.38, { cast: false });
    addBox(out, 0.16, 11.42, concrete, -10.18, y, 0.2, { cast: false });
    addBox(out, 0.16, 11.42, concrete, 10.18, y, 0.2, { cast: false });
  }
  // Roofline cornice (drip edge under the roof deck).
  addBox(20.9, 0.2, 11.8, concrete, 0, ROOF + 0.1, 0.2, { cast: false });

  /* ── facade windows ──────────────────────────────────── */
  const frontGroundX = [-7.6, -4.55, 4.55, 7.6];
  frontGroundX.forEach((x, i) => win(x, F1 + 1.74, 5.805, 1.5, 1.3, '+z', i === 1, i === 0 || i === 3));
  const upperX = [-7.45, -4.45, -1.5, 1.5, 4.45, 7.45];
  upperX.forEach((x, i) => {
    win(x, F2 + 1.74, 5.805, 1.4, 1.34, '+z', i === 2, i === 0 || i === 4);
    win(x, F3 + 1.74, 5.805, 1.4, 1.34, '+z', (i + 1) % 3 === 0, i === 5);
  });
  // Side and back elevations.
  for (const y of [F1 + 1.74, F2 + 1.74, F3 + 1.74]) {
    for (const z of [-2.4, 0.2, 2.8]) {
      win(-10.205, y, z, 1.3, 1.28, '-x', (z > 0 && y > F2), z === 0.2);
      win(10.205, y, z, 1.3, 1.28, '+x', (z < 0 && y > F3), false);
    }
  }
  for (const x of [-6.3, -1.2, 3.9, 8.2]) {
    for (const y of [F1 + 1.74, F2 + 1.74, F3 + 1.74]) {
      win(x, y, -5.405, 1.35, 1.3, '-z', x === 3.9 && y > F2, false);
    }
  }
  // Rainwater downpipes and a few AC condensers on the front wall.
  for (const x of [-9.95, 9.95]) {
    addCyl(0.055, 0.055, H - 0.2, metal, x, F1 + (H - 0.2) / 2, 5.86, { seg: 8, cast: false });
  }
  for (const [x, y] of [[-5.75, F2 - 0.75], [2.75, F3 - 0.75], [5.75, F1 + 0.42]]) {
    addBox(0.86, 0.56, 0.3, std('#d9d9d2', 0.7), x, y, 5.95, { cast: false });
    addBox(0.68, 0.3, 0.02, metal, x, y, 6.11, { cast: false });
    addBox(0.9, 0.05, 0.34, metal, x, y - 0.32, 5.95, { cast: false });
  }

  /* ── rooftop terrace (tầng thượng) ───────────────────── */
  addBox(20.76, 0.22, 11.6, concrete, 0, ROOF + 0.11, 0.2, { cast: false, receive: true });
  // Slab tile strips break up the flat deck.
  for (const z of [-4.2, -2.0, 0.2, 2.4, 4.6]) addBox(20.2, 0.012, 0.05, facadeDark, 0, roofTop + 0.006, z, { cast: false });
  // Parapet walls with pale coping.
  addBox(20.76, 0.95, 0.22, facade, 0, roofTop + 0.475, -5.5, { cast: false });
  addBox(20.76, 0.95, 0.22, facade, 0, roofTop + 0.475, 5.9, { cast: false });
  addBox(0.22, 0.95, 11.18, facade, -10.27, roofTop + 0.475, 0.2, { cast: false });
  addBox(0.22, 0.95, 11.18, facade, 10.27, roofTop + 0.475, 0.2, { cast: false });
  addBox(20.9, 0.09, 0.34, pale, 0, roofTop + 0.995, -5.5, { cast: false });
  addBox(20.9, 0.09, 0.34, pale, 0, roofTop + 0.995, 5.9, { cast: false });
  addBox(0.34, 0.09, 11.3, pale, -10.27, roofTop + 0.995, 0.2, { cast: false });
  addBox(0.34, 0.09, 11.3, pale, 10.27, roofTop + 0.995, 0.2, { cast: false });
  // Stair bulkhead at the east end with the roof door.
  addBox(2.15, 2.25, 2.6, concrete, 9.0, roofTop + 1.125, 4.15, { cast: false });
  addBox(2.4, 0.14, 2.85, facadeDark, 9.0, roofTop + 2.32, 4.15, { cast: false });
  addBox(0.08, 2.0, 0.96, std('#4f7d79', 0.62), 7.9, roofTop + 1.0, 4.15, { cast: false });
  addCyl(0.045, 0.045, 0.08, metal, 7.84, roofTop + 1.02, 4.5, { rx: Math.PI / 2, cast: false });
  addBox(1.7, 0.12, 0.5, concrete, 7.65, roofTop + 0.06, 4.15, { cast: false });
  labelPlane('LỐI LÊN SÂN THƯỢNG', 1.35, 0.24, 7.915, roofTop + 2.12, 4.15, -Math.PI / 2, { bg: '#35494a', fg: '#f4ead4', border: '#bf9b62', radius: 14 });
  // Roof terrace sign on the south parapet, facing the courtyard.
  labelPlane('SÂN THƯỢNG · TẦNG 4', 2.2, 0.32, -6.4, roofTop + 0.52, 6.025, 0, { bg: '#35494a', fg: '#f4ead4', border: '#bf9b62' });

  // Water tank on a steel stand (north-west corner).
  for (const [lx, lz] of [[-8.25, -4.05], [-7.05, -4.05], [-8.25, -2.85], [-7.05, -2.85]]) {
    addBox(0.08, 0.72, 0.08, metal, lx, roofTop + 0.36, lz, { cast: false });
  }
  addBox(1.62, 0.1, 1.62, metal, -7.65, roofTop + 0.76, -3.45, { cast: false });
  addCyl(0.72, 0.72, 1.42, std('#9fb1b4', 0.42, { metalness: 0.35 }), -7.65, roofTop + 1.52, -3.45, { seg: 20, cast: false });
  addCyl(0.77, 0.77, 0.07, metal, -7.65, roofTop + 1.05, -3.45, { seg: 20, cast: false });
  addCyl(0.77, 0.77, 0.07, metal, -7.65, roofTop + 1.72, -3.45, { seg: 20, cast: false });
  addCyl(0.74, 0.24, 0.32, metal, -7.65, roofTop + 2.39, -3.45, { seg: 20, cast: false });
  addCyl(0.05, 0.05, 1.0, metal, -7.05, roofTop + 0.4, -3.45, { rx: 0, cast: false });
  addBox(0.05, 0.05, 0.9, metal, -7.65, roofTop + 0.25, -3.45, { cast: false });

  // Clothesline with hanging laundry.
  for (const z of [-4.35, -1.1]) {
    addCyl(0.045, 0.055, 2.05, metal, -1.5, roofTop + 1.025, z, { seg: 8, cast: false });
    addBox(1.7, 0.05, 0.05, metal, -1.5, roofTop + 1.98, z, { cast: false });
  }
  for (const x of [-2.2, -1.5, -0.8]) {
    addBox(0.016, 0.016, 3.25, trim, x, roofTop + 1.965, -2.725, { cast: false });
  }
  [['#eadfcb', -2.2, -3.55, 0.72, 1.08], ['#88b4b0', -2.2, -2.15, 0.62, 0.86], ['#efc3a2', -0.8, -3.2, 0.68, 0.96], ['#cfd8e6', -0.8, -1.9, 0.6, 0.8], ['#eadfcb', -1.5, -2.65, 0.66, 1.0]].forEach(([c, x, z, w, h]) => {
    const i = cloth.findIndex((m) => '#' + m.color.getHexString() === c);
    addBox(w, h, 0.025, cloth[i >= 0 ? i : 0], x, roofTop + 1.93 - h / 2, z, { cast: false });
  });

  // Antenna mast.
  addCyl(0.03, 0.05, 2.7, metal, 5.6, roofTop + 1.35, -4.35, { seg: 8, cast: false });
  for (const [y, w] of [[roofTop + 2.42, 1.25], [roofTop + 2.12, 0.95], [roofTop + 1.82, 0.65]]) {
    addBox(w, 0.035, 0.035, metal, 5.6, y, -4.35, { cast: false });
  }
  addBox(0.5, 0.12, 0.5, concrete, 5.6, roofTop + 0.07, -4.35, { cast: false });

  // Skylights, AC condensers, planters and a small drying bench.
  for (const [sx, sz, sw] of [[-5.2, 1.55, 1.9], [-4.2, -0.9, 1.3]]) {
    addBox(sw + 0.16, 0.2, 1.24, facadeDark, sx, roofTop + 0.1, sz, { cast: false });
    addBox(sw, 0.06, 1.08, std('#8fb7bd', 0.22, { transparent: true, opacity: 0.62 }), sx, roofTop + 0.22, sz, { cast: false });
    addBox(0.05, 0.07, 1.08, trim, sx, roofTop + 0.22, sz, { cast: false });
  }
  for (const [ax, az, ry] of [[1.3, 5.42, 0], [2.5, 5.42, 0], [-6.35, 5.42, 0]]) {
    addBox(0.86, 0.6, 0.34, std('#dad9d1', 0.72), ax, roofTop + 0.44, az, { ry, cast: false });
    addBox(0.66, 0.34, 0.02, metal, ax, roofTop + 0.44, az + 0.18, { cast: false });
    addBox(0.92, 0.06, 0.38, metal, ax, roofTop + 0.11, az, { cast: false });
    addCyl(0.22, 0.22, 0.02, std('#7e8a8c', 0.5), ax, roofTop + 0.44, az + 0.195, { rx: Math.PI / 2, seg: 16, cast: false });
  }
  for (const [px, pz, pw] of [[-6.6, 5.35, 3.0], [4.9, 5.35, 3.0], [6.4, -5.05, 2.6]]) {
    addBox(pw, 0.42, 0.42, wood, px, roofTop + 0.21, pz, { cast: false });
    addBox(pw - 0.12, 0.06, 0.3, std('#403a30', 0.98), px, roofTop + 0.43, pz, { cast: false });
    for (let i = 0; i < 7; i++) {
      const ox = (i / 6 - 0.5) * (pw - 0.4);
      addSphere(0.24, i % 2 ? leafLight : leaf, px + ox, roofTop + 0.56 + (i % 3) * 0.04, pz + (i % 2 ? 0.05 : -0.04), { sx: 1.05, sy: 0.72, sz: 0.8, ws: 8, hs: 6, cast: false });
    }
  }
  // Rooftop plastic chairs around a crate table.
  addBox(0.7, 0.42, 0.7, wood, -2.9, roofTop + 0.21, 2.2, { cast: false });
  addBox(0.8, 0.05, 0.8, pale, -2.9, roofTop + 0.445, 2.2, { cast: false });
  for (const [cx, cz, ry] of [[-3.85, 2.2, Math.PI / 2], [-1.95, 2.2, -Math.PI / 2], [-2.9, 3.2, Math.PI]]) {
    addBox(0.5, 0.06, 0.48, std('#4c7f8f', 0.7), cx, roofTop + 0.44, cz, { ry, cast: false });
    addBox(0.5, 0.5, 0.06, std('#4c7f8f', 0.7), cx + Math.sin(ry) * 0.22, roofTop + 0.68, cz + Math.cos(ry) * 0.22, { ry, cast: false });
    for (const [ox, oz] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) {
      addBox(0.05, 0.42, 0.05, metal, cx + ox, roofTop + 0.21, cz + oz, { cast: false });
    }
  }
  const roofLamp = new THREE.PointLight(0xffd9a8, 4.5, 10, 1.8);
  roofLamp.position.set(-4.6, roofTop + 2.0, 1.0);
  scene.add(roofLamp);

  /* ── entrance, courtyard, gate and street ────────────── */
  // Entrance frame, threshold, doormat and house plaque on the south facade.
  for (const sx of [-1.1, 1.1]) addBox(0.12, 2.24, 0.2, trim, sx, F1 + 1.12, 5.77, { cast: false });
  addBox(2.32, 0.12, 0.2, trim, 0, F1 + 2.24, 5.77, { cast: false });
  addBox(2.0, 0.05, 0.5, concrete, 0, F1 - 0.005, 5.98, { cast: false });
  addBox(1.3, 0.025, 0.58, std('#4c7572', 0.96), 0, F1 + 0.035, 6.32, { cast: false });
  labelPlane('SỐ 3A', 0.72, 0.32, 1.48, F1 + 1.82, 5.81, 0, { bg: '#273d49', fg: '#f4ead4', border: '#bf9b62' });
  labelPlane('NHÀ 3A · TỔ DÂN PHỐ 4', 1.9, 0.28, -2.75, F1 + 1.86, 5.81, 0, { bg: '#273d49', fg: '#f4ead4', border: '#bf9b62', radius: 16 });
  // Porch sconces beside the door.
  for (const sx of [-1.5, 1.5]) {
    addBox(0.14, 0.24, 0.12, metal, sx, F1 + 2.12, 5.86, { cast: false });
    addSphere(0.1, warm(), sx, F1 + 2.12, 5.94, { ws: 10, hs: 8, cast: false });
  }
  const porchLight = new THREE.PointLight(0xffd7a0, 6, 9, 1.8);
  porchLight.position.set(0, F1 + 2.15, 6.5);
  scene.add(porchLight);
  // Potted shrubs flanking the entrance.
  for (const sx of [-1.42, 1.42]) {
    addCyl(0.3, 0.24, 0.46, std('#a96c54', 0.9), sx, F1 + 0.23, 6.55, { seg: 12, cast: false });
    addCyl(0.05, 0.07, 0.5, std('#4f7656', 0.9), sx, F1 + 0.68, 6.55, { seg: 8, cast: false });
    for (let i = 0; i < 4; i++) {
      addSphere(0.27, i % 2 ? leafLight : leaf, sx + Math.sin(i * 1.6) * 0.17, F1 + 1.0 + (i % 2) * 0.14, 6.55 + Math.cos(i * 1.6) * 0.17, { sx: 0.9, sy: 0.78, sz: 0.9, ws: 8, hs: 6, cast: false });
    }
    addCollider({ minX: sx - 0.3, maxX: sx + 0.3, minZ: 6.25, maxZ: 6.85, minY: F1, maxY: F1 + 1.2, blocksSight: false });
  }

  // Courtyard wall along the street (z = 10.35) with a central gate.
  const gateZ = 10.35;
  for (const [x1, x2] of [[-10.15, -2.05], [2.05, 10.15]]) {
    addBox(x2 - x1, 1.15, 0.26, facade, (x1 + x2) / 2, F1 + 0.575, gateZ, { cast: false });
    addBox(x2 - x1 + 0.12, 0.09, 0.38, pale, (x1 + x2) / 2, F1 + 1.19, gateZ, { cast: false });
    addCollider({ minX: x1, maxX: x2, minZ: gateZ - 0.18, maxZ: gateZ + 0.18, minY: F1, maxY: F1 + 1.3, blocksSight: false });
  }
  for (const sx of [-2.05, 2.05]) {
    addBox(0.5, 1.86, 0.5, pale, sx, F1 + 0.93, gateZ, { cast: false });
    addBox(0.64, 0.12, 0.64, concrete, sx, F1 + 1.9, gateZ, { cast: false });
    addSphere(0.16, warm(0xffdf9e), sx, F1 + 2.12, gateZ, { ws: 12, hs: 8, cast: false });
    addCyl(0.05, 0.05, 0.14, metal, sx, F1 + 2.0, gateZ, { seg: 8, cast: false });
    addCollider({ minX: sx - 0.28, maxX: sx + 0.28, minZ: gateZ - 0.28, maxZ: gateZ + 0.28, minY: F1, maxY: F1 + 2.1, blocksSight: false });
  }
  // Iron gate leaves swung open towards the street.
  for (const side of [-1, 1]) {
    const hingeX = side * 1.78;
    const dirX = -side * 0.32, dirZ = 0.95;
    const ry = Math.atan2(-dirZ, dirX);
    for (let i = 0; i < 6; i++) {
      const t = 0.14 + i * 0.27;
      addBox(0.045, 1.28, 0.045, metal, hingeX + dirX * t, F1 + 0.72, gateZ + dirZ * t, { cast: false });
    }
    for (const yy of [F1 + 0.14, F1 + 1.3]) {
      addBox(1.5, 0.05, 0.05, metal, hingeX + dirX * 0.75, yy, gateZ + dirZ * 0.75, { ry, cast: false });
    }
  }
  const gateLight = new THREE.PointLight(0xffd58e, 4.2, 9, 1.8);
  gateLight.position.set(0, F1 + 2.15, 10.4);
  scene.add(gateLight);

  // Lawn strips and yard trees.
  for (const [lx, lz, lw, ld] of [[-6.3, 8.3, 4.6, 2.8], [6.4, 8.5, 4.4, 2.8], [-7.6, 6.6, 2.4, 1.2]]) {
    addBox(lw, 0.03, ld, std('#6f8a6c', 0.97), lx, F1 - 0.012, lz, { cast: false, receive: true });
  }
  for (const [tx, tz, s] of [[-6.4, 8.4, 1.05], [6.6, 8.6, 0.95], [-8.6, 6.9, 0.8]]) {
    addBox(0.62, 0.1, 0.62, std('#58705b', 0.95), tx, F1 + 0.02, tz, { cast: false });
    addCyl(0.13 * s, 0.2 * s, 2.35 * s, std('#6f5744', 0.92), tx, F1 + 1.18 * s, tz, { seg: 10, cast: false });
    addCyl(0.05 * s, 0.08 * s, 0.8 * s, std('#6f5744', 0.92), tx + 0.28 * s, F1 + 1.95 * s, tz - 0.1, { rz: -0.55, seg: 8, cast: false });
    for (let i = 0; i < 6; i++) {
      const a = i * 1.05;
      addSphere((0.85 + (i % 2) * 0.18) * s, i % 2 ? leafLight : leaf, tx + Math.sin(a) * 0.62 * s, F1 + (2.45 + (i % 3) * 0.28) * s, tz + Math.cos(a) * 0.58 * s, { sx: 0.95, sy: 0.78, sz: 0.95, ws: 10, hs: 8, cast: false });
    }
    addCollider({ minX: tx - 0.2, maxX: tx + 0.2, minZ: tz - 0.2, maxZ: tz + 0.2, minY: F1, maxY: F1 + 2.2, blocksSight: false });
  }
  for (const [bx, bz] of [[-1.68, 7.7], [1.68, 7.7], [-1.68, 9.5], [1.68, 9.5]]) {
    addCyl(0.055, 0.075, 0.58, metal, bx, F1 + 0.29, bz, { seg: 10, cast: false });
    addSphere(0.1, warm(), bx, F1 + 0.64, bz, { ws: 10, hs: 8, cast: false });
  }

  // Street asphalt, lane dashes, curb and a simple bus-stop post.
  addBox(20.2, 0.06, 3.9, asphalt, 0, F1 - 0.038, 13.05, { cast: false, receive: true });
  for (let x = -9; x <= 9; x += 2.25) addBox(1.1, 0.012, 0.14, std('#e9e2cf', 0.9), x, F1 - 0.004, 11.85, { cast: false });
  for (const [x1, x2] of [[-10.15, -2.25], [2.25, 10.15]]) {
    addBox(x2 - x1, 0.16, 0.26, concrete, (x1 + x2) / 2, F1 + 0.02, 11.05, { cast: false });
  }
  addCyl(0.05, 0.065, 2.5, metal, -4.9, F1 + 1.25, 11.4, { seg: 10, cast: false });
  addBox(0.62, 0.72, 0.07, std('#4c7572', 0.7), -4.9, F1 + 2.36, 11.4, { cast: false });
  labelPlane('BẾN XE', 0.52, 0.2, -4.9, F1 + 2.5, 11.36, Math.PI, { bg: '#1f333c', fg: '#f4ead4', border: '#bf9b62', radius: 10 });
  labelPlane('ĐIỂM ĐÓN TAXI', 0.5, 0.16, -4.9, F1 + 2.2, 11.36, Math.PI, { bg: '#1f333c', fg: '#ffe5a6', border: null, radius: 8 });

  return { roofY: roofTop, gateZ };
}
