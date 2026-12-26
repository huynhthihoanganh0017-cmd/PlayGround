import * as THREE from './vendor/three.module.min.js';

function rng(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeTexture(w, h, draw, { repeat = [1, 1], wrap = true, srgb = true } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (wrap) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

/* ── floors ─────────────────────────────────────────────── */
export function woodTexture(repeat = [4, 4]) {
  return makeTexture(512, 512, (g, w, h) => {
    const r = rng(7);
    const rows = 8, ph = h / rows;
    for (let i = 0; i < rows; i++) {
      const base = ['#c9a97f', '#c4a176', '#cfb089', '#bd9a70', '#d1b28b'][Math.floor(r() * 5)];
      g.fillStyle = base;
      g.fillRect(0, i * ph, w, ph);
      // grain
      for (let k = 0; k < 18; k++) {
        g.strokeStyle = `rgba(${90 + r() * 40},${60 + r() * 30},${35 + r() * 20},${0.05 + r() * 0.07})`;
        g.lineWidth = 0.8 + r() * 1.4;
        const y = i * ph + 5 + r() * (ph - 10);
        g.beginPath();
        g.moveTo(-10, y);
        g.bezierCurveTo(w * 0.3, y + (r() - 0.5) * 7, w * 0.7, y + (r() - 0.5) * 7, w + 10, y + (r() - 0.5) * 4);
        g.stroke();
      }
      // plank seams
      g.fillStyle = 'rgba(74,52,34,.32)';
      g.fillRect(0, i * ph, w, 1.4);
      const joints = 2 + Math.floor(r() * 2);
      for (let j = 0; j < joints; j++) {
        const x = ((j + r() * 0.8) / joints) * w + (i % 2) * 40;
        g.fillRect((x % w), i * ph, 1.4, ph);
      }
      g.fillStyle = 'rgba(255,244,222,.10)';
      g.fillRect(0, i * ph + 1.6, w, ph * 0.16);
    }
  }, { repeat });
}

export function tilesTexture({ cols = 4, repeat = [1, 1], base = ['#d9d4ca', '#d2cdc2', '#dedad1'], grout = '#a9a297', accent = null, seed = 3 } = {}) {
  return makeTexture(512, 512, (g, w, h) => {
    const r = rng(seed);
    const s = w / cols;
    g.fillStyle = grout;
    g.fillRect(0, 0, w, h);
    for (let y = 0; y < cols; y++) for (let x = 0; x < cols; x++) {
      g.fillStyle = base[Math.floor(r() * base.length)];
      g.fillRect(x * s + 3, y * s + 3, s - 6, s - 6);
      g.fillStyle = 'rgba(255,255,255,.07)';
      g.fillRect(x * s + 3, y * s + 3, s - 6, s * 0.16);
      if (accent && (x + y) % 2 === 0) {
        g.save();
        g.translate(x * s + s / 2, y * s + s / 2);
        g.rotate(Math.PI / 4);
        g.fillStyle = accent;
        const a = s * 0.15;
        g.fillRect(-a, -a, a * 2, a * 2);
        g.restore();
      }
    }
  }, { repeat });
}

export function bathTileTexture(repeat = [2, 3]) {
  return tilesTexture({ cols: 5, repeat, base: ['#dbe7e9', '#d2e0e3', '#e4eef0', '#cbdadd'], grout: '#b3c5c8', accent: '#a9c7c4', seed: 11 });
}

export function rugTexture() {
  return makeTexture(512, 384, (g, w, h) => {
    g.fillStyle = '#e7dcc8';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#b7715a'; g.lineWidth = 16; g.strokeRect(16, 16, w - 32, h - 32);
    g.strokeStyle = '#35525a'; g.lineWidth = 5; g.strokeRect(38, 38, w - 76, h - 76);
    // central diamond medallions
    const cx = w / 2, cy = h / 2;
    const diamond = (x, y, rx, ry, fill) => {
      g.beginPath(); g.moveTo(x, y - ry); g.lineTo(x + rx, y); g.lineTo(x, y + ry); g.lineTo(x - rx, y); g.closePath();
      g.fillStyle = fill; g.fill();
    };
    diamond(cx, cy, 150, 108, '#7c9d8a');
    diamond(cx, cy, 104, 74, '#e7dcc8');
    diamond(cx, cy, 62, 44, '#b7715a');
    diamond(cx - 178, cy, 34, 40, '#35525a');
    diamond(cx + 178, cy, 34, 40, '#35525a');
    diamond(cx, cy - 108, 30, 26, '#d8a75f');
    diamond(cx, cy + 108, 30, 26, '#d8a75f');
    // fringe hints
    g.globalAlpha = 0.5;
    for (let x = 8; x < w; x += 12) { g.fillStyle = '#f3ead8'; g.fillRect(x, 0, 5, 12); g.fillRect(x, h - 12, 5, 12); }
    g.globalAlpha = 1;
  }, { wrap: false });
}

/* ── outside view / art ─────────────────────────────────── */
export function skyTexture(variant = 0) {
  return makeTexture(512, 512, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, variant % 2 ? '#7fb6dd' : '#8ec4e6');
    sky.addColorStop(0.55, '#cfe5ef');
    sky.addColorStop(0.8, '#f6e7d2');
    sky.addColorStop(1, '#f2d3b4');
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    // sun glow
    g.fillStyle = 'rgba(255,240,205,.75)';
    g.beginPath(); g.arc(w * 0.7, h * 0.28, 44, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,243,214,.28)';
    g.beginPath(); g.arc(w * 0.7, h * 0.28, 100, 0, Math.PI * 2); g.fill();
    // clouds
    const cloud = (x, y, s) => {
      g.fillStyle = 'rgba(255,255,255,.62)';
      for (const [dx, dy, rr] of [[0, 0, 34], [36, -10, 28], [66, 4, 26], [-32, 6, 24], [18, 12, 30]]) {
        g.beginPath(); g.arc(x + dx * s, y + dy * s, rr * s, 0, Math.PI * 2); g.fill();
      }
    };
    cloud(120, 120, 1); cloud(380, 170, 0.72);
    // distant hills
    g.fillStyle = '#9bb8b4';
    g.beginPath(); g.moveTo(0, 360); g.quadraticCurveTo(120, 290, 250, 350); g.quadraticCurveTo(390, 300, 512, 356); g.lineTo(512, 512); g.lineTo(0, 512); g.fill();
    g.fillStyle = '#7d9c9b';
    g.beginPath(); g.moveTo(0, 400); g.quadraticCurveTo(160, 345, 330, 396); g.quadraticCurveTo(440, 365, 512, 396); g.lineTo(512, 512); g.lineTo(0, 512); g.fill();
    // houses / buildings
    const r = rng(21 + variant);
    for (let i = 0; i < 16; i++) {
      const bw = 26 + r() * 38, bh = 40 + r() * 90, x = i * 34 - 12 + r() * 10, y = h - bh - 34 - r() * 26;
      g.fillStyle = ['#d8b99f', '#c8a489', '#e3cab0', '#b9907a'][Math.floor(r() * 4)];
      g.fillRect(x, y, bw, bh + 80);
      g.fillStyle = r() > 0.4 ? '#a35f48' : '#8a5443';
      g.beginPath(); g.moveTo(x - 4, y); g.lineTo(x + bw / 2, y - 18); g.lineTo(x + bw + 4, y); g.fill();
      g.fillStyle = 'rgba(70,88,98,.55)';
      for (let k = 0; k < 2; k++) for (let j = 0; j < 2; j++) g.fillRect(x + 7 + k * (bw * 0.42), y + 14 + j * 24, bw * 0.2, 13);
    }
    // tree tops
    for (let i = 0; i < 9; i++) {
      const x = 20 + r() * (w - 40), y = h - 40 - r() * 46, rr = 22 + r() * 24;
      g.fillStyle = ['#6d8f6d', '#5c8062', '#7d9c72'][Math.floor(r() * 3)];
      g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = 'rgba(247,235,213,.35)';
    g.fillRect(0, h - 34, w, 34);
  }, { wrap: false });
}

export function artTexture(kind = 0) {
  return makeTexture(384, 480, (g, w, h) => {
    const bg = ['#efe3d1', '#e7e0d2', '#e9d5c8', '#dfe6dd'][kind % 4];
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    if (kind % 4 === 0) {
      g.fillStyle = '#d1876b'; g.beginPath(); g.arc(w * 0.58, h * 0.38, 92, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#5d7f73'; g.beginPath(); g.moveTo(0, h); g.lineTo(0, h * 0.62); g.quadraticCurveTo(w * 0.36, h * 0.42, w * 0.62, h * 0.7); g.quadraticCurveTo(w * 0.82, h * 0.58, w, h * 0.74); g.lineTo(w, h); g.fill();
      g.fillStyle = '#213a45'; g.beginPath(); g.arc(w * 0.26, h * 0.26, 26, 0, Math.PI * 2); g.fill();
    } else if (kind % 4 === 1) {
      g.fillStyle = '#3f5c58'; g.fillRect(w * 0.16, h * 0.16, w * 0.68, h * 0.68);
      g.fillStyle = '#e9d5b8'; g.fillRect(w * 0.24, h * 0.24, w * 0.52, h * 0.52);
      g.fillStyle = '#c9785c'; g.beginPath(); g.arc(w * 0.5, h * 0.5, w * 0.17, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f5efe2'; g.beginPath(); g.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2); g.fill();
    } else if (kind % 4 === 2) {
      g.strokeStyle = '#3f6354'; g.lineCap = 'round';
      for (let i = 0; i < 5; i++) {
        g.lineWidth = 10;
        g.beginPath(); g.moveTo(w * 0.5, h * 0.9); g.quadraticCurveTo(w * (0.2 + i * 0.15), h * 0.55, w * (0.14 + i * 0.18), h * (0.2 + (i % 2) * 0.12)); g.stroke();
        g.fillStyle = '#6e967c';
        for (let k = 0; k < 3; k++) {
          g.beginPath();
          g.ellipse(w * (0.2 + i * 0.15), h * (0.42 + k * 0.12), 28, 12, -0.6 + k * 0.5, 0, Math.PI * 2); g.fill();
        }
      }
      g.fillStyle = '#b56f57'; g.fillRect(w * 0.34, h * 0.86, w * 0.32, h * 0.09);
    } else {
      g.fillStyle = '#e9c07a'; g.beginPath(); g.arc(w * 0.5, h * 0.42, 108, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f3ead9';
      for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(w * (0.3 + i * 0.1), h * 0.78, 44, 30, i * 0.25 - 0.5, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = '#6b8b83'; g.fillRect(0, h * 0.84, w, h * 0.16);
    }
    g.fillStyle = 'rgba(30,40,42,.18)'; g.fillRect(0, 0, w, 10);
  }, { wrap: false });
}

/* ── signage / screens ──────────────────────────────────── */
export function signTexture(lines, {
  w = 512, h = 160, bg = '#1b2b36', fg = '#f1e9dc', accent = '#9ae3cb',
  border = null, font = '700', family = 'DM Sans, Arial, sans-serif', radius = 26, align = 'center',
} = {}) {
  const arr = Array.isArray(lines) ? lines : [{ text: lines }];
  return makeTexture(w, h, (g) => {
    g.clearRect(0, 0, w, h);
    if (bg) {
      g.fillStyle = bg;
      g.beginPath();
      if (g.roundRect) g.roundRect(2, 2, w - 4, h - 4, radius);
      else g.rect(2, 2, w - 4, h - 4);
      g.fill();
    }
    if (border) { g.strokeStyle = border; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, h - 16); }
    const total = arr.length;
    arr.forEach((ln, i) => {
      const size = ln.size || Math.round(h * (total > 1 ? 0.34 : 0.48));
      g.font = `${ln.weight || font} ${size}px ${ln.family || family}`;
      g.fillStyle = ln.color || fg;
      g.textBaseline = 'middle';
      g.textAlign = ln.align || align;
      const x = g.textAlign === 'center' ? w / 2 : g.textAlign === 'right' ? w - 34 : 34;
      const y = ln.y !== undefined ? ln.y : h * ((i + 1) / (total + 1)) + (ln.dy || 0);
      if (ln.maxWidth) g.fillText(ln.text, x, y, ln.maxWidth);
      else g.fillText(ln.text, x, y);
    });
    if (accent) { g.fillStyle = accent; g.fillRect(w * 0.5 - 26, h - 18, 52, 4); }
  }, { wrap: false, srgb: true });
}

export function photoTexture() {
  return makeTexture(384, 288, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#f2c48f'); sky.addColorStop(0.6, '#e9a678'); sky.addColorStop(1, '#8b6e58');
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    g.fillStyle = '#6e5643'; g.fillRect(0, h * 0.7, w, h * 0.3);
    g.fillStyle = '#4a6a5a'; g.beginPath(); g.arc(w * 0.82, h * 0.68, 64, 0, Math.PI * 2); g.fill();
    // three family members
    const person = (x, y, s, shirt, skin, hair) => {
      g.fillStyle = shirt;
      g.beginPath(); g.moveTo(x - 46 * s, y + 110 * s); g.quadraticCurveTo(x - 42 * s, y + 12 * s, x, y + 8 * s); g.quadraticCurveTo(x + 42 * s, y + 12 * s, x + 46 * s, y + 110 * s); g.fill();
      g.fillStyle = skin; g.beginPath(); g.arc(x, y - 24 * s, 30 * s, 0, Math.PI * 2); g.fill();
      g.fillStyle = hair; g.beginPath(); g.arc(x, y - 34 * s, 31 * s, Math.PI, Math.PI * 2); g.fill();
      g.fillStyle = '#3a2a22';
      g.beginPath(); g.arc(x - 10 * s, y - 22 * s, 3.2 * s, 0, Math.PI * 2); g.arc(x + 10 * s, y - 22 * s, 3.2 * s, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#8c4a3e'; g.lineWidth = 3 * s; g.beginPath(); g.arc(x, y - 12 * s, 9 * s, 0.2, Math.PI - 0.2); g.stroke();
    };
    person(w * 0.24, h * 0.5, 0.95, '#3f6d68', '#e8b58f', '#2e2622');
    person(w * 0.5, h * 0.42, 1.12, '#b86d55', '#efc09b', '#31261f');
    person(w * 0.76, h * 0.56, 0.84, '#d7b56d', '#e5b18c', '#2b2320');
    g.fillStyle = 'rgba(255,244,224,.28)'; g.fillRect(0, 0, w, 42);
  }, { wrap: false });
}

export function tvTexture() {
  return makeTexture(512, 288, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#22364d'); sky.addColorStop(0.45, '#c9795e'); sky.addColorStop(0.78, '#f2c28d'); sky.addColorStop(1, '#6e7f76');
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,235,196,.85)'; g.beginPath(); g.arc(w * 0.68, h * 0.58, 40, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#20313c';
    g.beginPath(); g.moveTo(0, h); g.lineTo(0, h * 0.76); g.lineTo(w * 0.2, h * 0.68); g.lineTo(w * 0.36, h * 0.8); g.lineTo(w * 0.55, h * 0.72); g.lineTo(w * 0.78, h * 0.82); g.lineTo(w, h * 0.74); g.lineTo(w, h); g.fill();
    g.fillStyle = 'rgba(246,240,225,.92)'; g.fillRect(w * 0.2, h * 0.8, 16, 30); g.fillRect(w * 0.26, h * 0.77, 22, 40); g.fillRect(w * 0.82, h * 0.8, 18, 32);
    g.fillStyle = '#f4e9d4'; g.textAlign = 'center';
    g.font = '700 34px Georgia, serif'; g.fillText('THE SOUL OF KARMA', w / 2, 56);
    g.font = '600 15px DM Sans, Arial'; g.fillStyle = 'rgba(244,233,212,.82)'; g.fillText('C H U Y Ế N   V Ề   N H À', w / 2, 84);
    // scanline shimmer
    g.fillStyle = 'rgba(255,255,255,.045)';
    for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1);
  }, { wrap: false });
}

export function ticketTexture() {
  return makeTexture(512, 240, (g, w, h) => {
    g.fillStyle = '#f4ead2'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#3f7f79'; g.fillRect(0, 0, w * 0.2, h);
    g.fillStyle = '#9ae3cb'; g.beginPath(); g.arc(w * 0.1, h * 0.24, 26, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#1c3a3b'; g.font = '800 21px DM Sans, Arial'; g.textAlign = 'center';
    g.fillText('XE', w * 0.1, h * 0.66); g.fillText('QUÊ', w * 0.1, h * 0.9);
    g.textAlign = 'left'; g.fillStyle = '#1b3436';
    g.font = '800 42px DM Sans, Arial'; g.fillText('VÉ XE KHÁCH', w * 0.25, 70);
    g.font = '600 22px DM Sans, Arial'; g.fillStyle = '#5f6f66';
    g.fillText('SÀI GÒN  →  MIỀN TÂY', w * 0.25, 118);
    g.fillStyle = '#b56d52'; g.fillRect(w * 0.25, 140, w * 0.68, 3);
    g.fillStyle = '#37514c'; g.font = '700 22px DM Sans, Arial';
    g.fillText('06:30  ·  GHẾ 12A  ·  05:00', w * 0.25, 180);
    g.font = '600 15px DM Sans, Arial'; g.fillStyle = '#7b8a81';
    g.fillText('Hành lý: va li + ảnh gia đình. Đừng đến muộn!', w * 0.25, 214);
    g.setLineDash([10, 10]); g.strokeStyle = 'rgba(27,52,54,.35)'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(w * 0.2, 0); g.lineTo(w * 0.2, h); g.stroke();
  }, { wrap: false });
}

export function mirrorTexture() {
  return makeTexture(384, 448, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#e6f2f3');
    grad.addColorStop(0.5, '#bdd9de');
    grad.addColorStop(1, '#8fb4bd');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    // faint tiled wall reflection
    g.strokeStyle = 'rgba(255,255,255,.22)';
    g.lineWidth = 2;
    for (let x = 0; x <= w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    for (let y = 0; y <= h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    // reflected window panes
    const pane = (x, y, pw, ph, a) => {
      g.fillStyle = `rgba(255,248,230,${a})`;
      g.fillRect(x, y, pw, ph);
    };
    g.save();
    g.translate(w * 0.58, h * 0.42);
    g.rotate(-0.14);
    pane(-96, -120, 92, 128, 0.5);
    pane(10, -120, 92, 128, 0.42);
    pane(-96, 22, 92, 112, 0.34);
    pane(10, 22, 92, 112, 0.28);
    g.fillStyle = 'rgba(240,238,228,.75)';
    g.fillRect(-4, -124, 10, 262);
    g.fillRect(-100, -4, 206, 10);
    g.restore();
    // soft sheen band
    const sheen = g.createLinearGradient(0, h * 0.15, w, h * 0.6);
    sheen.addColorStop(0, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.46, 'rgba(255,255,255,.26)');
    sheen.addColorStop(0.52, 'rgba(255,255,255,.1)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = sheen;
    g.fillRect(0, 0, w, h);
    // edge shading
    const edge = g.createRadialGradient(w / 2, h / 2, h * 0.25, w / 2, h / 2, h * 0.72);
    edge.addColorStop(0, 'rgba(20,40,48,0)');
    edge.addColorStop(1, 'rgba(20,40,48,.28)');
    g.fillStyle = edge;
    g.fillRect(0, 0, w, h);
  }, { wrap: false });
}

export function clockTexture(hour = 6, minute = 30) {
  return makeTexture(256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.fillStyle = 'rgba(0,0,0,0)'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#f3ecdd'; g.beginPath(); g.arc(w / 2, h / 2, 118, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#2c3e46'; g.lineWidth = 10; g.stroke();
    g.fillStyle = '#2c3e46';
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      const r1 = i % 3 === 0 ? 86 : 94, r2 = 106;
      g.lineWidth = i % 3 === 0 ? 7 : 4;
      g.beginPath(); g.moveTo(128 + Math.sin(a) * r1, 128 - Math.cos(a) * r1); g.lineTo(128 + Math.sin(a) * r2, 128 - Math.cos(a) * r2); g.stroke();
    }
    const ha = ((hour % 12) + minute / 60) / 12 * Math.PI * 2;
    const ma = minute / 60 * Math.PI * 2;
    g.lineCap = 'round'; g.lineWidth = 9; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(ha) * 60, 128 - Math.cos(ha) * 60); g.stroke();
    g.lineWidth = 6; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(ma) * 88, 128 - Math.cos(ma) * 88); g.stroke();
    g.fillStyle = '#c26f55'; g.beginPath(); g.arc(128, 128, 9, 0, Math.PI * 2); g.fill();
  }, { wrap: false });
}
