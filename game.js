import * as THREE from './vendor/three.module.min.js';
import { buildWorld, SPAWN, EYE_HEIGHT, PLAYER_RADIUS } from './world.js';
import { drawPlan } from './minimap.js';

const $ = (s) => document.querySelector(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ITEM_ORDER = ['bag', 'ticket', 'photo'];

const isTouchDevice = window.matchMedia('(pointer: coarse)').matches
  || (('ontouchstart' in window) && navigator.maxTouchPoints > 0);

const ui = {
  canvas: $('#game'),
  floor: $('#floor-label'),
  list: $('#item-list'),
  missionStep: $('#mission-step'),
  stepIcon: $('#step-icon'),
  toast: $('#toast'),
  prompt: $('#prompt'),
  promptKey: $('#prompt-key'),
  promptText: $('#prompt-text'),
  hint: $('#look-hint'),
  screen: $('#screen'),
  pause: $('#pause-screen'),
  map: $('#map-card'),
  mapToggle: $('#map-toggle'),
  mapClose: $('#map-close'),
  minimap: $('#minimap'),
  introPlan: $('#intro-plan'),
  startBtn: $('#start-btn'),
  pauseBtn: $('#pause-btn'),
  resumeBtn: $('#resume-btn'),
  restartBtn: $('#restart-btn'),
  escapeTimer: $('#escape-timer'),
  result: $('#result-screen'),
  resultEyebrow: $('#result-eyebrow'),
  resultTitle: $('#result-title'),
  resultMessage: $('#result-message'),
  resultRestartBtn: $('#result-restart-btn'),
  pauseMapBtn: $('#pause-map-btn'),
  soundBtn: $('#sound-toggle'),
  useBtn: $('#touch-use'),
  joy: $('#joystick'),
  knob: $('#joy-knob'),
  bubbles: [...document.querySelectorAll('.bubble')],
};

/* ── renderer / scene ─────────────────────────────────── */
const renderer = new THREE.WebGLRenderer({ canvas: ui.canvas, antialias: !isTouchDevice, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.14;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = isTouchDevice ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9cc4dd);
const camera = new THREE.PerspectiveCamera(69, 16 / 9, 0.05, 70);
camera.rotation.order = 'YXZ';

const world = buildWorld(scene, renderer, { mobile: isTouchDevice });
const { colliders, props, lowerFloors } = world;

/* Static scene: re-render the sun shadow map only when something moves or a floor is shown. */
renderer.shadowMap.autoUpdate = false;
const markShadowsDirty = () => { renderer.shadowMap.needsUpdate = true; };
markShadowsDirty();

function showFloor(floor) {
  if (typeof world.setFloorVisibility === 'function') world.setFloorVisibility(floor);
  markShadowsDirty();
}

/* If the browser cannot load the game or loses its WebGL context, explain what to do. */
function showBootError(detail) {
  const box = document.getElementById('boot-error');
  if (!box) return;
  if (detail) {
    const line = box.querySelector('[data-boot-detail]');
    if (line) line.textContent = detail;
  }
  box.classList.add('show');
  box.setAttribute('aria-hidden', 'false');
}
window.addEventListener('error', (e) => {
  if (!window.__karma && e && e.message) showBootError(`Chi tiết: ${e.message}`);
});
ui.canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  showBootError('WebGL tạm mất kết nối với card đồ họa. Hãy bấm “Tải lại” để vào lại nhà 3D.');
});

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isTouchDevice ? 1.25 : 1.6));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
resize();
window.addEventListener('resize', resize);
window.addEventListener('orientationchange', () => setTimeout(resize, 120));

/* ── sound ────────────────────────────────────────────── */
let audioCtx = null;
let muted = true;
function tone(freq, dur = 0.12, type = 'sine', vol = 0.05, delay = 0) {
  if (muted || !audioCtx) return;
  const t0 = audioCtx.currentTime + delay;
  const osc = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g);
  g.connect(audioCtx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.04);
}
function toneMany(notes, step = 0.09, type = 'triangle', vol = 0.05) {
  notes.forEach((f, i) => tone(f, 0.18, type, vol, i * step));
}
function toggleSound() {
  muted = !muted;
  if (!muted) {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  }
  ui.soundBtn.classList.toggle('on', !muted);
  ui.soundBtn.classList.toggle('off', muted);
  ui.soundBtn.setAttribute('aria-pressed', String(!muted));
  if (!muted) tone(660, 0.1, 'triangle', 0.05);
}

