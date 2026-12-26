import * as THREE from './vendor/three.module.min.js';
import {
  signTexture, photoTexture, tvTexture, ticketTexture, clockTexture, artTexture, bathTileTexture, rugTexture,
} from './textures.js';
import { buildApartment } from './apartment.js';
import { buildHallway } from './hallway.js';

export const ITEM_META = [
  { id: 'bag', name: 'Va li về quê', short: 'Va li', detail: 'Chiếc va li đã sẵn sàng — mang theo về quê thôi.', prompt: 'Nhặt va li về quê', pos: [-7.05, 0.48, 0.72] },
  { id: 'ticket', name: 'Vé xe khách', short: 'Vé xe', detail: 'Vé xe quê 06:30 — không thể quên.', prompt: 'Lấy vé xe khách', pos: [-4.78, 0.84, -0.38] },
  { id: 'photo', name: 'Ảnh gia đình', short: 'Ảnh gia đình', detail: 'Tấm ảnh gia đình — đi đâu cũng phải mang theo.', prompt: 'Lấy ảnh gia đình', pos: [-7.42, 0.7, -0.72] },
];

export function buildProps(kit) {
  const { scene, addBox, addCyl, addSphere, addPlane, addCollider, std, basic, M, T } = kit;

  const F = {
    sage: std('#7f9f8b', 0.93), sageLight: std('#93b09d', 0.93), sageDark: std('#5d7f6f', 0.93),
    cream: std('#eee5d5', 0.9), linen: std('#f3eee4', 0.95), duvet: std('#e9e0d1', 0.97),
    terra: std('#c97a5e', 0.9), terraDark: std('#a85f47', 0.9), mustard: std('#d9a85a', 0.9),
    navy: std('#2f4b5b', 0.9), charcoal: std('#3a3f42', 0.86), stone: std('#e6e2da', 0.5),
    cabinet: std('#5f7f73', 0.86), cabinetLight: std('#6f9082', 0.86),
    steel: std('#b6c0c3', 0.32, { metalness: 0.7 }), darkGlass: std('#1c2226', 0.25),
    leaf: std('#4f7a5c', 0.9), leaf2: std('#6f9779', 0.9), leafDark: std('#3d6450', 0.9),
    pot: std('#c68163', 0.9), potWhite: std('#e8e1d4', 0.86), soil: std('#4b3a2d', 0.98),
    lampShade: std('#fff1d2', 0.85, { emissive: 0xffc57a, emissiveIntensity: 1.25 }),
    bulb: basic({ color: 0xfff0c6, toneMapped: false }),
    marble: std('#eeebe5', 0.4),
    pink: std('#e8b7a5', 0.9), blue: std('#88a6b8', 0.9), yellow: std('#d8b25f', 0.9),
  };
  F.rugMat = new THREE.MeshStandardMaterial({ map: T.rug, roughness: 0.98 });

  /* shared helpers exposed to room builders */
  const label = (text, w, h, parent, x, y, z, ry, texOpts = {}) => {
    return addPlane(w, h, basic({ map: signTexture(text, texOpts), transparent: true, toneMapped: false }), x, y, z, { parent, ry });
  };
  const block = (x1, x2, z1, z2, y0, y1, owner = null) => addCollider({
    minX: x1, maxX: x2, minZ: z1, maxZ: z2, minY: y0, maxY: y1, owner, blocksSight: false,
  });
  const fbox = (x1, x2, z1, z2, y0, y1, mat, o = {}) => {
    return addBox(x2 - x1, y1 - y0, z2 - z1, mat, (x1 + x2) / 2, (y0 + y1) / 2, (z1 + z2) / 2, o);
  };
  const vcyl = (x, z, r, y0, y1, mat, o = {}) => addCyl(r, r, y1 - y0, mat, x, (y0 + y1) / 2, z, { seg: o.seg || 14, ...o });

  function makePlant(x, z, scale = 1, potMat = F.pot, tall = 1) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.scale.setScalar(scale);
    scene.add(g);
    addCyl(0.24, 0.18, 0.42, potMat, 0, 0.21, 0, { parent: g, seg: 14 });
    addCyl(0.25, 0.25, 0.05, potMat, 0, 0.435, 0, { parent: g, seg: 14 });
    addCyl(0.205, 0.205, 0.025, F.soil, 0, 0.455, 0, { parent: g, seg: 14, cast: false });
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + (i % 2) * 0.35;
      const h = (0.28 + (i % 3) * 0.2 + (i % 2) * 0.12) * tall;
      const rad = 0.34 + (i % 3) * 0.1;
      const leafMat = i % 3 === 0 ? F.leafDark : i % 2 ? F.leaf : F.leaf2;
      const lm = addSphere(1, leafMat, Math.cos(a) * rad, 0.62 + h, Math.sin(a) * rad, {
        parent: g, sx: 0.17, sy: 0.035, sz: 0.4, ry: Math.PI / 2 - a, rx: -0.32 - (i % 3) * 0.14, ws: 9, hs: 6,
      });
      lm.castShadow = false;
      addCyl(0.016, 0.02, h + 0.2, F.leafDark, Math.cos(a) * 0.07, 0.5 + (h + 0.2) / 2, Math.sin(a) * 0.07,
        { parent: g, seg: 6, rz: -Math.cos(a) * 0.32, rx: Math.sin(a) * 0.32, cast: false });
    }
    return g;
  }

  const ctx = {
    ...kit, F, label, block, fbox, vcyl, makePlant,
  };
  const apartment = buildApartment(ctx);
  const hallway = buildHallway(ctx);

  return {
    items: hallway.items,
    door: hallway.door,
    doorPivot: hallway.doorPivot,
    doorCollider: hallway.doorCollider,
    lockedDoors: hallway.lockedDoors,
    update: hallway.update,
    kitchen: apartment,
  };
}
