/* Top-down floorplan drawn on a 2D canvas. Shared by the bubble map and the intro card. */

const BOUNDS = { xMin: -10.45, xMax: 10.45, zMin: -5.55, zMax: 5.85 };

export function drawPlan(ctx, W, H, opts = {}) {
  const { player = null, doorOpen = false, intro = false } = opts;
  const sc = Math.min(W / (BOUNDS.xMax - BOUNDS.xMin), H / (BOUNDS.zMax - BOUNDS.zMin));
  const ox = (W - (BOUNDS.xMax - BOUNDS.xMin) * sc) / 2;
  const oy = (H - (BOUNDS.zMax - BOUNDS.zMin) * sc) / 2;
  const X = (x) => ox + (x - BOUNDS.xMin) * sc;
  const Y = (z) => oy + (z - BOUNDS.zMin) * sc;

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#0f2029';
  ctx.fillRect(0, 0, W, H);

  // faint blueprint grid
  ctx.save();
  ctx.strokeStyle = 'rgba(154,227,203,.055)';
  ctx.lineWidth = 1;
  for (let x = -10; x <= 10; x += 2) { ctx.beginPath(); ctx.moveTo(X(x), Y(-5.4)); ctx.lineTo(X(x), Y(5.7)); ctx.stroke(); }
  for (let z = -4; z <= 5; z += 2) { ctx.beginPath(); ctx.moveTo(X(-10.3), Y(z)); ctx.lineTo(X(10.3), Y(z)); ctx.stroke(); }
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
  const label = (text, x, z, size = 9, color = 'rgba(226,239,233,.82)', weight = 700, align = 'center') => {
    ctx.save();
    ctx.font = `${weight} ${Math.round(size * (intro ? 1.12 : 1))}px "DM Sans", Arial, sans-serif`;
    ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
    ctx.fillText(text, X(x), Y(z));
    ctx.restore();
  };

  // building footprint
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
  // living
  rect(-8.9, -4.95, -6.3, -3.95, furn, furnStroke, 1);
  rect(-8.25, -2.95, -7.15, -2.35, furn, furnStroke, 1);
  rect(-8.9, -0.92, -7.1, -0.50, furn, furnStroke, 1);
  rect(-9.88, -3.9, -9.45, -2.1, furn, furnStroke, 1);
  // kitchen
  rect(-5.5, -5.08, -2.15, -4.44, furn, furnStroke, 1);
  rect(-5.0, -3.58, -3.2, -2.82, furn, furnStroke, 1);
  rect(-4.95, -0.73, -3.75, 0.03, furn, furnStroke, 1);
  // bedroom
  rect(-9.84, 1.3, -7.84, 2.9, 'rgba(255,180,140,.19)', 'rgba(255,180,140,.45)', 1);
  rect(-8.95, -0.34, -6.9, 0.26, furn, furnStroke, 1);
  // bath
  rect(-3.42, 2.63, -2.53, 3.09, furn, furnStroke, 1);
  rect(-2.65, 2.05, -2.16, 2.55, furn, furnStroke, 1);
  rect(-2.95, 1.01, -2.16, 1.89, 'rgba(154,227,203,.14)', 'rgba(154,227,203,.35)', 1);

  // interior walls
  const wall = 'rgba(224,237,232,.82)';
  line(-9.88, -0.40, -6.36, -0.40, wall, 2);                   // bedroom north
  line(-6.36, -0.40, -6.36, 1.35, wall, 2);                    // bedroom east upper
  line(-6.36, 2.75, -6.36, 3.09, wall, 2);                     // bedroom east lower
  line(-3.60, 0.95, -3.60, 1.35, wall, 2);                     // bath west upper
  line(-3.60, 2.65, -3.60, 3.09, wall, 2);                     // bath west lower
  line(-3.66, 0.95, -2.10, 0.95, wall, 2);                     // bath north
  line(-2.0, -5.08, -2.0, 3.09, wall, 2.4);                    // 3A|3B partition
  line(3.4, -5.08, 3.4, 3.09, wall, 2.4);                      // 3B|3C partition
  // facade with door openings
  for (const [a, b] of [[-9.88, -5.56], [-4.44, 0.04], [1.16, 5.64], [6.76, 9.88]]) line(a, 3.2, b, 3.2, wall, 2.4);
  // outer walls
  ctx.strokeStyle = 'rgba(230,243,237,.9)'; ctx.lineWidth = 2.6;
  ctx.strokeRect(X(-10.0), Y(-5.2), 20.0 * sc, 10.8 * sc);

  // doors
  // house door 3A
  if (doorOpen) {
    const hx = -4.44, hz = 3.2;
    ctx.save();
    ctx.strokeStyle = 'rgba(154,227,203,.35)'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.arc(X(hx), Y(hz), 0.98 * sc, Math.PI * 0.5, Math.PI * 0.98); ctx.stroke();
    ctx.restore();
    line(hx, hz, hx + 0.28, hz + 0.94, '#9ae3cb', 4);
    ctx.fillStyle = 'rgba(154,227,203,.16)';
    ctx.fillRect(X(-5.56), Y(3.09), 1.12 * sc, 0.44 * sc);
  } else {
    line(-5.56, 3.2, -4.44, 3.2, '#ffb48c', 4.5);
  }
  // neighbor + stair doors (locked)
  for (const [cx] of [[0.6], [6.2]]) {
    line(cx - 0.56, 3.2, cx + 0.56, 3.2, '#7c8d8f', 3.5);
    ctx.fillStyle = '#ffb48c';
    ctx.beginPath(); ctx.arc(X(cx + 0.36), Y(3.2), 2.2, 0, Math.PI * 2); ctx.fill();
  }
  line(9.88, 4.0, 9.88, 4.72, '#7c8d8f', 3.5);

  // labels
  label('NHÀ MÌNH · 3A', -5.75, -1.55, 9.5, 'rgba(236,246,240,.92)', 800);
  label('KHÁCH', -8.0, -1.8, 8, 'rgba(215,230,225,.62)', 700);
  label('BẾP · ĂN', -4.15, -1.85, 8, 'rgba(215,230,225,.62)', 700);
  label('NGỦ', -8.2, 0.72, 8, 'rgba(255,214,190,.78)', 700);
  label('TẮM', -2.82, 1.32, 7.2, 'rgba(225,240,240,.8)', 700);
  label('3B', 0.68, -1.2, 11, 'rgba(200,216,214,.42)', 800);
  label('3C', 6.65, -1.2, 11, 'rgba(200,216,214,.42)', 800);
  label('KHÓA', 0.68, -0.35, 7, 'rgba(200,216,214,.36)', 700);
  label('KHÓA', 6.65, -0.35, 7, 'rgba(200,216,214,.36)', 700);
  label('HÀNH LANG TẦNG 3', -0.25, 4.82, 8.6, 'rgba(226,241,236,.82)', 700);
  label('↓ T2', 9.1, 4.35, 8, 'rgba(255,180,140,.9)', 800);
  label('CỬA 3A', -5.0, 2.62, 7.4, doorOpen ? '#9ae3cb' : '#ffb48c', 800);

  // entrance arrow hint
  label('▲ BẠN BẮT ĐẦU Ở ĐÂY', -5.0, 1.9, 6.6, 'rgba(255,213,187,.85)', 700);

  // player cone + marker
  if (player) {
    const px = X(player.x), py = Y(player.z);
    const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
    const ang = Math.atan2(fz, fx);
    const R = intro ? 52 : 46;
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
    ctx.fillStyle = '#ffb48c';
    ctx.strokeStyle = '#fff5ec'; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -9); ctx.lineTo(6.5, 7); ctx.lineTo(0, 4); ctx.lineTo(-6.5, 7); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }
}