/* ── state ────────────────────────────────────────────── */
const state = {
  started: false,
  paused: false,
  mapOpen: false,
  x: SPAWN.x,
  z: SPAWN.z,
  yaw: SPAWN.yaw,
  pitch: -0.03,
  bob: 0,
  bobAmp: 0,
  doorOpen: false,
  doorT: 0,
  collected: { bag: false, ticket: false, photo: false },
  completed: false,
  prompt: null,
  toastUntil: 0,
  hintUntil: 0,
  playTime: 0,
  zone: 'home',
  wasLocked: false,
  suppressPause: false,
  hallGreeted: false,
  floor: 3,
  escapeStarted: false,
  escapeRemaining: 300,
  escapeTimedOut: false,
  escapeOutcome: null,
  ended: false,
  frontDoorOpen: false,
  frontDoorT: 0,
};

const keys = new Set();
const joy = { x: 0, y: 0, id: null };
const lookTouch = new Map();
const drag = { active: false, id: null, x: 0, y: 0 };

/* ── HUD ──────────────────────────────────────────────── */
ui.list.innerHTML = ITEM_ORDER.map((id) => (
  `<div class="item-row" data-item="${id}"><span class="item-dot"></span><span>${props.items[id].name}${props.items[id].where ? ` <small>· ${props.items[id].where}</small>` : ''}</span></div>`
)).join('');
const itemRows = new Map(ITEM_ORDER.map((id) => [id, ui.list.querySelector(`[data-item="${id}"]`)]));

function setToast(msg, ms = 2800) {
  ui.toast.textContent = msg;
  ui.toast.classList.add('show');
  state.toastUntil = performance.now() + ms;
}

function updateHUD() {
  let count = 0;
  for (const id of ITEM_ORDER) {
    const done = state.collected[id];
    if (done) count++;
    const row = itemRows.get(id);
    row.classList.toggle('done', done);
    row.querySelector('.item-dot').textContent = done ? '✓' : '';
  }
  const all = count === ITEM_ORDER.length;
  let text, icon, done = false;
  if (state.escapeOutcome === 'success') {
    text = 'Thoát thành công — bạn đã lên taxi về quê.';
    icon = '✓';
    done = true;
  } else if (state.escapeOutcome === 'timeout') {
    text = 'Hết giờ trước khi lên taxi. Chơi lại từ tầng 3.';
    icon = '✕';
  } else if (all && state.doorOpen) {
    text = state.floor === 3
      ? 'Sẵn sàng thoát: cầu thang xuống tầng 2 ở cuối hành lang.'
      : 'Cửa 3A đã mở — tiếp tục theo tuyến thoát xuống tầng 2, tầng 1 và taxi.';
    icon = '✓';
    done = true;
  } else if (all) {
    text = 'Đủ đồ rồi — mở cửa 3A (nhấn E) để ra hành lang và bắt đầu 5 phút.';
    icon = '⌂';
  } else {
    const missing = ITEM_ORDER.filter((id) => !state.collected[id])
      .map((id) => `${props.items[id].name.toLowerCase()} (${props.items[id].where || 'trong nhà'})`);
    text = `Còn thiếu ${missing.length} món: ${missing.join(', ')}. Gom đủ rồi mở cửa 3A.`;
    icon = '⌂';
  }
  ui.missionStep.textContent = text;
  ui.stepIcon.textContent = icon;
  ui.missionStep.parentElement.classList.toggle('done', done);
}

function updateZone() {
  let zone = 'home';
  let label = 'TẦNG 3 · NHÀ MÌNH';
  if (state.floor === 3) {
    zone = state.z > 3.25 ? 'hall' : 'home';
    label = zone === 'hall' ? 'TẦNG 3 · HÀNH LANG' : 'TẦNG 3 · NHÀ MÌNH';
  } else if (state.floor === 2) {
    zone = 'floor2';
    label = 'TẦNG 2 · HÀNH LANG CHUNG';
  } else {
    zone = state.z > 5.8 ? 'street' : 'floor1';
    label = zone === 'street' ? 'TẦNG 1 · RA ĐƯỜNG TAXI' : 'TẦNG 1 · SẢNH CHUNG';
  }
  if (zone !== state.zone) {
    state.zone = zone;
    ui.floor.textContent = label;
  }
  for (const b of ui.bubbles) {
    b.classList.toggle('active', Number(b.dataset.floor) === state.floor);
  }
  if (zone === 'hall' && !state.hallGreeted) {
    state.hallGreeted = true;
    setToast('Bạn đã ra hành lang tầng 3. Cửa 3B, 3C đang khóa — cầu thang ở cuối dãy.', 3600);
  }
}

/* ── minimap ──────────────────────────────────────────── */
function drawMinimap() {
  const c = ui.minimap;
  const g = c.getContext('2d');
  drawPlan(g, c.width, c.height, {
    player: { x: state.x, z: state.z, yaw: state.yaw },
    doorOpen: state.doorT > 0.4,
    floor: state.floor,
    frontDoorOpen: state.frontDoorOpen,
    escapeStarted: state.escapeStarted,
    escapeOutcome: state.escapeOutcome,
  });
  c.setAttribute('aria-label', `Sơ đồ tầng ${state.floor} và tuyến thoát`);
}
function drawIntroPlan() {
  const c = ui.introPlan;
  if (!c) return;
  drawPlan(c.getContext('2d'), c.width, c.height, {
    intro: true,
    player: { x: SPAWN.x, z: SPAWN.z, yaw: SPAWN.yaw },
  });
}

