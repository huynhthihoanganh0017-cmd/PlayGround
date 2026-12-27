import * as THREE from './vendor/three.module.min.js';
import { signTexture, photoTexture, ticketTexture, artTexture } from './textures.js';

export function buildHallway(ctx) {
  const { scene, addBox, addCyl, addSphere, addPlane, addCollider, std, basic, M, F, label, block, fbox, makePlant } = ctx;

  const lockedDoors = [];

  /* ── corridor furniture & lighting ────────────────────── */
  // bench under the south windows
  fbox(-7.35, -5.65, 4.94, 5.42, 0.38, 0.45, M.woodMid);
  fbox(-7.28, -5.72, 4.97, 5.39, 0.45, 0.52, F.sage);
  fbox(-7.34, -5.66, 5.39, 5.45, 0.45, 0.96, M.woodDark);
  for (const lx of [-7.28, -5.72]) {
    fbox(lx - 0.04, lx + 0.04, 4.96, 5.4, 0.52, 0.68, M.woodDark);
    for (const lz of [5.0, 5.37]) addCyl(0.028, 0.024, 0.38, M.woodDark, lx, 0.19, lz, { seg: 8 });
  }
  for (let i = 0; i < 5; i++) addBox(0.06, 0.44, 0.035, M.woodMid, -7.12 + i * 0.29, 0.75, 5.415, { cast: false });
  addBox(0.42, 0.36, 0.14, F.terra, -6.82, 0.7, 5.22, { rz: 0.1, cast: false });
  addBox(0.38, 0.34, 0.14, F.cream, -6.24, 0.69, 5.22, { rz: -0.12, cast: false });
  block(-7.4, -5.6, 4.9, 5.48, 0, 0.96);

  makePlant(-9.3, 3.74, 1.1, F.pot);
  block(-9.58, -9.02, 3.46, 3.98, 0, 1.1);
  makePlant(1.72, 3.62, 0.72, F.potWhite);
  block(1.52, 1.92, 3.42, 3.82, 0, 0.8);
  makePlant(9.42, 5.08, 0.82, F.pot);
  block(9.2, 9.64, 4.86, 5.3, 0, 0.9);

  // notice board between 3A and 3B
  addBox(0.96, 0.66, 0.045, M.woodDark, -2.55, 1.62, 3.335, { cast: false });
  label([
    { text: 'BẢNG TIN TỔ DÂN PHỐ', size: 46, weight: 800, color: '#2e3c3a' },
    { text: 'Thứ Ba: đổ rác · 06:30 taxi quê', size: 34, color: '#4c4034' },
    { text: 'Giữ yên lặng sau 22 giờ', size: 30, color: '#7a5b48' },
  ], 0.88, 0.58, scene, -2.55, 1.62, 3.36, 0, { w: 720, h: 440, bg: '#d8bd93', fg: '#2e3c3a', accent: '#b45e45', radius: 14 });
  // framed poster near 3C
  addBox(0.6, 0.76, 0.035, M.woodDark, 7.62, 1.64, 3.335, { cast: false });
  addPlane(0.52, 0.68, basic({ map: artTexture(3), toneMapped: false }), 7.62, 1.64, 3.357);

  // ceiling lights
  for (const lx of [-5.5, 0, 5.5]) {
    addCyl(0.2, 0.22, 0.06, M.trim, lx, 2.86, 4.4, { seg: 22, cast: false });
    addCyl(0.15, 0.15, 0.02, F.bulb, lx, 2.82, 4.4, { seg: 20, cast: false });
  }
  // wall sconces between south windows
  for (const lx of [-3.1, 3.1]) {
    addBox(0.1, 0.22, 0.03, M.darkMetal, lx, 1.98, 5.465, { cast: false });
    addCyl(0.075, 0.11, 0.14, F.lampShade, lx, 2.02, 5.39, { seg: 14, cast: false });
    addSphere(0.05, F.bulb, lx, 2.02, 5.36, { cast: false });
  }

  /* ── nameplates, doormats & wall lamps ────────────────── */
  function wallLamp(x, y, z) {
    addBox(0.12, 0.16, 0.045, M.darkMetal, x, y, z + 0.022, { cast: false });
    addBox(0.035, 0.035, 0.16, M.darkMetal, x, y + 0.04, z + 0.1, { cast: false });
    addSphere(0.085, basic({ color: 0xffe2b2, toneMapped: false }), x, y, z + 0.19, { ws: 12, hs: 9, cast: false });
    addSphere(0.14, basic({ color: 0xffd9a0, transparent: true, opacity: 0.2, depthWrite: false, toneMapped: false }), x, y, z + 0.19, { ws: 12, hs: 9, cast: false });
  }
  wallLamp(-6.05, 2.1, 3.31);
  label('3A · NHÀ MÌNH', 0.56, 0.17, scene, -5.0, 2.44, 3.316, 0, { w: 640, h: 190, bg: '#21353f', fg: '#f3ead9', accent: '#9ae3cb', radius: 22 });
  label('HÀNG XÓM · 3B', 0.5, 0.16, scene, -0.92, 1.66, 3.322, 0, { w: 560, h: 180, bg: '#22313a', fg: '#dfe7e1', accent: '#9ae3cb', radius: 20 });
  label('HÀNG XÓM · 3C', 0.5, 0.16, scene, 7.34, 1.66, 3.322, 0, { w: 560, h: 180, bg: '#22313a', fg: '#dfe7e1', accent: '#ffb48c', radius: 20 });
  for (const [mx, text, bg] of [[-5.0, '3A · NHÀ MÌNH', '#3b5554'], [0.6, '3B', '#4f6a5b'], [6.2, '3C', '#465a68']]) {
    addPlane(0.95, 0.5, basic({ map: signTexture([{ text, size: text.length > 3 ? 62 : 96, weight: 800 }], { w: 640, h: 330, bg, fg: '#f2e7d4', accent: null, radius: 22, border: 'rgba(0,0,0,.2)' }), toneMapped: false }), mx, 0.022, 3.74, { rx: -Math.PI / 2 });
  }

  /* ── the one openable door: flat 3A ───────────────────── */
  // white casing & threshold
  addBox(0.075, 2.22, 0.36, M.trim, -5.6, 1.1, 3.2, { cast: false });
  addBox(0.075, 2.22, 0.36, M.trim, -4.4, 1.1, 3.2, { cast: false });
  addBox(1.28, 0.09, 0.36, M.trim, -5.0, 2.175, 3.2, { cast: false });
  addBox(1.2, 0.022, 0.32, M.woodDark, -5.0, 0.011, 3.2, { cast: false });

  const doorPivot = new THREE.Group();
  doorPivot.position.set(-4.47, 0, 3.2);
  scene.add(doorPivot);
  addBox(1.06, 2.05, 0.05, M.door, -0.53, 1.065, 0, { parent: doorPivot });
  for (const px of [-0.79, -0.27]) {
    for (const [py, ph] of [[1.52, 0.72], [0.57, 0.56]]) {
      addBox(0.38, ph, 0.06, M.doorPanel, px, py, 0, { parent: doorPivot, cast: false });
    }
  }
  for (const side of [1, -1]) {
    addBox(0.04, 0.2, 0.012, M.gold, -0.95, 1.03, side * 0.031, { parent: doorPivot, cast: false });
    addBox(0.13, 0.028, 0.028, M.gold, -0.9, 1.03, side * 0.062, { parent: doorPivot, cast: false });
    addSphere(0.03, M.gold, -0.955, 1.03, side * 0.05, { parent: doorPivot, ws: 10, hs: 8, cast: false });
  }
  label('3A', 0.15, 0.1, doorPivot, -0.53, 1.62, 0.029, 0, { w: 512, h: 340, bg: '#243842', fg: '#f3ead9', accent: null, radius: 44 });
  label('3A', 0.15, 0.1, doorPivot, -0.53, 1.62, -0.029, Math.PI, { w: 512, h: 340, bg: '#243842', fg: '#f3ead9', accent: null, radius: 44 });
  const doorCollider = addCollider({ minX: -5.56, maxX: -4.44, minZ: 3.06, maxZ: 3.34, minY: 0, maxY: 2.12, blocksSight: true, owner: 'door' });

  /* ── neighbor doors (locked) ──────────────────────────── */
  function neighborDoor(id, cx, mat, plaque) {
    addBox(0.075, 2.22, 0.36, M.trim, cx - 0.6, 1.1, 3.2, { cast: false });
    addBox(0.075, 2.22, 0.36, M.trim, cx + 0.6, 1.1, 3.2, { cast: false });
    addBox(1.28, 0.09, 0.36, M.trim, cx, 2.175, 3.2, { cast: false });
    const pivot = new THREE.Group();
    pivot.position.set(cx + 0.47, 0, 3.2);
    scene.add(pivot);
    addBox(1.0, 2.05, 0.055, mat, -0.5, 1.065, 0, { parent: pivot });
    for (const px of [-0.74, -0.26]) {
      for (const [py, ph] of [[1.52, 0.72], [0.57, 0.56]]) {
        addBox(0.36, ph, 0.065, mat, px, py, 0, { parent: pivot, cast: false });
      }
    }
    for (const side of [1, -1]) {
      addSphere(0.045, M.gold, -0.9, 1.03, side * 0.065, { parent: pivot, ws: 10, hs: 8, cast: false });
      addBox(0.05, 0.02, 0.08, M.gold, -0.9, 1.03, side * 0.095, { parent: pivot, cast: false });
    }
    label(plaque, 0.15, 0.1, pivot, -0.5, 1.62, 0.032, 0, { w: 512, h: 340, bg: '#243842', fg: '#f3ead9', accent: null, radius: 44 });
    addCollider({ minX: cx - 0.56, maxX: cx + 0.56, minZ: 3.09, maxZ: 3.31, minY: 0, maxY: 2.12, blocksSight: true, owner: id });
    lockedDoors.push({ id, pivot, shake: 0 });
  }
  neighborDoor('door3b', 0.6, M.doorGreen, '3B');
  neighborDoor('door3c', 6.2, M.doorBlue, '3C');

  /* ── stairwell door at east end (locked for now) ──────── */
  addBox(0.07, 2.2, 0.1, M.trim, 9.86, 1.1, 3.86, { cast: false });
  addBox(0.07, 2.2, 0.1, M.trim, 9.86, 1.1, 4.88, { cast: false });
  addBox(0.07, 0.1, 1.12, M.trim, 9.86, 2.16, 4.37, { cast: false });
  addBox(0.055, 2.08, 0.9, std('#576d6e', 0.5, { metalness: 0.35 }), 9.84, 1.05, 4.37);
  addBox(0.012, 0.5, 0.64, M.darkMetal, 9.808, 1.52, 4.37, { cast: false });
  addBox(0.012, 0.5, 0.64, M.darkMetal, 9.808, 0.58, 4.37, { cast: false });
  addBox(0.014, 0.34, 0.4, basic({ color: 0xcfe4e6, toneMapped: false }), 9.8, 1.54, 4.37, { cast: false });
  addBox(0.03, 0.34, 0.035, M.darkMetal, 9.795, 1.54, 4.37, { cast: false });
  addBox(0.03, 0.035, 0.4, M.darkMetal, 9.795, 1.54, 4.37, { cast: false });
  addCyl(0.02, 0.02, 0.16, M.chrome, 9.79, 1.02, 4.0, { seg: 10, rx: Math.PI / 2, cast: false });
  addBox(0.05, 0.03, 0.16, M.chrome, 9.765, 1.02, 3.94, { cast: false });
  label('↓ TẦNG 2', 0.44, 0.13, scene, 9.805, 1.24, 4.37, -Math.PI / 2, { w: 360, h: 120, bg: '#22343c', fg: '#ffcf9f', accent: null, radius: 18 });
  label('EXIT · CẦU THANG', 0.86, 0.24, scene, 9.85, 2.42, 4.37, -Math.PI / 2, { w: 560, h: 160, bg: '#1f6b53', fg: '#f4fff7', accent: null, radius: 18, border: '#2e8a6d' });

  /* ── collectibles ─────────────────────────────────────── */
  const items = {};
  function marker(group, y) {
    const mat = basic({ color: 0x9ae3cb, toneMapped: false });
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.07, 0), mat);
    m.position.set(0, y, 0);
    group.add(m);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.012, 6, 26), basic({ color: 0xe6fff6, transparent: true, opacity: 0.8, toneMapped: false }));
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, y, 0);
    group.add(ring);
    return { marker: m, ring, baseY: y };
  }

  // 1. suitcase in the bedroom
  {
    const g = new THREE.Group();
    g.position.set(-7.05, 0, 0.72);
    g.rotation.y = -0.24;
    scene.add(g);
    addBox(0.46, 0.64, 0.27, std('#d3896b', 0.72), 0, 0.4, 0, { parent: g });
    for (const ry of [0.25, 0.42, 0.59]) addBox(0.44, 0.018, 0.285, std('#b46c51', 0.75), 0, ry, 0, { parent: g, cast: false });
    for (const sx of [-0.13, 0.13]) addBox(0.05, 0.655, 0.285, F.cream, sx, 0.4, 0, { parent: g, cast: false });
    for (const [wx, wz] of [[-0.16, 0.07], [0.16, 0.07], [-0.16, -0.07], [0.16, -0.07]]) {
      addCyl(0.035, 0.035, 0.035, M.black, wx, 0.035, wz, { parent: g, seg: 10, rz: Math.PI / 2, cast: false });
    }
    for (const sx of [-0.1, 0.1]) addCyl(0.012, 0.012, 0.36, M.chrome, sx, 0.88, -0.1, { parent: g, seg: 7, cast: false });
    addBox(0.28, 0.05, 0.055, M.black, 0, 1.07, -0.1, { parent: g });
    addCyl(0.055, 0.055, 0.01, F.cream, 0.1, 0.56, 0.137, { parent: g, seg: 14, rx: Math.PI / 2, cast: false });
    addCyl(0.04, 0.04, 0.01, F.mustard, -0.08, 0.44, 0.137, { parent: g, seg: 12, rx: Math.PI / 2, cast: false });
    const mk = marker(g, 1.3);
    const col = addCollider({ minX: -7.34, maxX: -6.76, minZ: 0.48, maxZ: 0.96, minY: 0, maxY: 0.78, owner: 'bag', blocksSight: false });
    items.bag = { id: 'bag', name: 'Va li về quê', where: 'phòng ngủ', detail: 'Chiếc va li đã sẵn sàng — mang theo về quê thôi.', prompt: 'Nhặt va li về quê', pos: new THREE.Vector3(-7.05, 0.5, 0.72), group: g, collider: col, collected: false, phase: 0.2, ...mk };
  }
  // 2. bus ticket on the dining table
  {
    const g = new THREE.Group();
    g.position.set(-4.78, 0.756, -0.38);
    scene.add(g);
    addBox(0.25, 0.006, 0.12, std('#d9cfb7', 0.8), 0, 0.0, 0, { parent: g, ry: 0.42, cast: false });
    addPlane(0.235, 0.11, basic({ map: ticketTexture(), toneMapped: false }), 0, 0.009, 0, { parent: g, rx: -Math.PI / 2, rz: 0.42 });
    const mk = marker(g, 0.24);
    items.ticket = { id: 'ticket', name: 'Vé xe khách', where: 'bàn ăn', detail: 'Vé xe quê 06:30 — không thể quên.', prompt: 'Lấy vé xe khách', pos: new THREE.Vector3(-4.78, 0.84, -0.38), group: g, collider: null, collected: false, phase: 1.7, ...mk };
  }
  // 3. framed family photo on the TV console
  {
    const g = new THREE.Group();
    g.position.set(-7.42, 0.55, -0.72);
    g.rotation.y = Math.PI;
    scene.add(g);
    addBox(0.32, 0.25, 0.03, M.woodDark, 0, 0.125, 0, { parent: g });
    addPlane(0.26, 0.2, basic({ map: photoTexture(), toneMapped: false }), 0, 0.125, 0.017, { parent: g });
    addBox(0.26, 0.02, 0.1, M.woodDark, 0, 0.01, -0.06, { parent: g, rx: -0.5, cast: false });
    const mk = marker(g, 0.43);
    items.photo = { id: 'photo', name: 'Ảnh gia đình', where: 'kệ TV', detail: 'Tấm ảnh gia đình — đi đâu cũng phải mang theo.', prompt: 'Lấy ảnh gia đình', pos: new THREE.Vector3(-7.42, 0.74, -0.72), group: g, collider: null, collected: false, phase: 3.1, ...mk };
  }

  function update(dt, time) {
    for (const key in items) {
      const it = items[key];
      if (it.collected) continue;
      it.marker.rotation.y += dt * 1.8;
      it.marker.position.y = it.baseY + Math.sin(time * 2.3 + it.phase) * 0.055;
      it.ring.position.y = it.marker.position.y;
      const s = 1 + Math.sin(time * 2.3 + it.phase) * 0.07;
      it.ring.scale.set(s, s, s);
    }
    for (const d of lockedDoors) {
      if (d.shake > 0) {
        d.shake = Math.max(0, d.shake - dt);
        d.pivot.rotation.y = Math.sin(d.shake * 52) * 0.015 * (d.shake / 0.38);
      }
    }
  }

  return { items, doorPivot, doorCollider, lockedDoors, update };
}
