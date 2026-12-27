import * as THREE from './vendor/three.module.min.js';
import { clockTexture, tvTexture, skyTexture } from './textures.js';

/* Shared stair landing, ground-floor lobby, front door and taxi approach. */
export function buildLowerFloors(ctx) {
  const { scene, addBox, addCyl, addSphere, addPlane, addCollider, std, basic, M, labelPlane } = ctx;
  const floor2Y = -3.35;
  const floor1Y = -6.7;
  const wallMat = std('#d4d0c8', 0.96);
  const pale = std('#eee9df', 0.93);
  const teal = std('#526c69', 0.9);
  const wood = std('#79583f', 0.88);
  const brass = std('#b89051', 0.45, { metalness: 0.45 });
  const dark = std('#293337', 0.68);
  const plantMat = std('#52795c', 0.92);
  const outside = std('#778c88', 1);
  const wall = (x1, x2, z1, z2, y, h = 2.9, mat = wallMat, collide = true) => {
    addBox(x2 - x1, h, z2 - z1, mat, (x1 + x2) / 2, y + h / 2, (z1 + z2) / 2, { cast: false });
    if (collide) addCollider({ minX: x1, maxX: x2, minZ: z1, maxZ: z2, minY: y, maxY: y + h, blocksSight: true });
  };
  const floor = (x, z, y, w = 20.2, d = 11.1, mat = M.foyerFloor) => addBox(w, 0.12, d, mat, x, y - 0.06, z, { cast: false, receive: true });
  const lamp = (x, z, y, color = 0xffe4bd) => {
    addCyl(0.15, 0.2, 0.07, brass, x, y + 2.56, z, { cast: false });
    const bulb = new THREE.PointLight(color, 5.5, 7, 1.8);
    bulb.position.set(x, y + 2.38, z);
    scene.add(bulb);
  };
  const sign = (text, x, y, z, w = 1.7, ry = 0, h = 0.34) => labelPlane(text, w, h, x, y, z, ry, { bg: '#35494a', fg: '#f4ead4', border: '#bf9b62' });

  /* Framed window with a painted evening sky, used on the shared floors. */
  const skies = [skyTexture(0), skyTexture(1), skyTexture(2)];
  const addWindow = (x, y, z, w, h, facing, variant = 0) => {
    const ry = facing === '+z' ? 0 : facing === '-z' ? Math.PI : facing === '+x' ? Math.PI / 2 : -Math.PI / 2;
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    scene.add(g);
    addPlane(w, h, basic({ map: skies[variant % 3], toneMapped: false }), 0, 0, 0.012, { parent: g });
    addPlane(w, h, basic({ color: 0xffffff, transparent: true, opacity: 0.07, depthWrite: false }), 0, 0, 0.02, { parent: g });
    const fm = pale, t = 0.075;
    addBox(w + t * 2, t, 0.09, fm, 0, h / 2 + t / 2, 0.035, { parent: g, cast: false });
    addBox(w + t * 2, t, 0.09, fm, 0, -h / 2 - t / 2, 0.035, { parent: g, cast: false });
    addBox(t, h, 0.09, fm, -w / 2 - t / 2, 0, 0.035, { parent: g, cast: false });
    addBox(t, h, 0.09, fm, w / 2 + t / 2, 0, 0.035, { parent: g, cast: false });
    addBox(0.045, h, 0.055, fm, 0, 0, 0.04, { parent: g, cast: false });
    addBox(w, 0.04, 0.055, fm, 0, h * 0.12, 0.04, { parent: g, cast: false });
    addBox(w + t * 2 + 0.14, 0.055, 0.2, fm, 0, -h / 2 - t - 0.02, 0.085, { parent: g, cast: false });
    return g;
  };
  const doorMat = (x, z, y, color = '#5f7f79') => addBox(0.92, 0.025, 0.5, std(color, 0.96), x, y + 0.016, z, { cast: false });
  const pottedPlant = (x, z, y, scale = 1) => {
    addCyl(0.26 * scale, 0.2 * scale, 0.42 * scale, std('#b2765c', 0.9), x, y + 0.21 * scale, z, { cast: false });
    addCyl(0.045 * scale, 0.06 * scale, 0.66 * scale, plantMat, x, y + 0.7 * scale, z, { cast: false });
    for (let i = 0; i < 5; i++) {
      addSphere(0.24 * scale, plantMat, x + Math.sin(i * 1.25) * 0.2 * scale, y + (0.98 + (i % 2) * 0.12) * scale, z + Math.cos(i * 1.25) * 0.2 * scale, { sx: 0.72, sy: 0.5, sz: 0.72, ws: 8, hs: 6, cast: false });
    }
  };

  /* Floor 2: shared apartment landing and the stair down to the family lobby. */
  floor(0, 0.2, floor2Y, 20.2, 11.1, M.corridorFloor);
  addBox(20.2, 0.12, 11.1, M.ceiling, 0, floor2Y + 2.98, 0.2, { cast: false, receive: false });
  wall(-10.1, 10.1, -5.3, -5.06, floor2Y, 2.9, wallMat);
  wall(-10.1, -9.86, -5.3, 5.72, floor2Y, 2.9, wallMat);
  wall(9.86, 10.1, -5.3, 5.72, floor2Y, 2.9, wallMat);
  wall(-10.1, 10.1, 5.48, 5.72, floor2Y, 2.9, wallMat);
  wall(-10.1, 10.1, 3.08, 3.32, floor2Y, 2.9, pale);
  // Open doorway to stairs at the eastern end of the corridor.
  for (const [a, b] of [[-9.86, 8.42], [9.44, 9.86]]) wall(a, b, 3.08, 3.32, floor2Y, 2.9, pale);
  wall(-9.86, 9.86, 5.44, 5.7, floor2Y, 1.0, teal, false);
  wall(-9.86, -9.79, 3.32, 5.48, floor2Y, 1.0, teal, false);
  wall(9.79, 9.86, 3.32, 5.48, floor2Y, 1.0, teal, false);
  // Neighbor-door panels, frames and nameplates.
  ['2A', '2B', '2C'].forEach((plate, i) => {
    const x = [-5.05, 0.65, 6.2][i];
    addBox(1.08, 2.18, 0.08, wood, x, floor2Y + 1.09, 3.18, { cast: false });
    addBox(0.08, 2.28, 0.12, pale, x - 0.59, floor2Y + 1.14, 3.16, { cast: false });
    addBox(0.08, 2.28, 0.12, pale, x + 0.59, floor2Y + 1.14, 3.16, { cast: false });
    addBox(1.16, 0.1, 0.16, pale, x, floor2Y + 2.23, 3.16, { cast: false });
    addCyl(0.045, 0.045, 0.045, brass, x + 0.36, floor2Y + 1.02, 3.1, { ry: Math.PI / 2, cast: false });
    labelPlane(plate, 0.5, 0.22, x, floor2Y + 1.76, 3.235, 0, { bg: '#22343c', fg: '#f4ead4', border: '#bf9b62', radius: 12 });
    doorMat(x, 3.58, floor2Y, i % 2 ? '#5f7f79' : '#7d5f4b');
  });
  // Corridor windows over the street side of the shared landing.
  addWindow(-5.6, floor2Y + 1.74, 5.455, 2.35, 1.42, '-z', 0);
  addWindow(0.4, floor2Y + 1.74, 5.455, 2.35, 1.42, '-z', 1);
  addWindow(6.0, floor2Y + 1.74, 5.455, 1.55, 1.42, '-z', 2);
  // Stairwell landing: tiled accent, directional sign and handrail.
  floor(9.08, 4.37, floor2Y + 0.006, 1.55, 2.1, M.foyerFloor);
  sign('TẦNG 2  ·  CĂN HỘ', -2.2, floor2Y + 1.98, 3.35, 1.5, 0, 0.3);
  sign('↓  TẦNG 1', 8.93, floor2Y + 2.62, 3.35, 1.35, 0, 0.28);
  lamp(-5.8, 4.35, floor2Y); lamp(1.2, 4.35, floor2Y); lamp(7.9, 4.35, floor2Y);
  // Framed wall art, notice board, bench and plants give the landing domestic scale.
  addBox(1.1, 0.82, 0.06, std('#9b7957', 0.8), -1.55, floor2Y + 1.75, 5.3, { cast: false });
  addBox(0.94, 0.66, 0.025, std('#8f9c88', 0.8), -1.55, floor2Y + 1.75, 5.25, { cast: false });
  addBox(1.35, 0.86, 0.05, std('#7c5c41', 0.82), 3.1, floor2Y + 1.62, 5.3, { cast: false });
  addBox(1.2, 0.72, 0.025, std('#e3d6bd', 0.94), 3.1, floor2Y + 1.62, 5.26, { cast: false });
  for (const [nx, ny, nw, nc] of [[-0.3, 0.2, 0.34, '#d98e6a'], [0.08, 0.12, 0.3, '#9ae3cb'], [0.4, -0.18, 0.36, '#e8d8a8']]) {
    addBox(nw, nw * 0.72, 0.012, std(nc, 0.94), 3.1 + nx, floor2Y + 1.62 + ny, 5.24, { cast: false });
  }
  addBox(1.55, 0.13, 0.48, wood, 4.05, floor2Y + 0.48, 4.82, { cast: false });
  addBox(0.12, 0.44, 0.44, dark, 3.42, floor2Y + 0.22, 4.82, { cast: false });
  addBox(0.12, 0.44, 0.44, dark, 4.68, floor2Y + 0.22, 4.82, { cast: false });
  addCollider({ minX: 3.36, maxX: 4.74, minZ: 4.6, maxZ: 5.06, minY: floor2Y, maxY: floor2Y + 0.6, blocksSight: false });
  pottedPlant(-9.25, 4.95, floor2Y, 1.05);
  pottedPlant(7.45, 5.05, floor2Y, 0.9);
  // Wall-mounted fire extinguisher and corridor light switch.
  addCyl(0.095, 0.095, 0.42, std('#c4453a', 0.45), 7.35, floor2Y + 1.05, 3.38, { seg: 12, cast: false });
  addCyl(0.035, 0.045, 0.12, dark, 7.35, floor2Y + 1.32, 3.38, { seg: 10, cast: false });
  addBox(0.14, 0.2, 0.03, pale, -5.85, floor2Y + 1.2, 3.35, { cast: false });

  /* Floor 1: tiled entrance lobby, mailboxes, security desk and front door. */
  floor(0, 0.2, floor1Y, 20.2, 11.1, M.foyerFloor);
  // Outside apron and path extend south from the lobby.
  addBox(20.2, 0.1, 9.0, outside, 0, floor1Y - 0.08, 10.65, { cast: false, receive: true });
  addBox(3.0, 0.06, 9.4, M.corridorFloor, 0, floor1Y - 0.01, 10.45, { cast: false });
  addBox(20.2, 0.14, 11.1, M.ceiling, 0, floor1Y + 2.98, 0.2, { cast: false, receive: false });
  wall(-10.1, 10.1, -5.3, -5.06, floor1Y, 2.9, wallMat);
  wall(-10.1, -9.86, -5.3, 5.72, floor1Y, 2.9, wallMat);
  wall(9.86, 10.1, -5.3, 5.72, floor1Y, 2.9, wallMat);
  // Lobby has an open south-facing front entrance, with piers and a raised lintel.
  wall(-10.1, -1.05, 5.48, 5.72, floor1Y, 2.9, pale);
  wall(1.05, 10.1, 5.48, 5.72, floor1Y, 2.9, pale);
  wall(-1.05, 1.05, 5.48, 5.72, floor1Y + 2.18, 0.72, pale, false);
  // Lobby partitions and stair entry recess.
  wall(-10.08, -7.18, -1.15, -0.92, floor1Y, 2.9, wallMat);
  wall(-7.18, -7.0, -5.05, -1.15, floor1Y, 2.9, wallMat);
  wall(7.0, 7.18, -5.05, -1.15, floor1Y, 2.9, wallMat);
  wall(7.18, 10.08, -1.15, -0.92, floor1Y, 2.9, wallMat);
  // Front door leaf and glass sidelights, hinged on the west side.
  const frontDoorPivot = new THREE.Group();
  frontDoorPivot.position.set(-0.925, floor1Y, 5.55);
  scene.add(frontDoorPivot);
  addBox(1.85, 2.18, 0.14, wood, 0.925, 1.09, 0, { parent: frontDoorPivot, cast: false });
  addBox(0.7, 1.45, 0.04, std('#83a4a0', 0.24, { transparent: true, opacity: 0.5 }), 0.925, 1.49, -0.1, { parent: frontDoorPivot, cast: false });
  addBox(0.12, 0.12, 0.07, brass, 1.645, 1.05, -0.12, { parent: frontDoorPivot, cast: false });
  const frontDoorCollider = addCollider({
    minX: -0.98, maxX: 0.98, minZ: 5.46, maxZ: 5.64,
    minY: floor1Y, maxY: floor1Y + 2.2, blocksSight: true, owner: 'frontdoor',
  });
  // Mailboxes and security counter.
  for (let i = 0; i < 8; i++) {
    const x = -8.65 + (i % 4) * 0.68;
    const y = floor1Y + 1.75 - Math.floor(i / 4) * 0.58;
    addBox(0.58, 0.48, 0.18, i % 2 ? teal : wood, x, y, -1.0, { cast: false });
    addBox(0.06, 0.06, 0.025, brass, x + 0.16, y, -0.89, { cast: false });
  }
  addBox(2.7, 0.92, 0.86, wood, 0, floor1Y + 0.5, -2.5, { cast: false });
  addBox(2.82, 0.12, 0.94, pale, 0, floor1Y + 1.02, -2.5, { cast: false });
  addBox(0.62, 0.42, 0.04, dark, 0, floor1Y + 1.45, -2.95, { cast: false });
  addBox(0.55, 0.31, 0.03, std('#8ab5a8', 0.4, { emissive: 0x143c33, emissiveIntensity: 0.35 }), 0, floor1Y + 1.45, -2.91, { cast: false });
  // Ground-floor apartments either side of the service desk (entrances locked to visitors).
  [['1A', -5.1], ['1B', 5.1]].forEach(([plate, x]) => {
    addBox(1.12, 2.2, 0.09, wood, x, floor1Y + 1.1, -5.015, { cast: false });
    addBox(1.26, 0.12, 0.16, pale, x, floor1Y + 2.26, -5.0, { cast: false });
    addBox(0.1, 2.3, 0.16, pale, x - 0.62, floor1Y + 1.15, -5.0, { cast: false });
    addBox(0.1, 2.3, 0.16, pale, x + 0.62, floor1Y + 1.15, -5.0, { cast: false });
    addCyl(0.045, 0.045, 0.05, brass, x + 0.38, floor1Y + 1.03, -4.94, { ry: Math.PI / 2, cast: false });
    labelPlane(plate, 0.5, 0.22, x, floor1Y + 1.78, -4.93, 0, { bg: '#22343c', fg: '#f4ead4', border: '#bf9b62', radius: 12 });
    doorMat(x, -4.55, floor1Y, '#6b5646');
  });
  // Building directory, intercom and parcel bench.
  addBox(1.5, 1.1, 0.05, std('#7c5c41', 0.82), -2.4, floor1Y + 1.7, -5.02, { cast: false });
  addBox(1.36, 0.96, 0.025, std('#e8dfcc', 0.94), -2.4, floor1Y + 1.7, -4.98, { cast: false });
  for (let r = 0; r < 4; r++) {
    addBox(1.12, 0.025, 0.012, std('#596f70', 0.9), -2.4, floor1Y + 2.03 - r * 0.21, -4.965, { cast: false });
    addBox(0.2, 0.07, 0.014, std(r === 0 ? '#c47a5c' : '#9ab8ad', 0.9), -2.82, floor1Y + 2.03 - r * 0.21, -4.96, { cast: false });
  }
  addBox(0.16, 0.26, 0.05, dark, 1.62, floor1Y + 1.45, 5.42, { cast: false });
  addBox(0.1, 0.1, 0.02, std('#9ae3cb', 0.4, { emissive: 0x1d5a4b, emissiveIntensity: 0.8 }), 1.62, floor1Y + 1.51, 5.39, { cast: false });
  addBox(1.3, 0.1, 0.46, wood, 3.0, floor1Y + 0.52, 5.18, { cast: false });
  addBox(0.12, 0.5, 0.42, dark, 2.4, floor1Y + 0.25, 5.18, { cast: false });
  addBox(0.12, 0.5, 0.42, dark, 3.6, floor1Y + 0.25, 5.18, { cast: false });
  addBox(0.42, 0.3, 0.34, std('#b98d62', 0.9), 2.75, floor1Y + 0.72, 5.16, { cast: false });
  addBox(0.34, 0.24, 0.3, std('#d3c3a2', 0.9), 3.25, floor1Y + 0.69, 5.16, { cast: false });
  addCollider({ minX: 2.34, maxX: 3.66, minZ: 4.94, maxZ: 5.42, minY: floor1Y, maxY: floor1Y + 0.62, blocksSight: false });
  doorMat(0, 5.12, floor1Y, '#3f6a68');
  // Lobby benches along the west wall and a shoe rack by the stair.
  addBox(0.46, 0.12, 1.72, wood, -9.58, floor1Y + 0.5, 0.9, { cast: false });
  addBox(0.12, 0.46, 0.12, dark, -9.58, floor1Y + 0.23, 0.14, { cast: false });
  addBox(0.12, 0.46, 0.12, dark, -9.58, floor1Y + 0.23, 1.66, { cast: false });
  addBox(0.46, 0.08, 1.72, teal, -9.58, floor1Y + 0.6, 0.9, { cast: false });
  addBox(0.4, 0.06, 0.95, wood, 7.42, floor1Y + 0.06, 1.3, { cast: false });
  // Large potted plants and lobby benches.
  for (const [x, z] of [[-8.1, 3.8], [8.1, 3.8], [-8.2, -4.3], [8.2, -4.3]]) {
    addCyl(0.34, 0.28, 0.48, std('#b2765c', 0.9), x, floor1Y + 0.24, z, { cast: false });
    addCyl(0.055, 0.08, 0.85, plantMat, x, floor1Y + 0.88, z, { cast: false });
    for (let i = 0; i < 5; i++) addSphere(0.3, plantMat, x + Math.sin(i * 1.25) * 0.27, floor1Y + 1.25 + (i % 2) * 0.16, z + Math.cos(i * 1.25) * 0.25, { sx: 0.7, sy: 0.48, sz: 0.7, ws: 8, hs: 6, cast: false });
  }
  // Waiting lounge straight off the stair: sofa, coffee table and TV console.
  addBox(3.9, 0.035, 3.0, std('#6d574a', 0.94), -4.2, floor1Y + 0.03, 1.5, { cast: false });
  addBox(2.25, 0.5, 0.48, wood, -4.2, floor1Y + 0.29, 0.3, { cast: false });
  addBox(2.33, 0.08, 0.54, dark, -4.2, floor1Y + 0.58, 0.3, { cast: false });
  addBox(1.74, 1.0, 0.09, dark, -4.2, floor1Y + 1.42, 0.35, { cast: false });
  addPlane(1.58, 0.86, basic({ map: tvTexture(), toneMapped: false }), -4.2, floor1Y + 1.42, 0.405, { ry: 0 });
  addCollider({ minX: -5.4, maxX: -3.0, minZ: 0.02, maxZ: 0.72, minY: floor1Y, maxY: floor1Y + 1.96, blocksSight: false });
  // sofa faces the TV (north)
  addBox(2.7, 0.4, 0.92, teal, -4.2, floor1Y + 0.3, 2.55, { cast: false });
  addBox(2.66, 0.18, 0.78, std('#6a8a84', 0.92), -4.2, floor1Y + 0.58, 2.5, { cast: false });
  addBox(2.7, 0.9, 0.22, teal, -4.2, floor1Y + 0.7, 3.02, { cast: false });
  for (const sx of [-5.57, -2.83]) addBox(0.22, 0.66, 0.94, teal, sx, floor1Y + 0.5, 2.55, { cast: false });
  for (const [cx, cm] of [[-4.95, '#c98f6d'], [-3.45, '#d9c39c']]) {
    addBox(0.48, 0.38, 0.14, std(cm, 0.92), cx, floor1Y + 0.79, 2.86, { rx: -0.14, cast: false });
  }
  addCollider({ minX: -5.7, maxX: -2.7, minZ: 2.34, maxZ: 3.16, minY: floor1Y, maxY: floor1Y + 1.18, blocksSight: false });
  // coffee table
  addBox(1.35, 0.09, 0.68, wood, -4.2, floor1Y + 0.42, 1.52, { cast: false });
  for (const [tx, tz] of [[-4.78, 1.26], [-3.62, 1.26], [-4.78, 1.78], [-3.62, 1.78]]) {
    addCyl(0.03, 0.025, 0.42, dark, tx, floor1Y + 0.21, tz, { seg: 8, cast: false });
  }
  addCyl(0.12, 0.14, 0.07, std('#c97a58', 0.8), -4.52, floor1Y + 0.5, 1.52, { seg: 14, cast: false });
  addCyl(0.07, 0.1, 0.14, plantMat, -4.52, floor1Y + 0.6, 1.52, { seg: 10, cast: false });
  addCollider({ minX: -4.9, maxX: -3.5, minZ: 1.16, maxZ: 1.88, minY: floor1Y, maxY: floor1Y + 0.7, blocksSight: false });
  // wall clock above the front door — directly on the sprint line out.
  addCyl(0.36, 0.36, 0.07, dark, 0, floor1Y + 2.51, 5.43, { rx: Math.PI / 2, seg: 28, cast: false });
  addPlane(0.66, 0.66, basic({ map: clockTexture(6, 30), transparent: true, toneMapped: false }), 0, floor1Y + 2.51, 5.385, { ry: Math.PI });

  addBox(2.2, 0.14, 0.52, wood, -4.0, floor1Y + 0.52, 3.9, { cast: false });
  addBox(0.13, 0.5, 0.45, dark, -4.9, floor1Y + 0.25, 3.9, { cast: false });
  addBox(0.13, 0.5, 0.45, dark, -3.1, floor1Y + 0.25, 3.9, { cast: false });
  sign('SẢNH CHUNG  ·  LỐI RA', -4.6, floor1Y + 2.28, 5.44, 2.3, Math.PI);
  sign('QUẦY BẢO VỆ', 0, floor1Y + 2.05, -2.0, 1.55);
  lamp(-5.2, 1.2, floor1Y); lamp(0, 1.2, floor1Y); lamp(5.2, 1.2, floor1Y); lamp(8.1, 4.3, floor1Y);
  /* Stairwell between floor 2 and floor 1: one straight flight along the east wall. */
  const stairCount = 10, stairRun = 2.0, stairX = 9.34, stairW = 0.78, stairRailX = 8.9;
  const stairDrop = (floor2Y - floor1Y) / stairCount;
  for (let i = 0; i < stairCount; i++) {
    const top = floor2Y - (i + 1) * stairDrop;
    const z = 3.34 + (i + 0.5) * (stairRun / stairCount);
    addBox(stairW, 0.07, stairRun / stairCount + 0.02, wood, stairX, top - 0.035, z, { cast: false });
    addBox(stairW, stairDrop, 0.03, std('#8a6a50', 0.9), stairX, top - 0.035 - stairDrop / 2, z - stairRun / stairCount / 2, { cast: false });
    addBox(stairW - 0.08, 0.02, 0.14, std('#b48a63', 0.9), stairX, top + 0.005, z, { cast: false });
  }
  const railSlope = Math.atan2(floor2Y - floor1Y, stairRun);
  const railLen = Math.hypot(stairRun, floor2Y - floor1Y);
  for (const t of [0.03, 0.34, 0.66, 0.97]) {
    const z = 3.34 + t * stairRun;
    const y = floor2Y - t * (floor2Y - floor1Y);
    addBox(0.055, 0.95, 0.055, dark, stairRailX, y + 0.47, z, { cast: false });
    addBox(0.03, 0.03, 0.62, dark, stairRailX, y + 0.3, z, { cast: false });
  }
  addBox(0.075, 0.075, railLen, wood, stairRailX, (floor2Y + floor1Y) / 2 + 1.0, 3.34 + stairRun / 2, { rx: railSlope, cast: false });
  // Stairwell window on the east wall and direction sign.
  addWindow(9.85, floor2Y + 1.62, 4.3, 1.3, 1.3, '-x', 1);
  addWindow(9.85, floor1Y + 1.62, 4.3, 1.3, 1.3, '-x', 2);
  labelPlane('↑ TẦNG 2', 1.1, 0.3, 9.845, floor1Y + 2.3, 4.3, -Math.PI / 2, { bg: '#35494a', fg: '#f4ead4', border: '#bf9b62' });

  /* Exterior approach: lit taxi, driver, curb, street lamps and a small rain-shelter canopy. */
  addBox(5.8, 0.12, 1.96, dark, 0, floor1Y - 0.01, 14.36, { cast: false });
  const taxiYellow = std('#e4b84f', 0.42);
  addBox(3.1, 0.56, 1.42, taxiYellow, 0, floor1Y + 0.66, 14.3, { cast: false });
  addBox(1.92, 0.58, 1.26, taxiYellow, 0, floor1Y + 1.16, 14.3, { cast: false });
  addBox(1.72, 0.08, 1.12, taxiYellow, 0, floor1Y + 1.48, 14.3, { cast: false });
  const carGlass = std('#a8c3c0', 0.2, { transparent: true, opacity: 0.58 });
  addBox(1.7, 0.4, 0.05, carGlass, 0, floor1Y + 1.2, 13.65, { cast: false, rx: -0.22 });
  addBox(1.7, 0.4, 0.05, carGlass, 0, floor1Y + 1.2, 14.95, { cast: false, rx: 0.22 });
  for (const gx of [-0.97, 0.97]) addBox(0.05, 0.38, 0.92, carGlass, gx, floor1Y + 1.2, 14.3, { cast: false });
  for (const wx of [-1.02, 1.02]) {
    for (const wz of [13.74, 14.86]) {
      addCyl(0.33, 0.33, 0.2, dark, wx, floor1Y + 0.33, wz, { rx: Math.PI / 2, seg: 18, cast: false });
      addCyl(0.16, 0.16, 0.22, std('#9aa6a8', 0.45, { metalness: 0.4 }), wx, floor1Y + 0.33, wz, { rx: Math.PI / 2, seg: 12, cast: false });
    }
  }
  for (const hx of [-1.08, 1.08]) {
    addBox(0.44, 0.15, 0.06, std('#fff4d2', 0.3, { emissive: 0xffe8a8, emissiveIntensity: 1.2 }), hx, floor1Y + 0.72, 13.58, { cast: false });
    addBox(0.42, 0.13, 0.06, std('#d65a45', 0.4, { emissive: 0x8e2418, emissiveIntensity: 0.6 }), hx, floor1Y + 0.72, 15.02, { cast: false });
  }
  addBox(2.9, 0.12, 0.12, std('#2b3438', 0.6), 0, floor1Y + 0.4, 13.57, { cast: false });
  addBox(0.64, 0.2, 0.26, std('#f5e8c8', 0.36, { emissive: 0xffe7ad, emissiveIntensity: 0.7 }), 0, floor1Y + 1.63, 14.3, { cast: false });
  labelPlane('TAXI', 0.56, 0.14, 0, floor1Y + 1.63, 14.165, Math.PI, { bg: '#22323b', fg: '#ffe5a6', accent: null, radius: 10 });
  // Driver waiting by the car under the street light.
  const skin = std('#d7a47c', 0.82), jacket = std('#3f5d63', 0.86), trousers = std('#2b3338', 0.9);
  for (const lx of [-2.28, -2.1]) addCyl(0.072, 0.085, 0.8, trousers, lx, floor1Y + 0.4, 14.0, { seg: 10, cast: false });
  addCyl(0.2, 0.24, 0.64, jacket, -2.19, floor1Y + 1.08, 14.0, { seg: 12, cast: false });
  addCyl(0.055, 0.065, 0.56, jacket, -2.45, floor1Y + 1.05, 14.0, { rz: -0.16, seg: 9, cast: false });
  addCyl(0.055, 0.065, 0.54, jacket, -1.92, floor1Y + 1.34, 14.0, { rz: 1.1, seg: 9, cast: false });
  addSphere(0.045, skin, -1.7, floor1Y + 1.58, 14.0, { ws: 10, hs: 8, cast: false });
  addSphere(0.135, skin, -2.19, floor1Y + 1.55, 14.0, { ws: 12, hs: 10, cast: false });
  addCyl(0.15, 0.15, 0.06, dark, -2.19, floor1Y + 1.67, 14.0, { seg: 14, cast: false });
  addBox(0.2, 0.03, 0.18, dark, -2.19, floor1Y + 1.64, 13.87, { cast: false });
  labelPlane('TÀI XẾ', 0.8, 0.2, -2.19, floor1Y + 2.05, 13.99, Math.PI, { bg: '#22343c', fg: '#f4ead4', border: '#bf9b62', radius: 14 });
  const taxiLight = new THREE.PointLight(0xffd26a, 8, 8, 1.8);
  taxiLight.position.set(0, floor1Y + 2.1, 14.1);
  scene.add(taxiLight);
  // Exterior gate canopy and lamp posts.
  addBox(3.8, 0.16, 2.0, wood, 0, floor1Y + 2.65, 6.0, { cast: false });
  for (const x of [-1.75, 1.75]) addBox(0.12, 2.62, 0.12, wood, x, floor1Y + 1.31, 6.0, { cast: false });
  for (const x of [-4.7, 4.7]) {
    addCyl(0.065, 0.09, 2.8, dark, x, floor1Y + 1.4, 10.6, { cast: false });
    addSphere(0.2, std('#fff0c6', 0.35, { emissive: 0xffd983, emissiveIntensity: 1.8 }), x, floor1Y + 2.82, 10.6, { cast: false });
    const street = new THREE.PointLight(0xffd99a, 3.4, 5, 1.9);
    street.position.set(x, floor1Y + 2.55, 10.6); scene.add(street);
  }

  return {
    floors: { 2: floor2Y, 1: floor1Y },
    taxi: { x: 0, z: 14.3, y: floor1Y },
    frontDoor: { x: 0, z: 5.55, y: floor1Y },
    frontDoorPivot,
    frontDoorCollider,
  };
}