function toggleMap(force) {
  if (!state.started || state.ended) return;
  const open = force !== undefined ? force : !state.mapOpen;
  if (open === state.mapOpen) return;
  state.mapOpen = open;
  ui.map.classList.toggle('hidden', !open);
  ui.mapToggle.classList.toggle('on', open);
  ui.mapToggle.setAttribute('aria-expanded', String(open));
  if (open) {
    drawMinimap();
    state.prompt = null;
    ui.prompt.classList.remove('show');
    keys.clear();
    resetJoystick();
    if (document.pointerLockElement === ui.canvas) {
      state.suppressPause = true;
      document.exitPointerLock();
    }
  } else if (!state.paused) {
    requestLock();
  }
  tone(open ? 620 : 440, 0.06, 'sine', 0.03);
}

/* ── collision & movement ─────────────────────────────── */
function currentFloorY() {
  return state.floor === 3 ? 0 : (state.floor === 2 ? lowerFloors.floors[2] : lowerFloors.floors[1]);
}
function colliderOnCurrentFloor(c) {
  if (c.minY === undefined || c.maxY === undefined) return true;
  const fy = currentFloorY();
  return !(fy + 0.15 < c.minY || fy - 0.15 > c.maxY);
}
function collides(x, z) {
  const r = PLAYER_RADIUS;
  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    if (!c.enabled || !colliderOnCurrentFloor(c)) continue;
    if (x + r < c.minX || x - r > c.maxX || z + r < c.minZ || z - r > c.maxZ) continue;
    const nx = clamp(x, c.minX, c.maxX);
    const nz = clamp(z, c.minZ, c.maxZ);
    const dx = x - nx, dz = z - nz;
    if (dx * dx + dz * dz < r * r) return true;
  }
  return false;
}
function moveWithCollision(dx, dz) {
  const nx = state.x + dx;
  if (!collides(nx, state.z)) state.x = nx;
  const nz = state.z + dz;
  if (!collides(state.x, nz)) state.z = nz;
  if (state.floor === 3) {
    state.x = clamp(state.x, -9.7, 9.7);
    state.z = clamp(state.z, -4.95, 5.32);
  } else {
    state.x = clamp(state.x, -9.7, 9.7);
    state.z = state.floor === 2 ? clamp(state.z, -5.05, 5.45) : clamp(state.z, -5.05, 15.6);
  }
}

function updatePlayer(dt) {
  let f = 0, s = 0;
  if (keys.has('KeyW') || keys.has('ArrowUp')) f += 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) f -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) s += 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) s -= 1;
  f += joy.y;
  s += joy.x;
  const mag = Math.hypot(f, s);
  if (mag > 1) { f /= mag; s /= mag; }
  const moving = Math.hypot(f, s) > 0.06;
  const sprint = keys.has('ShiftLeft') || keys.has('ShiftRight');
  if (moving) {
    const speed = sprint ? 4.15 : 2.55;
    const fx = -Math.sin(state.yaw), fz = -Math.cos(state.yaw);
    const rx = Math.cos(state.yaw), rz = -Math.sin(state.yaw);
    moveWithCollision((fx * f + rx * s) * speed * dt, (fz * f + rz * s) * speed * dt);
    state.bob += dt * (sprint ? 11.5 : 8.2) * Math.min(1, Math.hypot(f, s));
  }
  state.bobAmp += ((moving ? 1 : 0) - state.bobAmp) * Math.min(1, dt * 9);
}

/* ── prompts & interaction ────────────────────────────── */
function segHitsBox(x1, z1, x2, z2, c) {
  let tmin = 0, tmax = 1;
  const d = [x2 - x1, z2 - z1];
  const p = [x1, z1];
  const mn = [c.minX, c.minZ];
  const mx = [c.maxX, c.maxZ];
  for (let i = 0; i < 2; i++) {
    if (Math.abs(d[i]) < 1e-6) {
      if (p[i] < mn[i] || p[i] > mx[i]) return false;
    } else {
      let t1 = (mn[i] - p[i]) / d[i];
      let t2 = (mx[i] - p[i]) / d[i];
      if (t1 > t2) { const t = t1; t1 = t2; t2 = t; }
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return false;
    }
  }
  return true;
}
function hasLineOfSight(tx, tz, skipOwner) {
  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    if (!c.enabled || c.blocksSight === false || !colliderOnCurrentFloor(c)) continue;
    if (skipOwner && c.owner === skipOwner) continue;
    if (segHitsBox(state.x, state.z, tx, tz, c)) return false;
  }
  return true;
}

