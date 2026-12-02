/* 04 delivery: a yellow paper city and road. The title lands, a side-view scooter rides in (wheels spinning) as the one line of copy flicks in
   and the four screenshots are dealt onto a big facade beside a big trailer billboard; the scooter rides out, then the helmet is the toy
   (drag it, throw it) with the play / itch.io / trailer links. Layout (facade, billboard, skyline) is fitted in JS so nothing overlaps the copy. */
(function () {
  'use strict';
  /* side view, facing right (direction of travel). wheel centres: rear (62,160), front (208,160), r 26 */
  var MOTO = '<svg viewBox="0 0 270 190" aria-hidden="true" focusable="false">' +
    '<ellipse cx="135" cy="187" rx="116" ry="5.5" fill="#000" opacity=".26"/>' +
    '<g class="wh" data-c="62 160"><circle cx="62" cy="160" r="26" fill="#1c1f26"/><circle cx="62" cy="160" r="16.5" fill="#dfe2e8"/><path d="M62 146 V174 M48 160 H76 M52 150 L72 170 M72 150 L52 170" stroke="#8d939f" stroke-width="2.2" stroke-linecap="round"/><circle cx="62" cy="160" r="4.5" fill="#1c1f26"/><circle cx="62" cy="148" r="2.6" fill="#F2B705"/></g>' +
    '<g class="wh" data-c="208 160"><circle cx="208" cy="160" r="26" fill="#1c1f26"/><circle cx="208" cy="160" r="16.5" fill="#dfe2e8"/><path d="M208 146 V174 M194 160 H222 M198 150 L218 170 M218 150 L198 170" stroke="#8d939f" stroke-width="2.2" stroke-linecap="round"/><circle cx="208" cy="160" r="4.5" fill="#1c1f26"/><circle cx="208" cy="148" r="2.6" fill="#F2B705"/></g>' +
    '<path d="M34 146 C34 120 54 108 84 108 H124 C126 124 128 138 132 150 H62 C44 150 34 152 34 146 Z" fill="#FFF3C9"/>' +
    '<path d="M62 150 H132 C128 138 126 124 124 108 H112 C112 126 100 142 62 150 Z" fill="#E6CE8A"/>' +
    '<rect x="30" y="124" width="6" height="11" rx="2.5" fill="#e2402c"/>' +
    '<rect x="120" y="149" width="68" height="9" rx="4.5" fill="#2e313a"/>' +
    '<path d="M208 160 L196 98" stroke="#3a3f4a" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M176 150 L178 108 Q180 88 192 84 L204 86 L202 112 Q200 136 196 150 Z" fill="#F5C320"/>' +
    '<path d="M196 150 Q200 136 202 112 L204 86 L196 86 Q198 120 188 150 Z" fill="#D89A00"/>' +
    '<path d="M186 140 Q208 122 232 140 L228 147 Q208 134 190 148 Z" fill="#F5C320"/>' +
    '<ellipse cx="206" cy="96" rx="6" ry="8" fill="#FFF6B0"/>' +
    '<path d="M72 106 Q72 95 84 95 H128 Q137 95 134 106 Z" fill="#2a2c34"/>' +
    '<rect x="18" y="97" width="76" height="6" rx="3" fill="#2a2c34"/>' +
    '<rect x="14" y="42" width="80" height="56" rx="9" fill="#FFC21A"/>' +
    '<path d="M14 84 H94 V89 Q94 98 85 98 H23 Q14 98 14 89 Z" fill="#D89A00"/>' +
    '<rect x="10" y="36" width="88" height="13" rx="6" fill="#FFD654"/>' +
    '<rect x="14" y="48" width="5" height="34" rx="2.5" fill="#FFE59A" opacity=".8"/>' +
    '<circle cx="54" cy="68" r="12" fill="#FFF6D6"/><path d="M48 68 H60 M54 62 V74" stroke="#D89A00" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M116 100 L150 108" stroke="#2f4570" stroke-width="17" stroke-linecap="round" fill="none"/>' +
    '<path d="M150 108 L160 140" stroke="#26385c" stroke-width="14" stroke-linecap="round" fill="none"/>' +
    '<rect x="152" y="138" width="26" height="12" rx="5.5" fill="#1c1f26"/>' +
    '<rect x="112" y="48" width="30" height="58" rx="14" fill="#4a6580" transform="rotate(14 127 77)"/>' +
    '<path d="M122 52 H126 Q122 70 124 92 H118 Q112 70 122 52 Z" fill="#3a5068" opacity=".55"/>' +
    '<path d="M134 62 Q160 66 188 76" stroke="#3f566f" stroke-width="11" stroke-linecap="round" fill="none"/>' +
    '<circle cx="190" cy="77" r="6" fill="#0f1116"/>' +
    '<path d="M190 84 L186 76" stroke="#2e313a" stroke-width="5" stroke-linecap="round"/>' +
    '<rect x="178" y="72" width="24" height="6" rx="3" fill="#2e313a"/>' +
    '<path d="M182 72 L179 58" stroke="#2e313a" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="178" cy="55" rx="5.5" ry="3.8" fill="#9fb7cf"/>' +
    '<rect x="138" y="46" width="14" height="12" rx="5" fill="#e0b184"/>' +
    '<circle cx="146" cy="33" r="18.5" fill="#2a6fdb"/>' +
    '<path d="M156 23 Q173 24 171 40 Q164 45 153 42 Z" fill="#16233f"/>' +
    '<path d="M131 28 Q135 15 150 14" stroke="#8fbaf7" stroke-width="4" stroke-linecap="round" fill="none"/>' +
    '<path d="M130 40 Q136 50 148 51 L148 44 Z" fill="#1d4fa3"/>' +
    '</svg>';

  var HTML =
    '<div class="set">' +
      '<div class="wall"></div>' +
      '<div class="city">' +
        '<i class="bld b1"></i><i class="bld b2"></i><i class="bld b3"></i><i class="bld b4"></i>' +
        '<i class="bld b6"></i><i class="bld b7"></i><i class="bld b8"></i>' +
        '<div class="bld b5 facade">' +
          '<a class="poster card-paper p1" aria-hidden="true"><img src="media/dg-shot-1.jpg" alt="" width="1280" height="720"></a>' +
          '<a class="poster card-paper p2" aria-hidden="true"><img src="media/dg-shot-2.jpg" alt="" width="1280" height="720"></a>' +
          '<a class="poster card-paper p3" aria-hidden="true"><img src="media/dg-shot-3.jpg" alt="" width="1280" height="720"></a>' +
          '<a class="poster card-paper p4" aria-hidden="true"><img src="media/dg-shot-4.jpg" alt="" width="1280" height="720"></a>' +
        '</div>' +
        '<div class="bb">' +
          '<i class="post l"></i><i class="post r"></i>' +
          '<div class="screen bbs"><video muted loop playsinline preload="none" poster="media/deliveryguy-poster.jpg" src="media/deliveryguy-trailer.mp4" aria-label="Delivery Guy trailer"></video></div>' +
          '<span class="bb-tag meta card-paper tag">Trailer</span>' +
          '<button type="button" class="btn-film alt vol bb-vol" data-capture aria-pressed="true">Sound on</button>' +
        '</div>' +
      '</div>' +
      '<div class="floor"><i class="lane"></i></div>' +
      '<div class="moto" aria-hidden="true"><div class="lean">' + MOTO + '<svg class="cube pkg" style="--s:100%"><use href="#cube"/></svg></div></div>' +
      '<div class="toys">' +
        '<div class="thing" data-capture><img src="media/deliveryguy/full-motorcycle-helmet.png" alt="" width="512" height="512" draggable="false"></div>' +
        '<div class="thing" data-capture><img src="media/deliveryguy/donut.png" alt="" width="512" height="512" draggable="false"></div>' +
      '</div>' +
      '<div class="title"><h2 class="display">Delivery<br>Guy</h2><p class="meta">Mobile arcade game &middot; Unity, C#. Solo project</p></div>' +
      '<p class="say" id="d-s1"><span class="ph">Drive in an open world with simulated traffic,</span> <span class="ph">get tips, upgrade your motorcycle,</span> <span class="ph">and try not to <em>crash</em>.</span></p>' +
      '<div class="col" id="d-s3"><p class="say"><span class="ph">Grab the helmet and <em>throw</em> it.</span></p>' +
        '<p class="links"><button type="button" class="btn-film" data-capture data-play="delivery-guy">Play it here</button> <a class="btn-film alt" href="https://onurozdemir.itch.io/deliveryguy" target="_blank" rel="noopener">itch.io</a> <a class="btn-film alt" href="https://youtu.be/uDK5DSHWEtM" target="_blank" rel="noopener">Trailer</a></p></div>' +
    '</div>';

  Film.scene({
    id: 'delivery', crumb: 'Delivery Guy', no: '03', color: '#F6D86B', thumb: 'media/dg-shot-1.jpg', enter: 'flood',
    html: HTML,
    build: function (api) {
      var tl = api.tl, q = api.q, qa = api.qa;
      var VW = api.vw(100), VH = api.vh(100);
      var s1 = q('#d-s1'), s3 = q('#d-s3'), s3say = q('#d-s3 .say'), links = q('.links');
      var moto = q('.moto'), lean = q('.lean'), video = q('video');
      var el = api.el;
      var small = window.matchMedia('(max-width: 760px)');

      /* ---- layout: facade of screenshots + billboard + skyline, fitted to the viewport so nothing overlaps the copy ---- */
      var facade = q('.facade'), posters = qa('.poster'), city = q('.city');
      function layout() {
        var W = el.clientWidth || window.innerWidth, H = el.clientHeight || window.innerHeight;
        if (small.matches) {
          ['--bbw', '--b6h'].forEach(function (k) { city.style.removeProperty(k); });
          facade.style.cssText = ''; posters.forEach(function (p) { p.style.cssText = ''; });
          qa('.b1,.b2,.b3,.b4').forEach(function (b) { b.style.removeProperty('--x'); b.style.removeProperty('--w'); });
          return;
        }
        var G = H * 0.7, top = el.getBoundingClientRect().top;
        var topM = Math.max(H * 0.045, 34), tagRoom = 30, posts = 26;
        /* billboard: as wide as 44vw, as the height above the roof allows (roof 18vh, then the roof grows to fill whatever is left) */
        var bbw = Math.min(W * 0.44, 1000, (G - H * 0.18 - posts - tagRoom - topM) * 16 / 9);
        var b6h = Math.min(H * 0.24, G - topM - posts - tagRoom - bbw * 9 / 16);
        city.style.setProperty('--bbw', bbw.toFixed(1) + 'px');
        city.style.setProperty('--b6h', b6h.toFixed(1) + 'px');
        /* facade: right edge butts the billboard building, top stays clear of the copy */
        var cb = 0;
        [s1, s3].forEach(function (n) { if (n) cb = Math.max(cb, n.getBoundingClientRect().bottom - top); });
        var right = W * 0.545, pf = Math.max(8, H * 0.014), gap = Math.max(6, H * 0.01), pad = 8; // pad = poster card border (4+4)
        var freeH = G - (cb + Math.max(12, H * 0.02)), maxW = right - W * 0.015;
        var iw22 = Math.min(((freeH - gap - 2 * pf) / 2 - pad) / 0.5625, ((maxW - gap - 2 * pf) / 2) - pad);
        var iw14 = Math.min(((maxW - 3 * gap - 2 * pf) / 4) - pad, (freeH - 2 * pf - pad) / 0.5625);
        var four = iw14 > iw22, iw = Math.max(60, four ? iw14 : iw22), ph = iw * 0.5625 + pad, pw = iw + pad;
        var fw = four ? 4 * pw + 3 * gap + 2 * pf : 2 * pw + gap + 2 * pf, fh = four ? ph + 2 * pf : 2 * ph + gap + 2 * pf;
        facade.style.left = (right - fw).toFixed(1) + 'px'; facade.style.width = fw.toFixed(1) + 'px'; facade.style.height = fh.toFixed(1) + 'px';
        posters.forEach(function (p, i) {
          var c = four ? i : i % 2, r = four ? 0 : (i > 1 ? 1 : 0);
          p.style.width = pw.toFixed(1) + 'px';
          p.style.left = (pf + c * (pw + gap)).toFixed(1) + 'px'; p.style.top = (pf + r * (ph + gap)).toFixed(1) + 'px';
        });
        /* skyline fills the space left of the facade */
        var fx = right - fw;
        qa('.b1,.b2,.b3,.b4').forEach(function (b, i) {
          b.style.setProperty('--x', Math.max(0, fx * (i * 0.27)).toFixed(1) + 'px');
          b.style.setProperty('--w', Math.max(W * 0.075, fx * 0.34).toFixed(1) + 'px');
        });
      }
      layout();

      /* ---- initial states ---- */
      gsap.set([s1, s3say], { autoAlpha: 0 });
      tl.set([s1, s3say], { autoAlpha: 0 }, 0);

      /* ---- act 0: the set is placed ---- */
      var blds = qa('.bld:not(.facade)').concat(q('.facade'));
      tl.from(blds, { y: -VH * 0.5, autoAlpha: 0, duration: 0.8, ease: 'back.out(1.3)', stagger: 0.07 }, 0.05);
      tl.from(q('.floor'), { yPercent: 100, duration: 0.7, ease: 'expo.out' }, 0);
      tl.from(qa('.bb .post'), { scaleY: 0, transformOrigin: '50% 100%', duration: 0.5, ease: 'power4.out', stagger: 0.08 }, 0.9);
      tl.from(q('.bbs'), { y: -VH * 0.4, autoAlpha: 0, duration: 0.7, ease: 'back.out(1.5)' }, 1.2);
      tl.from(q('.bb-tag'), { y: -30, autoAlpha: 0, rotation: -8, duration: 0.5, ease: 'back.out(2)' }, 1.9);
      var T = q('.title');
      tl.fromTo(T, { autoAlpha: 0, y: 40, filter: 'blur(8px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'expo.out', immediateRender: true }, 0.5);
      api.stop(2.6);
      tl.to(T, { autoAlpha: 0, y: -30, duration: 0.5, ease: 'power2.in' }, 3.2);

      /* ---- act 1: the scooter rides in, the copy flicks in, the screenshots are dealt ---- */
      var t = api.text(s1, 3.7);
      var mw = moto.offsetWidth || 220;
      var parkX = VW * 0.5 - mw / 2;
      var rideFrom = 3.5, rideIn = 4.2, rideStop = rideFrom + rideIn;
      var wheels = qa('.wh');
      wheels.forEach(function (w) { gsap.set(w, { svgOrigin: w.getAttribute('data-c') }); });
      function deg(px) { return px / (26 * mw / 270) * 57.2958; }   // wheel radius 26 in a 270-wide drawing
      function bob(a, b) {
        var n = Math.max(1, Math.round((b - a) / 0.32) - 1); if (n % 2 === 0) n++;
        tl.fromTo(lean, { y: 0 }, { y: -3, duration: 0.32, ease: 'sine.inOut', yoyo: true, repeat: n, immediateRender: true }, a);
      }
      tl.set(moto, { autoAlpha: 0 }, 0);
      tl.set(moto, { autoAlpha: 1 }, rideFrom - 0.01);
      tl.fromTo(moto, { x: -mw * 1.4 }, { x: parkX, duration: rideIn, ease: 'power2.out', immediateRender: true }, rideFrom);
      tl.fromTo(wheels, { rotation: 0 }, { rotation: deg(parkX + mw * 1.4), duration: rideIn, ease: 'power2.out', immediateRender: true }, rideFrom);
      bob(rideFrom, rideStop);
      // screenshots dealt onto the facade while the scooter slows to a stop
      var pAt = Math.max(rideFrom + 1.6, t - 0.5), pEnd = pAt + 3 * 0.35 + 0.55;
      posters.forEach(function (p, i) {
        tl.from(p, { y: -VH * 0.35, autoAlpha: 0, rotation: (i % 2 ? 9 : -9), duration: 0.55, ease: 'back.out(1.6)' }, pAt + i * 0.35);
      });
      api.stop(pEnd + 0.2);
      var tOut = api.textOut(s1, Math.max(t + 0.1, pEnd + 0.7));
      // the scooter leaves, then act 3
      var exitAt = tOut + 0.1, exitD = 0.9;
      tl.fromTo(moto, { x: parkX }, { x: VW + mw * 0.4, duration: exitD, ease: 'power2.in', immediateRender: false }, exitAt);
      tl.fromTo(wheels, { rotation: deg(parkX + mw * 1.4) }, { rotation: deg(parkX + mw * 1.4) + deg(VW + mw * 0.4 - parkX), duration: exitD, ease: 'power2.in', immediateRender: false }, exitAt);
      bob(exitAt, exitAt + exitD);
      tl.set(moto, { autoAlpha: 0 }, exitAt + exitD + 0.01);

      /* ---- act 3: the helmet ---- */
      var tHold = exitAt + exitD + 0.2;
      var things = qa('.thing');
      tl.set(things, { autoAlpha: 0 }, 0);
      tl.set(things, { autoAlpha: 1 }, tHold - 0.2);
      tl.set(s3, { autoAlpha: 0 }, 0);
      tl.set(s3, { autoAlpha: 1 }, tHold - 0.3);
      tl.set(links, { autoAlpha: 0 }, 0);
      var t3 = api.text(s3say, tHold);
      tl.fromTo(links, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', immediateRender: true }, t3 - 0.1);
      api.hold(t3, 3);
      api.label(tHold, 'delivery-helmet');
      var end = t3 + 1.6;

      /* ---- the toy: gravity, drag, throw ---- */
      var toy = { bodies: [], running: false, raf: 0, last: 0, dropped: false, live: false, W: 0, H: 0, floor: 0, timers: [] };
      var layer = q('.toys'), G = 2400;
      function draw(b) { b.el.style.transform = 'translate(' + (b.x - b.r).toFixed(1) + 'px,' + (b.y - b.r).toFixed(1) + 'px) rotate(' + b.a.toFixed(3) + 'rad)'; }
      function measure() {
        toy.W = el.clientWidth || VW; toy.H = el.clientHeight || VH; toy.floor = toy.H * (api.mobile || toy.W < 760 ? 0.965 : 0.955);
        toy.bodies.forEach(function (b) {
          b.r = b.el.offsetWidth / 2 || 50;
          if (!toy.dropped) { b.x = toy.W * b.fx; b.y = toy.floor - b.r; b.vx = b.vy = 0; }
          else { b.x = Math.min(Math.max(b.x, b.r), toy.W - b.r); b.y = Math.min(b.y, toy.floor - b.r); }
          draw(b);
        });
      }
      things.forEach(function (n, i) {
        toy.bodies.push({ el: n, r: 50, x: 0, y: 0, py: 0, vx: 0, vy: 0, a: 0, held: false, fx: (api.mobile || VW < 760) ? [0.36, 0.7][i] : [0.62, 0.8][i] });
      });
      measure();
      function wake() { if (toy.running) return; toy.running = true; toy.last = performance.now(); toy.raf = requestAnimationFrame(tick); }
      function stopLoop() { toy.running = false; if (toy.raf) cancelAnimationFrame(toy.raf); toy.raf = 0; }
      function tick(now) {
        toy.raf = 0;
        if (!toy.running) return;
        var left = Math.min(Math.max(now - toy.last, 0) / 1000, 0.1), moving = false; toy.last = now;
        while (left > 1e-4) { var st = Math.min(left, 1 / 120); left -= st; if (step(st)) moving = true; }
        toy.bodies.forEach(draw);
        if (moving) toy.raf = requestAnimationFrame(tick); else toy.running = false;
      }
      function tip(b) {
        var p = document.createElement('span'); p.className = 'tip meta'; p.textContent = '+$' + (2 + Math.floor(Math.random() * 8));
        p.style.left = b.x + 'px'; p.style.top = (b.y - b.r - 10) + 'px';
        layer.appendChild(p);
        toy.timers.push(setTimeout(function () { if (p.parentNode) p.parentNode.removeChild(p); }, 950));
      }
      function step(dt) {
        var moving = false, W = toy.W, floor = toy.floor;
        toy.bodies.forEach(function (b) {
          if (b.held) { moving = true; return; }
          b.py = b.y;
          b.vy += G * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.vx * dt / b.r;
          if (b.y + b.r > floor) {
            b.y = floor - b.r;
            if (b.vy > 700) tip(b);
            b.vy = Math.abs(b.vy) < 90 ? 0 : -b.vy * 0.45;
            b.vx *= Math.pow(0.25, dt);
          }
          if (b.x - b.r < 0) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.6; }
          if (b.x + b.r > W) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * 0.6; }
          if (b.y - b.r < 0) { b.y = b.r; b.vy = Math.abs(b.vy) * 0.4; }
          if (Math.abs(b.vx) > 6 || Math.abs(b.vy) > 6 || b.y + b.r < floor - 0.5) moving = true; else b.vx = 0;
        });
        for (var i = 0; i < toy.bodies.length; i++) for (var j = i + 1; j < toy.bodies.length; j++) {
          var p = toy.bodies[i], qq = toy.bodies[j], dx = qq.x - p.x, dy = qq.y - p.y, d = Math.hypot(dx, dy), m = p.r + qq.r;
          if (d > 0 && d < m) {
            var nx = dx / d, ny = dy / d, over = (m - d) / 2;
            if (!p.held) { p.x -= nx * over; p.y -= ny * over; }
            if (!qq.held) { qq.x += nx * over; qq.y += ny * over; }
            var rel = (qq.vx - p.vx) * nx + (qq.vy - p.vy) * ny;
            if (rel < 0) { var imp = -rel * 0.8; if (!p.held) { p.vx -= nx * imp; p.vy -= ny * imp; } if (!qq.held) { qq.vx += nx * imp; qq.vy += ny * imp; } }
            moving = true;
          }
        }
        return moving;
      }
      toy.bodies.forEach(function (b) {
        var sx, sy, ox, oy, t0, lx, ly, lt, svx = 0, svy = 0;
        b.el.addEventListener('pointerdown', function (e) {
          if (!toy.live) return;
          e.preventDefault();
          var r = el.getBoundingClientRect();
          try { b.el.setPointerCapture(e.pointerId); } catch (x) {}
          toy.dropped = true; b.held = true; b.vx = b.vy = 0; svx = svy = 0;
          sx = lx = e.clientX; sy = ly = e.clientY; t0 = lt = performance.now();
          ox = e.clientX - r.left - b.x; oy = e.clientY - r.top - b.y;
          wake();
        });
        b.el.addEventListener('pointermove', function (e) {
          if (!b.held) return;
          var r = el.getBoundingClientRect(), now = performance.now(), dt = Math.max(now - lt, 1) / 1000;
          svx = svx * 0.5 + (e.clientX - lx) / dt * 0.5; svy = svy * 0.5 + (e.clientY - ly) / dt * 0.5;
          lx = e.clientX; ly = e.clientY; lt = now;
          b.x = Math.min(Math.max(e.clientX - r.left - ox, b.r), toy.W - b.r);
          b.y = Math.min(Math.max(e.clientY - r.top - oy, b.r), toy.floor - b.r);
          draw(b);
        });
        function drop(e) {
          if (!b.held) return;
          b.held = false;
          var cap = 2600, tapped = Math.hypot(e.clientX - sx, e.clientY - sy) < 6 && performance.now() - t0 < 300;
          if (tapped) { b.vx = (Math.random() - 0.5) * 400; b.vy = -1000; }
          else if (performance.now() - lt > 80) { b.vx = b.vy = 0; }
          else { b.vx = Math.max(-cap, Math.min(cap, svx)); b.vy = Math.max(-cap, Math.min(cap, svy)); }
          wake();
        }
        b.el.addEventListener('pointerup', drop);
        b.el.addEventListener('pointercancel', drop);
      });
      api.live(tHold - 0.2, end, function (on) {
        toy.live = on;
        if (on && !toy.dropped) {
          toy.dropped = true;
          measure();
          toy.bodies.forEach(function (b, i) { b.y = -b.r * 2 - i * 90; b.vy = 0; b.vx = 0; draw(b); });
          if (/[?&]t=/.test(location.search)) { for (var k = 0; k < 900 && step(1 / 120); k++) {} toy.bodies.forEach(draw); } else wake();
        }
      });

      /* ---- video + life cycle ---- */
      /* trailer sound is on by default. Browsers refuse sound before the visitor has clicked, tapped or pressed
         a key, so until then it plays muted and unmutes on the first gesture. */
      var vol = q('.bb-vol'), want = true, onAir = false;
      function showVol() {
        var on = !video.muted;
        vol.textContent = on ? 'Sound on' : 'Sound off';
        vol.setAttribute('aria-pressed', on ? 'true' : 'false');
      }
      function startVideo() {
        var ua = navigator.userActivation, can = !ua || ua.hasBeenActive;
        video.volume = 0.25;
        video.muted = !(want && can);
        var p = video.play();
        if (p && p.catch) p.catch(function () {
          if (!onAir || video.muted) return;
          video.muted = true; showVol();
          var p2 = video.play(); if (p2 && p2.catch) p2.catch(function () {});
        });
        showVol();
      }
      function gesture(e) {
        if (!onAir || !want || !video.muted) return;
        if (e && e.target && e.target.closest && e.target.closest('.vol')) return;
        video.muted = false; video.volume = 0.25; showVol();
      }
      if (window.__dgGesture) { window.removeEventListener('pointerdown', window.__dgGesture, true); window.removeEventListener('keydown', window.__dgGesture, true); }
      window.__dgGesture = gesture;
      window.addEventListener('pointerdown', gesture, true);
      window.addEventListener('keydown', gesture, true);
      vol.addEventListener('click', function () {
        want = video.muted;
        video.muted = !want;
        if (want) video.volume = 0.25;
        showVol();
      });

      api.onEnter(function () { layout(); measure(); onAir = true; startVideo(); });
      api.onLeave(function () {
        onAir = false; video.pause(); video.muted = true; showVol();
        stopLoop();
        toy.live = false;
        toy.timers.forEach(clearTimeout); toy.timers = [];
        qa('.tip').forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
      });

      return end;
    }
  });
})();
