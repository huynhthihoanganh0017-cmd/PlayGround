/* Top-down floorplan drawn on a 2D canvas. Shared by the bubble map and the intro card. */

const FLOOR_BOUNDS = {
  3: { xMin: -10.45, xMax: 10.45, zMin: -5.55, zMax: 5.85 },
  2: { xMin: -10.45, xMax: 10.45, zMin: -5.55, zMax: 5.85 },
  1: { xMin: -10.45, xMax: 10.45, zMin: -5.55, zMax: 15.75 },
};

const MINT = '#9ae3cb';
const CORAL = '#ffb48c';
const WALL = 'rgba(224,237,232,.82)';

export function drawPlan(ctx, W, H, opts = {}) {
  const {
    player = null, doorOpen = false, intro = false, floor = 3,
    frontDoorOpen = false, escapeStarted = false, escapeOutcome = null,
  } = opts;
  const f = intro ? 3 : (Number(floor) || 3);
  const B = FLOOR_BOUNDS[f] || FLOOR_BOUNDS[3];

  const sc = Math.min(W / (B.xMax - B.xMin), H / (B.zMax - B.zMin));
  const ox = (W - (B.xMax - B.xMin) * sc) / 2;
  const oy = (H - (B.zMax - B.zMin) * sc) / 2;
  const X = (x) => ox + (x - B.xMin) * sc;
  const Y = (z) => oy + (z - B.zMin) * sc;

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#0f2029';
  ctx.fillRect(0, 0, W, H);

  // faint blueprint grid
  ctx.save();
  ctx.strokeStyle = 'rgba(154,227,203,.055)';
  ctx.lineWidth = 1;
  for (let x = -10; x <= 10; x += 2) {
    ctx.beginPath(); ctx.moveTo(X(x), Y(B.zMin + 0.12)); ctx.lineTo(X(x), Y(B.zMax - 0.12)); ctx.stroke();
  }
  for (let z = Math.ceil(B.zMin); z <= B.zMax; z += 2) {
    ctx.beginPath(); ctx.moveTo(X(B.xMin + 0.12), Y(z)); ctx.lineTo(X(B.xMax - 0.12), Y(z)); ctx.stroke();
  }
  ctx.restore();

  const rect = (x1, z1, x2, z2, fill, stroke = null, lw = 1) => {
    ctx.beginPath();
    ctx.rect(X(x1), Y(z1), (x2 - x1) * sc, (z2 - z1) * sc);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  };
  const line = (x1, z1, x2, z2, color, lw = 2, dash = null) => {
    ctx.save();
    if (dash) ctx.setLineDash(dash);
    ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(X(x1), Y(z1)); ctx.lineTo(X(x2), Y(z2)); ctx.stroke();
    ctx.restore();
  };
  const label = (text, x, z, size = 10, color = 'rgba(226,239,233,.82)', weight = 700, align = 'center') => {
    ctx.save();
    ctx.font = `${weight} ${Math.round(size * (intro ? 1.1 : 1))}px "DM Sans", Arial, sans-serif`;
    ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
    ctx.fillText(text, X(x), Y(z));
    ctx.restore();
  };
  const marker = (x, z, color, ring = 9) => {
    const px = X(x), py = Y(z);
    ctx.save();
    ctx.beginPath(); ctx.arc(px, py, ring, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(15,32,41,.86)'; ctx.fill();
    ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(px, py, 3.6, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
    ctx.restore();
  };
  const route = (pts, color, { dash = [5, 5], lw = 2.2, arrow = true } = {}) => {
    if (!pts.length) return;
    ctx.save();
    ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    pts.forEach(([x, z], i) => (i ? ctx.lineTo(X(x), Y(z)) : ctx.moveTo(X(x), Y(z))));
    ctx.stroke();
    ctx.restore();
    if (arrow && pts.length > 1) {
      const [x1, z1] = pts[pts.length - 2];
      const [x2, z2] = pts[pts.length - 1];
      const ax = X(x1), ay = Y(z1), bx = X(x2), by = Y(z2);
      const ang = Math.atan2(by - ay, bx - ax);
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(ang);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(-9, -4.6); ctx.lineTo(-9, 4.6); ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  };
  const plant = (x, z, r = 0.34) => {
    ctx.beginPath(); ctx.arc(X(x), Y(z), r * sc, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(82,121,92,.5)'; ctx.fill();
    ctx.strokeStyle = 'rgba(154,227,203,.25)'; ctx.lineWidth = 1; ctx.stroke();
  };
  const stairTreads = (x1, x2, z, count) => {
    for (let i = 0; i <= count; i++) {
      const x = x1 + (x2 - x1) * (i / count);
      line(x, z - 0.24, x, z + 0.24, 'rgba(210,228,222,.32)', 1.2);
    }
  };

  /* ── tầng 3 · căn hộ 3A + hành lang ─────────────────── */
  const drawFloor3 = () => {
    rect(-10.12, -5.32, 10.12, 5.72, '#0c1c24', 'rgba(154,227,203,.22)', 1.5);

    // floors
    rect(-9.88, -5.08, -2.10, 3.09, '#25424b');                 // apartment 3A
    rect(-9.88, -0.34, -6.42, 3.09, '#2e4650');                 // bedroom
    rect(-6.36, 0.95, -3.60, 3.09, '#32515a');                  // foyer
    rect(-3.54, 1.01, -2.10, 3.09, '#264653');                  // bathroom
    rect(-1.90, -5.08, 3.30, 3.09, '#192f38');                  // 3B (locked)
    rect(3.50, -5.08, 9.88, 3.09, '#192f38');                   // 3C (locked)
    rect(-9.88, 3.31, 9.88, 5.48, '#213a41');                   // corridor
    rect(-9.88, 3.31, 9.88, 3.95, 'rgba(154,227,203,.045)');
    rect(8.42, 3.35, 9.84, 5.44, '#2b4a52', 'rgba(154,227,203,.35)', 1.1);

    // hatch locked apartments
    ctx.save();
    ctx.beginPath();
    ctx.rect(X(-1.9), Y(-5.08), (3.3 + 1.9) * sc, 8.17 * sc);
    ctx.rect(X(3.5), Y(-5.08), (9.88 - 3.5) * sc, 8.17 * sc);
    ctx.clip();
    ctx.strokeStyle = 'rgba(255,255,255,.045)'; ctx.lineWidth = 1;
    for (let i = -40; i < 60; i += 7) {
      ctx.beginPath(); ctx.moveTo(X(-1.9) + i * 6, Y(-5.08)); ctx.lineTo(X(-1.9) + i * 6 - 120, Y(3.09)); ctx.stroke();
    }
    ctx.restore();

    // furniture hints
    const furn = 'rgba(210,228,222,.2)';
    const furnStroke = 'rgba(210,228,222,.35)';
    rect(-8.9, -4.95, -6.3, -3.95, furn, furnStroke, 1);
    rect(-8.25, -2.95, -7.15, -2.35, furn, furnStroke, 1);
    rect(-8.9, -0.92, -7.1, -0.50, furn, furnStroke, 1);
    rect(-9.88, -3.9, -9.45, -2.1, furn, furnStroke, 1);
    rect(-5.5, -5.08, -2.15, -4.44, furn, furnStroke, 1);
    rect(-5.0, -3.58, -3.2, -2.82, furn, furnStroke, 1);
    rect(-4.95, -0.73, -3.75, 0.03, furn, furnStroke, 1);
    rect(-9.84, 1.3, -7.84, 2.9, 'rgba(255,180,140,.19)', 'rgba(255,180,140,.45)', 1);
    rect(-8.95, -0.34, -6.9, 0.26, furn, furnStroke, 1);
    rect(-3.42, 2.63, -2.53, 3.09, furn, furnStroke, 1);
    rect(-2.65, 2.05, -2.16, 2.55, furn, furnStroke, 1);
    rect(-2.95, 1.01, -2.16, 1.89, 'rgba(154,227,203,.14)', 'rgba(154,227,203,.35)', 1);

    // interior walls
    line(-9.88, -0.40, -6.36, -0.40, WALL, 2);
    line(-6.36, -0.40, -6.36, 1.35, WALL, 2);
    line(-6.36, 2.75, -6.36, 3.09, WALL, 2);
    line(-3.60, 0.95, -3.60, 1.35, WALL, 2);
    line(-3.60, 2.65, -3.60, 3.09, WALL, 2);
    line(-3.66, 0.95, -2.10, 0.95, WALL, 2);
    line(-2.0, -5.08, -2.0, 3.09, WALL, 2.4);
    line(3.4, -5.08, 3.4, 3.09, WALL, 2.4);
    // facade with door openings
    for (const [a, b] of [[-9.88, -5.56], [-4.44, 0.04], [1.16, 5.64], [6.76, 9.88]]) line(a, 3.2, b, 3.2, WALL, 2.4);
    // outer walls
    ctx.strokeStyle = 'rgba(230,243,237,.9)'; ctx.lineWidth = 2.6;
    ctx.strokeRect(X(-10.0), Y(-5.2), 20.0 * sc, 10.8 * sc);

    // house door 3A
    if (doorOpen) {
      const hx = -4.44, hz = 3.2;
      ctx.save();
      ctx.strokeStyle = 'rgba(154,227,203,.42)'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(X(hx), Y(hz), 0.98 * sc, Math.PI * 0.5, Math.PI * 0.98); ctx.stroke();
      ctx.restore();
      line(hx, hz, hx + 0.28, hz + 0.94, MINT, 4);
      ctx.fillStyle = 'rgba(154,227,203,.16)';
      ctx.fillRect(X(-5.56), Y(3.09), 1.12 * sc, 0.44 * sc);
    } else {
      line(-5.56, 3.2, -4.44, 3.2, CORAL, 4.5);
    }
    // neighbor + stair doors (locked)
    for (const cx of [0.6, 6.2]) {
      line(cx - 0.56, 3.2, cx + 0.56, 3.2, '#7c8d8f', 3.5);
      ctx.fillStyle = CORAL;
      ctx.beginPath(); ctx.arc(X(cx + 0.36), Y(3.2), 2.2, 0, Math.PI * 2); ctx.fill();
    }
    line(9.88, 4.0, 9.88, 4.72, '#7c8d8f', 3.5);
    stairTreads(8.4, 9.78, 3.62, 4);

    // labels
    label('NHÀ MÌNH · 3A', -5.75, -1.55, 14.5, 'rgba(236,246,240,.94)', 800);
    label('KHÁCH', -8.0, -1.8, 11, 'rgba(215,230,225,.68)', 700);
    label('BẾP · ĂN', -4.15, -1.85, 11, 'rgba(215,230,225,.68)', 700);
    label('NGỦ', -8.2, 0.72, 11, 'rgba(255,214,190,.82)', 700);
    label('TẮM', -2.82, 1.32, 10, 'rgba(225,240,240,.82)', 700);
    label('3B', 0.68, -1.2, 14, 'rgba(200,216,214,.46)', 800);
    label('3C', 6.65, -1.2, 14, 'rgba(200,216,214,.46)', 800);
    label('KHÓA', 0.68, -0.35, 9.5, 'rgba(200,216,214,.4)', 700);
    label('KHÓA', 6.65, -0.35, 9.5, 'rgba(200,216,214,.4)', 700);
    label('HÀNH LANG TẦNG 3', -2.6, 4.78, 12.5, 'rgba(226,241,236,.86)', 700);
    label('↓ T2', 9.12, 4.82, 11.5, CORAL, 800);
    label('CỬA 3A', -5.0, 2.62, 10.5, doorOpen ? MINT : CORAL, 800);

    if (intro) label('▲ BẠN BẮT ĐẦU Ở ĐÂY', -5.0, 1.9, 9.5, 'rgba(255,213,187,.85)', 700);

    if (escapeStarted) {
      route([[-5.0, 3.2], [-5.0, 4.3], [8.62, 4.3]], MINT, { lw: 2.4 });
      marker(9.12, 4.37, escapeOutcome === 'timeout' ? CORAL : MINT);
    }
  };

  /* ── tầng 2 · hành lang chung + cầu thang ───────────── */
  const drawFloor2 = () => {
    rect(-10.12, -5.32, 10.12, 5.72, '#0c1c24', 'rgba(154,227,203,.22)', 1.5);
    rect(-9.88, -5.08, 9.88, 3.08, '#172b34');                 // locked upper apartments
    rect(-9.88, 3.32, 9.88, 5.48, '#213a41');                  // shared corridor
    rect(-9.88, 3.32, 9.88, 3.95, 'rgba(154,227,203,.045)');
    // diagonal hatch on locked units
    ctx.save();
    ctx.beginPath(); ctx.rect(X(-9.88), Y(-5.08), 19.76 * sc, 8.16 * sc); ctx.clip();
    ctx.strokeStyle = 'rgba(255,255,255,.04)'; ctx.lineWidth = 1;
    for (let i = -40; i < 60; i += 7) {
      ctx.beginPath(); ctx.moveTo(X(-9.88) + i * 6, Y(-5.08)); ctx.lineTo(X(-9.88) + i * 6 - 120, Y(3.08)); ctx.stroke();
    }
    ctx.restore();

    // stair landing and treads at the east end
    rect(8.34, 3.36, 9.82, 5.44, '#2b4a52', 'rgba(154,227,203,.45)', 1.2);
    stairTreads(8.4, 9.78, 3.66, 5);

    // walls and locked apartment doors along the corridor
    line(-10.0, -5.2, 10.0, -5.2, WALL, 2.6);
    line(-10.0, -5.2, -10.0, 5.6, WALL, 2.6);
    line(10.0, -5.2, 10.0, 5.6, WALL, 2.6);
    line(-10.0, 5.6, 10.0, 5.6, WALL, 2.6);
    line(-9.88, 3.2, 8.42, 3.2, WALL, 2.4);
    line(9.44, 3.2, 9.88, 3.2, WALL, 2.4);
    for (const cx of [-5.05, 0.65, 6.2]) {
      line(cx - 0.56, 3.2, cx + 0.56, 3.2, '#7c8d8f', 3.5);
      ctx.fillStyle = CORAL;
      ctx.beginPath(); ctx.arc(X(cx + 0.36), Y(3.2), 2.3, 0, Math.PI * 2); ctx.fill();
    }

    // labels
    label('HÀNH LANG CHUNG · TẦNG 2', -2.6, 4.42, 13, 'rgba(236,246,240,.92)', 800);
    label('CĂN HỘ KHÁC · CỬA KHÓA', 0, -1.05, 12, 'rgba(200,216,214,.46)', 700);
    label('2A', -5.05, 2.56, 10, 'rgba(200,216,214,.45)', 700);
    label('2B', 0.65, 2.56, 10, 'rgba(200,216,214,.45)', 700);
    label('2C', 6.2, 2.56, 10, 'rgba(200,216,214,.45)', 700);
    label('CẦU THANG CHUNG', 8.96, 5.12, 8.8, 'rgba(226,241,236,.68)', 700);
    label('XUỐNG TẦNG 1', 8.16, 3.94, 11.5, CORAL, 800, 'right');

    if (escapeStarted) {
      route([[-4.2, 4.42], [8.28, 3.94], [8.65, 4.28]], escapeOutcome === 'timeout' ? CORAL : MINT, { lw: 2.4, dash: [5, 5] });
      marker(8.95, 4.37, escapeOutcome === 'timeout' ? CORAL : MINT);
    } else {
      marker(8.95, 4.37, CORAL, 7);
    }
  };

  /* ── tầng 1 · sảnh chung, cửa chính, đường ra taxi ──── */
  const drawFloor1 = () => {
    // exterior apron and walkway south of the lobby
    rect(-10.1, 5.72, 10.1, 15.35, 'rgba(47,72,78,.5)', 'rgba(154,227,203,.16)', 1);
    rect(-1.5, 5.72, 1.5, 15.18, '#223f47');
    line(-1.5, 5.9, -1.5, 15.15, 'rgba(154,227,203,.28)', 1.4);
    line(1.5, 5.9, 1.5, 15.15, 'rgba(154,227,203,.28)', 1.4);
    // gate canopy posts
    for (const gx of [-1.75, 1.75]) {
      ctx.fillStyle = 'rgba(255,228,189,.75)';
      ctx.beginPath(); ctx.arc(X(gx), Y(6.0), 2.4, 0, Math.PI * 2); ctx.fill();
    }

    // lobby floor + inner zones
    rect(-10.12, -5.32, 10.12, 5.72, '#0c1c24', 'rgba(154,227,203,.22)', 1.5);
    rect(-9.88, -5.08, 9.88, 5.48, '#25424b');
    // partitions
    line(-7.09, -5.05, -7.09, -1.04, WALL, 2.2);
    line(-9.88, -1.04, -7.09, -1.04, WALL, 2.2);
    line(7.09, -5.05, 7.09, -1.04, WALL, 2.2);
    line(7.09, -1.04, 9.88, -1.04, WALL, 2.2);
    // security desk & mailboxes
    rect(-1.35, -2.93, 1.35, -2.07, 'rgba(210,228,222,.2)', 'rgba(210,228,222,.42)', 1);
    rect(-8.7, -1.16, -2.9, -0.84, 'rgba(210,228,222,.14)', 'rgba(210,228,222,.3)', 1);
    for (const [px, pz] of [[-8.1, 3.8], [8.1, 3.8], [-8.2, -4.3], [8.2, -4.3]]) plant(px, pz, 0.42);

    // stair block back up to tầng 2
    rect(8.34, 3.36, 9.82, 5.44, '#203b43', 'rgba(154,227,203,.22)', 1);
    stairTreads(8.4, 9.78, 3.66, 5);
    label('↑ T2', 9.1, 4.86, 9, 'rgba(200,216,214,.5)', 700);

    // outer walls with the front-door opening
    line(-10.0, -5.2, 10.0, -5.2, WALL, 2.6);
    line(-10.0, -5.2, -10.0, 5.6, WALL, 2.6);
    line(10.0, -5.2, 10.0, 5.6, WALL, 2.6);
    line(-10.0, 5.6, -1.05, 5.6, WALL, 2.6);
    line(1.05, 5.6, 10.0, 5.6, WALL, 2.6);

    // front door (hinge on the west side, swings outward)
    if (frontDoorOpen) {
      const hx = -0.925, hz = 5.55;
      ctx.save();
      ctx.strokeStyle = 'rgba(154,227,203,.42)'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(X(hx), Y(hz), 1.85 * sc, 0, Math.PI * 0.5); ctx.stroke();
      ctx.restore();
      line(hx, hz, hx - 0.04, hz + 1.82, MINT, 4);
      ctx.fillStyle = 'rgba(154,227,203,.14)';
      ctx.fillRect(X(-0.98), Y(5.48), 1.96 * sc, 0.24 * sc);
    } else {
      line(-0.925, 5.55, 0.925, 5.55, CORAL, 4.5);
      marker(0, 5.55, CORAL, 8);
    }

    // taxi at the southern end of the walkway
    const outcomeColor = escapeOutcome === 'success' ? MINT : (escapeOutcome === 'timeout' ? CORAL : MINT);
    if (escapeStarted) {
      ctx.save();
      ctx.strokeStyle = escapeOutcome === 'timeout' ? 'rgba(255,180,140,.55)' : 'rgba(154,227,203,.55)';
      ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.rect(X(-1.9), Y(13.3), 3.8 * sc, 2.0 * sc);
      ctx.stroke(); ctx.restore();
    }
    rect(-1.58, 13.61, 1.58, 14.99, '#d9ae4f', '#ffe4a3', 1.5);
    rect(-0.98, 13.72, 0.98, 14.32, 'rgba(168,195,192,.62)', 'rgba(255,255,255,.42)', 1);
    for (const wx of [-0.98, 0.98]) {
      ctx.fillStyle = '#1d2629';
      ctx.beginPath(); ctx.arc(X(wx), Y(14.3), 2.6, 0, Math.PI * 2); ctx.fill();
    }
    label('TAXI', 0, 14.62, 10.5, '#263236', 800);
    label('ĐIỂM THOÁT', 0, 15.24, 8.4, CORAL, 800);

    // labels
    label('SẢNH CHUNG · TẦNG 1', -2.8, 1.25, 13, 'rgba(236,246,240,.94)', 800);
    label('QUẦY BẢO VỆ', 0, -3.45, 9.6, 'rgba(215,230,225,.66)', 700);
    label('CỬA CHÍNH', -1.3, 5.28, 10.5, frontDoorOpen ? MINT : CORAL, 800, 'right');
    if (escapeStarted) label('LÊN TAXI', 0, 12.86, 11, outcomeColor, 800);

    // escape route: stair landing → lobby → front door → taxi
    if (escapeStarted) {
      const color = escapeOutcome === 'timeout' ? CORAL : MINT;
      route([[8.95, 4.55], [8.95, 4.95], [0, 4.95], [0, 5.45]], color, { lw: 2.3 });
      if (frontDoorOpen) {
        route([[0, 5.9], [0, 13.1]], color, { lw: 2.3 });
      } else {
        route([[0, 5.9], [0, 13.1]], 'rgba(255,180,140,.5)', { lw: 2, dash: [3, 6] });
      }
      marker(0, 14.3, color, 10);
    } else if (!frontDoorOpen) {
      marker(0, 5.55, CORAL, 8);
    }
  };

  if (f === 3) drawFloor3();
  else if (f === 2) drawFloor2();
  else drawFloor1();

  // player cone + marker
  if (player) {
    const px = X(player.x), py = Y(player.z);
    const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
    const ang = Math.atan2(fz, fx);
    const R = intro ? 52 : (f === 1 ? 34 : 46);
    const g = ctx.createRadialGradient(px, py, 3, px, py, R);
    g.addColorStop(0, 'rgba(255,180,140,.5)');
    g.addColorStop(1, 'rgba(255,180,140,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.arc(px, py, R, ang - 0.55, ang + 0.55);
    ctx.closePath(); ctx.fill();

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(ang + Math.PI / 2);
    ctx.fillStyle = CORAL;
    ctx.strokeStyle = '#fff5ec'; ctx.lineWidth = 1.6;
    const k = f === 1 ? 0.82 : 1;
    ctx.beginPath();
    ctx.moveTo(0, -9 * k); ctx.lineTo(6.5 * k, 7 * k); ctx.lineTo(0, 4 * k); ctx.lineTo(-6.5 * k, 7 * k); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }
}