const LOCKED_SPOTS = { door3b: { x: 0.6, z: 3.2, label: 'Cửa 3B' }, door3c: { x: 6.2, z: 3.2, label: 'Cửa 3C' } };

function allItemsCollected() {
  return ITEM_ORDER.every((id) => state.collected[id]);
}

function findPrompt() {
  const fx = -Math.sin(state.yaw), fz = -Math.cos(state.yaw);
  const cands = [];
  const push = (c) => cands.push(c);

  if (state.floor === 3) {
    for (const id of ITEM_ORDER) {
      const it = props.items[id];
      if (it.collected || state.collected[id]) continue;
      push({ kind: 'item', id, x: it.pos.x, z: it.pos.z, r: 1.62, dotMin: 0.42, label: it.prompt, skip: id });
    }
    if (!state.doorOpen) {
      const ready = allItemsCollected();
      push({
        kind: 'door', x: -5.0, z: 3.16, r: 2.0, dotMin: 0.14,
        label: ready ? 'Mở cửa 3A ra hành lang' : `Cửa 3A · còn thiếu ${ITEM_ORDER.filter((id) => !state.collected[id]).length} món`,
        skip: 'door',
      });
    }
    for (const id of ['door3b', 'door3c']) {
      const l = LOCKED_SPOTS[id];
      push({ kind: 'locked', id, x: l.x, z: l.z, r: 1.9, dotMin: 0.2, label: `Kiểm tra ${l.label}`, skip: id });
    }
  }
  if (state.floor === 3) {
    push({ kind: 'stair', x: 9.62, z: 4.37, r: 1.85, dotMin: 0.2, label: 'Cầu thang xuống tầng 2', skip: null });
  } else if (state.floor === 2) {
    push({ kind: 'stair-down', x: 8.95, z: 4.37, r: 1.85, dotMin: 0.2, label: 'Đi xuống tầng 1', skip: null });
  } else {
    if (!state.frontDoorOpen) {
      push({ kind: 'front-door', x: lowerFloors.frontDoor.x, z: lowerFloors.frontDoor.z, r: 2.0, dotMin: 0.2, label: 'Ra khỏi cửa chính', skip: 'frontdoor' });
    }
    push({ kind: 'taxi', x: lowerFloors.taxi.x, z: lowerFloors.taxi.z, r: 2.1, dotMin: 0.2, label: 'Lên taxi', skip: null });
  }

  let best = null, bestScore = Infinity;
  for (const c of cands) {
    const dx = c.x - state.x, dz = c.z - state.z;
    const dist = Math.hypot(dx, dz);
    if (dist > c.r) continue;
    const dot = (dx * fx + dz * fz) / (dist || 1);
    if (dist > 0.75 && dot < c.dotMin) continue;
    if (!hasLineOfSight(c.x, c.z, c.skip)) continue;
    const score = dist - dot * 0.5;
    if (score < bestScore) { bestScore = score; best = c; }
  }
  return best;
}

function refreshPrompt() {
  const p = state.started && !state.paused && !state.ended && !state.mapOpen ? findPrompt() : null;
  const changed = (p && p.label) !== (state.prompt && state.prompt.label);
  state.prompt = p;
  if (p) {
    if (changed) ui.promptText.textContent = p.label;
    ui.promptKey.textContent = 'E';
    ui.prompt.classList.add('show');
  } else {
    ui.prompt.classList.remove('show');
  }
}

function checkComplete() {
  const all = ITEM_ORDER.every((id) => state.collected[id]);
  if (all && state.doorOpen && !state.completed) {
    state.completed = true;
    setToast('Đã gom đủ đồ và mở cửa 3A. Tầng 3 hoàn tất — đi tới cầu thang tầng 2.', 4800);
    toneMany([523, 659, 784, 1047], 0.11, 'triangle', 0.055);
  }
}

function collectItem(id) {
  const it = props.items[id];
  if (!it || it.collected || state.collected[id]) return;
  it.collected = true;
  it.group.visible = false;
  if (it.collider) it.collider.enabled = false;
  state.collected[id] = true;
  markShadowsDirty();
  setToast(`${it.name} — ${it.detail}`, 3200);
  toneMany([660, 880], 0.08, 'triangle', 0.05);
  updateHUD();
  checkComplete();
}

function openDoor() {
  if (state.ended || state.doorOpen) return;
  if (!allItemsCollected()) {
    const missing = ITEM_ORDER.filter((id) => !state.collected[id]);
    const list = missing.map((id) => `${props.items[id].name.toLowerCase()} (${props.items[id].where || 'trong nhà'})`).join(', ');
    setToast(`Cửa 3A đang khóa — còn thiếu ${missing.length} món: ${list}.`, 4200);
    tone(140, 0.08, 'square', 0.028, 0);
    return;
  }
  state.doorOpen = true;
  state.escapeStarted = true;
  state.escapeRemaining = 300;
  markShadowsDirty();
  state.escapeTimedOut = false;
  state.escapeOutcome = null;
  updateEscapeTimer();
  ui.escapeTimer?.classList.remove('hidden');
  setToast('Cửa 3A đã mở — năm phút bắt đầu. Chạy xuống cầu thang tầng 2!', 3600);
  tone(190, 0.28, 'sawtooth', 0.028, 0);
  tone(130, 0.4, 'sine', 0.045, 0.14);
  updateHUD();
  checkComplete();
}

