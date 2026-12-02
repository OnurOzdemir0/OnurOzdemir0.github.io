/* blast-hero.js
   A tiny tile-blast puzzle used as the portfolio hero, built to feel like a playable ad.
   Tap a group of 2+ touching blocks of one colour; they pop, the rest fall, new ones drop in.
   Blasting 5 or more at once leaves a rocket; tap it to clear its whole row or column.
   Goal: blast N yellow cubes, then an end card and an automatic reset.

   Usage (needs the page import map for "three" and "three/addons/"):
     import { mountBlastHero } from './js/blast-hero.js';
     const hero = mountBlastHero(document.getElementById('scene'));
     hero.destroy();
   See BLAST.md for markup, CSS and options. */

const PALETTE = [
  { name: 'yellow', hex: '#ffb547', cssVar: '--blk-accent' },
  { name: 'red', hex: '#ee6a5b' },
  { name: 'green', hex: '#2fc2a6' },
  { name: 'blue',  hex: '#5b8def' },
  { name: 'rocket', hex: '#e9edf2' }  /* never dealt by randColor; only made by a 5+ blast */
];
const ROCKET = 4;
const ROCKET_MIN = 5;
const WEIGHTS = [0.31, 0.23, 0.23, 0.23]; /* yellow slightly favoured so the goal stays reachable */

const CSS = `
.bh-hud{position:absolute;left:14px;right:14px;top:12px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;pointer-events:none;z-index:2;font-family:"Geist",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--text,#eceef1);opacity:0;transition:opacity .5s var(--ease,cubic-bezier(.16,1,.3,1))}
[data-state="ready"] .bh-hud{opacity:1}
.bh-goal{display:grid;gap:7px;width:min(54%,200px);min-width:0}
.bh-goal-t{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;letter-spacing:-.01em;line-height:1.2;white-space:nowrap}
.bh-dot{width:10px;height:10px;border-radius:50%;background:var(--bh-goal,#ffb547);flex:none}
.bh-count{margin-left:auto;font:500 13px/1 "Geist Mono",ui-monospace,Menlo,Consolas,monospace;color:var(--muted,#8f97a4);font-variant-numeric:tabular-nums}
.bh-bar{height:6px;border-radius:99px;background:var(--line,#262b33);overflow:hidden}
.bh-bar i{display:block;height:100%;width:0;border-radius:inherit;background:var(--accent,#ffb547);transition:width .4s var(--ease,cubic-bezier(.16,1,.3,1))}
.bh-stats{display:flex;gap:20px}
.bh-stat{display:flex;flex-direction:column;align-items:flex-end;gap:3px}
.bh-stat b{font:600 18px/1 "Geist Mono",ui-monospace,Menlo,Consolas,monospace;font-variant-numeric:tabular-nums;transition:transform .25s var(--ease,cubic-bezier(.16,1,.3,1))}
.bh-stat b.bh-bump{transform:scale(1.18);transition:none;color:var(--accent-text,#ffb547)}
.bh-stat span{font-size:12px;color:var(--muted,#8f97a4);line-height:1}
.bh-hint{position:absolute;left:0;top:0;width:0;height:0;z-index:3;pointer-events:none}
.bh-hint[hidden]{display:none}
.bh-hint i{position:absolute;left:-22px;top:-22px;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.28);border:2px solid #fff;box-shadow:0 2px 14px rgba(0,0,0,.35);animation:bh-tap 1.5s ease-in-out infinite}
.bh-hint i::after{content:"";position:absolute;inset:-2px;border-radius:50%;border:2px solid #fff;animation:bh-ripple 1.5s ease-out infinite}
@keyframes bh-tap{0%,100%{transform:translateY(8px) scale(1)}35%{transform:translateY(0) scale(.82)}55%{transform:translateY(0) scale(.82)}}
@keyframes bh-ripple{0%,30%{opacity:0;transform:scale(.8)}40%{opacity:.9}100%{opacity:0;transform:scale(2.1)}}
.bh-pop{position:absolute;left:0;top:0;z-index:3;pointer-events:none;font:700 18px/1 "Geist Mono",ui-monospace,Menlo,Consolas,monospace;color:#fff;text-shadow:0 1px 8px rgba(0,0,0,.55);animation:bh-pop .85s var(--ease,cubic-bezier(.16,1,.3,1)) forwards}
@keyframes bh-pop{from{opacity:1;margin-top:0}to{opacity:0;margin-top:-34px}}
.bh-toast{position:absolute;left:50%;bottom:36px;transform:translateX(-50%);z-index:3;pointer-events:none;font-size:13px;font-weight:600;padding:8px 14px;border-radius:12px;background:var(--surface,#15181d);color:var(--text,#eceef1);border:1px solid var(--line2,#3a404b);opacity:0;transition:opacity .25s}
.bh-toast[data-on]{opacity:1}
.bh-end{position:absolute;inset:0;z-index:4;display:grid;place-items:center;padding:16px;background:color-mix(in srgb,var(--stage,#08090b) 58%,transparent);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .3s}
.bh-end[hidden]{display:none}
.bh-end[data-on]{opacity:1}
.bh-card{width:min(280px,100%);display:grid;gap:6px;justify-items:center;text-align:center;padding:24px 20px 20px;border-radius:16px;background:var(--surface,#15181d);border:1px solid var(--line2,#3a404b);color:var(--text,#eceef1);font-family:"Geist",system-ui,sans-serif;transform:translateY(10px) scale(.97);transition:transform .5s var(--ease,cubic-bezier(.16,1,.3,1))}
.bh-end[data-on] .bh-card{transform:none}
.bh-card h3{margin:0;font-size:30px;line-height:1.05;letter-spacing:-.03em;font-weight:700}
.bh-card p{margin:0 0 10px;font-size:14px;line-height:1.4;color:var(--body,#c3c8d0)}
.bh-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 22px;border:1px solid var(--accent,#ffb547);border-radius:12px;background:var(--accent,#ffb547);color:var(--accent-ink,#1a1205);font:600 15px/1 "Geist",system-ui,sans-serif;cursor:pointer;transition:background .2s,transform .2s var(--ease,cubic-bezier(.16,1,.3,1))}
.bh-btn:hover{background:var(--accent-hover,#ffc468)}
.bh-btn:active{transform:scale(.97)}
.bh-btn:focus-visible{outline:2px solid var(--accent-text,#ffb547);outline-offset:3px}
.bh-timer{width:100%;height:3px;border-radius:99px;background:var(--line,#262b33);margin-top:14px;overflow:hidden}
.bh-timer i{display:block;height:100%;width:100%;background:var(--muted,#8f97a4);transform-origin:left;animation:bh-timer linear forwards}
@keyframes bh-timer{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.bh-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (prefers-reduced-motion:reduce){
  .bh-hint i,.bh-hint i::after{animation:none}
  .bh-hint i::after{display:none}
  .bh-pop{animation:none;opacity:0}
  .bh-card,.bh-hud,.bh-bar i,.bh-end,.bh-toast{transition:none}
}
`;

