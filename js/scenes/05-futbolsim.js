/* 05 futbolsim: a top-down paper pitch. A behaviour tree grows out of a player like a literal tree; the penalty game is the hold. */
(function () {
  'use strict';

  var KEEPER = '<svg viewBox="0 -6 60 102" overflow="visible"><g stroke="#14161b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><rect x="21" y="64" width="8" height="24" rx="3" fill="#f1c27d"/><rect x="31" y="64" width="8" height="24" rx="3" fill="#f1c27d"/><rect x="21" y="76" width="8" height="12" fill="#ff7a1a"/><rect x="31" y="76" width="8" height="12" fill="#ff7a1a"/><rect x="18" y="88" width="13" height="6" rx="3" fill="#14161b"/><rect x="29" y="88" width="13" height="6" rx="3" fill="#14161b"/><rect x="18" y="52" width="24" height="16" rx="5" fill="#1d2230"/><rect x="15" y="22" width="30" height="36" rx="9" fill="#ff7a1a"/><rect x="15.6" y="36" width="28.8" height="6" fill="#ffd23f" stroke="none"/><g class="a-rest"><path d="M17 28 L6 50 M43 28 L54 50" stroke="#ff7a1a" stroke-width="7"/><circle cx="6" cy="53" r="5.5" fill="#c6ff3d"/><circle cx="54" cy="53" r="5.5" fill="#c6ff3d"/></g><g class="a-up"><path d="M17 27 L5 4 M43 27 L55 4" stroke="#ff7a1a" stroke-width="7"/><circle cx="4" cy="1" r="6" fill="#c6ff3d"/><circle cx="56" cy="1" r="6" fill="#c6ff3d"/></g><circle cx="30" cy="13" r="10" fill="#f1c27d"/><path d="M20 12 A10 10 0 0 1 40 12 Q30 7 20 12Z" fill="#2a1d14"/></g><circle cx="26" cy="15" r="1.4" fill="#14161b"/><circle cx="34" cy="15" r="1.4" fill="#14161b"/><path d="M26.5 19 Q30 21.5 33.5 19" fill="none" stroke="#14161b" stroke-width="1.2" stroke-linecap="round"/></svg>';
  var PLAYER = '<svg viewBox="0 0 60 60" aria-hidden="true"><ellipse cx="9" cy="35" rx="5" ry="8" fill="#FBF8F2" stroke="#16130F" stroke-width="2.2"/><ellipse cx="51" cy="35" rx="5" ry="8" fill="#FBF8F2" stroke="#16130F" stroke-width="2.2"/><ellipse cx="30" cy="35" rx="21" ry="12" fill="#FBF8F2" stroke="#16130F" stroke-width="2.4"/><path d="M30 24 V46" stroke="#16130F" stroke-width="2.4" opacity=".16"/><circle cx="30" cy="29" r="9.5" fill="#f1c27d" stroke="#16130F" stroke-width="2.2"/><path d="M20.8 28 A9.5 9.5 0 0 1 39.2 28 Q30 23 20.8 28Z" fill="#2a1d14"/></svg>';
  var BALL = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#16130F" stroke-width="5"/><polygon points="50,35 64.3,45.4 58.8,62.1 41.2,62.1 35.7,45.4" fill="#16130F"/><path d="M50 35 V6 M64.3 45.4 L92 36 M58.8 62.1 L75 86 M41.2 62.1 L25 86 M35.7 45.4 L8 36" stroke="#16130F" stroke-width="4" fill="none"/></svg>';

  var HTML =
    '<div class="set">' +
      '<div class="pitch"></div>' +
      '<svg class="lines lines-d" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path pathLength="1" d="M40 90 H1400 V860 H40 Z"/><path pathLength="1" d="M640 90 V860"/><circle cx="640" cy="475" r="7"/></svg>' +
      '<svg class="lines lines-m" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path pathLength="1" d="M16 84 H374 V820 H16 Z"/><path pathLength="1" d="M16 290 H374"/><circle cx="195" cy="290" r="34"/></svg>' +
      '<div class="tree" aria-hidden="true">' +
        '<svg class="trees"><path class="br trunk" stroke-width="9"/><path class="br b-ai" stroke-width="6"/><path class="br b-bt" stroke-width="4"/><path class="br b-un" stroke-width="5"/><path class="br b-mp" stroke-width="5"/></svg>' +
        '<div class="nd l n1" style="--x:43%;--y:91%"><span class="tag card-paper meta">Arcade football</span></div>' +
        '<div class="nd r n2" style="--x:50%;--y:72%"><span class="tag card-paper meta">Team project</span></div>' +
        '<div class="nd n3" style="--x:24%;--y:41%"><span class="tag card-paper meta">AI tactics</span></div>' +
        '<div class="nd n4" style="--x:26%;--y:17%"><span class="tag card-paper meta">Behaviour Trees</span></div>' +
        '<div class="nd n5" style="--x:64%;--y:19%"><span class="tag card-paper meta">Unity, C#</span></div>' +
        '<div class="nd r n6" style="--x:72%;--y:42%"><span class="tag card-paper meta">Multiplayer</span></div>' +
        '<div class="player has-shadow">' + PLAYER + '</div>' +
        '<div class="ball">' + BALL + '</div>' +
        '<svg class="cube twin" aria-hidden="true"><use href="#cube"/></svg>' +
      '</div>' +
      '<div class="screen clip"><video src="media/futbolsim.mp4" poster="media/futbolsim.jpg" muted playsinline loop preload="none" aria-label="FutbolSim, the AI playing against itself"></video></div>' +
      '<div class="game" data-capture aria-label="Penalty game">' +
        '<div class="pn">' +
          '<div class="pn-goal"></div><span class="pn-spot"></span>' +
          '<div class="pn-keeper">' + KEEPER + '</div>' +
          '<div class="pn-ball"></div><p class="pn-pop"></p>' +
          '<div class="pn-hud"><p class="pn-tally">Goals 0 &middot; Saved 0</p><p class="pn-dots"><i></i><i></i><i></i><i></i><i></i></p></div>' +
        '</div>' +
        '<p class="hint meta">Flick the ball or tap the goal to shoot</p>' +
      '</div>' +
      '<div class="title"><h2 class="display">Futbol<br>Sim</h2><p class="meta">Arcade football &middot; Unity, C#. Team project</p></div>' +
      '<p class="say" id="f-s1"><span class="ph">We built a multiplayer football game,</span> <span class="ph">with AI tactic simulation</span> <span class="ph">using behaviour <em>trees</em>.</span></p>' +
      '<div class="col" id="f-s3"><p class="say"><span class="ph">The clip shows the AI playing against itself.</span></p>' +
        '<p class="links"><button type="button" class="btn-film" data-capture data-play="futbolsim">Play it here</button> <a class="btn-film alt" href="https://github.com/OnurOzdemir0/FootballSim" target="_blank" rel="noopener">Source on GitHub</a></p></div>' +
    '</div>';

  /* ---- the penalty game, ported from the old site ---- */
  function Penalty(box, reduce) {
    var stage = box.querySelector('.pn'), goal = box.querySelector('.pn-goal'), kp = box.querySelector('.pn-keeper'),
      bl = box.querySelector('.pn-ball'), spotEl = box.querySelector('.pn-spot'), tally = box.querySelector('.pn-tally'),
      dotEls = box.querySelectorAll('.pn-dots i'), pop = box.querySelector('.pn-pop');
    var SHOTS = 5, L = {}, st = 'idle', shot = null, drag = null, tap = null, active = false, raf = 0, nextAt = 0, rt = 0, swayX = 0, kUp = false, built = false;
    var round = { n: 0, g: 0, s: 0 };

    function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
    function pts(cx, cy, r, rot) {
      var o = [];
      for (var k = 0; k < 5; k++) { var a = rot + k * Math.PI * 2 / 5; o.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1)); }
      return o.join(' ');
    }
    var svg = '<svg viewBox="0 0 100 100"><defs><clipPath id="fs-pbc"><circle cx="50" cy="50" r="47"/></clipPath><radialGradient id="fs-pbs" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#eef0ec"/><stop offset="1" stop-color="#b9beb6"/></radialGradient></defs>'
      + '<circle cx="50" cy="50" r="47" fill="url(#fs-pbs)"/><g clip-path="url(#fs-pbc)" fill="#1b1d1a" stroke="#1b1d1a" stroke-width="2.5"><polygon points="' + pts(50, 50, 15, -Math.PI / 2) + '"/>';
    for (var k = 0; k < 5; k++) {
      var a = -Math.PI / 2 + k * Math.PI * 2 / 5;
      svg += '<line x1="' + (50 + 15 * Math.cos(a)).toFixed(1) + '" y1="' + (50 + 15 * Math.sin(a)).toFixed(1) + '" x2="' + (50 + 44 * Math.cos(a)).toFixed(1) + '" y2="' + (50 + 44 * Math.sin(a)).toFixed(1) + '"/>';
      svg += '<polygon points="' + pts(50 + 50 * Math.cos(a), 50 + 50 * Math.sin(a), 13, a) + '"/>';
    }
    bl.innerHTML = svg + '</g><circle cx="50" cy="50" r="47" fill="none" stroke="#1b1d1a" stroke-width="3"/></svg>';

    function setBall(x, y, s, r) {
      bl.style.transform = 'translate(' + (x - L.bs / 2).toFixed(1) + 'px,' + (y - L.bs / 2).toFixed(1) + 'px) scale(' + s.toFixed(3) + ') rotate(' + r.toFixed(2) + 'rad)';
    }
    function setKeeper(x, y, r, up) {
      kp.style.transform = 'translate(' + (x - L.kw / 2).toFixed(1) + 'px,' + (y - L.kh / 2).toFixed(1) + 'px) rotate(' + r.toFixed(1) + 'deg)';
      if (up !== kUp) { kUp = up; kp.classList.toggle('up', up); }
    }
    function home() { setBall(L.sx, L.sy, 1, 0); setKeeper(L.kcx + swayX, L.kcy, 0, false); }
    function layout() {
      L.W = stage.offsetWidth; L.H = stage.offsetHeight;
      if (!L.W || !L.H) return;
      L.gl = goal.offsetLeft; L.gt = goal.offsetTop; L.gw = goal.offsetWidth; L.gh = goal.offsetHeight;
      L.bs = clamp(L.H * 0.15, 28, 46);
      L.sx = L.W / 2; L.sy = L.H * 0.77;
      L.kh = L.gh * 0.84; L.kw = L.kh * 0.6;
      L.kcx = L.gl + L.gw / 2; L.kcy = L.gt + L.gh - L.kh / 2;
      var pad = Math.max(L.bs * 0.3, 8);
      L.ix0 = L.gl + pad; L.ix1 = L.gl + L.gw - pad; L.iy0 = L.gt + pad; L.iy1 = L.gt + L.gh - 6;
      bl.style.width = bl.style.height = L.bs.toFixed(1) + 'px';
      kp.style.width = L.kw.toFixed(1) + 'px'; kp.style.height = L.kh.toFixed(1) + 'px';
      spotEl.style.left = L.sx + 'px'; spotEl.style.top = (L.sy + L.bs * 0.4).toFixed(1) + 'px';
      pop.style.top = (L.gt + L.gh * 0.5).toFixed(1) + 'px';
      built = true;
      if (st === 'idle') home();
    }
    function drawHud() { tally.textContent = 'Goals ' + round.g + ' · Saved ' + round.s; }
    function resetRound() {
      round.n = round.g = round.s = 0;
      for (var i = 0; i < dotEls.length; i++) dotEls[i].className = '';
      drawHud();
    }
    function showPop(scored, extra) {
      pop.className = 'pn-pop ' + (scored ? 'g' : 's');
      pop.innerHTML = (scored ? 'GOAL!' : 'SAVED!') + (extra ? '<small>' + extra + '</small>' : '');
      void pop.offsetWidth;
      pop.classList.add('show');
    }
    function outcome() {
      var sc = !shot.saved, over;
      round.n++;
      if (sc) round.g++; else round.s++;
      dotEls[round.n - 1].className = sc ? 'g' : 's';
      drawHud();
      over = round.n >= SHOTS;
      showPop(sc, over ? 'Round over, ' + round.g + ' of ' + SHOTS : '');
      if (sc) { goal.classList.remove('hit'); void goal.offsetWidth; goal.classList.add('hit'); }
      return over;
    }
    function after(over) {
      st = 'rest';
      var wait = over ? 2600 : 1100;
      if (reduce) { clearTimeout(rt); rt = setTimeout(reset, wait); }
      else nextAt = performance.now() + wait;
    }
    function reset() {
      if (round.n >= SHOTS) resetRound();
      shot = null; st = 'idle'; nextAt = 0;
      pop.classList.remove('show');
      bl.style.opacity = '0';
      home();
      setTimeout(function () { bl.style.opacity = '1'; }, 30);
    }
    function startShot(tx, ty) {
      if (st !== 'idle' || !active) return;
      var rx = L.gw * 0.17, ry = L.gh * 0.5, kx, ky, now = performance.now();
      tx = clamp(tx, L.ix0, L.ix1); ty = clamp(ty, L.iy0, L.iy1);
      if (Math.random() < 0.38) {
        kx = tx + (Math.random() * 2 - 1) * rx * 1.1; ky = ty + (Math.random() * 2 - 1) * ry * 0.8;
      } else {
        kx = L.ix0 + Math.random() * (L.ix1 - L.ix0); ky = L.iy0 + Math.random() * (L.iy1 - L.iy0);
      }
      kx = clamp(kx, L.ix0, L.ix1); ky = clamp(ky, L.gt + L.kh * 0.35, L.kcy);
      var dx = (tx - kx) / rx, dy = (ty - ky) / ry;
      shot = {
        t0: now, dur: 440, sx: L.sx, sy: L.sy, tx: tx, ty: ty, k0x: L.kcx + swayX, kx: kx, ky: ky,
        krot: clamp((kx - L.kcx) / (L.gw / 2), -1, 1) * 62, saved: dx * dx + dy * dy < 1,
        dir: tx >= kx ? 1 : -1, done: false, over: false, spin: (Math.random() < 0.5 ? -1 : 1) * (3 + Math.random() * 3)
      };
      st = 'fly';
      if (reduce) {
        setBall(tx, ty, 0.55, 0); setKeeper(kx, ky, shot.krot, true);
        after(outcome());
      } else {
        loop();
      }
    }
    function frame(now) {
      raf = 0;
      if (!active) return;
      if (st === 'fly' && shot) {
        var t = now - shot.t0, p = clamp(t / shot.dur, 0, 1), e = p * (2 - p), sv = shot.saved;
        var bx = shot.sx + (shot.tx - shot.sx) * e, by = shot.sy + (shot.ty - shot.sy) * e - Math.sin(Math.PI * p) * 10;
        if (t > shot.dur && sv) {
          var u = clamp((t - shot.dur) / 280, 0, 1), eu = u * (2 - u);
          bx += shot.dir * L.gw * 0.22 * eu; by += L.gh * 0.2 * eu;
        }
        setBall(bx, by, 1 - 0.45 * e, e * shot.spin);
        var kt = clamp((t - 100) / 330, 0, 1), ke = 1 - Math.pow(1 - kt, 3);
        setKeeper(shot.k0x + (shot.kx - shot.k0x) * ke, L.kcy + (shot.ky - L.kcy) * ke, shot.krot * ke, kt > 0.05);
        if (t >= shot.dur && !shot.done) { shot.done = true; shot.over = outcome(); }
        if (t >= shot.dur + (sv ? 280 : 0)) after(shot.over);
      } else if (st === 'idle' || st === 'drag') {
        swayX = Math.sin(now / 420) * L.gw * 0.16;
        setKeeper(L.kcx + swayX, L.kcy, 0, false);
      } else if (st === 'rest' && nextAt && now >= nextAt) {
        reset();
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    }
    function loop() { if (!reduce && active && !raf) raf = requestAnimationFrame(frame); }

    function pt(e) { var r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function inGoal(p) { var m = 6; return p.x > L.gl - m && p.x < L.gl + L.gw + m && p.y > L.gt - m && p.y < L.gt + L.gh + m; }
    function randomShot() { startShot(L.ix0 + Math.random() * (L.ix1 - L.ix0), L.iy0 + Math.random() * (L.iy1 - L.iy0)); }

    stage.addEventListener('pointerdown', function (e) {
      if (!active || st !== 'idle' || (e.pointerType === 'mouse' && e.button !== 0)) return;
      var p = pt(e), dx = p.x - L.sx, dy = p.y - L.sy, rad = Math.max(L.bs * 0.9, 26);
      if (dx * dx + dy * dy < rad * rad) {
        st = 'drag'; drag = { id: e.pointerId, x: L.sx, y: L.sy, moved: 0 };
        try { stage.setPointerCapture(e.pointerId); } catch (x) {}
        e.preventDefault();
      } else if (inGoal(p)) {
        tap = { id: e.pointerId, x: p.x, y: p.y };
        try { stage.setPointerCapture(e.pointerId); } catch (x) {}
        e.preventDefault();
      }
    });
    stage.addEventListener('pointermove', function (e) {
      var p;
      if (drag && e.pointerId === drag.id) {
        p = pt(e);
        var vx = p.x - L.sx, vy = p.y - L.sy, d = Math.sqrt(vx * vx + vy * vy);
        if (d > 70) { vx *= 70 / d; vy *= 70 / d; }
        if (vy > 8) vy = 8;
        drag.x = L.sx + vx; drag.y = L.sy + vy; drag.moved = Math.max(drag.moved, d);
        setBall(drag.x, drag.y, 1, vx / 40);
        e.preventDefault();
      } else if (tap && e.pointerId === tap.id) {
        p = pt(e);
        if (Math.abs(p.x - tap.x) + Math.abs(p.y - tap.y) > 16) tap = null;
      }
    });
    function release(e) {
      if (drag && e.pointerId === drag.id) {
        var vx = drag.x - L.sx, vy = drag.y - L.sy, d = drag.moved, cancelled = e.type === 'pointercancel';
        drag = null; st = 'idle';
        if (cancelled || (d >= 14 && vy > -8)) { home(); return; }
        if (d < 14) { randomShot(); return; }
        startShot(L.kcx + clamp(vx / 55, -1.2, 1.2) * (L.gw / 2),
          L.iy1 - clamp((-vy - 10) / 60, 0, 1) * (L.iy1 - L.iy0));
      } else if (tap && e.pointerId === tap.id) {
        var p = pt(e);
        tap = null;
        if (e.type === 'pointerup') startShot(p.x, p.y);
      }
    }
    stage.addEventListener('pointerup', release);
    stage.addEventListener('pointercancel', release);

    var ro = null;
    resetRound();
    return {
      layout: layout,
      start: function () {
        active = true; layout();
        if (!ro && 'ResizeObserver' in window) { ro = new ResizeObserver(layout); ro.observe(stage); }
        loop();
      },
      stop: function () {
        active = false;
        if (raf) cancelAnimationFrame(raf); raf = 0;
        clearTimeout(rt);
        if (ro) { ro.disconnect(); ro = null; }
        if (st !== 'idle' || round.n) { drag = tap = null; resetRound(); reset(); }
      },
      ready: function () { return built; }
    };
  }

  Film.scene({
    id: 'futbolsim', crumb: 'FutbolSim', no: '03', color: '#3E9B4F', thumb: 'media/futbolsim.jpg', enter: 'flood',
    html: HTML,
    build: function (api) {
      var tl = api.tl, q = api.q, qa = api.qa;
      var VW = api.vw(100), VH = api.vh(100), small = VW < 760;
      var s1 = q('#f-s1'), s3 = q('#f-s3'), s3say = q('#f-s3 .say'), links = q('.links');
      var video = q('video'), tree = q('.tree'), game = q('.game'), clip = q('.clip'), hint = q('.hint');
      var player = q('.player'), ball = q('.ball'), twin = q('.twin'), T = q('.title');
      var nds = qa('.nd'), tags = qa('.nd .tag');
      var pen = null;

      /* ---- tree geometry (pixels of the .tree box, drawn once) ---- */
      var W = tree.offsetWidth || (small ? VW * 0.9 : VW * 0.49), H = tree.offsetHeight || VH * 0.76;
      function P(x, y) { return (x * W / 100).toFixed(1) + ' ' + (y * H / 100).toFixed(1); }
      function curve(a, b, c, d) { return 'M' + P(a[0], a[1]) + ' C' + P(b[0], b[1]) + ' ' + P(c[0], c[1]) + ' ' + P(d[0], d[1]); }
      var treeSvg = q('.trees'); treeSvg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var paths = {
        trunk: curve([50, 84], [50, 76], [50, 68], [50, 60]),
        ai: curve([50, 60], [44, 53], [32, 47], [24, 41]),
        bt: curve([24, 41], [24, 33], [26, 25], [26, 17]),
        un: curve([50, 60], [52, 48], [60, 33], [64, 19]),
        mp: curve([50, 60], [58, 56], [66, 49], [72, 42])
      };
      var br = { trunk: q('.trunk'), ai: q('.b-ai'), bt: q('.b-bt'), un: q('.b-un'), mp: q('.b-mp') };
      Object.keys(br).forEach(function (k) {
        br[k].setAttribute('d', paths[k]);
        var len = br[k].getTotalLength() || 600;
        br[k].style.strokeDasharray = len; br[k].style.strokeDashoffset = len; br[k]._len = len;
      });
      function grow(k, at, dur) {
        /* hidden until it grows: a fully-undrawn dash with round caps leaves a dot at the path end */
        tl.fromTo(br[k], { opacity: 0 }, { opacity: 1, duration: 0.001, immediateRender: true }, at);
        tl.fromTo(br[k], { strokeDashoffset: br[k]._len }, { strokeDashoffset: 0, duration: dur, ease: 'power1.inOut', immediateRender: true }, at);
      }
      function pop(tagEl, at) {
        tl.from(tagEl, { scale: 0, y: -16, autoAlpha: 0, rotation: -8, duration: 0.5, ease: 'back.out(2.2)', immediateRender: true }, at);
      }

      /* ---- initial states ---- */
      gsap.set([s1, s3say], { autoAlpha: 0 });
      tl.set([s1, s3say], { autoAlpha: 0 }, 0);

      /* ---- act 0: the pitch is placed ---- */
      qa('.lines path').forEach(function (p) { p.style.strokeDasharray = 1; p.style.strokeDashoffset = 1; });
      tl.fromTo(qa('.lines path'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.25, immediateRender: true }, 0.1);
      tl.from(qa('.lines circle'), { scale: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)' }, 1.4);
      tl.fromTo(T, { autoAlpha: 0, y: 40, filter: 'blur(8px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'expo.out', immediateRender: true }, 0.5);
      api.stop(2.4);
      tl.to(T, { autoAlpha: 0, y: -30, duration: 0.5, ease: 'power2.in' }, 3.0);

      /* ---- act 1: the player, the ball, and its twin cube are dropped; the trunk rises ---- */
      tl.from(player, { y: -VH * 0.6, autoAlpha: 0, duration: 0.7, ease: 'back.out(1.4)' }, 3.1);
      tl.to(player, { scaleY: 0.92, transformOrigin: '50% 100%', duration: 0.1, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 3.72);
      tl.from(ball, { y: -VH * 0.6, autoAlpha: 0, duration: 0.7, ease: 'back.out(1.6)' }, 3.25);
      tl.from(twin, { y: -VH * 0.6, autoAlpha: 0, rotation: 40, duration: 0.7, ease: 'back.out(1.6)' }, 3.4);
      pop(tags[0], 3.9);
      var t1 = api.text(s1, 3.4);
      grow('trunk', 3.9, 1.1);
      pop(tags[1], 4.8);

      /* ---- the branches grow while the sentence is read ---- */
      var a2 = 4.9;
      api.label(a2, 'futbolsim-tree');
      grow('ai', a2, 1.1);            pop(tags[2], a2 + 1.0);
      grow('un', a2 + 0.5, 1.0);      pop(tags[4], a2 + 1.4);
      grow('bt', a2 + 1.2, 0.9);      pop(tags[3], a2 + 2.0);
      grow('mp', a2 + 2.1, 1.0);      pop(tags[5], a2 + 3.0);
      api.beat(a2 + 3.5, function () {
        return gsap.timeline({ paused: true }).to(nds, { scale: 1.12, duration: 0.2, ease: 'power2.out', yoyo: true, repeat: 1, stagger: 0.07, transformOrigin: '50% 50%' });
      });
      var o1 = api.textOut(s1, Math.max(t1, a2 + 3.8) + 0.4);

      /* ---- act 3: the gameplay is the hero, big, with a hold ---- */
      tl.to(tree, { y: 40, autoAlpha: 0, duration: 0.6, ease: 'power2.in' }, o1);
      var tClip = o1 + 0.3;
      tl.from(clip, { y: -VH * 0.6, autoAlpha: 0, rotation: small ? 2 : -2, duration: 0.8, ease: 'back.out(1.3)' }, tClip);
      var t3a = o1 + 1.0;
      tl.set(s3, { autoAlpha: 0 }, 0);
      tl.set(s3, { autoAlpha: 1 }, t3a - 0.1);
      var t3 = api.text(s3say, t3a);
      var tWatch = tClip + 1.0;
      api.label(tWatch, 'futbolsim-clip');
      api.hold(tWatch, 5);
      var clipOut = Math.max(t3, tWatch) + 6;

      /* ---- act 4: the penalty game is the hold ---- */
      var tx = clipOut;
      tl.to(clip, { y: 40, autoAlpha: 0, duration: 0.6, ease: 'power2.in' }, tx);
      tl.from(game, { y: -VH * 0.7, autoAlpha: 0, rotation: -2, duration: 0.9, ease: 'back.out(1.25)' }, tx + 0.7);
      var tHold = tx + 1.9;
      tl.set(links, { autoAlpha: 0 }, 0);
      tl.fromTo(links, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', immediateRender: true }, tHold - 0.2);
      tl.fromTo(hint, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', immediateRender: true }, tHold - 0.1);
      api.label(tHold, 'futbolsim-play');
      api.hold(tHold, 3);
      var end = tHold + 1.8;

      /* ---- life cycle ---- */
      api.onEnter(function () {
        if (!pen) pen = Penalty(game, api.reduced);
        pen.layout();
      });
      /* the clip plays only while it is on screen */
      api.live(tClip, tx + 0.3, function (on) {
        if (!video) return;
        if (on) { var p = video.play(); if (p && p.catch) p.catch(function () {}); } else video.pause();
      });
      api.live(tHold - 0.4, end, function (on) {
        if (!pen) return;
        if (on) pen.start(); else pen.stop();
      });
      api.onLeave(function () {
        if (video) video.pause();
        if (pen) pen.stop();
      });

      return end;
    }
  });
})();