function openFrontDoor() {
  if (state.ended || state.frontDoorOpen) return;
  state.frontDoorOpen = true;
  setToast('Cửa chính đã mở. Hãy đi thẳng ra đường, tới taxi phía nam.', 3000);
  tone(190, 0.24, 'sawtooth', 0.025, 0);
  tone(140, 0.32, 'sine', 0.04, 0.12);
  refreshPrompt();
}

function formatEscapeTime(seconds) {
  const safe = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function updateEscapeTimer() {
  if (!ui.escapeTimer) return;
  const value = ui.escapeTimer.querySelector('b');
  if (value) value.textContent = formatEscapeTime(state.escapeRemaining);
  ui.escapeTimer.classList.toggle('urgent', state.escapeStarted && !state.ended && state.escapeRemaining <= 60);
}

function finishEscape(outcome) {
  const success = outcome === 'success';
  state.ended = true;
  state.escapeOutcome = outcome;
  state.paused = false;
  state.prompt = null;
  keys.clear();
  drag.active = false;
  drag.id = null;
  lookTouch.clear();
  resetJoystick();
  ui.prompt.classList.remove('show');
  ui.toast.classList.remove('show');
  state.toastUntil = 0;
  state.mapOpen = false;
  ui.map.classList.add('hidden');
  ui.mapToggle.classList.remove('on');
  ui.mapToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('paused', 'intro');
  document.body.classList.add('playing');
  ui.pause.classList.remove('show');
  ui.pause.setAttribute('aria-hidden', 'true');
  if (document.pointerLockElement === ui.canvas) {
    state.suppressPause = true;
    document.exitPointerLock();
  }
  if (ui.result) {
    ui.result.classList.remove('success', 'fail');
    ui.result.classList.add('show', success ? 'success' : 'fail');
    ui.result.setAttribute('aria-hidden', 'false');
  }
  if (ui.resultEyebrow) {
    ui.resultEyebrow.innerHTML = success
      ? '<span>✦</span> THOÁT THÀNH CÔNG'
      : '<span>◷</span> HẾT GIỜ';
  }
  if (ui.resultTitle) ui.resultTitle.textContent = success ? 'Kịp lên taxi.' : 'Trễ mất rồi.';
  if (ui.resultMessage) {
    ui.resultMessage.innerHTML = success
      ? `Bạn đã rời ngôi nhà và lên taxi với <b>${formatEscapeTime(state.escapeRemaining)}</b> còn lại. Hành trình về quê bắt đầu.`
      : 'Đồng hồ đã về <b>00:00</b> trước khi bạn kịp lên taxi. Hãy chơi lại từ tầng 3 và thử tuyến thoát nhanh hơn.';
  }
  updateEscapeTimer();
  updateHUD();
  if (success) toneMany([523, 659, 784, 1047], 0.11, 'triangle', 0.055);
  else toneMany([220, 174, 130], 0.16, 'square', 0.04);
}

function completeEscape() {
  if (!state.escapeStarted || state.escapeTimedOut || state.ended) return;
  state.completed = true;
  state.escapeRemaining = Math.max(0, state.escapeRemaining);
  finishEscape('success');
}

function expireEscape() {
  if (!state.escapeStarted || state.escapeTimedOut || state.ended) return;
  state.escapeTimedOut = true;
  state.escapeRemaining = 0;
  finishEscape('timeout');
}

function performInteract() {
  if (!state.started || state.paused || state.ended || state.mapOpen) return;
  refreshPrompt();
  const p = state.prompt;
  if (!p) return;
  if (p.kind === 'item') {
    collectItem(p.id);
  } else if (p.kind === 'door') {
    openDoor();
  } else if (p.kind === 'locked') {
    const spot = LOCKED_SPOTS[p.id];
    const d = props.lockedDoors.find((x) => x.id === p.id);
    if (d) d.shake = 0.38;
    setToast(`${spot.label} đang khóa. Chỉ có cửa 3A nhà mình mở được.`, 2600);
    tone(140, 0.07, 'square', 0.03, 0);
    tone(110, 0.08, 'square', 0.03, 0.1);
  } else if (p.kind === 'stair') {
    if (!state.doorOpen || !ITEM_ORDER.every((id) => state.collected[id])) {
      setToast('Chỉ xuống cầu thang sau khi gom đủ đồ và mở cửa 3A.', 2800);
      return;
    }
    state.floor = 2;
    state.x = 8.95;
    state.z = 4.37;
    state.yaw = Math.PI;
    showFloor(2);
    setToast('Tầng 2 · sân thang chung. Hãy đi xuống cầu thang phía đông.', 3200);
    toneMany([392, 523], 0.09, 'triangle', 0.04);
    updateHUD();
  } else if (p.kind === 'stair-down') {
    state.floor = 1;
    state.x = 8.95;
    state.z = 4.37;
    state.yaw = Math.PI;
    showFloor(1);
    setToast('Tầng 1 · sảnh chung. Ra cửa chính rồi đi tới taxi.', 3200);
    toneMany([392, 523], 0.09, 'triangle', 0.04);
    updateHUD();
  } else if (p.kind === 'front-door') {
    openFrontDoor();
  } else if (p.kind === 'taxi') {
    if (!state.escapeStarted || !state.frontDoorOpen) {
      setToast('Hãy mở cửa chính và ra khỏi sảnh trước khi lên taxi.', 2600);
    } else {
      completeEscape();
    }
  }
  if (!state.ended) refreshPrompt();
}

function updateDoor(dt) {
  if (state.doorOpen && state.doorT < 1) {
    state.doorT = Math.min(1, state.doorT + dt * 1.5);
    const t = state.doorT;
    const e = 1 - Math.pow(1 - t, 3);
    props.doorPivot.rotation.y = -1.62 * e;
    if (t > 0.16) props.doorCollider.enabled = false;
    markShadowsDirty();
  }
  if (state.frontDoorOpen && state.frontDoorT < 1) {
    state.frontDoorT = Math.min(1, state.frontDoorT + dt * 1.8);
    const t = state.frontDoorT;
    const e = 1 - Math.pow(1 - t, 3);
    lowerFloors.frontDoorPivot.rotation.y = -1.62 * e;
    if (t > 0.16) lowerFloors.frontDoorCollider.enabled = false;
    markShadowsDirty();
  }
}

/* ── pointer lock / pause ─────────────────────────────── */
function requestLock() {
  if (isTouchDevice) return;
  if (document.pointerLockElement === ui.canvas) return;
  try {
    const p = ui.canvas.requestPointerLock();
    if (p && p.catch) p.catch(() => {});
  } catch { /* ignore */ }
}

function resetJoystick() {
  joy.id = null;
  joy.x = 0;
  joy.y = 0;
  ui.knob.style.transform = 'translate(0px, 0px)';
}

function setPaused(p) {
  if (!state.started || state.ended || state.paused === p) return;
  state.paused = p;
  document.body.classList.toggle('paused', p);
  document.body.classList.toggle('playing', !p);
  ui.pause.classList.toggle('show', p);
  ui.pause.setAttribute('aria-hidden', String(!p));
  keys.clear();
  drag.active = false;
  resetJoystick();
  lookTouch.clear();
  if (p) {
    state.prompt = null;
    ui.prompt.classList.remove('show');
    if (document.pointerLockElement === ui.canvas) document.exitPointerLock();
    state.wasLocked = false;
    drawMinimap();
  } else {
    state.wasLocked = false;
    requestLock();
  }
}

function resetGame() {
  for (const id of ITEM_ORDER) {
    const it = props.items[id];
    it.collected = false;
    it.group.visible = true;
    if (it.collider) it.collider.enabled = true;
    state.collected[id] = false;
  }
  for (const d of props.lockedDoors) { d.shake = 0; d.pivot.rotation.y = 0; }
  state.doorOpen = false;
  state.doorT = 0;
  props.doorPivot.rotation.y = 0;
  props.doorCollider.enabled = true;
  state.frontDoorOpen = false;
  state.frontDoorT = 0;
  lowerFloors.frontDoorPivot.rotation.y = 0;
  lowerFloors.frontDoorCollider.enabled = true;
  state.x = SPAWN.x;
  state.z = SPAWN.z;
  state.yaw = SPAWN.yaw;
  state.pitch = -0.03;
  state.bob = 0;
  state.bobAmp = 0;
  state.prompt = null;
  state.completed = false;
  state.playTime = 0;
  state.floor = 3;
  state.zone = 'hall';
  showFloor(3);
  state.hallGreeted = false;
  state.escapeStarted = false;
  state.escapeRemaining = 300;
  state.escapeTimedOut = false;
  state.escapeOutcome = null;
  state.ended = false;
  state.mapOpen = false;
  ui.map.classList.add('hidden');
  ui.mapToggle.classList.remove('on');
  ui.mapToggle.setAttribute('aria-expanded', 'false');
  keys.clear();
  drag.active = false;
  drag.id = null;
  lookTouch.clear();
  state.paused = false;
  ui.escapeTimer?.classList.remove('urgent');
  updateEscapeTimer();
  ui.escapeTimer?.classList.add('hidden');
  ui.prompt.classList.remove('show');
  if (ui.result) {
    ui.result.classList.remove('show', 'success', 'fail');
    ui.result.setAttribute('aria-hidden', 'true');
  }
  document.body.classList.remove('paused');
  updateZone();
  updateHUD();
  markShadowsDirty();
}

function startGame() {
  if (state.started) return;
  resetGame();
  state.started = true;
  state.paused = false;
  document.body.classList.remove('intro');
  document.body.classList.add('playing');
  ui.screen.classList.remove('visible');
  ui.pause.classList.remove('show');
  ui.pause.setAttribute('aria-hidden', 'true');
  const now = performance.now();
  if (!isTouchDevice) {
    ui.hint.classList.add('show');
    state.hintUntil = now + 5200;
  }
  toneMany([392, 523, 659], 0.09, 'triangle', 0.045);
  requestLock();
  updateHUD();
  refreshPrompt();
}

function restartGame() {
  resetGame();
  state.started = true;
  state.paused = false;
  document.body.classList.remove('paused', 'intro');
  document.body.classList.add('playing');
  ui.screen.classList.remove('visible');
  ui.pause.classList.remove('show');
  ui.pause.setAttribute('aria-hidden', 'true');
  requestLock();
  refreshPrompt();
  setToast('Bắt đầu lại tầng 3 · nhà mình.', 2200);
}

/* ── events ───────────────────────────────────────────── */
ui.startBtn.addEventListener('click', startGame);
ui.pauseBtn.addEventListener('click', () => setPaused(!state.paused));
ui.resumeBtn.addEventListener('click', () => setPaused(false));
ui.restartBtn.addEventListener('click', restartGame);
ui.resultRestartBtn.addEventListener('click', restartGame);
ui.pauseMapBtn.addEventListener('click', () => toggleMap());
ui.mapToggle.addEventListener('click', () => toggleMap());
ui.mapClose.addEventListener('click', () => toggleMap(false));
ui.soundBtn.addEventListener('click', toggleSound);
ui.prompt.addEventListener('click', (e) => { e.preventDefault(); performInteract(); });
ui.useBtn.addEventListener('click', (e) => { e.preventDefault(); performInteract(); });

ui.bubbles.forEach((b) => b.addEventListener('click', () => {
  const f = b.dataset.floor;
  if (f === '3') setToast('Bạn đang đứng ở tầng 3 · nhà mình.', 2200);
  else if (f === '4') setToast('Tầng 4 · sân thượng là cảnh nền ngoài lộ trình thoát hiện tại.', 2400);
  else if (f === '2') setToast('Tầng 2 · hành lang chung. Đi đến cầu thang phía đông.', 2400);
  else setToast('Tầng 1 · sảnh chung, cửa chính và taxi.', 2400);
  tone(520, 0.05, 'sine', 0.025);
}));

window.addEventListener('keydown', (e) => {
  const code = e.code;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) e.preventDefault();
  if (code === 'KeyM') { if (state.started && !state.ended) toggleMap(); return; }
  if (code === 'KeyP') { if (state.started && !state.ended) setPaused(!state.paused); return; }
  if (code === 'Escape') {
    if (state.mapOpen) { toggleMap(false); return; }
    if (state.started && !state.ended && !state.paused) { setPaused(true); return; }
    return;
  }
  if (!state.started) {
    if (code === 'Enter' || code === 'Space') startGame();
    return;
  }
  if (state.paused || state.ended) return;
  if (code === 'KeyE' && !e.repeat) { performInteract(); return; }
  keys.add(code);
});
window.addEventListener('keyup', (e) => keys.delete(e.code));
window.addEventListener('blur', () => {
  if (state.started && !state.ended && !state.paused) setPaused(true);
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && state.started && !state.ended && !state.paused) setPaused(true);
});

