import * as THREE from './vendor/three.module.min.js';
import {
  woodTexture, tilesTexture, bathTileTexture, skyTexture, signTexture, rugTexture,
} from './textures.js';
import { buildProps } from './furniture.js';
import { buildLowerFloors } from './lowerfloors.js';
import { buildExterior } from './exterior.js';

export const EYE_HEIGHT = 1.62;
export const PLAYER_RADIUS = 0.26;
export const CEILING_Y = 2.9;
export const SPAWN = { x: -4.9, z: 1.02, yaw: Math.PI - 0.055 };

export function buildWorld(scene, renderer, { mobile = false } = {}) {
  const colliders = [];
  const addCollider = (c) => {
    const col = { enabled: true, blocksSight: false, owner: null, ...c };
    colliders.push(col);
    return col;
  };

  const std = (color, roughness = 0.88, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, ...extra });
  const basic = (opts) => new THREE.MeshBasicMaterial(opts);

  /* ── textures ─────────────────────────────────────────── */
  const T = {
    wood: woodTexture([4.2, 4.3]),
    foyerTiles: tilesTexture({ cols: 2, repeat: [1.35, 1.0], base: ['#d6d1c8', '#cdc8bd', '#dcd8cf'], grout: '#a49d92', seed: 5 }),
    corridorTiles: tilesTexture({ cols: 4, repeat: [9, 1.1], base: ['#ddd5c6', '#d4cbbc', '#e3dbcd', '#d8cfc0'], grout: '#a69c8b', accent: 'rgba(180,113,88,.5)', seed: 9 }),
    bathTiles: bathTileTexture([1.9, 2.6]),
    rug: rugTexture(),
    sky1: skyTexture(0),
    sky2: skyTexture(1),
    sky3: skyTexture(2),
  };
  [T.wood, T.foyerTiles, T.corridorTiles, T.bathTiles].forEach((t) => { t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); });

  /* ── materials ────────────────────────────────────────── */
  const M = {
    wall: std('#d2d0cb', 0.95),
    wallOuter: std('#dbd7cf', 0.95),
    wallBed: std('#d9d5cd', 0.95),
    ceiling: std('#f4f0e8', 1, { roughness: 1 }),
    trim: std('#f5f2ec', 0.72),
    door: std('#f7f4ee', 0.52),
    doorPanel: std('#eae6dd', 0.6),
    doorGreen: std('#7e9988', 0.6),
    doorBlue: std('#8495a3', 0.6),
    wainscot: std('#50696b', 0.86),
    woodDark: std('#6a4a34', 0.78),
    woodMid: std('#9c6e48', 0.8),
    woodLight: std('#c49b6f', 0.82),
    gold: std('#c9a25c', 0.34, { metalness: 0.65 }),
    chrome: std('#c5ced2', 0.28, { metalness: 0.7 }),
    darkMetal: std('#2d3a3f', 0.55, { metalness: 0.4 }),
    white: std('#f2efe9', 0.7),
    black: std('#202426', 0.72),
    ceramic: std('#f7f6f2', 0.25),
    glass: std('#cfe7e8', 0.08, { transparent: true, opacity: 0.24, depthWrite: false }),
    woodFloor: new THREE.MeshStandardMaterial({ map: T.wood, roughness: 0.82 }),
    foyerFloor: new THREE.MeshStandardMaterial({ map: T.foyerTiles, roughness: 0.78 }),
    corridorFloor: new THREE.MeshStandardMaterial({ map: T.corridorTiles, roughness: 0.74 }),
    bathFloor: new THREE.MeshStandardMaterial({ map: T.bathTiles, roughness: 0.6 }),
    slug: std('#4b5a60', 0.95),
  };

  /* ── primitive helpers ────────────────────────────────── */
  function addBox(w, h, d, material, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    m.position.set(x, y, z);
    m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    m.castShadow = o.cast !== undefined ? o.cast : true;
    m.receiveShadow = o.receive !== undefined ? o.receive : true;
    (o.parent || scene).add(m);
    return m;
  }
  function addCyl(rt, rb, h, material, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, o.seg || 16, 1, !!o.open), material);
    m.position.set(x, y, z);
    m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    m.castShadow = o.cast !== undefined ? o.cast : true;
    m.receiveShadow = o.receive !== undefined ? o.receive : true;
    (o.parent || scene).add(m);
    return m;
  }
  function addSphere(r, material, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, o.ws || 16, o.hs || 12, o.phiStart || 0, o.phiLength || Math.PI * 2, o.thetaStart || 0, o.thetaLength === undefined ? Math.PI : o.thetaLength), material);
    m.position.set(x, y, z);
    m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    m.scale.set(o.sx || 1, o.sy || 1, o.sz || 1);
    m.castShadow = o.cast !== undefined ? o.cast : true;
    m.receiveShadow = o.receive !== undefined ? o.receive : false;
    (o.parent || scene).add(m);
    return m;
  }
  function addPlane(w, h, material, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
    m.position.set(x, y, z);
    m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    m.castShadow = !!o.cast;
    m.receiveShadow = !!o.receive;
    (o.parent || scene).add(m);
    return m;
  }
  function wall(x1, x2, y1, y2, z1, z2, material, o = {}) {
    const m = addBox(x2 - x1, y2 - y1, z2 - z1, material, (x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2, { cast: false, receive: true, ...o.mesh });
    if (o.collide !== false) {
      addCollider({
        minX: x1, maxX: x2, minZ: z1, maxZ: z2, minY: y1, maxY: y2,
        blocksSight: o.sight !== false, owner: o.owner || null, enabled: o.enabled !== false,
      });
    }
    return m;
  }
  function labelPlane(text, w, h, x, y, z, ry, texOpts = {}) {
    const mat = basic({ map: signTexture(text, texOpts), transparent: true, toneMapped: false });
    return addPlane(w, h, mat, x, y, z, { ry });
  }

  /* ── floors & ceiling ─────────────────────────────────── */
  addBox(20.7, 0.32, 11.5, M.slug, 0, -0.18, 0.2, { cast: false, receive: false });
  addBox(7.9, 0.04, 8.43, M.woodFloor, -5.95, -0.02, -0.885, { cast: false, receive: true });
  addBox(19.8, 0.04, 2.44, M.corridorFloor, 0, -0.02, 4.295, { cast: false, receive: true });
  addBox(2.88, 0.026, 2.16, M.foyerFloor, -4.98, -0.003, 2.03, { cast: false, receive: true });
  addBox(1.44, 0.03, 2.08, M.bathFloor, -2.82, 0.002, 2.05, { cast: false, receive: true });
  // ceiling (blocks nothing visually from below, receives no shadow)
  addBox(20.24, 0.14, 11.04, M.ceiling, 0, CEILING_Y + 0.07, 0.2, { cast: false, receive: false });

  /* ── outer walls & facade ─────────────────────────────── */
  wall(-10.12, 10.12, 0, CEILING_Y, -5.32, -5.08, M.wallOuter);       // north
  wall(-10.12, -9.88, 0, CEILING_Y, -5.32, 5.72, M.wallOuter);       // west
  wall(9.88, 10.12, 0, CEILING_Y, -5.32, 5.72, M.wallOuter);         // east
  wall(-10.12, 10.12, 0, CEILING_Y, 5.48, 5.72, M.wallOuter);        // south (corridor window wall)
  // facade between flats and corridor (z 3.09 .. 3.31) with 3 door openings
  for (const [a, b] of [[-9.88, -5.56], [-4.44, 0.04], [1.16, 5.64], [6.76, 9.88]]) {
    wall(a, b, 0, CEILING_Y, 3.09, 3.31, M.wall);
  }
  for (const [a, b] of [[-5.56, -4.44], [0.04, 1.16], [5.64, 6.76]]) {
    wall(a, b, 2.12, CEILING_Y, 3.09, 3.31, M.wall, { collide: false, sight: false });
  }
  // partitions between flats
  wall(-2.10, -1.90, 0, CEILING_Y, -5.08, 3.09, M.wall);
  wall(3.30, 3.50, 0, CEILING_Y, -5.08, 3.09, M.wall);

  /* ── flat 3A inner partitions ─────────────────────────── */
  wall(-9.88, -6.36, 0, CEILING_Y, -0.46, -0.34, M.wallBed);          // bedroom north
  wall(-6.42, -6.30, 0, CEILING_Y, -0.34, 1.35, M.wallBed);           // bedroom east upper
  wall(-6.42, -6.30, 0, CEILING_Y, 2.75, 3.09, M.wallBed);            // bedroom east lower
  wall(-6.42, -6.30, 2.15, CEILING_Y, 1.35, 2.75, M.wallBed, { collide: false, sight: false }); // lintel
  wall(-3.66, -3.54, 0, CEILING_Y, 0.95, 1.35, M.wall);               // bath west upper
  wall(-3.66, -3.54, 0, CEILING_Y, 2.65, 3.09, M.wall);               // bath west lower
  wall(-3.66, -3.54, 2.15, CEILING_Y, 1.35, 2.65, M.wall, { collide: false, sight: false }); // lintel
  wall(-3.66, -2.10, 0, CEILING_Y, 0.89, 1.01, M.wall);               // bathroom north

  // white casing around the two inner openings
  for (const [x, z1, z2] of [[-6.36, 1.35, 2.75], [-3.60, 1.35, 2.65]]) {
    addBox(0.16, 2.2, 0.07, M.trim, x, 1.1, z1 - 0.035, { cast: false });
    addBox(0.16, 2.2, 0.07, M.trim, x, 1.1, z2 + 0.035, { cast: false });
    addBox(0.16, 0.08, z2 - z1 + 0.14, M.trim, x, 2.19, (z1 + z2) / 2, { cast: false });
  }

  /* ── baseboards ───────────────────────────────────────── */
  const bb = (x1, x2, z1, z2) => addBox(x2 - x1, 0.09, z2 - z1, M.trim, (x1 + x2) / 2, 0.045, (z1 + z2) / 2, { cast: false, receive: true });
  bb(-9.88, -2.10, -5.08, -5.055);            // living/kitchen north
  bb(-9.88, -9.855, -5.08, 0.9);              // west wall (living + bedroom part)
  bb(-2.125, -2.10, -5.08, 0.89);             // east partition, house side
  bb(-9.88, -6.42, -0.315, -0.29);            // bedroom north wall, bedroom side
  bb(-6.445, -6.42, -0.46, 1.35);             // bedroom east wall, bedroom side upper
  bb(-6.445, -6.42, 2.75, 3.09);              // bedroom east wall, bedroom side lower
  bb(-6.30, -6.275, 0.95, 1.35);              // foyer west upper
  bb(-6.30, -6.275, 2.65, 3.09);              // foyer west lower (spans bath wall junction)
  bb(-3.575, -3.55, 0.95, 1.35);              // foyer east upper
  bb(-3.575, -3.55, 2.65, 3.09);              // foyer east lower
  bb(-6.42, -5.62, 3.065, 3.09);              // foyer south left of door
  bb(-4.38, -3.54, 3.065, 3.09);              // foyer south right of door

  /* ── corridor wainscot, rails & trim ──────────────────── */
  const wains = (x1, x2, z1, z2) => addBox(x2 - x1, 1.0, z2 - z1, M.wainscot, (x1 + x2) / 2, 0.5, (z1 + z2) / 2, { cast: false, receive: true });
  const rail = (x1, x2, z1, z2) => addBox(x2 - x1, 0.07, z2 - z1, M.woodDark, (x1 + x2) / 2, 1.035, (z1 + z2) / 2, { cast: false, receive: true });
  for (const [a, b] of [[-9.88, -5.69], [-4.31, -0.06], [1.26, 5.54], [6.86, 9.88]]) {
    wains(a, b, 3.305, 3.33); rail(a - 0.02, b + 0.02, 3.295, 3.355);
  }
  wains(-9.88, 9.88, 5.455, 5.48); rail(-9.88, 9.88, 5.435, 5.495);
  wains(-9.88, -9.855, 3.31, 5.48); rail(-9.895, -9.83, 3.31, 5.48);
  wains(9.855, 9.88, 3.31, 5.48); rail(9.83, 9.895, 3.31, 5.48);
  // corridor end base trims
  bb(-9.88, -5.69, 3.31, 3.318);
  bb(-4.31, -0.06, 3.31, 3.318);
  bb(1.26, 5.54, 3.31, 3.318);
  bb(6.86, 9.88, 3.31, 3.318);

  /* ── windows ──────────────────────────────────────────── */
  function addWindow(cx, cy, cz, w, h, facing, skyTex, opts = {}) {
    // facing: '+z' | '-z' | '+x' | '-x'
    const ry = facing === '+z' ? 0 : facing === '-z' ? Math.PI : facing === '+x' ? Math.PI / 2 : -Math.PI / 2;
    const g = new THREE.Group();
    g.position.set(cx, cy, cz);
    g.rotation.y = ry;
    scene.add(g);
    const skyMat = basic({ map: skyTex, toneMapped: false });
    addPlane(w, h, skyMat, 0, 0, 0.012, { parent: g });
    // soft sun wash on the glass
    const wash = basic({ color: 0xffffff, transparent: true, opacity: 0.08, depthWrite: false });
    addPlane(w, h, wash, 0, 0, 0.02, { parent: g });
    // frame
    const fm = opts.frameMat || M.trim, t = 0.075, d = 0.09;
    addBox(w + t * 2, t, d, fm, 0, h / 2 + t / 2, 0.03, { parent: g, cast: false });
    addBox(w + t * 2, t, d, fm, 0, -h / 2 - t / 2, 0.03, { parent: g, cast: false });
    addBox(t, h, d, fm, -w / 2 - t / 2, 0, 0.03, { parent: g, cast: false });
    addBox(t, h, d, fm, w / 2 + t / 2, 0, 0.03, { parent: g, cast: false });
    addBox(0.045, h, 0.05, fm, 0, 0, 0.035, { parent: g, cast: false });
    addBox(w, 0.04, 0.05, fm, 0, h * 0.12, 0.035, { parent: g, cast: false });
    addBox(w + t * 2 + 0.12, 0.055, 0.2, fm, 0, -h / 2 - t - 0.02, 0.08, { parent: g, cast: false });
    if (opts.curtains) {
      const cm = std(opts.curtainColor || '#e7dac4', 0.95);
      const cw = 0.34;
      addBox(cw, h + 0.35, 0.05, cm, -w / 2 - 0.1, 0.02, 0.1, { parent: g, cast: false });
      addBox(cw, h + 0.35, 0.05, cm, w / 2 + 0.1, 0.02, 0.1, { parent: g, cast: false });
      addBox(w + 0.9, 0.035, 0.035, M.darkMetal, 0, h / 2 + 0.14, 0.1, { parent: g, cast: false });
    }
    return g;
  }
  // corridor south wall (faces north, -z)
  addWindow(-6.2, 1.72, 5.47, 2.6, 1.45, '-z', T.sky1);
  addWindow(0, 1.72, 5.47, 2.6, 1.45, '-z', T.sky2);
  addWindow(6.2, 1.72, 5.47, 2.6, 1.45, '-z', T.sky3);
  // corridor west end (faces east, +x)
  addWindow(-9.87, 1.74, 4.4, 1.35, 1.35, '+x', T.sky2, { frameMat: M.trim });
  // living north wall (faces south, +z)
  addWindow(-7.6, 1.68, -5.065, 1.95, 1.35, '+z', T.sky1, { curtains: true, curtainColor: '#eadcc6' });
  // kitchen north wall over sink
  addWindow(-4.5, 1.66, -5.065, 1.05, 1.15, '+z', T.sky3, { curtains: false });
  // bedroom south wall (faces north, -z)
  addWindow(-8.35, 1.68, 3.075, 1.25, 1.3, '-z', T.sky2, { curtains: true, curtainColor: '#d9c6ad' });
  // bedroom west wall (faces east, +x)
  addWindow(-9.87, 1.68, 0.32, 1.0, 1.3, '+x', T.sky1, { frameMat: M.trim });

  /* ── lighting ─────────────────────────────────────────── */
  scene.add(new THREE.HemisphereLight(0xe6f0ff, 0x9a8874, 1.25));
  const sun = new THREE.DirectionalLight(0xfff0dc, 2.1);
  sun.position.set(8, 12, 7);
  sun.target.position.set(-2, 0, 0.5);
  sun.castShadow = true;
  const sm = mobile ? 1024 : 2048;
  sun.shadow.mapSize.set(sm, sm);
  sun.shadow.camera.left = -15; sun.shadow.camera.right = 15;
  sun.shadow.camera.top = 14; sun.shadow.camera.bottom = -14;
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 42;
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.035;
  scene.add(sun, sun.target);

  const lights = [];
  function point(color, intensity, distance, x, y, z) {
    const l = new THREE.PointLight(color, intensity, distance, 1.9);
    l.position.set(x, y, z);
    scene.add(l);
    lights.push(l);
    return l;
  }
  point(0xffd7a8, 16, 8.5, -7.7, 2.42, -2.7);      // living
  point(0xffcf9c, 12, 6.5, -4.08, 2.04, -3.2);     // kitchen area
  point(0xffe3c0, 8, 5, -5.0, 2.55, 2.0);          // foyer
  point(0xffd6ac, 10, 6.5, -8.1, 2.45, 1.5);       // bedroom
  point(0xe8f4ff, 7, 4.5, -2.85, 2.45, 2.15);      // bathroom
  point(0xfff0dc, 9, 8, -4.8, 2.55, 4.45);         // corridor west
  point(0xfff0dc, 9, 8, 4.9, 2.55, 4.45);          // corridor east

  /* ── props, doors & collectibles ──────────────────────── */
  const kit = {
    scene, renderer, mobile, colliders, addCollider,
    addBox, addCyl, addSphere, addPlane, wall, labelPlane,
    std, basic, M, T,
  };
  const props = buildProps(kit);
  const globalObjects = new Set([sun, sun.target, ...scene.children.filter((o) => o.isHemisphereLight)]);
  const floor3Objects = scene.children.filter((o) => !globalObjects.has(o));
  const floor3Set = new Set(floor3Objects);
  const lowerFloors = buildLowerFloors(kit);
  lowerFloors.exterior = buildExterior(kit, lowerFloors);

  /* ── floor culling ────────────────────────────────────────
     Only the floor the player is standing on (plus the shared stair
     shaft, facade and street when below) is sent to the GPU. This keeps
     the first-person view fluid on phones while leaving the geometry
     untouched. Big slabs/walls and anything around the stairwell stay
     visible on both lower floors so the stairwell never opens onto a void. */
  const floorGroups = {
    3: new THREE.Group(),
    2: new THREE.Group(),
    1: new THREE.Group(),
    shared: new THREE.Group(),
  };
  floorGroups[3].name = 'floor3';
  floorGroups[2].name = 'floor2';
  floorGroups[1].name = 'floor1';
  floorGroups.shared.name = 'lowerShared';
  scene.add(floorGroups[3], floorGroups[2], floorGroups[1], floorGroups.shared);

  const lowerObjects = scene.children.filter((o) => !globalObjects.has(o) && !floor3Set.has(o)
    && !Object.values(floorGroups).includes(o));
  // Everything built before the lower floors belongs to the flat and hallway on floor 3.
  floor3Objects.forEach((o) => floorGroups[3].add(o));

  scene.updateMatrixWorld(true);
  const box = new THREE.Box3();
  const span = new THREE.Vector3();
  for (const o of lowerObjects) {
    let home;
    if (o.isLight) {
      const y = o.getWorldPosition(new THREE.Vector3()).y;
      home = y <= -3.55 ? floorGroups[1] : y >= -3.42 ? floorGroups[2] : floorGroups.shared;
    } else {
      box.setFromObject(o);
      if (box.isEmpty()) {
        home = floorGroups.shared;
      } else {
        box.getSize(span);
        const stairwell = box.max.x > 8.0 && box.max.z > 3.0 && box.min.z < 5.8 && box.min.y < -2.8;
        if (span.x > 3.2 || span.z > 3.2 || stairwell) home = floorGroups.shared;
        else if (box.max.y <= -3.55) home = floorGroups[1];
        else if (box.min.y >= -3.42) home = floorGroups[2];
        else home = floorGroups.shared;
      }
    }
    home.add(o);
  }

  function setFloorVisibility(floor) {
    floorGroups[3].visible = floor === 3;
    floorGroups.shared.visible = floor !== 3;
    floorGroups[2].visible = floor === 2;
    floorGroups[1].visible = floor === 1;
  }
  setFloorVisibility(3);

  return { colliders, props, lowerFloors, T, M, lights, sun, floorGroups, setFloorVisibility };
}
