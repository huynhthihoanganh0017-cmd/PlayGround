import * as THREE from './vendor/three.module.min.js';
import { signTexture, tvTexture, clockTexture, artTexture, bathTileTexture, mirrorTexture } from './textures.js';

let _seed = 987654321;
const rnd = () => (_seed = (_seed * 16807) % 2147483647) / 2147483647;

export function buildApartment(ctx) {
  const { scene, addBox, addCyl, addSphere, addPlane, std, basic, M, F, T, label, block, fbox, vcyl, makePlant } = ctx;

  /* ═══════════ LIVING ROOM ═══════════ */
  const rug = addPlane(3.15, 2.35, F.rugMat, -7.65, 0.014, -2.72, { rx: -Math.PI / 2, rz: 0.03, receive: true });

  // sofa against the north wall
  const sx1 = -8.9, sx2 = -6.3;
  fbox(sx1, sx2, -5.0, -4.04, 0.12, 0.42, F.sage);
  fbox(sx1, sx2, -5.03, -4.8, 0.42, 0.98, F.sageDark);
  for (let i = 0; i < 3; i++) {
    const xc = -8.45 + i * 0.85;
    fbox(xc - 0.39, xc + 0.39, -4.87, -4.71, 0.56, 0.99, F.sage);
    fbox(xc - 0.405, xc + 0.405, -4.73, -4.05, 0.42, 0.58, F.sageLight);
  }
  fbox(sx1, sx1 + 0.2, -5.0, -3.99, 0.42, 0.69, F.sageDark);
  fbox(sx2 - 0.2, sx2, -5.0, -3.99, 0.42, 0.69, F.sageDark);
  for (const [lx, lz] of [[sx1 + 0.12, -4.15], [sx2 - 0.12, -4.15], [sx1 + 0.12, -4.92], [sx2 - 0.12, -4.92]]) {
    addCyl(0.03, 0.024, 0.12, M.woodDark, lx, 0.06, lz, { seg: 8 });
  }
  addBox(0.42, 0.42, 0.13, F.terra, -8.42, 0.79, -4.64, { rz: 0.18, cast: false });
  addBox(0.4, 0.4, 0.13, F.mustard, -6.78, 0.78, -4.64, { rz: -0.2, cast: false });
  addBox(0.34, 0.34, 0.12, F.cream, -7.6, 0.75, -4.66, { rz: 0.05, cast: false });
  block(-8.95, -6.25, -5.05, -3.98, 0, 1.0);

  // coffee table
  addCyl(0.6, 0.6, 0.05, M.woodLight, -7.65, 0.44, -2.65, { seg: 28 });
  addCyl(0.42, 0.42, 0.028, M.woodDark, -7.65, 0.16, -2.65, { seg: 24 });
  for (const a of [0.4, 2.5, 4.6]) addCyl(0.025, 0.03, 0.42, M.woodDark, -7.65 + Math.cos(a) * 0.44, 0.22, -2.65 + Math.sin(a) * 0.44, { seg: 8 });
  addBox(0.3, 0.045, 0.22, F.navy, -7.88, 0.49, -2.72, { ry: 0.3, cast: false });
  addBox(0.26, 0.04, 0.2, F.terra, -7.86, 0.53, -2.73, { ry: 0.12, cast: false });
  addBox(0.2, 0.036, 0.15, F.yellow, -7.85, 0.566, -2.74, { ry: 0.4, cast: false });
  addCyl(0.04, 0.035, 0.09, F.cream, -7.4, 0.51, -2.5, { seg: 14 });
  addCyl(0.033, 0.033, 0.005, F.terraDark, -7.4, 0.557, -2.5, { seg: 14, cast: false });
  addCyl(0.06, 0.08, 0.14, F.potWhite, -7.38, 0.535, -2.78, { seg: 12 });
  addSphere(0.07, F.leaf2, -7.38, 0.63, -2.78, { sx: 1.15, sy: 0.7, sz: 1.1, cast: false });
  block(-8.27, -7.03, -3.27, -3.3 + 0.64, 0, 0.47);

  // TV console & television
  fbox(-8.9, -7.1, -0.92, -0.5, 0.1, 0.5, M.woodMid);
  fbox(-8.94, -7.06, -0.96, -0.48, 0.5, 0.55, M.woodLight);
  for (const xc of [-8.46, -7.54]) {
    addBox(0.78, 0.31, 0.022, M.woodDark, xc, 0.31, -0.486, { cast: false });
    addSphere(0.022, M.gold, xc + 0.26, 0.31, -0.47, { ws: 10, hs: 8, cast: false });
  }
  for (const lx of [-8.82, -7.18]) for (const lz of [-0.86, -0.56]) addCyl(0.028, 0.022, 0.1, M.woodDark, lx, 0.05, lz, { seg: 8 });
  block(-8.95, -7.05, -0.97, -0.47, 0, 0.56);
  addBox(0.46, 0.03, 0.2, M.black, -8.26, 0.565, -0.68);
  addBox(0.09, 0.16, 0.06, M.black, -8.26, 0.66, -0.68);
  addBox(1.28, 0.74, 0.055, M.black, -8.26, 1.09, -0.68);
  addPlane(1.17, 0.63, basic({ map: tvTexture(), toneMapped: false }), -8.26, 1.09, -0.711, { ry: Math.PI });

  // bookshelf on the west wall
  fbox(-9.88, -9.84, -3.95, -2.15, 0, 2.2, M.woodDark, { cast: false });
  for (const z of [-3.95, -2.19]) fbox(-9.84, -9.5, z, z + 0.04, 0, 2.2, M.woodMid);
  for (const y of [0.05, 0.5, 0.96, 1.42, 2.16]) fbox(-9.84, -9.5, -3.95, -2.15, y, y + 0.045, M.woodMid);
  const bookMats = [F.terra, F.mustard, F.sageDark, F.navy, F.cream, F.blue, F.pink, F.terraDark, F.sage];
  for (let s = 0; s < 4; s++) {
    const base = [0.095, 0.545, 1.005, 1.465][s];
    let zc = -3.87 + (s % 2) * 0.06;
    const limit = s === 2 ? -2.95 : -2.27;
    while (zc < limit) {
      const w = 0.04 + rnd() * 0.045, h = 0.25 + rnd() * 0.18;
      addBox(0.21, h, w, bookMats[Math.floor(rnd() * bookMats.length)], -9.68, base + h / 2, zc + w / 2, { cast: false, receive: false });
      zc += w + 0.006 + (rnd() > 0.82 ? 0.05 : 0);
    }
  }
  addBox(0.2, 0.05, 0.36, F.cream, -9.66, 1.07, -2.72, { cast: false });
  addBox(0.2, 0.045, 0.32, F.terra, -9.66, 1.12, -2.74, { ry: 0.2, cast: false });
  addCyl(0.055, 0.07, 0.16, F.potWhite, -9.68, 1.57, -2.5, { seg: 12 });
  addSphere(0.075, F.leaf, -9.68, 1.69, -2.5, { sx: 1.2, sy: 0.75, sz: 1.2, cast: false });
  block(-9.88, -9.44, -3.98, -2.12, 0, 2.2);

  // floor lamp (SW corner of living room)
  addCyl(0.17, 0.19, 0.035, M.darkMetal, -9.42, 0.018, -4.48, { seg: 20 });
  addCyl(0.018, 0.022, 1.62, M.gold, -9.42, 0.83, -4.48, { seg: 10 });
  addCyl(0.14, 0.25, 0.3, F.lampShade, -9.42, 1.73, -4.48, { seg: 18, cast: false });
  addSphere(0.07, F.bulb, -9.42, 1.62, -4.48, { cast: false });
  block(-9.63, -9.21, -4.69, -4.27, 0, 1.9);
  // big plant & wall art by the west wall
  makePlant(-9.38, -1.02, 1.08, F.pot);
  block(-9.64, -9.12, -1.28, -0.76, 0, 1.2);
  addBox(0.035, 0.78, 0.63, M.woodDark, -9.86, 1.72, -1.62, { cast: false });
  addPlane(0.53, 0.66, basic({ map: artTexture(0), toneMapped: false }), -9.838, 1.72, -1.62, { ry: Math.PI / 2 });

  /* ═══════════ KITCHEN & DINING ═══════════ */
  // base cabinets + worktop
  fbox(-5.5, -2.9, -5.06, -4.49, 0.1, 0.88, F.cabinet);
  fbox(-5.5, -2.9, -5.06, -4.6, 0, 0.1, F.sageDark);
  fbox(-5.54, -2.86, -5.08, -4.42, 0.88, 0.94, F.stone);
  for (let i = 0; i < 4; i++) {
    const x1 = -5.46 + i * 0.64, x2 = x1 + 0.6;
    addBox(0.6, 0.66, 0.02, F.cabinetLight, (x1 + x2) / 2, 0.48, -4.48, { cast: false });
    addSphere(0.022, M.gold, x2 - 0.08, 0.76, -4.455, { ws: 10, hs: 8, cast: false });
  }
  block(-5.56, -2.86, -5.08, -4.4, 0, 0.95);
  // sink + faucet
  addBox(0.8, 0.015, 0.44, F.steel, -4.55, 0.947, -4.75, { cast: false });
  addBox(0.68, 0.012, 0.33, F.darkGlass, -4.55, 0.954, -4.75, { cast: false });
  addCyl(0.022, 0.026, 0.3, M.chrome, -4.55, 1.09, -4.98, { seg: 10 });
  addBox(0.035, 0.035, 0.24, M.chrome, -4.55, 1.23, -4.87, { cast: false });
  addCyl(0.03, 0.03, 0.05, M.chrome, -4.55, 1.08, -4.92, { seg: 10, rx: Math.PI / 2 });
  // hob + pot + hood
  addBox(0.72, 0.018, 0.46, F.darkGlass, -3.3, 0.952, -4.75);
  for (const [bx, bz, br] of [[-3.48, -4.87, 0.085], [-3.12, -4.87, 0.07], [-3.48, -4.64, 0.07], [-3.12, -4.64, 0.085]]) {
    addCyl(br, br, 0.008, std('#394347', 0.4), bx, 0.966, bz, { seg: 18, cast: false });
  }
  addCyl(0.125, 0.115, 0.14, F.steel, -3.48, 1.04, -4.87, { seg: 18 });
  addCyl(0.13, 0.13, 0.02, M.chrome, -3.48, 1.12, -4.87, { seg: 18 });
  addSphere(0.025, M.black, -3.48, 1.145, -4.87, { ws: 8, hs: 6, cast: false });
  addBox(0.2, 0.025, 0.045, M.black, -3.48 - 0.13, 1.07, -4.87, { cast: false });
  addBox(0.2, 0.025, 0.045, M.black, -3.48 + 0.13, 1.07, -4.87, { cast: false });
  addBox(0.96, 0.07, 0.52, F.steel, -3.3, 1.86, -4.82);
  addBox(0.3, 0.62, 0.26, F.steel, -3.3, 2.52, -4.95, { cast: false });
  addPlane(0.78, 0.36, basic({ color: 0xfff3d6, toneMapped: false }), -3.3, 1.822, -4.82, { rx: Math.PI / 2 });
  // upper cabinet right of the window + open shelves left
  fbox(-3.94, -2.94, -5.08, -4.74, 1.5, 2.3, F.cream);
  for (const xc of [-3.43, -3.19]) {
    addBox(0.22, 0.76, 0.02, F.linen, xc, 1.9, -4.73, { cast: false });
  }
  addBox(0.44, 0.045, 0.26, M.woodLight, -5.3, 1.66, -4.93);
  addBox(0.44, 0.045, 0.26, M.woodLight, -5.3, 2.02, -4.93);
  for (const [jx, jy, jh, jm] of [[-5.42, 1.68, 0.2, F.potWhite], [-5.28, 1.68, 0.26, F.terra], [-5.14, 1.68, 0.16, F.mustard]]) {
    addCyl(0.05, 0.055, jh, jm, jx, jy + jh / 2, -4.93, { seg: 12, cast: false });
  }
  addCyl(0.1, 0.07, 0.09, F.potWhite, -5.3, 2.07, -4.93, { seg: 14, cast: false });
  addCyl(0.07, 0.1, 0.06, F.blue, -5.3, 2.145, -4.93, { seg: 14, cast: false });
  // fridge
  fbox(-2.86, -2.14, -4.92, -4.2, 0, 1.92, F.cream);
  addBox(0.71, 0.012, 0.01, F.charcoal, -2.5, 1.27, -4.196, { cast: false });
  for (const [hy, hh] of [[0.88, 0.55], [1.56, 0.42]]) {
    addCyl(0.018, 0.018, hh, M.chrome, -2.24, hy, -4.185, { seg: 8, cast: false });
    addBox(0.035, 0.02, 0.06, M.chrome, -2.24, hy + hh / 2, -4.2, { cast: false });
    addBox(0.035, 0.02, 0.06, M.chrome, -2.24, hy - hh / 2, -4.2, { cast: false });
  }
  addBox(0.07, 0.09, 0.012, F.terra, -2.62, 1.62, -4.19, { cast: false, ry: 0.12 });
  addBox(0.06, 0.07, 0.012, F.mustard, -2.5, 1.48, -4.19, { cast: false, ry: -0.1 });
  addPlane(0.24, 0.2, basic({ map: signTexture([{ text: 'VÉ XE', size: 54, weight: 800 }, { text: '06:30 · 12A', size: 34, color: '#b45e45' }], { w: 320, h: 260, bg: '#f3ecd9', fg: '#27444a', accent: null, radius: 8 }), transparent: true, toneMapped: false }), -2.56, 1.62, -4.195, { ry: 0 });
  block(-2.89, -2.12, -4.95, -4.18, 0, 1.94);

  // island + stools + pendants
  fbox(-5.0, -3.2, -3.58, -2.84, 0.06, 0.86, M.woodMid);
  fbox(-5.05, -3.15, -3.63, -2.79, 0.86, 0.94, F.stone);
  for (const xc of [-4.55, -3.65]) {
    addBox(0.78, 0.56, 0.02, F.sage, xc, 0.47, -2.83, { cast: false });
    addSphere(0.022, M.gold, xc + 0.27, 0.66, -2.815, { ws: 10, hs: 8, cast: false });
  }
  block(-5.08, -3.12, -3.66, -2.77, 0, 0.96);
  for (const xc of [-4.55, -3.65]) {
    addCyl(0.18, 0.18, 0.055, M.woodLight, xc, 0.62, -2.48, { seg: 20 });
    addCyl(0.03, 0.045, 0.58, M.woodDark, xc, 0.3, -2.48, { seg: 10 });
    addCyl(0.17, 0.19, 0.03, M.woodDark, xc, 0.02, -2.48, { seg: 18 });
    block(xc - 0.2, xc + 0.2, -2.68, -2.28, 0, 0.68);
  }
  for (const xc of [-4.55, -3.65]) {
    addCyl(0.007, 0.007, 0.86, M.black, xc, 2.48, -3.2, { seg: 6, cast: false });
    addCyl(0.07, 0.22, 0.22, F.sageDark, xc, 2.0, -3.2, { seg: 18, cast: false });
    addSphere(0.06, F.bulb, xc, 1.91, -3.2, { cast: false });
  }
  // fruit bowl + board on the island
  addCyl(0.22, 0.14, 0.09, M.woodDark, -4.55, 0.99, -3.2, { seg: 20 });
  for (const [fx, fy, fz, fm, fr] of [[-4.62, 1.06, -3.24, F.sage, 0.075], [-4.48, 1.05, -3.16, F.mustard, 0.07], [-4.54, 1.05, -3.11, F.terra, 0.068], [-4.47, 1.1, -3.25, F.sage, 0.062]]) {
    addSphere(fr, fm, fx, fy, fz, { ws: 12, hs: 10, cast: false });
  }
  addBox(0.36, 0.03, 0.24, M.woodLight, -3.68, 0.955, -3.2, { ry: 0.18 });
  addBox(0.24, 0.07, 0.12, F.mustard, -3.68, 1.0, -3.2, { ry: 0.18, cast: false });

  // dining table (west of kitchen, clear paths both sides)
  const tx1 = -5.3, tx2 = -4.5, tz1 = -0.73, tz2 = -0.03;
  fbox(tx1, tx2, tz1, tz2, 0.7, 0.75, M.woodLight);
  for (const lx of [tx1 + 0.06, tx2 - 0.06]) for (const lz of [tz1 + 0.06, tz2 - 0.06]) addCyl(0.028, 0.022, 0.7, M.woodDark, lx, 0.35, lz, { seg: 8 });
  block(tx1 - 0.02, tx2 + 0.02, -1.12, tz2 + 0.02, 0, 0.97);
  for (const cx of [-5.08, -4.72]) {
    addBox(0.36, 0.045, 0.36, F.cream, cx, 0.45, -0.92, { cast: true });
    addBox(0.36, 0.42, 0.04, M.woodLight, cx, 0.7, -1.09);
    for (const [ox, oz] of [[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.14], [0.15, 0.14]]) {
      addCyl(0.016, 0.02, 0.45, M.woodDark, cx + ox, 0.225, -0.92 + oz, { seg: 6, cast: false });
    }
  }
  addCyl(0.05, 0.065, 0.13, F.potWhite, -5.14, 0.815, -0.52, { seg: 12 });
  for (const [fx, fz, fm] of [[-5.16, -0.5, F.terra], [-5.1, -0.53, F.mustard], [-5.12, -0.48, F.pink]]) {
    addCyl(0.008, 0.008, 0.16, F.leafDark, fx, 0.95, fz, { seg: 5, cast: false });
    addSphere(0.035, fm, fx, 1.04, fz, { sx: 1.2, sy: 0.8, sz: 1.2, cast: false });
  }
  addCyl(0.038, 0.042, 0.09, F.sageDark, -5.1, 0.795, -0.26, { seg: 12, cast: false });
  // wall clock above the door wall (seen from the living area)
  addCyl(0.185, 0.185, 0.035, M.woodDark, -5.0, 2.52, 3.068, { seg: 28, rx: Math.PI / 2 });
  addPlane(0.33, 0.33, basic({ map: clockTexture(6, 30), transparent: true, toneMapped: false }), -5.0, 2.52, 3.045, { ry: Math.PI });

  /* ═══════════ FOYER ═══════════ */
  addPlane(0.95, 0.5, basic({ map: signTexture([{ text: 'WELCOME HOME', size: 56, weight: 800 }, { text: '3A · TẦNG 3', size: 34, color: '#ffb48c' }], { w: 640, h: 320, bg: '#3b5554', fg: '#f2e7d4', accent: null, radius: 18, border: '#2b423f' }), toneMapped: false }), -5.0, 0.022, 2.8, { rx: -Math.PI / 2, rz: Math.PI });
  // umbrella stand
  addCyl(0.13, 0.15, 0.5, M.darkMetal, -5.82, 0.25, 2.82, { seg: 16 });
  addCyl(0.1, 0.1, 0.02, F.charcoal, -5.82, 0.505, 2.82, { seg: 16, cast: false });
  for (const [ux, uz, uc, tilt] of [[-5.85, 2.78, F.terra, 0.1], [-5.78, 2.86, F.navy, -0.08]]) {
    addCyl(0.022, 0.034, 0.82, uc, ux, 0.72, uz, { seg: 8, rz: tilt, rx: 0.08 });
    addBox(0.09, 0.035, 0.035, M.woodDark, ux + tilt * 0.36, 1.14, uz, { rz: Math.PI / 2 + tilt, cast: false });
  }
  block(-5.98, -5.66, 2.66, 2.98, 0, 0.55);
  // coat hooks on the bathroom wall beside the door (foyer face of the wall)
  addBox(0.04, 0.09, 0.42, M.woodDark, -3.685, 1.72, 2.87, { cast: false });
  for (const hz of [2.72, 2.87, 3.02]) addCyl(0.014, 0.014, 0.07, M.gold, -3.71, 1.72, hz, { seg: 8, rz: Math.PI / 2, cast: false });
  addBox(0.09, 0.7, 0.26, F.navy, -3.75, 1.26, 2.72, { cast: false });
  addBox(0.11, 0.11, 0.32, F.navy, -3.75, 1.63, 2.72, { cast: false });
  addBox(0.1, 0.48, 0.23, F.sage, -3.76, 1.38, 2.99, { cast: false });
  addBox(0.11, 0.1, 0.29, F.sage, -3.76, 1.63, 2.99, { cast: false });
  addBox(0.03, 0.2, 0.17, M.gold, -3.705, 1.56, 2.87, { cast: false });
  // small framed art right of the entrance door
  addBox(0.3, 0.38, 0.025, M.woodDark, -4.08, 1.64, 3.07, { cast: false });
  addPlane(0.24, 0.31, basic({ map: artTexture(2), toneMapped: false }), -4.08, 1.64, 3.054, { ry: Math.PI });
  // flush ceiling fixture
  addCyl(0.17, 0.19, 0.06, M.trim, -5.0, 2.86, 2.05, { seg: 22, cast: false });
  addCyl(0.13, 0.13, 0.02, F.glowWarm, -5.0, 2.82, 2.05, { seg: 20, cast: false });

  /* ═══════════ BEDROOM ═══════════ */
  fbox(-9.84, -7.88, 1.34, 2.86, 0.12, 0.34, M.woodMid);
  fbox(-9.82, -7.9, 1.36, 2.84, 0.34, 0.55, F.linen);
  fbox(-9.02, -7.86, 1.32, 2.88, 0.53, 0.64, F.duvet);
  fbox(-8.34, -7.86, 1.31, 2.89, 0.63, 0.665, F.terra);
  for (const lx of [-9.76, -7.96]) for (const lz of [1.45, 2.75]) addCyl(0.032, 0.026, 0.12, M.woodDark, lx, 0.06, lz, { seg: 8 });
  for (const pz of [1.73, 2.47]) {
    addBox(0.48, 0.16, 0.62, F.linen, -9.5, 0.64, pz, { rz: -0.1, cast: false });
  }
  addBox(0.14, 0.4, 0.42, F.terra, -9.22, 0.72, 2.1, { rz: -0.3, cast: false });
  fbox(-9.88, -9.79, 1.24, 2.96, 0.2, 1.16, F.sage);
  addCyl(0.02, 0.02, 1.76, M.woodDark, -9.77, 1.2, 2.1, { seg: 8, rx: Math.PI / 2 });
  block(-9.86, -7.84, 1.28, 2.94, 0, 0.92);

  // nightstand + lamp + clock
  fbox(-9.84, -9.4, 0.66, 1.16, 0.08, 0.52, M.woodMid);
  addBox(0.02, 0.3, 0.38, M.woodLight, -9.39, 0.32, 0.91, { cast: false });
  addSphere(0.022, M.gold, -9.375, 0.32, 0.91, { ws: 10, hs: 8, cast: false });
  for (const [lx, lz] of [[-9.78, 0.72], [-9.46, 0.72], [-9.78, 1.1], [-9.46, 1.1]]) addCyl(0.024, 0.02, 0.08, M.woodDark, lx, 0.04, lz, { seg: 8 });
  addCyl(0.055, 0.075, 0.2, F.sageDark, -9.64, 0.62, 0.94, { seg: 14 });
  addCyl(0.018, 0.018, 0.12, M.gold, -9.64, 0.78, 0.94, { seg: 8 });
  addCyl(0.1, 0.16, 0.22, F.lampShade, -9.64, 0.92, 0.94, { seg: 18, cast: false });
  addSphere(0.05, F.bulb, -9.64, 0.88, 0.94, { cast: false });
  addBox(0.13, 0.09, 0.08, F.charcoal, -9.5, 0.57, 0.74, { cast: false });
  addBox(0.2, 0.035, 0.14, F.navy, -9.55, 0.54, 1.06, { ry: 0.2, cast: false });
  block(-9.86, -9.36, 0.62, 1.19, 0, 0.62);

  // wardrobe on bedroom north wall
  fbox(-8.95, -6.9, -0.34, 0.27, 0.06, 2.34, F.cream);
  fbox(-8.98, -6.87, -0.34, 0.31, 2.34, 2.4, M.woodMid);
  fbox(-8.98, -6.87, -0.34, 0.31, 0, 0.07, M.woodDark);
  for (let i = 0; i < 3; i++) {
    const xc = -8.61 + i * 0.68;
    addBox(0.65, 2.18, 0.025, i === 1 ? F.cream : F.linen, xc, 1.2, 0.286, { cast: false });
    addBox(0.022, 0.34, 0.035, M.woodDark, xc + (i === 2 ? -0.27 : 0.27), 1.2, 0.305, { cast: false });
  }
  addBox(0.55, 0.3, 0.34, F.sageDark, -7.6, 2.56, 0.02, { cast: false });
  block(-8.98, -6.86, -0.36, 0.33, 0, 2.4);
  // runner rug beside the bed + art on the east wall
  addPlane(1.0, 1.65, F.rugMat, -7.12, 0.014, 1.95, { rx: -Math.PI / 2, rz: 0.02 });
  addBox(0.035, 0.62, 0.46, M.woodDark, -6.455, 1.66, 0.52, { cast: false });
  addPlane(0.4, 0.54, basic({ map: artTexture(1), toneMapped: false }), -6.432, 1.66, 0.52, { ry: Math.PI / 2 });
  // small bench at the foot of the bed
  fbox(-7.7, -7.24, 1.5, 2.7, 0.36, 0.43, M.woodLight);
  for (const [lx, lz] of [[-7.65, 1.56], [-7.29, 1.56], [-7.65, 2.64], [-7.29, 2.64]]) addCyl(0.022, 0.02, 0.36, M.woodDark, lx, 0.18, lz, { seg: 8 });
  block(-7.74, -7.22, 1.48, 2.72, 0, 0.44);

  /* ═══════════ BATHROOM ═══════════ */
  const wallTile = new THREE.MeshStandardMaterial({ map: bathTileTexture([2.2, 2.2]), roughness: 0.5 });
  addBox(1.44, 1.5, 0.02, wallTile, -2.82, 0.75, 1.02, { cast: false });                  // north
  addBox(1.44, 1.5, 0.02, wallTile, -2.82, 0.75, 3.08, { cast: false });                  // south
  addBox(0.02, 1.5, 2.08, wallTile, -2.11, 0.75, 2.05, { cast: false });                  // east
  addBox(0.02, 1.5, 0.4, wallTile, -3.53, 0.75, 1.15, { cast: false });
  addBox(0.02, 1.5, 0.44, wallTile, -3.53, 0.75, 2.87, { cast: false });
  // vanity
  fbox(-3.4, -2.55, 2.66, 3.07, 0.24, 0.8, M.woodMid);
  fbox(-3.43, -2.52, 2.61, 3.08, 0.8, 0.86, F.marble);
  for (const xc of [-3.18, -2.76]) {
    addBox(0.38, 0.34, 0.02, F.cream, xc, 0.56, 2.652, { cast: false });
    addBox(0.14, 0.018, 0.03, M.gold, xc, 0.65, 2.636, { cast: false });
  }
  addCyl(0.22, 0.16, 0.13, M.ceramic, -2.98, 0.925, 2.84, { seg: 24 });
  addCyl(0.17, 0.17, 0.012, std('#9fb8bd', 0.25), -2.98, 0.994, 2.84, { seg: 20, cast: false });
  addCyl(0.022, 0.028, 0.24, M.chrome, -2.98, 1.12, 3.0, { seg: 10 });
  addBox(0.04, 0.04, 0.2, M.chrome, -2.98, 1.245, 2.9, { cast: false });
  addCyl(0.028, 0.028, 0.05, M.chrome, -2.98, 1.12, 2.96, { seg: 10, rx: Math.PI / 2 });
  addCyl(0.038, 0.042, 0.15, F.terra, -3.28, 0.945, 2.88, { seg: 12, cast: false });
  addCyl(0.012, 0.012, 0.07, F.charcoal, -3.28, 1.05, 2.88, { seg: 8, cast: false });
  addCyl(0.045, 0.04, 0.11, F.potWhite, -2.63, 0.925, 2.94, { seg: 12, cast: false });
  addCyl(0.008, 0.008, 0.2, F.mint || F.blue, -2.64, 1.08, 2.94, { seg: 6, rz: 0.18, cast: false });
  block(-3.45, -2.5, 2.58, 3.09, 0, 0.99);
  // mirror + light bar
  addBox(0.76, 0.92, 0.025, M.woodDark, -2.98, 1.57, 3.065, { cast: false });
  addPlane(0.66, 0.82, basic({ map: mirrorTexture(), toneMapped: false }), -2.98, 1.57, 3.048, { ry: Math.PI });
  addBox(0.5, 0.045, 0.06, M.trim, -2.98, 2.11, 3.04, { cast: false });
  addPlane(0.44, 0.03, basic({ color: 0xfff3d8, toneMapped: false }), -2.98, 2.085, 3.035, { rx: Math.PI / 2 });
  // toilet
  fbox(-2.4, -2.12, 2.08, 2.54, 0.4, 0.82, M.ceramic);
  addBox(0.32, 0.4, 0.24, M.ceramic, -2.58, 0.2, 2.31);
  addSphere(0.26, M.ceramic, -2.6, 0.4, 2.31, { sx: 1.2, sy: 0.52, sz: 0.82, ws: 16, hs: 10 });
  addSphere(0.24, F.linen, -2.62, 0.45, 2.31, { sx: 1.14, sy: 0.16, sz: 0.8, ws: 16, hs: 8, cast: false });
  addCyl(0.03, 0.03, 0.012, M.chrome, -2.26, 0.828, 2.31, { seg: 12, cast: false });
  block(-2.82, -2.1, 2.02, 2.58, 0, 0.86);
  // shower — glass panels with slim dark frames
  fbox(-2.98, -2.1, 1.01, 1.9, 0.01, 0.06, M.ceramic);
  addBox(0.02, 1.95, 1.36, M.glass, -2.97, 1.04, 1.56, { cast: false });
  addBox(0.9, 1.95, 0.02, M.glass, -2.54, 1.04, 1.89, { cast: false });
  for (const [fx, fz] of [[-2.97, 0.88], [-2.97, 2.24], [-2.97, 1.9], [-2.1, 1.9]]) {
    addBox(0.04, 2.0, 0.04, M.darkMetal, fx, 1.02, fz, { cast: false });
  }
  addBox(0.04, 0.04, 1.4, M.darkMetal, -2.97, 2.0, 1.56, { cast: false });
  addBox(0.04, 0.04, 1.4, M.darkMetal, -2.97, 0.1, 1.56, { cast: false });
  addBox(0.9, 0.04, 0.04, M.darkMetal, -2.54, 2.0, 1.9, { cast: false });
  addBox(0.9, 0.04, 0.04, M.darkMetal, -2.54, 0.1, 1.9, { cast: false });
  addCyl(0.014, 0.014, 0.22, M.chrome, -2.86, 1.16, 1.92, { seg: 8, rz: Math.PI / 2, cast: false });
  addCyl(0.022, 0.022, 0.3, M.chrome, -2.24, 2.02, 1.45, { seg: 10, rz: Math.PI / 2 });
  addCyl(0.1, 0.1, 0.03, M.chrome, -2.42, 2.0, 1.45, { seg: 18 });
  addCyl(0.055, 0.055, 0.03, M.chrome, -2.13, 1.2, 1.45, { seg: 14, rx: Math.PI / 2 });
  addBox(0.16, 0.025, 0.3, M.ceramic, -2.14, 1.42, 1.2, { cast: false });
  addCyl(0.035, 0.035, 0.14, F.terra, -2.13, 1.5, 1.14, { seg: 12, cast: false });
  addCyl(0.032, 0.032, 0.12, F.sage, -2.13, 1.49, 1.26, { seg: 12, cast: false });
  block(-3.0, -2.1, 1.0, 1.92, 0, 2.05);
  // bath mat, basket, towel roll, ceiling light
  addPlane(0.56, 0.4, std('#e4d7c3', 0.98), -3.24, 0.032, 2.4, { rx: -Math.PI / 2 });
  addPlane(0.44, 0.28, F.sage, -3.24, 0.036, 2.4, { rx: -Math.PI / 2 });
  addCyl(0.16, 0.13, 0.4, std('#c9a878', 0.95), -3.33, 0.2, 1.22, { seg: 14 });
  addSphere(0.15, F.cream, -3.33, 0.43, 1.22, { sx: 1, sy: 0.45, sz: 1, ws: 14, hs: 8 });
  block(-3.5, -3.16, 1.05, 1.39, 0, 0.46);
  addCyl(0.17, 0.19, 0.055, M.trim, -2.82, 2.86, 2.05, { seg: 22, cast: false });
  addCyl(0.13, 0.13, 0.02, F.bulb, -2.82, 2.822, 2.05, { seg: 20, cast: false });

  return {};
}