document.addEventListener('pointerlockchange', () => {
  const locked = document.pointerLockElement === ui.canvas;
  if (locked) {
    state.wasLocked = true;
    state.hintUntil = 0;
    ui.hint.classList.remove('show');
  } else {
    const was = state.wasLocked;
    state.wasLocked = false;
    if (state.suppressPause) { state.suppressPause = false; return; }
    if (was && state.started && !state.ended && !state.paused) setPaused(true);
  }
});
document.addEventListener('pointerlockerror', () => { state.wasLocked = false; });

document.addEventListener('mousemove', (e) => {
  if (!state.started || state.paused || state.ended || state.mapOpen) return;
  if (document.pointerLockElement === ui.canvas) {
    state.yaw -= (e.movementX || 0) * 0.0022;
    state.pitch = clamp(state.pitch - (e.movementY || 0) * 0.0021, -1.15, 1.15);
  } else if (drag.active) {
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.x = e.clientX; drag.y = e.clientY;
    state.yaw -= dx * 0.0032;
    state.pitch = clamp(state.pitch - dy * 0.0028, -1.15, 1.15);
  }
});

ui.canvas.addEventListener('pointerdown', (e) => {
  if (!state.started || state.paused || state.ended || state.mapOpen) return;
  if (e.pointerType === 'touch') {
    lookTouch.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try { ui.canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    return;
  }
  if (e.button !== 0) return;
  drag.active = true;
  drag.id = e.pointerId;
  drag.x = e.clientX;
  drag.y = e.clientY;
});
window.addEventListener('pointerup', (e) => {
  lookTouch.delete(e.pointerId);
  if (drag.id === e.pointerId) { drag.active = false; drag.id = null; }
});
window.addEventListener('pointercancel', (e) => {
  lookTouch.delete(e.pointerId);
  if (drag.id === e.pointerId) { drag.active = false; drag.id = null; }
});
ui.canvas.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'touch' || !state.started || state.paused || state.ended) return;
  const t = lookTouch.get(e.pointerId);
  if (!t) return;
  const dx = e.clientX - t.x, dy = e.clientY - t.y;
  t.x = e.clientX; t.y = e.clientY;
  state.yaw -= dx * 0.005;
  state.pitch = clamp(state.pitch - dy * 0.004, -1.1, 1.1);
});
ui.canvas.addEventListener('click', () => {
  if (!state.started || state.paused || state.ended || state.mapOpen) return;
  if (!isTouchDevice) requestLock();
});

