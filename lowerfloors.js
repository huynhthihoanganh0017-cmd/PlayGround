import * as THREE from './vendor/three.module.min.js';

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
  const stairSteps = (x, z, y, count, dx, dz, dy, material) => {
    for (let i = 0; i < count; i++) {
      addBox(dx, 0.16, dz, material, x + (dx > dz ? i * 0.34 : 0), y - i * dy, z + (dz >= dx ? i * 0.34 : 0), { cast: false });
    }
  };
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
  const sign = (text, x, y, z, w = 1.7) => labelPlane(text, w, 0.34, x, y, z, 0, { bg: '#35494a', fg: '#f4ead4', border: '#bf9b62' });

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
  // Neighbor-door panels and frames.
  for (const x of [-5.05, 0.65, 6.2]) {
    addBox(1.08, 2.18, 0.08, wood, x, floor2Y + 1.09, 3.18, { cast: false });
    addBox(0.08, 2.28, 0.12, pale, x - 0.59, floor2Y + 1.14, 3.16, { cast: false });
    addBox(0.08, 2.28, 0.12, pale, x + 0.59, floor2Y + 1.14, 3.16, { cast: false });
    addCyl(0.045, 0.045, 0.045, brass, x + 0.36, floor2Y + 1.02, 3.1, { ry: Math.PI / 2, cast: false });
  }
  // Stairwell landing: broad, visible treads, railings and directional sign.
  floor(9.08, 4.37, floor2Y, 1.55, 2.1, M.foyerFloor);
  stairSteps(8.12, 3.7, floor2Y - 0.02, 7, 0.84, 0.38, 0.34, wood);
  addBox(0.08, 1.02, 2.9, brass, 7.95, floor2Y + 0.44, 4.26, { cast: false });
  addBox(0.08, 1.02, 2.9, brass, 8.95, floor2Y + 0.44, 4.26, { cast: false });
  sign('TẦNG 2  ·  CĂN HỘ', 0, floor2Y + 2.25, 3.02, 2.25);
  sign('↓  TẦNG 1', 8.95, floor2Y + 2.35, 3.0, 1.35);
  lamp(-5.8, 4.35, floor2Y); lamp(1.2, 4.35, floor2Y); lamp(8.0, 4.35, floor2Y);
  // Simple framed wall art and bench give the shared landing domestic scale.
  addBox(1.1, 0.82, 0.06, std('#9b7957', 0.8), -1.55, floor2Y + 1.75, 5.3, { cast: false });
  addBox(0.94, 0.66, 0.025, std('#8f9c88', 0.8), -1.55, floor2Y + 1.75, 5.25, { cast: false });
  addBox(1.55, 0.13, 0.48, wood, 4.05, floor2Y + 0.48, 4.82, { cast: false });
  addBox(0.12, 0.44, 0.44, dark, 3.42, floor2Y + 0.22, 4.82, { cast: false });
  addBox(0.12, 0.44, 0.44, dark, 4.68, floor2Y + 0.22, 4.82, { cast: false });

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
  // Front door leaf and glass sidelights.
  addBox(1.85, 2.18, 0.14, wood, 0, floor1Y + 1.09, 5.55, { cast: false });
  addBox(0.7, 1.45, 0.04, std('#83a4a0', 0.24, { transparent: true, opacity: 0.5 }), 0, floor1Y + 1.49, 5.45, { cast: false });
  addBox(0.12, 0.12, 0.07, brass, 0.72, floor1Y + 1.05, 5.43, { cast: false });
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
  // Large potted plants and lobby benches.
  for (const [x, z] of [[-8.1, 3.8], [8.1, 3.8], [-8.2, -4.3], [8.2, -4.3]]) {
    addCyl(0.34, 0.28, 0.48, std('#b2765c', 0.9), x, floor1Y + 0.24, z, { cast: false });
    addCyl(0.055, 0.08, 0.85, plantMat, x, floor1Y + 0.88, z, { cast: false });
    for (let i = 0; i < 5; i++) addSphere(0.3, plantMat, x + Math.sin(i * 1.25) * 0.27, floor1Y + 1.25 + (i % 2) * 0.16, z + Math.cos(i * 1.25) * 0.25, { sx: 0.7, sy: 0.48, sz: 0.7, ws: 8, hs: 6, cast: false });
  }
  addBox(2.2, 0.14, 0.52, wood, -4.0, floor1Y + 0.52, 3.9, { cast: false });
  addBox(0.13, 0.5, 0.45, dark, -4.9, floor1Y + 0.25, 3.9, { cast: false });
  addBox(0.13, 0.5, 0.45, dark, -3.1, floor1Y + 0.25, 3.9, { cast: false });
  sign('SẢNH CHUNG  ·  LỐI RA', 0, floor1Y + 2.35, 5.38, 2.6);
  sign('QUẦY BẢO VỆ', 0, floor1Y + 2.05, -2.0, 1.55);
  lamp(-5.2, 1.2, floor1Y); lamp(0, 1.2, floor1Y); lamp(5.2, 1.2, floor1Y);
  // Stairwell back to floor 2, visually aligned with the shared landing above.
  stairSteps(8.12, 3.7, floor1Y + 3.26, 7, 0.84, 0.38, 0.34, wood);
  addBox(0.08, 1.02, 2.9, brass, 7.95, floor1Y + 3.7, 4.26, { cast: false });
  addBox(0.08, 1.02, 2.9, brass, 8.95, floor1Y + 3.7, 4.26, { cast: false });

  /* Exterior approach: lit taxi, curb, street lamps and a small rain-shelter canopy. */
  addBox(5.8, 0.12, 2.2, dark, 0, floor1Y - 0.01, 14.6, { cast: false });
  addBox(3.15, 0.18, 1.38, std('#e4b84f', 0.48), 0, floor1Y + 0.72, 14.3, { cast: false });
  addBox(2.0, 0.68, 1.25, std('#e4b84f', 0.42), 0, floor1Y + 1.12, 14.3, { cast: false });
  addBox(1.78, 0.49, 0.08, std('#a8c3c0', 0.22, { transparent: true, opacity: 0.67 }), 0, floor1Y + 1.55, 13.66, { cast: false });
  addBox(0.82, 0.43, 0.08, std('#a8c3c0', 0.22, { transparent: true, opacity: 0.67 }), -0.55, floor1Y + 1.53, 14.93, { cast: false });
  addBox(0.82, 0.43, 0.08, std('#a8c3c0', 0.22, { transparent: true, opacity: 0.67 }), 0.55, floor1Y + 1.53, 14.93, { cast: false });
  addCyl(0.34, 0.34, 0.18, dark, -0.95, floor1Y + 0.34, 14.3, { rx: Math.PI / 2, cast: false });
  addCyl(0.34, 0.34, 0.18, dark, 0.95, floor1Y + 0.34, 14.3, { rx: Math.PI / 2, cast: false });
  addBox(1.1, 0.08, 0.05, std('#f5e8c8', 0.36, { emissive: 0xffe7ad, emissiveIntensity: 1.1 }), 0, floor1Y + 1.1, 13.61, { cast: false });
  addBox(0.5, 0.32, 0.28, dark, 0.5, floor1Y + 1.55, 14.3, { cast: false });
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
  };
}