let styleUsers = 0;
function ensureStyle() {
  styleUsers++;
  if (document.getElementById('bh-style')) return;
  const s = document.createElement('style');
  s.id = 'bh-style';
  s.textContent = CSS;
  document.head.appendChild(s);
}
function releaseStyle() {
  styleUsers = Math.max(0, styleUsers - 1);
  if (!styleUsers) { const s = document.getElementById('bh-style'); if (s) s.remove(); }
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch (e) { return false; }
}

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (p) => 1 - Math.pow(1 - p, 3);
const easeInQ = (p) => p * p;

export function mountBlastHero(container, options = {}) {
  const opts = Object.assign({
    goal: null,              /* yellow cubes to blast; default 20 */
    cols: null, rows: null,  /* default: 6x6, or 5x5 when the container is short */
    hintDelayMs: 3000,
    autoResetMs: 6000,
    reducedMotion: 'auto',   /* 'auto' | true | false */
    respectSaveData: true,
    noteText: 'Tap a group of matching blocks. Blast 5 or more for a rocket.',
    onReady: null, onWin: null
  }, options);

  let destroyed = false;
  let teardown = () => {};
  const api = {
    destroy() { if (destroyed) return; destroyed = true; teardown(); },
    restart() {}, getState() { return null; }, cellToClient() { return null; }
  };

  const fallbackImg = container.querySelector('.fallback');
  const note = container.querySelector('.scene-note');
  function showFallback() {
    container.dataset.state = 'fallback';
    if (fallbackImg && !fallbackImg.getAttribute('src') && fallbackImg.dataset.src) fallbackImg.src = fallbackImg.dataset.src;
    if (note) note.hidden = true;
  }

  const saveData = opts.respectSaveData && navigator.connection && navigator.connection.saveData;
  if (!hasWebGL() || saveData) { showFallback(); return api; }

  boot().catch((err) => { console.warn('[blast-hero]', err); if (!destroyed) { teardown(); showFallback(); } });
  return api;

  async function boot() {
    const THREE = await import('three');
    const { RoundedBoxGeometry } = await import('three/addons/geometries/RoundedBoxGeometry.js');
    if (destroyed) return;

    const reduceMq = matchMedia('(prefers-reduced-motion: reduce)');
    const reduced = () => (opts.reducedMotion === 'auto' ? reduceMq.matches : !!opts.reducedMotion);

    /* ---------- grid size ---------- */
    const h0 = container.clientHeight || 400;
    const small = h0 < 330 || container.clientWidth < 480;
    const W = opts.cols || (small ? 5 : 6);
    const H = opts.rows || (small ? 5 : 6);
    const GOAL = opts.goal || 20;
    const S = 1;
    const X = (c) => (c - (W - 1) / 2) * S;
    const Y = (r) => (r - (H - 1) / 2) * S;

    /* ---------- DOM ---------- */
    ensureStyle();
    if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
    const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };

    const hud = el('div', 'bh-hud', `
      <div class="bh-goal"><div class="bh-goal-t"><span class="bh-dot"></span><span>Blast ${GOAL} yellow cubes</span><span class="bh-count">0/${GOAL}</span></div><div class="bh-bar"><i></i></div></div>
      <div class="bh-stats"><div class="bh-stat"><b class="bh-score">0</b><span>Score</span></div><div class="bh-stat"><b class="bh-moves">0</b><span>Moves</span></div></div>`);
    hud.setAttribute('aria-hidden', 'true');
    const hudCount = hud.querySelector('.bh-count');
    const hudBar = hud.querySelector('.bh-bar i');
    const hudScore = hud.querySelector('.bh-score');
    const hudMoves = hud.querySelector('.bh-moves');
    const hint = el('div', 'bh-hint', '<i></i>'); hint.hidden = true; hint.setAttribute('aria-hidden', 'true');
    const toast = el('div', 'bh-toast'); toast.setAttribute('aria-hidden', 'true');
    const end = el('div', 'bh-end', `<div class="bh-card" role="dialog" aria-label="Level complete"><h3>Nice!</h3><p class="bh-end-t"></p><button type="button" class="bh-btn">Play again</button><div class="bh-timer" aria-hidden="true"><i></i></div></div>`);
    end.hidden = true;
    const endText = end.querySelector('.bh-end-t');
    const endBtn = end.querySelector('button');
    const endTimer = end.querySelector('.bh-timer i');
    const live = el('div', 'bh-sr'); live.setAttribute('aria-live', 'polite');
    container.append(hud, hint, toast, end, live);
    if (note && opts.noteText) note.textContent = opts.noteText;

    /* ---------- renderer / scene ---------- */
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.localClippingEnabled = true;
    const canvas = renderer.domElement;
    canvas.setAttribute('aria-hidden', 'true');
    Object.assign(canvas.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block', touchAction: 'pan-y' });
    container.insertBefore(canvas, container.firstChild);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    camera.position.set(0, 9.5, 17);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld(true);

    const board = new THREE.Group();
    board.rotation.y = -0.32;
    scene.add(board);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x7a8190, 1.35));
    const sun = new THREE.DirectionalLight(0xffffff, 2.3);
    sun.position.set(-5, 9, 8);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    const sh = Math.max(W, H) * 0.85;
    Object.assign(sun.shadow.camera, { left: -sh, right: sh, top: sh, bottom: -sh, near: 1, far: 30 });
    sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
    scene.add(sun);

    const css = getComputedStyle(document.documentElement);
    const cv = (n, d) => (css.getPropertyValue(n).trim() || d);
    PALETTE[0].hex = cv('--blk-accent', PALETTE[0].hex);
    const toColor = (hex) => new THREE.Color().set(hex);
    const palette = PALETTE.map((p) => toColor(p.hex));
    container.style.setProperty('--bh-goal', PALETTE[0].hex);

    const disposables = [];
    const own = (o) => { disposables.push(o); return o; };

    /* tray + shadow catcher wall */
    const trayMat = own(new THREE.MeshStandardMaterial({ color: toColor(cv('--blk-dark', '#2c313b')), roughness: 0.6 }));
    const floorY = Y(0) - 0.46;
    const tray = new THREE.Mesh(own(new RoundedBoxGeometry(W * S + 0.6, 0.34, 1.7, 3, 0.1)), trayMat);
    tray.position.y = floorY - 0.17;
    tray.receiveShadow = true;
    board.add(tray);
    const wallMat = own(new THREE.ShadowMaterial({ opacity: Math.min(0.2, (parseFloat(cv('--shadow-a', '.5')) || 0.5) * 0.36) }));
    const wall = new THREE.Mesh(own(new THREE.PlaneGeometry(W * S + 8, H * S + 8)), wallMat);
    wall.position.z = -1.0;
    wall.receiveShadow = true;
    board.add(wall);

    /* blocks */
    const blockGeo = own(new RoundedBoxGeometry(0.92, 0.92, 0.92, 4, 0.17));
    const clip = new THREE.Plane(new THREE.Vector3(0, -1, 0), (H * S) / 2 + 0.25); /* world space: hides blocks above the top row */
    const meshPool = [];
    const live_ = new Set();
    function makeMesh() {
      const mat = new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0, clippingPlanes: [clip] });
      const mesh = new THREE.Mesh(blockGeo, mat);
      mesh.castShadow = true;
      disposables.push(mat);
      return mesh;
    }

    /* shards (one instanced mesh) */
    const MAXS = 240;
    const shardMat = own(new THREE.MeshStandardMaterial({ roughness: 0.5 }));
    const shards = new THREE.InstancedMesh(own(new RoundedBoxGeometry(1, 1, 1, 2, 0.2)), shardMat, MAXS);
    shards.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    shards.frustumCulled = false;
    board.add(shards);
    const shardData = [];
    for (let i = 0; i < MAXS; i++) shardData.push({ life: 0, max: 1, p: new THREE.Vector3(), v: new THREE.Vector3(), r: new THREE.Euler(), vr: new THREE.Vector3(), s: 0 });
    const zeroM = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < MAXS; i++) { shards.setMatrixAt(i, zeroM); shards.setColorAt(i, palette[0]); }
    let shardCursor = 0, shardsLive = 0;
    const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3();
    function burst(x, y, color, n, power) {
      if (reduced()) return;
      for (let k = 0; k < n; k++) {
        const d = shardData[shardCursor]; const idx = shardCursor;
        shardCursor = (shardCursor + 1) % MAXS;
        const a = Math.random() * Math.PI * 2, up = 1.5 + Math.random() * 3.2;
        d.p.set(x + Math.cos(a) * 0.15, y + Math.sin(a) * 0.15, 0.2);
        d.v.set(Math.cos(a) * (1 + Math.random() * 2.4) * power, up * power, 1 + Math.random() * 2.5);
        d.r.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
        d.vr.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14);
        d.max = d.life = 0.55 + Math.random() * 0.4;
        d.s = 0.11 + Math.random() * 0.1;
        shards.setColorAt(idx, palette[color]);
      }
      shards.instanceColor.needsUpdate = true;
      shardsLive = MAXS;
    }
    function stepShards(dt) {
      if (!shardsLive) return false;
      let any = false;
      for (let i = 0; i < MAXS; i++) {
        const d = shardData[i];
        if (d.life <= 0) continue;
        d.life -= dt; any = true;
        if (d.life <= 0) { shards.setMatrixAt(i, zeroM); continue; }
        d.v.y -= 15 * dt;
        d.p.addScaledVector(d.v, dt);
        d.r.x += d.vr.x * dt; d.r.y += d.vr.y * dt; d.r.z += d.vr.z * dt;
        const sc = d.s * Math.min(1, (d.life / d.max) * 2.2);
        _q.setFromEuler(d.r); _s.set(sc, sc, sc);
        _m.compose(d.p, _q, _s);
        shards.setMatrixAt(i, _m);
      }
      shards.instanceMatrix.needsUpdate = true;
      if (!any) shardsLive = 0;
      return any;
    }

    /* keyboard cursor */
    const ringMat = own(new THREE.MeshBasicMaterial({ color: toColor(cv('--text', '#eceef1')), depthTest: false, transparent: true }));
    const ring = new THREE.Mesh(own(new THREE.RingGeometry(0.62, 0.72, 4, 1, Math.PI / 4)), ringMat);
    ring.renderOrder = 10; ring.visible = false; ring.position.z = 0.55;
    board.add(ring);

    /* ---------- game state ---------- */
    const grid = Array.from({ length: W }, () => new Array(H).fill(null));
    let score = 0, moves = 0, cleared = 0, won = false, busy = true, settleWhenIdle = false;
    let hoverSet = new Set(), hintSet = new Set(), hintOn = false;
    let kbd = false, focused = false, cur = { c: Math.floor(W / 2), r: Math.floor(H / 2) };
    let tweens = [], t = 0;
    const timers = new Set();
    const later = (fn, ms) => { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); return id; };

    function randColor() {
      let r = Math.random(), i = 0;
      for (; i < WEIGHTS.length - 1; i++) { if (r < WEIGHTS[i]) break; r -= WEIGHTS[i]; }
      return i;
    }
    function newCell(color, c, r, y) {
      const mesh = meshPool.pop() || makeMesh();
      mesh.visible = true; mesh.scale.setScalar(1);
      board.add(mesh);
      const cell = { mesh, color, c, r, y, sx: 1, sy: 1, sc: 1, ry: 0, hop: 0, shake: 0, emi: 0, hov: 0 };
      mesh.material.color.copy(palette[color]);
      mesh.material.emissive.copy(palette[color]);
      mesh.material.emissiveIntensity = 0;
      live_.add(cell);
      grid[c][r] = cell;
      return cell;
    }
    function freeCell(cell) {
      live_.delete(cell);
      if (cell.fin) { cell.mesh.remove(cell.fin); cell.fin = null; }
      board.remove(cell.mesh);
      meshPool.push(cell.mesh);
      hoverSet.delete(cell); hintSet.delete(cell);
    }
    function groupAt(c, r) {
      const start = grid[c] && grid[c][r];
      if (!start) return [];
      if (start.rocket) return [start];
      const seen = new Set([start]), out = [start], stack = [start];
      while (stack.length) {
        const a = stack.pop();
        for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nc = a.c + dc, nr = a.r + dr;
          if (nc < 0 || nr < 0 || nc >= W || nr >= H) continue;
          const b = grid[nc][nr];
          if (b && !b.rocket && !seen.has(b) && b.color === start.color) { seen.add(b); out.push(b); stack.push(b); }
        }
      }
      return out;
    }
    function groups() {
      const seen = new Set(), out = [];
      for (let c = 0; c < W; c++) for (let r = 0; r < H; r++) {
        const cell = grid[c][r];
        if (!cell || seen.has(cell)) continue;
        const g = groupAt(c, r); g.forEach((x) => seen.add(x));
        if (g.length >= 2) out.push(g);
      }
      return out;
    }
    const hasMove = () => groups().length > 0 || [...live_].some((x) => x.rocket);

    /* ---------- tweens ---------- */
    function tween(dur, delay, fn, done) { tweens.push({ dur: Math.max(dur, 0.001), delay, t: 0, fn, done }); requestRender(); }
    function stepTweens(dt) {
      if (!tweens.length) return;
      const finished = [];
      for (const tw of tweens) {
        tw.t += dt;
        if (tw.t < tw.delay) continue;
        const p = clamp((tw.t - tw.delay) / tw.dur);
        tw.fn(p);
        if (p >= 1) tw.dead = true;
      }
      tweens = tweens.filter((tw) => { if (tw.dead) { finished.push(tw); return false; } return true; });
      finished.forEach((tw) => tw.done && tw.done());
      if (settleWhenIdle && !tweens.length) { settleWhenIdle = false; settle(); }
    }

    function fall(cell, toR, delay) {
      const from = cell.y, to = Y(toR);
      cell.r = toR; grid[cell.c][toR] = cell;
      const dist = from - to;
      if (reduced() || dist <= 0.001) { cell.y = to; return; }
      const bh = Math.min(0.17, dist * 0.05);
      tween(0.22 + 0.055 * Math.sqrt(dist), delay, (p) => {
        if (p < 0.6) {
          const q = p / 0.6;
          cell.y = from + (to - from) * q * q;
          cell.sy = 1 + Math.min(0.06, dist * 0.012) * q;
        } else {
          const q = (p - 0.6) / 0.4;
          cell.y = to + bh * Math.sin(q * Math.PI);
          cell.sy = 1 - 0.14 * (1 - q) * (1 - q);
        }
        cell.sx = 1 + (1 - cell.sy) * 0.5;
      }, () => { cell.y = to; cell.sx = cell.sy = 1; });
    }

    function compactAndFill() {
      for (let c = 0; c < W; c++) {
        const col = [];
        for (let r = 0; r < H; r++) { if (grid[c][r]) col.push(grid[c][r]); grid[c][r] = null; }
        col.forEach((cell, i) => fall(cell, i, c * 0.012 + i * 0.006));
        const missing = H - col.length;
        for (let k = 0; k < missing; k++) {
          const r = col.length + k;
          const cell = newCell(randColor(), c, r, Y(H - 1) + 1.5 + k * 1.05);
          fall(cell, r, c * 0.012 + k * 0.018);
        }
      }
      refreshHover();
    }

    /* ---------- HUD ---------- */
    function bump(node) { node.classList.remove('bh-bump'); void node.offsetWidth; node.classList.add('bh-bump'); later(() => node.classList.remove('bh-bump'), 120); }
    function updateHud(animate) {
      hudScore.textContent = score; hudMoves.textContent = moves;
      hudCount.textContent = Math.min(cleared, GOAL) + '/' + GOAL;
      hudBar.style.width = Math.min(100, (cleared / GOAL) * 100) + '%';
      if (animate && !reduced()) { bump(hudScore); }
    }
    function say(msg) { live.textContent = ''; later(() => { live.textContent = msg; }, 30); }
    let toastTimer = 0;
    function showToast(msg) {
      toast.textContent = msg; toast.dataset.on = '';
      clearTimeout(toastTimer); toastTimer = later(() => { delete toast.dataset.on; }, 1500);
    }
    const _v = new THREE.Vector3();
    function project(x, y, z) { /* board-local to container px */
      _v.set(x, y, z); board.localToWorld(_v); _v.project(camera);
      return { x: (_v.x + 1) / 2 * container.clientWidth, y: (1 - _v.y) / 2 * container.clientHeight };
    }
    function popText(txt, x, y) {
      if (reduced()) return;
      const n = el('div', 'bh-pop', txt);
      n.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
      n.addEventListener('animationend', () => n.remove());
      container.appendChild(n);
    }

    /* ---------- rockets ---------- */
    const finGeo = own(new THREE.CapsuleGeometry(0.15, 0.5, 4, 10));
    const finMat = own(new THREE.MeshStandardMaterial({ color: toColor('#ee6a5b'), emissive: toColor('#ee6a5b'), emissiveIntensity: 0.15, roughness: 0.35 }));
    function makeRocket(c, r, dir) {
      const cell = newCell(ROCKET, c, r, Y(r));
      cell.rocket = dir;
      const fin = new THREE.Mesh(finGeo, finMat);
      fin.castShadow = true;
      fin.position.z = 0.36;
      if (dir === 'h') fin.rotation.z = Math.PI / 2;
      cell.mesh.add(fin); cell.fin = fin;
      if (!reduced()) { cell.sc = 0; tween(0.34, 0.06, (p) => { cell.sc = p < 0.7 ? 1.25 * easeOut(p / 0.7) : 1.25 - 0.25 * ((p - 0.7) / 0.3); }, () => { cell.sc = 1; }); }
      return cell;
    }
    function streak(x, y, dir) { /* two fins fly out from the rocket to the board edges */
      if (reduced()) return;
      for (const sgn of [-1, 1]) {
        const m = new THREE.Mesh(finGeo, finMat);
        if (dir === 'h') m.rotation.z = Math.PI / 2;
        m.position.set(x, y, 0.5); board.add(m);
        const tx = dir === 'h' ? sgn * (W * S / 2 + 1.2) : x, ty = dir === 'v' ? sgn * (H * S / 2 + 1.2) : y;
        tween(0.34, 0, (p) => { const q = easeOut(p); m.position.x = x + (tx - x) * q; m.position.y = y + (ty - y) * q; m.scale.setScalar(1 + 0.4 * p); }, () => board.remove(m));
      }
    }
    function fireRocket(start) {
      busy = true; moves++;
      hideHint(); if (note) note.hidden = true;
      const hit = new Map(); /* cell -> delay */
      const queue = [[start, 0]];
      let yellow = 0;
      while (queue.length) {
        const [rk, d0] = queue.shift();
        if (hit.has(rk)) continue;
        hit.set(rk, d0);
        streak(X(rk.c), Y(rk.r), rk.rocket);
        const line = [];
        if (rk.rocket === 'h') for (let c = 0; c < W; c++) line.push(grid[c][rk.r]);
        else for (let r = 0; r < H; r++) line.push(grid[rk.c][r]);
        for (const cell of line) {
          if (!cell || hit.has(cell)) continue;
          const d = d0 + 0.035 * (Math.abs(cell.c - rk.c) + Math.abs(cell.r - rk.r));
          if (cell.rocket) queue.push([cell, d]); else hit.set(cell, d);
        }
      }
      let maxD = 0;
      hit.forEach((d, cell) => {
        if (cell.color === 0) yellow++;
        grid[cell.c][cell.r] = null; hoverSet.delete(cell);
        maxD = Math.max(maxD, d);
        if (reduced()) { freeCell(cell); return; }
        tween(0.2, d, (p) => {
          if (p > 0 && !cell.popped) { cell.popped = true; burst(X(cell.c), Y(cell.r), cell.color, 4, 1.1); }
          cell.sc = p < 0.3 ? 1 + 0.3 * easeOut(p / 0.3) : 1.3 * (1 - easeInQ((p - 0.3) / 0.7));
          cell.emi = 0.7 * (1 - p);
        }, () => { cell.popped = false; freeCell(cell); });
      });
      const pts = hit.size * 15;
      score += pts; cleared += yellow;
      updateHud(true); bump(hudMoves);
      const pp = project(X(start.c), Y(start.r), 0.5);
      popText('+' + pts, pp.x, pp.y);
      say(`Rocket cleared ${hit.size} blocks. Score ${score}. ${Math.min(cleared, GOAL)} of ${GOAL} yellow.`);
      if (reduced()) { compactAndFill(); settle(); return; }
      tween(0.01, maxD + 0.12, () => {}, () => { compactAndFill(); settleWhenIdle = true; });
      requestRender();
    }

    /* ---------- play ---------- */
    function blastAt(c, r) {
      if (busy || won) return;
      if (grid[c][r] && grid[c][r].rocket) { fireRocket(grid[c][r]); return; }
      const grp = groupAt(c, r);
      if (!grp.length) return;
      if (grp.length < 2) {
        const cell = grp[0];
        say('Single block, pick a group of two or more.');
        if (!reduced()) tween(0.32, 0, (p) => { cell.shake = Math.sin(p * Math.PI * 4) * 0.09 * (1 - p); }, () => { cell.shake = 0; });
        return;
      }
      busy = true; moves++;
      hideHint(); if (note) note.hidden = true;
      const color = grp[0].color, n = grp.length, pts = n * n * 5;
      score += pts; if (color === 0) cleared += n;
      updateHud(true); bump(hudMoves);
      let cx = 0, cy = 0;
      grp.forEach((cell) => { cx += X(cell.c); cy += Y(cell.r); });
      cx /= n; cy /= n;
      const pp = project(cx, cy, 0.5);
      popText('+' + pts, pp.x, pp.y);
      say(`Blasted ${n} ${PALETTE[color].name}. Score ${score}.` + (color === 0 ? ` ${Math.min(cleared, GOAL)} of ${GOAL} yellow.` : ''));
      grp.forEach((cell, i) => {
        grid[cell.c][cell.r] = null;
        hoverSet.delete(cell);
        burst(X(cell.c), Y(cell.r), color, 4, 1);
        if (reduced()) { freeCell(cell); return; }
        tween(0.2, i * 0.008, (p) => {
          cell.sc = p < 0.3 ? 1 + 0.3 * easeOut(p / 0.3) : 1.3 * (1 - easeInQ((p - 0.3) / 0.7));
          cell.emi = 0.7 * (1 - p);
        }, () => freeCell(cell));
      });
      if (n >= ROCKET_MIN) {
        makeRocket(c, r, Math.random() < 0.5 ? 'h' : 'v');
        const rp = project(X(c), Y(r) + 0.6, 0.5);
        later(() => popText('Rocket!', rp.x, rp.y), 120);
        say('A rocket appeared. Tap it to clear a whole line.');
      }
      if (reduced()) { compactAndFill(); settle(); return; }
      tween(0.07, 0, () => {}, () => { compactAndFill(); settleWhenIdle = true; });
      requestRender();
    }

    function settle() {
      if (destroyed) return;
      if (cleared >= GOAL) { win(); return; }
      if (!hasMove()) { reshuffle(); return; }
      busy = false; armHint(); refreshHover(); requestRender();
    }

    function win() {
      won = true; busy = true;
      if (!reduced()) { for (let i = 0; i < 6; i++) later(() => burst((Math.random() - 0.5) * W * 0.8, (Math.random() - 0.3) * H * 0.5, i % 4, 14, 1.5), i * 90); requestRender(); }
      say(`Goal reached in ${moves} moves. Score ${score}. Play again button available.`);
      if (opts.onWin) try { opts.onWin({ score, moves }); } catch (e) { /* noop */ }
      later(() => {
        endText.textContent = `${GOAL} yellow cubes blasted in ${moves} ${moves === 1 ? 'move' : 'moves'}. Score ${score}.`;
        endTimer.style.animationDuration = opts.autoResetMs + 'ms';
        endTimer.style.animationName = 'none'; void endTimer.offsetWidth; endTimer.style.animationName = '';
        end.hidden = false; void end.offsetWidth; end.dataset.on = '';
        if (kbd) endBtn.focus({ preventScroll: true });
      }, reduced() ? 0 : 600);
      later(resetGame, (reduced() ? 0 : 600) + opts.autoResetMs);
    }

    function reshuffle() {
      const cells = [...live_].filter((x) => !x.rocket);
      showToast('No moves left, shuffling'); say('No moves left. Shuffling.');
      let next;
      for (let tries = 0; tries < 40; tries++) {
        const cols = cells.map((x) => x.color);
        for (let i = cols.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cols[i], cols[j]] = [cols[j], cols[i]]; }
        next = cols;
        const prev = cells.map((x) => x.color);
        cells.forEach((x, i) => { x.color = next[i]; });
        const ok = hasMove();
        cells.forEach((x, i) => { x.color = prev[i]; });
        if (ok) break;
        next = null;
      }
      if (!next) { /* force a pair */
        next = cells.map((x) => x.color);
        const a = grid[0][0], b = grid[1][0];
        next[cells.indexOf(b)] = a.color;
      }
      const apply = (cell, i) => { cell.color = next[i]; cell.mesh.material.color.copy(palette[cell.color]); cell.mesh.material.emissive.copy(palette[cell.color]); };
      if (reduced()) { cells.forEach(apply); busy = false; armHint(); requestRender(); return; }
      cells.forEach((cell, i) => {
        let swapped = false;
        tween(0.55, (cell.c + cell.r) * 0.03, (p) => {
          cell.ry = easeOut(p) * Math.PI * 2;
          cell.hop = Math.sin(p * Math.PI) * 0.4;
          if (p >= 0.5 && !swapped) { swapped = true; apply(cell, i); }
        }, () => { cell.ry = 0; cell.hop = 0; });
      });
      settleWhenIdle = true;
    }

    function buildBoard(animate) {
      for (const cell of [...live_]) freeCell(cell);
      for (let c = 0; c < W; c++) grid[c].fill(null);
      for (let tries = 0; tries < 30; tries++) {
        const cols = Array.from({ length: W }, () => Array.from({ length: H }, randColor));
        for (let c = 0; c < W; c++) for (let r = 0; r < H; r++) {
          const cell = newCell(cols[c][r], c, r, animate ? Y(H - 1) + 1.5 + r * 1.05 : Y(r));
          cell.y = animate && !reduced() ? cell.y : Y(r);
        }
        if (groups().length >= 3 || tries === 29) break;
        for (const cell of [...live_]) freeCell(cell);
        for (let c = 0; c < W; c++) grid[c].fill(null);
      }
      if (animate && !reduced()) {
        for (let c = 0; c < W; c++) for (let r = 0; r < H; r++) {
          const cell = grid[c][r]; const from = cell.y; cell.y = from; grid[c][r] = null;
          fall(cell, r, c * 0.015 + r * 0.02);
        }
        settleWhenIdle = true; busy = true;
      } else { busy = false; armHint(); }
      requestRender();
    }

    function resetGame() {
      if (destroyed) return;
      timers.forEach((id) => clearTimeout(id)); timers.clear();
      const hadFocus = end.contains(document.activeElement);
      delete end.dataset.on; end.hidden = true;
      score = 0; moves = 0; cleared = 0; won = false; busy = true;
      updateHud(false);
      hideHint(); hoverSet = new Set();
      tweens = []; settleWhenIdle = false;
      const go = () => { buildBoard(true); if (hadFocus) container.focus({ preventScroll: true }); };
      if (reduced() || !live_.size) { go(); return; }
      [...live_].forEach((cell, i) => tween(0.2, i * 0.004, (p) => { cell.sc = 1 - easeInQ(p); }, null));
      tween(0.01, 0.26, () => {}, go);
    }
    endBtn.addEventListener('click', resetGame);

    /* ---------- hover / hint ---------- */
    function setHover(group) {
      const s = new Set(group && (group.length >= 2 || (group[0] && group[0].rocket)) ? group : []);
      let same = s.size === hoverSet.size; if (same) for (const x of s) if (!hoverSet.has(x)) { same = false; break; }
      if (same) return;
      hoverSet = s;
      canvas.style.cursor = s.size ? 'pointer' : 'default';
      requestRender();
    }
    let lastPtr = null;
    function refreshHover() {
      if (busy || won) { setHover(null); return; }
      if (kbd && focused) { setHover(groupAt(cur.c, cur.r)); return; }
      if (lastPtr) { const p = cellFromClient(lastPtr.x, lastPtr.y); setHover(p ? groupAt(p.c, p.r) : null); }
    }

    let hintTimer = 0;
    function armHint() {
      clearTimeout(hintTimer);
      if (busy || won || destroyed) return;
      hintTimer = setTimeout(showHint, opts.hintDelayMs);
    }
    function hideHint() {
      clearTimeout(hintTimer);
      if (hintOn) { hintOn = false; hint.hidden = true; hintSet = new Set(); requestRender(); }
    }
    function showHint() {
      if (busy || won || destroyed) return;
      if (!visible()) { armHint(); return; }
      const gs = groups();
      const rk = [...live_].find((x) => x.rocket);
      if (rk) gs.unshift([rk]); /* a rocket is always the best move */
      else gs.sort((a, b) => (b.length + (b[0].color === 0 ? 1.5 : 0)) - (a.length + (a[0].color === 0 ? 1.5 : 0)));
      if (!gs.length) return;
      const g = gs[0];
      let mx = 0, my = 0; g.forEach((x) => { mx += x.c; my += x.r; }); mx /= g.length; my /= g.length;
      let anchor = g[0], bd = 1e9;
      g.forEach((x) => { const d = (x.c - mx) ** 2 + (x.r - my) ** 2; if (d < bd) { bd = d; anchor = x; } });
      hintSet = new Set(g); hintOn = true;
      placeHint(anchor);
      hint.hidden = false;
      requestRender();
    }
    let hintAnchor = null;
    function placeHint(anchor) {
      hintAnchor = anchor || hintAnchor; if (!hintAnchor) return;
      const p = project(X(hintAnchor.c), Y(hintAnchor.r) + 0.1, 0.5);
      hint.style.transform = `translate(${p.x}px,${p.y}px)`;
    }
    function userInput() { hideHint(); armHint(); }

    /* ---------- picking ---------- */
    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const _inv = new THREE.Matrix4(), _hit = new THREE.Vector3();
    function cellFromClient(cx, cy) {
      const rc = canvas.getBoundingClientRect();
      if (!rc.width) return null;
      ndc.set(((cx - rc.left) / rc.width) * 2 - 1, -((cy - rc.top) / rc.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      board.updateMatrixWorld(true);
      _inv.copy(board.matrixWorld).invert();
      const lr = ray.ray.clone().applyMatrix4(_inv);
      if (!lr.intersectPlane(plane, _hit)) return null;
      const c = Math.floor(_hit.x / S + W / 2), r = Math.floor(_hit.y / S + H / 2);
      if (c < 0 || r < 0 || c >= W || r >= H || !grid[c][r]) return null;
      return { c, r };
    }

    /* ---------- events ---------- */
    const off = [];
    const on = (target, type, fn, o) => { target.addEventListener(type, fn, o); off.push(() => target.removeEventListener(type, fn, o)); };
    on(canvas, 'pointermove', (e) => {
      lastPtr = { x: e.clientX, y: e.clientY };
      if (e.pointerType !== 'mouse') return;
      kbd = false; ring.visible = false;
      if (busy) return;
      const p = cellFromClient(e.clientX, e.clientY);
      setHover(p ? groupAt(p.c, p.r) : null);
    });
    on(canvas, 'pointerleave', () => { lastPtr = null; setHover(null); });
    on(canvas, 'pointerdown', (e) => {
      kbd = false; ring.visible = false; userInput();
      lastPtr = { x: e.clientX, y: e.clientY };
      if (e.pointerType !== 'mouse' && !busy) { const p = cellFromClient(e.clientX, e.clientY); setHover(p ? groupAt(p.c, p.r) : null); }
    });
    on(canvas, 'pointerup', (e) => { if (e.pointerType !== 'mouse') setHover(null); });
    on(canvas, 'pointercancel', () => setHover(null));
    on(canvas, 'click', (e) => {
      const p = cellFromClient(e.clientX, e.clientY);
      if (p) blastAt(p.c, p.r);
    });
    on(container, 'focus', () => { focused = true; });
    on(container, 'blur', () => { focused = false; ring.visible = false; requestRender(); });
    on(container, 'keydown', (e) => {
      if (e.target !== container) return;
      const k = e.key;
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[k];
      if (!d && k !== 'Enter' && k !== ' ') return;
      e.preventDefault();
      userInput();
      if (note) note.hidden = true;
      const first = !kbd;
      kbd = true; focused = true;
      if (d && !first) { cur.c = clamp(cur.c + d[0], 0, W - 1); cur.r = clamp(cur.r + d[1], 0, H - 1); }
      if (d || first) {
        const g = groupAt(cur.c, cur.r);
        say(g[0] && g[0].rocket ? `Column ${cur.c + 1}, row ${H - cur.r}, rocket` : g.length >= 2 ? `Column ${cur.c + 1}, row ${H - cur.r}, ${PALETTE[g[0].color].name}, group of ${g.length}` : `Column ${cur.c + 1}, row ${H - cur.r}, single block`);
        refreshHover();
      }
      if (!d && !first) blastAt(cur.c, cur.r);
      requestRender();
    });

    /* ---------- fit / resize ---------- */
    const corners = [];
    for (const sx of [-1, 1]) for (const sy of [0, 1]) for (const sz of [-1, 1]) corners.push(new THREE.Vector3(sx * (W * S / 2 + 0.3), sy ? H * S / 2 : floorY - 0.34, sz * 0.9));
    function fit() {
      const w = container.clientWidth, h = container.clientHeight;
      if (!w || !h) return;
      board.updateMatrixWorld(true); camera.updateMatrixWorld(true);
      let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
      for (const c of corners) {
        _v.copy(c).applyMatrix4(board.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
        minX = Math.min(minX, _v.x); maxX = Math.max(maxX, _v.x); minY = Math.min(minY, _v.y); maxY = Math.max(maxY, _v.y);
      }
      const top = hud.offsetHeight + 12 + 10, bottom = note && !note.hidden ? 30 : 14, side = 14;
      const availW = Math.max(w - side * 2, 40), availH = Math.max(h - top - bottom, 40);
      const ppu = Math.min(availW / (maxX - minX), availH / (maxY - minY));
      const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2, py0 = top + availH / 2;
      camera.left = cx - w / 2 / ppu; camera.right = cx + w / 2 / ppu;
      camera.top = cy + py0 / ppu; camera.bottom = cy - (h - py0) / ppu;
      camera.updateProjectionMatrix();
    }
    function resize() {
      const w = container.clientWidth, h = container.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      fit(); placeHint(); render();
    }

    /* ---------- per-frame ---------- */
    function apply(dt) {
      const k = reduced() ? 1 : Math.min(dt * 14, 1);
      const pulse = hintOn && !reduced() ? 0.5 + 0.5 * Math.sin(t * 7) : 0;
      let active = false;
      for (const cell of live_) {
        const tgt = hoverSet.has(cell) ? 1 : 0;
        cell.hov += (tgt - cell.hov) * k;
        if (Math.abs(tgt - cell.hov) > 0.01) active = true; else cell.hov = tgt;
        const hp = hintSet.has(cell) ? pulse : 0;
        const m = cell.mesh, s = cell.sc * (1 + 0.07 * cell.hov + 0.06 * hp);
        m.position.set(X(cell.c) + cell.shake, cell.y + cell.hop + 0.16 * cell.hov + 0.05 * hp, 0.12 * cell.hov);
        m.scale.set(s * cell.sx, s * cell.sy, s);
        m.rotation.y = cell.ry;
        m.material.emissiveIntensity = cell.emi + 0.2 * cell.hov + 0.22 * hp;
      }
      if (hintOn && !reduced()) active = true;
      return active;
    }
    function update(dt) {
      t += dt;
      stepTweens(dt);
      const a = apply(dt);
      const b = stepShards(dt);
      if (kbd && focused && !won) { ring.visible = true; ring.position.set(X(cur.c), Y(cur.r), 0.55); } else ring.visible = false;
      return a || b || tweens.length > 0;
    }
    function render() { renderer.render(scene, camera); }

    /* ---------- loop control ---------- */
    let running = false, inView = true, raf = 0, last = 0;
    const visible = () => inView && !document.hidden && !destroyed;
    function frame(now) {
      raf = 0;
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      const active = update(dt);
      render();
      if (active && visible()) raf = requestAnimationFrame(frame); else running = false;
    }
    function requestRender() {
      if (destroyed || !visible() || running) return;
      running = true; last = performance.now(); raf = requestAnimationFrame(frame);
    }
    const io = new IntersectionObserver((es) => {
      inView = es[0].isIntersecting;
      if (inView) { requestRender(); if (!hintOn) armHint(); } else { cancelAnimationFrame(raf); running = false; }
    }, { threshold: 0.01 });
    io.observe(container);
    on(document, 'visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); running = false; } else { requestRender(); armHint(); } });
    const ro = new ResizeObserver(resize); ro.observe(container);
    on(canvas, 'webglcontextlost', (e) => { e.preventDefault(); teardown(); showFallback(); });
    on(reduceMq, 'change', () => requestRender());

    /* ---------- teardown ---------- */
    teardown = () => {
      destroyed = true;
      cancelAnimationFrame(raf); running = false;
      clearTimeout(hintTimer); clearTimeout(toastTimer);
      timers.forEach((id) => clearTimeout(id)); timers.clear();
      io.disconnect(); ro.disconnect();
      off.forEach((f) => f());
      [hud, hint, toast, end, live].forEach((n) => n.remove());
      container.querySelectorAll('.bh-pop').forEach((n) => n.remove());
      disposables.forEach((d) => d.dispose && d.dispose());
      shards.dispose();
      if (sun.shadow.map) sun.shadow.map.dispose();
      renderer.dispose();
      try { renderer.forceContextLoss(); } catch (e) { /* noop */ }
      canvas.remove();
      releaseStyle();
      delete container.dataset.state;
    };

    /* ---------- test / debug helpers ---------- */
    api.restart = resetGame;
    api.getState = () => ({ score, moves, cleared, goal: GOAL, won, busy, cols: W, rows: H, colors: grid.map((col) => col.map((x) => (x ? x.color : -1))) });
    api.cellToClient = (c, r) => {
      const p = project(X(c), Y(r), 0.46); const rc = canvas.getBoundingClientRect();
      return { x: rc.left + p.x, y: rc.top + p.y };
    };

    /* ---------- go ---------- */
    if (!container.getAttribute('aria-label')) container.setAttribute('aria-label', 'Interactive block puzzle. Match groups of blocks to blast the yellow ones.');
    resize();
    buildBoard(true);
    updateHud(false);
    container.dataset.state = 'ready';
    if (!(container.hasAttribute('tabindex'))) container.tabIndex = 0;
    if (opts.onReady) try { opts.onReady(api); } catch (e) { /* noop */ }
    requestRender();
  }
}