/* joystick */
function setJoyFromEvent(e) {
  const r = ui.joy.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const max = r.width * 0.32;
  let dx = e.clientX - cx, dy = e.clientY - cy;
  const len = Math.hypot(dx, dy);
  if (len > max) { dx = dx / len * max; dy = dy / len * max; }
  ui.knob.style.transform = `translate(${dx}px, ${dy}px)`;
  joy.x = dx / max;
  joy.y = -dy / max;
}
ui.joy.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  if (!state.started || state.paused || state.ended || state.mapOpen) return;
  joy.id = e.pointerId;
  try { ui.joy.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  setJoyFromEvent(e);
});
ui.joy.addEventListener('pointermove', (e) => {
  if (joy.id !== e.pointerId) return;
  e.preventDefault();
  setJoyFromEvent(e);
});
const endJoy = (e) => {
  if (joy.id !== e.pointerId) return;
  joy.id = null; joy.x = 0; joy.y = 0;
  ui.knob.style.transform = 'translate(0px, 0px)';
};
ui.joy.addEventListener('pointerup', endJoy);
ui.joy.addEventListener('pointercancel', endJoy);

window.addEventListener('touchstart', () => {
  if (!document.body.classList.contains('touch-mode')) {
    document.body.classList.add('touch-mode');
  }
}, { passive: true, once: true });

