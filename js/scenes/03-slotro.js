/* 03 slotro: a felt card table. Cards are dealt as the copy flicks in, a chips x mult readout counts up,
   then the trailer sits on the table edge with big prints of the screens. */
(function () {
  'use strict';

  var CARDS = ['spades-ace', 'hearts-king', 'diamonds-queen', 'clubs-jack'];
  var SHOTS = [
    ['media/slotro-shot-1.jpg', 'Slotro game board with three of a kind'],
    ['media/slotro-shot-2.jpg', 'Slotro card pack pick screen'],
    ['media/slotro-shot-3.jpg', 'Slotro gameplay scoring a flush'],
    ['media/slotro-shop.jpg', 'Slotro shop screen with jokers, hand upgrades and a reroll button']
  ];

  function cardHtml(n) {
    return '<div class="card" data-capture><div class="ci"><img class="face pixel" src="media/cards/' + n + '.png" alt="" width="288" height="432" decoding="async">' +
      '<img class="back pixel" src="media/cards/card-back.png" alt="" width="288" height="432" decoding="async"></div></div>';
  }

  var html =
    '<div class="set">' +
      '<div class="felt"></div>' +
      '<svg class="tline" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 330 Q500 60 1020 330"/><path d="M-20 390 Q500 120 1020 390"/></svg>' +
      '<div class="rail"></div>' +
      '<img class="logo pixel" src="media/slotro/logo-white.png" alt="Slotro" width="1200" height="400" decoding="async">' +
      '<div class="chipcube prop has-shadow" aria-hidden="true">' + [0, 1, 2, 3].map(function (k) { return '<svg class="cube c' + k + '"><use href="#cube"/></svg>'; }).join('') + '</div>' +
      '<div class="deck prop has-shadow" aria-hidden="true">' +
        '<img class="pixel" src="media/cards/card-back.png" alt="" width="288" height="432">' +
        '<img class="pixel" src="media/cards/card-back.png" alt="" width="288" height="432">' +
        '<img class="pixel" src="media/cards/card-back.png" alt="" width="288" height="432">' +
      '</div>' +
      '<div class="fan" aria-hidden="true">' + CARDS.map(cardHtml).join('') + '</div>' +
      '<p class="say on-dark a" role="img" aria-label="Balatro plus slots equals Slotro"><span class="eq" aria-hidden="true">' +
        '<span class="ph w bal">Balatro</span><span class="ph op">+</span><span class="ph w slt">slots</span>' +
        '<span class="res"><span class="op eqs">=</span><img class="eqlogo pixel" src="media/slotro/logo-white.png" alt="" width="1200" height="400" decoding="async"></span>' +
      '</span></p>' +
      '<p class="say on-dark c"><span class="ph">Step-by-step scoring feedback and an adaptive soundtrack.</span> <span class="ph">Play the web build <button type="button" class="sl-here" data-capture data-play="slotro"><em>here</em></button>.</span></p>' +
      '<div class="trailer">' +
        '<div class="screen"><video src="media/slotro-trailer.mp4" poster="media/slotro-poster.jpg" muted loop playsinline preload="none" aria-label="Slotro trailer"></video></div>' +
        '<div class="tbar meta on-dark"><span>Trailer</span><button type="button" class="btn-film alt on-dark vol" data-capture aria-pressed="true">Sound on</button></div>' +
      '</div>' +
      SHOTS.map(function (s, k) {
        return '<div class="print card-paper p' + k + '"><img src="' + s[0] + '" alt="' + s[1] + '" width="1280" height="720"></div>';
      }).join('') +
      '<div class="links">' +
        '<button type="button" class="btn-film" data-capture data-play="slotro">Play it here</button>' +
        '<a class="btn-film alt on-dark" data-capture href="https://onurozdemir.itch.io/slotro" target="_blank" rel="noopener">itch.io</a>' +
        '<a class="btn-film alt on-dark" data-capture href="https://youtu.be/WTKuZjwyw-I" target="_blank" rel="noopener">Trailer on YouTube</a>' +
        '<p class="meta on-dark note">Source is in a private repository.</p>' +
      '</div>' +
    '</div>';

  Film.scene({
    id: 'slotro', crumb: 'Slotro', no: '03', color: '#17473A', thumb: 'media/slotro-shot-1.jpg', enter: 'flood',
    html: html,
    build: function (api) {
      var tl = api.tl, q = api.q, qa = api.qa;
      var VH = api.vh(100), VW = api.vw(100);

      /* a prop dropped onto the felt: falls, lands with a 6% squash */
      function drop(el, at, rise, rot) {
        rise = rise == null ? VH * 0.5 : rise;
        tl.fromTo(el, { y: -rise, rotation: rot || 0, autoAlpha: 0, scaleX: 1, scaleY: 1, transformOrigin: '50% 100%' },
          { y: 0, rotation: 0, autoAlpha: 1, duration: 0.7, ease: 'back.out(1.5)' }, at);
        tl.to(el, { scaleY: 0.94, scaleX: 1.03, duration: 0.07, ease: 'power2.out' }, at + 0.55);
        tl.to(el, { scaleY: 1, scaleX: 1, duration: 0.25, ease: 'back.out(3)' }, at + 0.62);
      }
      var logo = q('.logo'), cube = q('.chipcube'), deck = q('.deck'), fan = q('.fan'),
        cards = qa('.card'),
        sa = q('.say.a'), sc = q('.say.c'),
        eqBal = q('.eq .bal'), eqPlus = q('.eq .op'), eqSlt = q('.eq .slt'), eqIs = q('.eq .eqs'), eqLogo = q('.eqlogo'),
        trailer = q('.trailer'), prints = qa('.print'), links = q('.links'),
        video = q('video'), vol = q('.vol');

      gsap.set([logo, cube, deck, trailer, links].concat(prints, cards), { autoAlpha: 0 });

      /* the four prints, as big as the free felt allows: left of the trailer and under the links on desktop,
         a row under the links on phones. Neighbours may overlap a little, like photos dropped on a table. */
      function layPrints() {
        var mob = api.mobile, rail = VH * (mob ? 0.04 : 0.06);
        var x0 = mob ? VW * 0.03 : links.offsetLeft, x1 = mob ? VW * 0.97 : trailer.offsetLeft - 28;
        var y0 = links.offsetTop + links.offsetHeight + (mob ? 14 : 26), y1 = VH - rail - (mob ? 10 : 22);
        var bw = x1 - x0, bh = y1 - y0, o = 0.84, best = null;
        [[2, 2], [4, 1], [3, 2]].forEach(function (g) {
          var c = g[0], r = g[1];
          if (c * r < 4) return;
          var w = Math.min(bw / (1 + (c - 1) * o), ((bh / (1 + (r - 1) * o)) - 13) * 16 / 9, 640);
          if (!best || w > best.w) best = { w: w, c: c, r: r };
        });
        var w = Math.floor(best.w), h = Math.round((w - 12) * 9 / 16) + 13;
        var gw = w * (1 + (best.c - 1) * o), gh = h * (1 + (best.r - 1) * o);
        var ox = x0 + (mob ? (bw - gw) / 2 : 0), oy = y0 + (bh - gh) / 2;
        prints.forEach(function (p, i) {
          var cx = i % best.c, cy = Math.floor(i / best.c);
          p.style.width = w + 'px';
          p.style.left = Math.round(ox + cx * w * o + (cy % 2 ? -w * 0.03 : w * 0.03)) + 'px';
          p.style.top = Math.round(oy + cy * h * o + (cx % 2 ? h * 0.04 : 0)) + 'px';
        });
      }

      /* ---- 0: logo and the chip land ---- */
      /* the .logo is kept for section C; in A the logo sits in the equation instead */
      drop(cube, 0.4, VH * 0.6, 12);

      /* ---- A: deal ---- */
      drop(deck, 1.0, VH * 0.5, -4);

      /* the equation: Balatro + slots = [logo], each piece set down in turn */
      function pop(el, at, d) {
        tl.fromTo(el, { autoAlpha: 0, y: '0.35em', filter: 'blur(6px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: d || 0.55, ease: 'power3.out' }, at);
      }
      tl.set(sa, { autoAlpha: 1 }, 1.199);
      pop(eqBal, 1.2); pop(eqPlus, 1.7, 0.4); pop(eqSlt, 2.0); pop(eqIs, 2.75, 0.4);
      tl.fromTo(eqLogo, { autoAlpha: 0, scale: 0.55, rotation: -7, transformOrigin: '50% 60%' },
        { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.7, ease: 'back.out(2)' }, 3.1);
      var tA = 3.8;
      api.stop(tA);

      var dcx = deck.offsetLeft + deck.offsetWidth / 2, dcy = deck.offsetTop + deck.offsetHeight / 2;
      var fcx = fan.offsetLeft + fan.offsetWidth / 2, fcy = fan.offsetTop + fan.offsetHeight / 2;
      var cw = cards[0].offsetWidth, n = cards.length;
      cards.forEach(function (c, i) {
        var m = i - (n - 1) / 2;
        var fx = m * cw * (api.mobile ? 0.62 : 0.66), fy = Math.abs(m) * Math.abs(m) * cw * 0.07 + Math.abs(m) * 2, fr = m * 8;
        var at = 2.1 + i * 0.5;
        tl.fromTo(c, { x: dcx - fcx, y: dcy - fcy - 6, rotation: -4, rotationY: 180, scale: 0.98, transformPerspective: 900 },
          { x: fx, y: fy, rotation: fr, rotationY: 0, scale: 1, duration: 0.9, ease: 'power3.out' }, at);
        tl.fromTo(c, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05, immediateRender: false }, at);
      });
      /* ---- sweep A out ---- */
      var tOutA = Math.max(tA + 0.5, 7.0);
      api.textOut(sa, tOutA);
      tl.to(cards, { y: VH * 0.5, rotation: 14, duration: 0.7, ease: 'power2.in', stagger: 0.06 }, tOutA);
      tl.to(deck, { x: VW * 0.3, duration: 0.7, ease: 'power2.in' }, tOutA + 0.2);
      tl.to(cube, { y: VH * 0.5, rotation: 10, duration: 0.7, ease: 'power2.in' }, tOutA + 0.15);
      tl.set([cards, deck, cube], { autoAlpha: 0 }, tOutA + 1.1);

      /* ---- C: trailer on the table edge, prints, links ---- */
      var tC0 = tOutA + 0.8;
      api.label(tC0, 'slotro-trailer');
      /* the corner logo arrives once the trailer has dropped through its space (no see-through overlap) */
      tl.to(logo, { autoAlpha: 1, duration: 0.4, ease: 'power1.out' }, tC0 + 1.1);
      drop(trailer, tC0, VH * 0.6, -1.5);
      var tC = api.text(sc, tC0 + 0.4);
      layPrints();
      var rots = [-4, 3, -2, 4];
      prints.forEach(function (p, i) {
        drop(p, tC0 + 0.7 + i * 0.16, VH * 0.5, rots[i]);
        tl.to(p, { rotation: rots[i], duration: 0.001 }, tC0 + 0.7 + i * 0.16 + 0.7);
      });
      drop(links, tC + 0.1, VH * 0.2, 0);

      var end = tC + 4;
      api.hold(tC + 0.8, 6);

      /* trailer: plays only while the playhead is on it, with sound by default. Browsers refuse sound before
         the visitor has clicked or pressed a key, so it starts muted then and unmutes on the first gesture. */
      var want = true, live = false;
      function showVol() {
        var on = !video.muted;
        vol.textContent = on ? 'Sound on' : 'Sound off';
        vol.setAttribute('aria-pressed', on ? 'true' : 'false');
      }
      function start() {
        var ua = navigator.userActivation, canSound = !ua || ua.hasBeenActive;
        video.volume = 0.25;
        video.muted = !(want && canSound);
        var p = video.play();
        if (p && p.catch) p.catch(function () {
          if (!live || video.muted) return;
          video.muted = true; showVol();
          var p2 = video.play(); if (p2 && p2.catch) p2.catch(function () {});
        });
        showVol();
      }
      function gesture(e) {
        if (!live || !want || !video.muted) return;
        if (e && e.target && e.target.closest && e.target.closest('.vol')) return;
        video.muted = false; video.volume = 0.25; showVol();
      }
      if (window.__slotroGesture) { window.removeEventListener('pointerdown', window.__slotroGesture, true); window.removeEventListener('keydown', window.__slotroGesture, true); }
      window.__slotroGesture = gesture;
      window.addEventListener('pointerdown', gesture, true);
      window.addEventListener('keydown', gesture, true);
      api.live(tC0 + 0.8, end, function (on) {
        live = on;
        if (on) start(); else video.pause();
      });
      api.onLeave(function () { live = false; video.pause(); video.muted = true; showVol(); });
      vol.addEventListener('click', function () {
        want = video.muted;
        video.muted = !want;
        if (want) video.volume = 0.25;
        showVol();
      });

      /* ---- play with the table: scroll holds here; the cards respond while section A is on screen ---- */
      var liveOn = false, S = cw * 0.3, st = cards.map(function () { return { hov: false, sel: false }; });
      function settle(i, e, ease, d) {
        var c = cards[i], ci = c.querySelector('.ci'), z = st[i], tx = 0, ty = 0, rect;
        if (z.hov && !api.reduced && e && e.clientX != null) {
          rect = c.getBoundingClientRect();
          tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        }
        gsap.to(ci, {
          y: z.sel ? -S : (z.hov ? -S * 0.55 : 0), scale: z.sel ? 1.1 : (z.hov ? 1.06 : 1),
          rotationY: tx * 14, rotationX: -ty * 10, rotation: 0, transformPerspective: 700,
          duration: api.reduced ? 0.01 : (d || 0.4), ease: ease || 'back.out(2.2)', overwrite: 'auto'
        });
        c.style.zIndex = (z.sel || z.hov) ? 10 : '';
      }
      cards.forEach(function (c, i) {
        c.addEventListener('pointerenter', function (e) { if (!liveOn || e.pointerType !== 'mouse') return; st[i].hov = true; settle(i, e); });
        c.addEventListener('pointermove', function (e) { if (!liveOn || !st[i].hov) return; settle(i, e, 'power2.out', 0.25); });
        c.addEventListener('pointerleave', function () { if (!st[i].hov) return; st[i].hov = false; if (liveOn) settle(i); });
        c.addEventListener('click', function (e) {
          if (!liveOn) return;
          st[i].sel = !st[i].sel;
          settle(i, e, 'elastic.out(1,0.45)', 0.8);
        });
      });
      function resetPlay() {
        cards.forEach(function (c, i) {
          var ci = c.querySelector('.ci');
          st[i].hov = st[i].sel = false; c.style.zIndex = '';
          gsap.killTweensOf(ci); gsap.set(ci, { clearProps: 'transform' });
        });
      }
      var playAt = 6.2;
      api.hold(playAt, 7);
      api.live(4.6, tOutA - 0.05, function (on) {
        liveOn = on; api.el.classList.toggle('sl-live', on);
        if (!on) resetPlay();
      });
      api.onLeave(function () { liveOn = false; api.el.classList.remove('sl-live'); resetPlay(); });
      api.label(playAt, 'slotro-play');
      api.label(1.8, 'slotro-deal');
      return end;
    }
  });
})();