/* ── boot ─────────────────────────────────────────────── */
if (isTouchDevice) document.body.classList.add('touch-mode');
document.body.classList.add('intro');
resetGame();
state.started = false;
state.zone = 'hall';
drawIntroPlan();
drawMinimap();

/* ── frame loop ───────────────────────────────────────── */
let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const rawDt = Math.max(0, (now - last) / 1000);
  const dt = Math.min(0.05, rawDt);
  last = now;

  if (state.started && !state.paused && !state.ended) {
    if (state.toastUntil && now > state.toastUntil) {
      ui.toast.classList.remove('show');
      state.toastUntil = 0;
    }
  }

  if (state.started && !state.paused && !state.ended && !state.mapOpen) {
    state.playTime += dt;
    if (state.escapeStarted && !state.escapeTimedOut) {
      state.escapeRemaining = Math.max(0, state.escapeRemaining - Math.min(0.5, rawDt));
      updateEscapeTimer();
      if (state.escapeRemaining <= 0) expireEscape();
    }
    updatePlayer(dt);
    updateDoor(dt);
    updateZone();
    props.update(dt, state.playTime);
    refreshPrompt();
    if (state.hintUntil && now > state.hintUntil) {
      ui.hint.classList.remove('show');
      state.hintUntil = 0;
    }
  }

  camera.position.set(
    state.x,
    currentFloorY() + EYE_HEIGHT + Math.sin(state.bob * 2) * 0.016 * state.bobAmp,
    state.z,
  );
  camera.rotation.set(state.pitch, state.yaw, 0);
  if (state.mapOpen) drawMinimap();
  renderer.render(scene, camera);
}
requestAnimationFrame(frame);

/* debug handle for automated checks */
window.__karma = { state, scene, camera, world, props, toggleMap, setPaused, toggleSound, renderer };
const bootErrorBox = document.getElementById('boot-error');
if (bootErrorBox) {
  bootErrorBox.classList.remove('show');
  bootErrorBox.setAttribute('aria-hidden', 'true');
}
