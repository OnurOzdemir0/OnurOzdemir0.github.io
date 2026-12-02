/* 02 playables: all three phones on one shelf, a focus section for each, then the shelf again. See ART.md / CONTRACT.md. */
(function () {
  'use strict';

  var SYMS = "  <defs><g id=\"pl-face\"><circle cx=\"-8\" cy=\"0\" r=\"3\" fill=\"#2a1a14\"/><circle cx=\"8\" cy=\"0\" r=\"3\" fill=\"#2a1a14\"/><circle cx=\"-7.2\" cy=\"-1\" r=\"1\" fill=\"#fff\"/><circle cx=\"8.8\" cy=\"-1\" r=\"1\" fill=\"#fff\"/><ellipse cx=\"-14\" cy=\"5\" rx=\"3.6\" ry=\"2.2\" fill=\"#ff8fa3\" opacity=\".7\"/><ellipse cx=\"14\" cy=\"5\" rx=\"3.6\" ry=\"2.2\" fill=\"#ff8fa3\" opacity=\".7\"/><path d=\"M-4 5q4 5 8 0\" fill=\"none\" stroke=\"#2a1a14\" stroke-width=\"2\" stroke-linecap=\"round\"/></g><symbol id=\"pl-cake1\" viewBox=\"0 0 100 100\"><circle cx=\"50\" cy=\"50\" r=\"47\" fill=\"#f2c98a\"/><circle cx=\"50\" cy=\"50\" r=\"41\" fill=\"#ffb3c7\"/><g fill=\"#ff4d6d\"><circle cx=\"50\" cy=\"20\" r=\"6\"/><circle cx=\"71\" cy=\"29\" r=\"6\"/><circle cx=\"80\" cy=\"50\" r=\"6\"/><circle cx=\"71\" cy=\"71\" r=\"6\"/><circle cx=\"50\" cy=\"80\" r=\"6\"/><circle cx=\"29\" cy=\"71\" r=\"6\"/><circle cx=\"20\" cy=\"50\" r=\"6\"/><circle cx=\"29\" cy=\"29\" r=\"6\"/></g><g fill=\"#4fc86b\"><circle cx=\"50\" cy=\"16.5\" r=\"2.4\"/><circle cx=\"74\" cy=\"26\" r=\"2.4\"/><circle cx=\"83.5\" cy=\"50\" r=\"2.4\"/><circle cx=\"74\" cy=\"74\" r=\"2.4\"/><circle cx=\"50\" cy=\"83.5\" r=\"2.4\"/><circle cx=\"26\" cy=\"74\" r=\"2.4\"/><circle cx=\"16.5\" cy=\"50\" r=\"2.4\"/><circle cx=\"26\" cy=\"26\" r=\"2.4\"/></g><circle cx=\"50\" cy=\"50\" r=\"15\" fill=\"#fff4f7\"/><circle cx=\"50\" cy=\"50\" r=\"9\" fill=\"#ffd6e1\"/><circle cx=\"50\" cy=\"50\" r=\"3.5\" fill=\"#fff\"/></symbol><symbol id=\"pl-cake2\" viewBox=\"0 0 100 100\"><circle cx=\"50\" cy=\"50\" r=\"47\" fill=\"#8a5632\"/><circle cx=\"50\" cy=\"50\" r=\"41\" fill=\"#5a3320\"/><circle cx=\"50\" cy=\"50\" r=\"33\" fill=\"none\" stroke=\"#7b4a2e\" stroke-width=\"5\"/><g fill=\"#fff3e0\"><circle cx=\"50\" cy=\"19\" r=\"3.6\"/><circle cx=\"72\" cy=\"28\" r=\"3.6\"/><circle cx=\"81\" cy=\"50\" r=\"3.6\"/><circle cx=\"72\" cy=\"72\" r=\"3.6\"/><circle cx=\"50\" cy=\"81\" r=\"3.6\"/><circle cx=\"28\" cy=\"72\" r=\"3.6\"/><circle cx=\"19\" cy=\"50\" r=\"3.6\"/><circle cx=\"28\" cy=\"28\" r=\"3.6\"/></g><circle cx=\"50\" cy=\"50\" r=\"17\" fill=\"#fff3e0\"/><circle cx=\"50\" cy=\"50\" r=\"10\" fill=\"#e0243f\"/><circle cx=\"46\" cy=\"46\" r=\"3\" fill=\"#fff\" opacity=\".8\"/></symbol><symbol id=\"pl-cake3\" viewBox=\"0 0 100 100\"><circle cx=\"50\" cy=\"50\" r=\"47\" fill=\"#ffcf70\"/><circle cx=\"50\" cy=\"50\" r=\"41\" fill=\"#fff0c2\"/><g id=\"pl-slice\"><circle cx=\"50\" cy=\"21\" r=\"10\" fill=\"#ff9f2e\"/><circle cx=\"50\" cy=\"21\" r=\"7.4\" fill=\"#ffc46b\"/><path d=\"M50 13.6v14.8M42.6 21h14.8M44.8 15.8l10.4 10.4M55.2 15.8L44.8 26.2\" stroke=\"#fff3d6\" stroke-width=\"1.2\"/></g><use href=\"#pl-slice\" transform=\"rotate(72 50 50)\"/><use href=\"#pl-slice\" transform=\"rotate(144 50 50)\"/><use href=\"#pl-slice\" transform=\"rotate(216 50 50)\"/><use href=\"#pl-slice\" transform=\"rotate(288 50 50)\"/><circle cx=\"50\" cy=\"50\" r=\"11\" fill=\"#fff\"/><circle cx=\"46\" cy=\"49\" r=\"4\" fill=\"#4aa8ff\"/><circle cx=\"54\" cy=\"49\" r=\"4\" fill=\"#4aa8ff\"/><circle cx=\"50\" cy=\"55\" r=\"4\" fill=\"#4aa8ff\"/></symbol><symbol id=\"pl-apple\" viewBox=\"0 0 100 100\"><path d=\"M50 28C36 20 14 28 14 54c0 22 16 36 36 36s36-14 36-36c0-26-22-34-36-26z\" fill=\"#ff5a5f\"/><ellipse cx=\"29\" cy=\"46\" rx=\"6\" ry=\"10\" fill=\"#fff\" opacity=\".35\" transform=\"rotate(20 29 46)\"/><path d=\"M50 28c0-8 2-14 8-18\" stroke=\"#7a4a2b\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M54 18c8-8 18-6 20-4-2 8-12 12-20 4z\" fill=\"#5ccf5a\"/><use href=\"#pl-face\" x=\"50\" y=\"62\"/></symbol><symbol id=\"pl-orange\" viewBox=\"0 0 100 100\"><circle cx=\"50\" cy=\"56\" r=\"35\" fill=\"#ffa63d\"/><ellipse cx=\"33\" cy=\"42\" rx=\"6\" ry=\"10\" fill=\"#fff\" opacity=\".35\" transform=\"rotate(30 33 42)\"/><path d=\"M50 22c-2-6 0-10 4-12\" stroke=\"#7a4a2b\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M52 21c8-9 20-7 22-4-3 9-14 12-22 4z\" fill=\"#5ccf5a\"/><use href=\"#pl-face\" x=\"50\" y=\"60\"/></symbol><symbol id=\"pl-lemon\" viewBox=\"0 0 100 100\"><path d=\"M6 54c0-3 4-6 8-6 6-14 22-20 36-20s30 6 36 20c4 0 8 3 8 6s-4 6-8 6c-6 14-22 20-36 20S20 74 14 60c-4 0-8-3-8-6z\" fill=\"#ffe14d\"/><ellipse cx=\"32\" cy=\"42\" rx=\"6\" ry=\"9\" fill=\"#fff\" opacity=\".4\" transform=\"rotate(35 32 42)\"/><path d=\"M50 28c8-10 20-10 24-6-2 8-14 12-24 6z\" fill=\"#5ccf5a\"/><use href=\"#pl-face\" x=\"50\" y=\"56\"/></symbol><symbol id=\"pl-strawberry\" viewBox=\"0 0 100 100\"><path d=\"M50 92C26 80 12 58 16 40c3-12 18-14 34-8 16-6 31-4 34 8 4 18-10 40-34 52z\" fill=\"#ff4d6d\"/><g fill=\"#ffe08a\"><ellipse cx=\"30\" cy=\"48\" rx=\"1.8\" ry=\"2.6\"/><ellipse cx=\"70\" cy=\"48\" rx=\"1.8\" ry=\"2.6\"/><ellipse cx=\"38\" cy=\"78\" rx=\"1.8\" ry=\"2.6\"/><ellipse cx=\"62\" cy=\"78\" rx=\"1.8\" ry=\"2.6\"/><ellipse cx=\"50\" cy=\"86\" rx=\"1.8\" ry=\"2.6\"/><ellipse cx=\"24\" cy=\"62\" rx=\"1.8\" ry=\"2.6\"/><ellipse cx=\"76\" cy=\"62\" rx=\"1.8\" ry=\"2.6\"/></g><path d=\"M28 30l10 7 12-12 12 12 10-7-5 14H33z\" fill=\"#4fc86b\"/><use href=\"#pl-face\" x=\"50\" y=\"62\"/></symbol><symbol id=\"pl-pear\" viewBox=\"0 0 100 100\"><path d=\"M50 14c10 0 14 10 14 18 0 8 18 14 18 36 0 14-14 24-32 24S18 82 18 68c0-22 18-28 18-36 0-8 4-18 14-18z\" fill=\"#b7e04a\"/><ellipse cx=\"32\" cy=\"66\" rx=\"5\" ry=\"10\" fill=\"#fff\" opacity=\".35\" transform=\"rotate(15 32 66)\"/><path d=\"M50 14c0-5 1-8 4-10\" stroke=\"#7a4a2b\" stroke-width=\"3.5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M54 12c8-6 16-3 18 0-3 7-12 9-18 0z\" fill=\"#5ccf5a\"/><use href=\"#pl-face\" x=\"50\" y=\"66\"/></symbol><symbol id=\"pl-melon\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 -6)\"><path d=\"M6 38a44 44 0 0 0 88 0z\" fill=\"#4fc86b\"/><path d=\"M11 38a39 39 0 0 0 78 0z\" fill=\"#eaffd0\"/><path d=\"M14 38a36 36 0 0 0 72 0z\" fill=\"#ff5a6e\"/><g fill=\"#2a1a14\"><ellipse cx=\"30\" cy=\"48\" rx=\"2\" ry=\"3\"/><ellipse cx=\"70\" cy=\"48\" rx=\"2\" ry=\"3\"/><ellipse cx=\"50\" cy=\"72\" rx=\"2\" ry=\"3\"/></g><use href=\"#pl-face\" x=\"50\" y=\"54\"/></g></symbol><symbol id=\"pl-cherry\" viewBox=\"0 0 100 100\"><path d=\"M34 72C36 46 48 28 64 14M68 72C68 46 66 30 64 14\" stroke=\"#4fa84b\" stroke-width=\"3.5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M64 14c8-8 20-6 22-2-3 8-14 10-22 2z\" fill=\"#5ccf5a\"/><circle cx=\"32\" cy=\"74\" r=\"17\" fill=\"#e0243f\"/><circle cx=\"68\" cy=\"74\" r=\"17\" fill=\"#ff3b57\"/><circle cx=\"26\" cy=\"68\" r=\"4\" fill=\"#fff\" opacity=\".45\"/><circle cx=\"62\" cy=\"68\" r=\"4\" fill=\"#fff\" opacity=\".45\"/><g fill=\"#2a1a14\"><circle cx=\"28\" cy=\"76\" r=\"2.4\"/><circle cx=\"38\" cy=\"76\" r=\"2.4\"/><circle cx=\"64\" cy=\"76\" r=\"2.4\"/><circle cx=\"74\" cy=\"76\" r=\"2.4\"/></g></symbol></defs>";

  var HTML =
    '<svg width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute">' + SYMS + '</svg>' +
    '<div class="set" id="pl-set">' +
      '<div class="wall"></div><div class="floor"></div>' +
      '<div class="far"></div>' +
      '<div class="rig" id="pl-rig"></div>' +
    '</div>' +
    '<div class="pl-stages" id="pl-stages"></div>' +
    '<h2 class="display pl-title" id="pl-title">Playable <em>ads</em></h2>' +
    '<p class="meta pl-sub" id="pl-sub">Three Luna playables</p>';

  /* the three playables: one shelf at the start and the end, one focus section each in between */
  var GAMES = [
    { id: 'toon-blast', name: 'Toon Blast', genre: 'Cube blast puzzle', by: 'Luna playable', vid: 'ballpool-win', play: 'play/ball-pool/',
      spec: 'Unity, C#, Luna Playworks. Single HTML file, about 4 MB', sound: true, match: 0,
      clips: [{ vid: 'ballpool-win', cap: 'A &middot; Easy' }, { vid: 'ballpool-lose', cap: 'B &middot; Hard' }], ab: 'A/B test: easy vs hard difficulty',
      say: ['Balls pour in and press on a wall that slides toward <em>Bruno</em>.', 'Blasting cube groups drains the pile.', 'Clear it and he pushes the wall back and walks out.'],
      logo: '<img src="media/peak/toonblast-logo.png" alt="Toon Blast" width="300" height="300" draggable="false">' },
    { id: 'kitchen-masters', name: 'Kitchen Masters', genre: '3D merge', by: 'Luna playable', vid: 'cakemerge-win', play: 'play/cake-merge/',
      spec: 'Unity, C#, Luna Playworks. Single HTML file, about 1.7 MB', sound: false, match: 0,
      clips: [{ vid: 'cakemerge-win', cap: '' }],
      say: ['A 3D merge playable with a hand tutorial that walks the first merge,', 'then an <em>endcard</em> with a Play Now call to action.'],
      logo: '<img src="media/logos/kitchen-masters.png" alt="Kitchen Masters" width="512" height="303" draggable="false">' },
    { id: 'block-jam', name: 'Block Jam 3D', genre: '3D tile matching', by: 'Voodoo · Luna playable', vid: 'blockjam-playable', play: '',
      spec: 'Unity 2022.3 URP, C#, Luna Playworks 7.2', sound: false, match: 1,
      clips: [{ vid: 'blockjam-game', cap: 'Game' }, { vid: 'blockjam-playable', cap: 'Playable' }],
      say: ['Turned a 3D tile-matching game into a <em>playable</em> ad.'],
      logo: '<img class="pl-logo-app" src="media/logos/blockjam3d.jpg" alt="Block Jam 3D" width="512" height="512" draggable="false">' }
  ];

  Film.scene({
    id: 'playables', crumb: 'Playables', no: '02', color: '#FFC21A',
    thumb: 'media/cakemerge-win.jpg', enter: 'plate', plate: 'media/ballpool-win.jpg',
    html: HTML,
    build: function (api) {
      var tl = api.tl, el = api.el;
      var W = api.vw(100), H = api.vh(100);
      var mob = W < 760;
      el.classList.toggle('pl-mob', mob);

      /* ---------- overview geometry: three phones side by side; each screen matches the 540x960 captures 1:1, no crop ---------- */
      var short = !mob && H < 820;
      el.classList.toggle('pl-short', short);
      var step, pw, ph, shelf, plankH = mob ? 18 : 26, tagW, cx, drop, panW, panH;
      var F = Math.min(132, Math.max(52, Math.min(W * 0.08, H * 0.13)));   /* same as the CSS clamp */
      var gy = H * (short ? 0.05 : 0.09);
      var topLimit = short ? gy + F * 1.02 : gy + F * 0.86 + 46 + 16;     /* short: the sub sits beside the title */
      function layout(tagH) {
        if (mob) {
          step = Math.floor((W - 20) / 3); pw = step - 12;
          ph = Math.round((pw - 14) * 16 / 9) + 14;
          shelf = Math.round(Math.max(H * 0.56, 250 + ph));
          tagW = step - 6;
        } else {
          shelf = Math.round(H - (H * 0.024 + 28) - tagH - plankH - 14);
          ph = Math.round(Math.min(H * 0.38, shelf - topLimit - 42));
          pw = Math.round((ph - 14) * 9 / 16) + 14;
          step = pw + Math.round(Math.max(90, W * 0.06));
          tagW = Math.min(step - 34, 260);
        }
        cx = [W / 2 - step, W / 2, W / 2 + step].map(Math.round);
        drop = Math.round(ph + 140);
        panW = pw + (mob ? 10 : 46); panH = ph + (mob ? 10 : 30);
      }

      /* ---------- markup helpers ---------- */
      function obj(o) {
        var sy = o.sy == null ? shelf : o.sy;
        return '<div class="pl-obj' + (o.pop ? ' pl-pop' : '') + (o.cls ? ' ' + o.cls : '') + '"' + (o.pop ? ' data-capture' : '') +
          ' style="left:' + Math.round(o.x - o.w / 2) + 'px;top:' + Math.round(sy + 6 - o.h - (o.lift || 0)) + 'px;width:' + Math.round(o.w) + 'px;height:' + Math.round(o.h) + 'px">' +
          '<i class="pl-sh"></i><div class="pl-in"><div class="pl-v">' + o.html + '</div></div></div>';
      }
      function png(name) {
        return '<img src="media/peak/' + name + '.png" alt="" width="100" height="120" draggable="false" style="width:100%;height:100%">';
      }
      function ball(i) { return '<i class="pl-ball" style="background-position:' + (i * 25) + '% 0"></i>'; }
      function sv(id) { return '<svg viewBox="0 0 100 100" style="width:100%;height:100%"><use href="#' + id + '"/></svg>'; }
      function vidEl(src, label) {
        return '<div class="screen phone"><video src="media/' + src + '.mp4" poster="media/' + src + '.jpg" muted loop playsinline preload="none" aria-label="' + label + '"></video></div>';
      }
      function panelAt(x, w, h, sy) {
        return '<div class="pl-panel" style="left:' + Math.round(x - w / 2) + 'px;top:' + (sy - h + 6) + 'px;width:' + w + 'px;height:' + h + 'px"></div>';
      }
      function playBtn(g) {
        return g.play ? '<a class="btn-film pl-play" href="' + g.play + '" target="_blank" rel="noopener" data-capture>Play it</a>' : '';
      }
      function tag(x, g) {
        return '<div class="pl-tag card-paper tag" style="left:' + Math.round(x - tagW / 2) + 'px;top:' + (shelf + plankH + (mob ? 10 : 14)) + 'px;width:' + tagW + 'px">' +
          '<span class="pl-logo">' + g.logo + '</span>' +
          '<b>' + g.name + '</b>' +
          '<span class="pl-genre">' + g.genre + '</span>' +
          '<span class="meta">' + g.by + '</span>' +
          playBtn(g) +
          '</div>';
      }

      function render() {
        var s = '';
        s += '<div class="pl-plank" style="left:-60px;top:' + shelf + 'px;width:' + Math.round(W + 120) + 'px;height:' + plankH + 'px"></div>';
        for (var b = 0; b < 6; b++) {
          s += '<i class="pl-br" style="left:' + Math.round(W * (0.08 + b * 0.168)) + 'px;top:' + (shelf + plankH) + 'px"></i>';
        }
        s += panelAt(cx[0], panW, panH, shelf) + panelAt(cx[1], panW, panH, shelf) + panelAt(cx[2], panW, panH, shelf);
        GAMES.forEach(function (g, i) {
          s += obj({ x: cx[i], w: pw, h: ph, cls: 'pl-phone pl-ov', html: vidEl(g.vid, g.name + ' playable') });
        });

        /* props: Toon Blast cubes by the first phone, cakes between, fruit by Block Jam (desktop only) */
        if (!mob) {
          var L = cx[0] - pw / 2 - 26, R = cx[2] + pw / 2 + 26, gap = step - pw;
          var c = Math.min(66, gap - 16);
          [
            { x: L - 30, w: 52, h: 62, html: png('cube-red') },
            { x: L - 88, w: 52, h: 62, html: png('cube-blue') },
            { x: L - 59, w: 52, h: 62, lift: 58, html: png('cube-yellow') },
            { x: L - 150, w: 52, h: 62, html: png('cube-green') },
            { x: L - 205, w: 52, h: 62, html: png('cube-orange') },
            { x: cx[0] + step / 2, w: c, h: c, html: sv('pl-cake2') },
            { x: cx[1] + step / 2, w: c, h: c, html: sv('pl-cake1') },
            { x: R + 36, w: 74, h: 74, html: sv('pl-strawberry') },
            { x: R + 116, w: 76, h: 76, html: sv('pl-apple') },
            { x: R + 76, w: 62, h: 62, lift: 66, html: sv('pl-lemon') },
            { x: R + 190, w: 64, h: 74, html: sv('pl-pear') }
          ].filter(function (p) { return p.x - p.w / 2 > 8 && p.x + p.w / 2 < W - 8; })
           .forEach(function (p) { p.pop = 1; s += obj(p); });
        }
        GAMES.forEach(function (g, i) { s += tag(cx[i], g); });

        api.q('#pl-rig').innerHTML = s;
      }
      /* two passes: lay out with an estimated card height, measure the real one, lay out again */
      var est = short ? 170 : 192;
      layout(est); render();
      function cardH() { return Math.max.apply(null, api.qa('.pl-tag').map(function (t) { return t.offsetHeight; })); }
      var tagH = cardH();
      if (!mob && tagH && Math.abs(tagH - est) > 2) { layout(tagH); render(); tagH = cardH(); }
      var set = api.q('#pl-set');
      var propEls = api.qa('.pl-pop'), tags = api.qa('.pl-tag');
      var ovPhones = api.qa('.pl-ov video');
      tags.forEach(function (t) { t.style.height = tagH + 'px'; });   /* one height for all three cards */
      var title = api.q('#pl-title'), sub = api.q('#pl-sub');
      sub.style.left = sub.style.top = '';
      function placeSub() {
        if (!short) return;   /* the sub line moves beside the title, on its baseline */
        var em = title.querySelector('em');
        sub.style.left = Math.round(title.offsetLeft + (em ? em.offsetLeft + em.offsetWidth : title.offsetWidth) + 26) + 'px';
        sub.style.top = Math.round(gy + F * 0.86 - sub.offsetHeight) + 'px';
      }
      placeSub();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeSub);
      if (window.ResizeObserver && short) new ResizeObserver(placeSub).observe(title);
      gsap.set([title, sub], { autoAlpha: 0 });
      tl.set([title, sub], { autoAlpha: 0 }, 0);

      /* ---------- focus geometry: the phones get most of the screen height ---------- */
      var sPl = mob ? 18 : 26;
      var sShelf = H - (mob ? 82 : 84);
      var gx = Math.round(W * (mob ? 0.045 : 0.06));
      var textW = mob ? W - 2 * gx : Math.round(Math.max(250, Math.min(W * 0.27, 400)));
      var colTop = mob ? 56 : Math.round(H * 0.07);
      var regL = gx + textW + 44, regR = W - 28, gapP = 28;
      function pwOf(p) { return Math.round((p - 14) * 9 / 16) + 14; }
      var sph1, sph2;
      if (mob) {
        sph1 = Math.min(sShelf - 176, Math.round((W - 30) * 16 / 9) + 14, 1118);
        sph2 = sph1;
      } else {
        var base = Math.min(Math.round(H * 0.82), sShelf - Math.round(H * 0.07), 1118);
        var pwMax = Math.floor((regR - regL - gapP) / 2);
        sph1 = base;
        sph2 = Math.min(base, Math.round((pwMax - 14) * 16 / 9) + 14);
      }

      /* ---------- build the three focus stages ---------- */
      var stagesEl = api.q('#pl-stages');
      var info = GAMES.map(function (g, k) {
        var two = g.clips.length === 2;
        var sph = two ? sph2 : sph1, spw = pwOf(sph);
        var xs;
        if (mob) xs = g.clips.map(function () { return Math.round(W / 2); });
        else if (two) {
          var tot = 2 * spw + gapP, x0 = Math.round(regL + (regR - regL - tot) / 2);
          xs = [x0 + Math.round(spw / 2), x0 + spw + gapP + Math.round(spw / 2)];
        } else xs = [Math.round(regL + (regR - regL) * 0.36)];
        return { g: g, k: k, two: two, sph: sph, spw: spw, xs: xs };
      });

      function stageHTML(inf) {
        var g = inf.g, k = inf.k, s = '';
        s += '<div class="wall"></div>';
        s += '<div class="pl-plank" style="left:-60px;top:' + sShelf + 'px;width:' + Math.round(W + 120) + 'px;height:' + sPl + 'px"></div>';
        for (var b = 0; b < 6; b++) s += '<i class="pl-br" style="left:' + Math.round(W * (0.08 + b * 0.168)) + 'px;top:' + (sShelf + sPl) + 'px"></i>';
        var padW = mob ? 10 : 46, padH = mob ? 10 : 30;
        inf.xs.forEach(function (x) { s += panelAt(x, inf.spw + padW, inf.sph + padH, sShelf); });
        g.clips.forEach(function (c, i) {
          s += obj({ x: inf.xs[i], w: inf.spw, h: inf.sph, sy: sShelf, cls: 'pl-phone pl-sph', html: vidEl(c.vid, g.name + ' playable' + (c.cap ? ', ' + c.cap.replace('&middot;', '').toLowerCase() : '')) });
        });
        g.clips.forEach(function (c, i) {
          s += '<div class="pl-cap" style="left:' + Math.round(inf.xs[i] - inf.spw / 2) + 'px;top:' + (sShelf + sPl + 10) + 'px;width:' + inf.spw + 'px">' +
            (c.cap ? '<span class="pl-chip card-paper meta">' + c.cap + '</span>' : '') +
            (g.sound ? '<button type="button" class="btn-film alt vol" data-capture aria-pressed="false">Sound off</button>' : '') + '</div>';
        });
        /* props: art that already exists, standing on the shelf (desktop) */
        if (!mob) {
          var P = [], x;
          var colR = gx + textW;
          if (k === 0) {
            ['cube-orange', 'cube-green', 'cube-red', 'cube-blue', 'cube-yellow'].forEach(function (n, i) {
              P.push({ x: gx + 30 + i * 62, w: 52, h: 62, html: png(n), pop: 1 });
            });
            [3, 1, 2, 4, 0].forEach(function (n, i) {
              P.push({ x: gx + 30 + i * 62, w: 50, h: 40, lift: 58, html: ball(n), pop: 1, cls: 'pl-ballo' });
            });
          } else if (k === 1) {
            [['pl-cake1', 74], ['pl-cake2', 74], ['pl-cake3', 74]].forEach(function (c, i) {
              P.push({ x: gx + 44 + i * 92, w: c[1], h: c[1], html: sv(c[0]), pop: 1 });
            });
            /* the merge chain right of the phone: two small cakes make a bigger one, two of those make the biggest */
            var edge = inf.xs[0] + inf.spw / 2 + 16, slot = Math.min(150, (W - 14 - edge) / 3);
            if (slot >= 74) {
              var sz = function (f) { return Math.min(132, Math.round(slot * f)); };
              inf.chain = { p: [edge + slot * 0.5, edge + slot * 1.5, edge + slot * 2.5], sz: [sz(0.62), sz(0.76), sz(0.9)] };
            }
          } else {
            [['pl-apple', 66], ['pl-strawberry', 66], ['pl-lemon', 62], ['pl-pear', 60], ['pl-orange', 64]].forEach(function (c, i) {
              P.push({ x: gx + 34 + i * 68, w: c[1], h: c[1], html: sv(c[0]), pop: 1 });
            });
          }
          P = P.filter(function (p) { return p.x + p.w / 2 <= colR + 20; });
          P.forEach(function (p) { p.sy = sShelf; s += obj(p).replace('class="pl-obj', 'class="pl-obj pl-sp'); });
          if (inf.chain) {
            var C = inf.chain;
            s += obj({ x: C.p[0], w: C.sz[0], h: C.sz[0], sy: sShelf, cls: 'pl-sp pl-ch', html: sv('pl-cake1') });
            s += obj({ x: C.p[1], w: C.sz[0], h: C.sz[0], sy: sShelf, cls: 'pl-sp pl-ch', html: sv('pl-cake1') });
            s += obj({ x: C.p[1], w: C.sz[1], h: C.sz[1], sy: sShelf, cls: 'pl-sp pl-ch', html: sv('pl-cake2') });
            s += obj({ x: C.p[2], w: C.sz[1], h: C.sz[1], sy: sShelf, cls: 'pl-sp pl-ch', html: sv('pl-cake2') });
            s += obj({ x: C.p[2], w: C.sz[2], h: C.sz[2], sy: sShelf, cls: 'pl-sp pl-ch', html: sv('pl-cake3') });
          }
        }
        /* the text column: who, what it says, Play */
        s += '<div class="pl-col" style="left:' + gx + 'px;top:' + colTop + 'px;width:' + textW + 'px">' +
          '<div class="pl-id"><span class="pl-slogo">' + g.logo + '</span><span class="pl-idt"><b>' + g.name + '</b><span class="pl-genre">' + g.genre + '</span></span></div>' +
          '<p class="say">' + g.say.map(function (t) { return '<span class="ph">' + t + '</span> '; }).join('') + '</p>' +
          '<div class="pl-act">' + playBtn(g) + (g.ab ? '<span class="pl-ab meta">' + g.ab + '</span>' : '') + '</div>' +
          '<span class="meta pl-spec">' + g.spec + '</span>' +
          '</div>';
        return s;
      }
      stagesEl.innerHTML = info.map(function (inf) { return '<section class="pl-stage" id="pl-st' + inf.k + '" aria-label="' + inf.g.name + '">' + stageHTML(inf) + '</section>'; }).join('');
      var stages = info.map(function (inf) {
        var st = api.q('#pl-st' + inf.k);
        inf.el = st;
        inf.phones = Array.prototype.slice.call(st.querySelectorAll('.pl-sph'));
        inf.caps = Array.prototype.slice.call(st.querySelectorAll('.pl-cap'));
        inf.props = Array.prototype.slice.call(st.querySelectorAll('.pl-sp:not(.pl-ch)'));
        inf.chainEls = Array.prototype.slice.call(st.querySelectorAll('.pl-ch'));
        inf.col = st.querySelector('.pl-col');
        inf.say = st.querySelector('.say');
        inf.vids = Array.prototype.slice.call(st.querySelectorAll('video'));
        inf.btns = Array.prototype.slice.call(st.querySelectorAll('.vol'));
        return st;
      });
      gsap.set(stages, { autoAlpha: 0 });
      gsap.set(info.map(function (i) { return i.say; }), { autoAlpha: 0 });
      tl.set(stages, { autoAlpha: 0 }, 0);

      /* ---------- helpers ---------- */
      function place(o, at, dy) {
        var inn = o.querySelector('.pl-in'), sh = o.querySelector('.pl-sh');
        dy = dy || drop;
        tl.fromTo(inn, { y: -dy }, { y: 0, duration: 0.5, ease: 'power3.in' }, at);
        tl.fromTo(inn, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05, ease: 'none' }, at);
        tl.fromTo(inn, { scaleX: 1, scaleY: 1, transformOrigin: '50% 100%' }, { scaleX: 1.04, scaleY: 0.94, duration: 0.07, ease: 'power1.out', immediateRender: false }, at + 0.5);
        tl.to(inn, { scaleX: 1, scaleY: 1, duration: 0.35, ease: 'back.out(1.7)' }, at + 0.57);
        if (sh) tl.fromTo(sh, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power2.in' }, at);
      }
      function deal(t, at) {
        tl.fromTo(t, { y: 46, autoAlpha: 0, rotation: 3 }, { y: 0, autoAlpha: 1, rotation: -0.6, duration: 0.8, ease: 'back.out(1.4)' }, at);
      }
      function rise(t, at) {
        tl.fromTo(t, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: 'power3.out' }, at);
      }

      /* ---------- the opening: Toon Blast fills the screen, pull back to all three ---------- */
      // start close on the poster, but never past its native 540px width (upscaling blurs it)
      var S = Math.min((W / (pw - 14)) * 1.03, Math.max(1.15, 560 / (pw - 14)));
      var origin = cx[0] + 'px ' + Math.round(shelf - ph / 2) + 'px';
      tl.fromTo(set, { scale: S, x: Math.round(W / 2 - cx[0]), transformOrigin: origin }, { scale: 1, x: 0, transformOrigin: origin, duration: 2.4, ease: 'power3.inOut' }, 0.5);

      tl.fromTo(title, { y: 70, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'expo.out' }, 2.55);
      tl.fromTo(sub, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: 'power3.out' }, 2.95);
      propEls.forEach(function (o, i) { place(o, 2.3 + i * 0.09); });
      tags.forEach(function (t, i) { deal(t, 2.9 + i * 0.16); });

      /* hold: everything is on the shelf at once; poke the props, press Play */
      var tOv = 3.9;
      api.hold(tOv, 2);
      api.label(0, 'playables');

      /* ---------- focus sections ---------- */
      var ts = [], tIns = [], tOuts = [], tSwaps = [];
      var tStart = tOv + 0.7;

      function zoomTo(inf, at, reverse) {
        /* the overview phone and the matching focus phone line up, so the set scales onto it */
        var oc = { x: cx[inf.k], y: shelf - ph / 2 };
        var tg = { x: inf.xs[inf.g.match], y: sShelf - inf.sph / 2 };
        var Z = inf.sph / ph, o = Math.round(oc.x) + 'px ' + Math.round(oc.y) + 'px';
        var near = { scale: Z, x: Math.round(tg.x - oc.x), y: Math.round(tg.y - oc.y), transformOrigin: o };
        var far = { scale: 1, x: 0, y: 0, transformOrigin: o };
        if (!reverse) tl.fromTo(set, far, Object.assign({ duration: 1.2, ease: 'power2.inOut', immediateRender: false }, near), at);
        else tl.fromTo(set, near, Object.assign({ duration: 1.2, ease: 'power2.inOut', immediateRender: false }, far), at);
      }

      var tNext = tStart;
      info.forEach(function (inf) {
        var k = inf.k, t0 = tNext, tIn, matched = inf.g.match;
        ts[k] = t0;
        if (k === 0) {
          zoomTo(inf, t0, false);
          tl.to([title, sub], { autoAlpha: 0, y: -24, duration: 0.35, ease: 'power2.in' }, t0);
          tl.to(set, { autoAlpha: 0, duration: 0.35, ease: 'none' }, t0 + 0.85);
          tl.fromTo(inf.el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: 'none' }, t0 + 0.85);
          tIn = t0 + 1.2;
        } else {
          tl.fromTo(inf.el, { x: W * 0.35, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out' }, t0);
          tIn = t0 + 0.8;
        }
        tIns[k] = tIn;
        var seq = mob ? [matched, 1 - matched] : [0, 1];
        /* phones: the one the camera landed on is already there (first section); others drop onto the shelf */
        inf.phones.forEach(function (p, i) {
          var land = (k === 0 && i === matched);
          if (mob && i !== seq[0]) return;                /* the second phone slides in later */
          if (!land) place(p, tIn + (i === matched ? 0.05 : 0.25), inf.sph + 140);
        });
        inf.caps.forEach(function (c, i) {
          if (mob && i !== seq[0]) return;
          rise(c, tIn + 0.5);
        });
        rise(inf.col.querySelector('.pl-id'), tIn);
        rise(inf.col.querySelector('.pl-act'), tIn + 0.6);
        rise(inf.col.querySelector('.pl-spec'), tIn + 0.8);
        inf.props.forEach(function (p, i) { place(p, tIn + 0.35 + i * 0.09, inf.sph + 140); });

        /* the words, from the old focus section */
        var tText = tIn + 0.2;
        var tEnd = api.text(inf.say, tText);

        /* Kitchen Masters: two small cakes merge into a bigger one, twice */
        if (inf.chain && inf.chainEls.length === 5) {
          var C = inf.chain, e = inf.chainEls.map(function (o) { return o.querySelector('.pl-in'); });
          place(inf.chainEls[0], tIn + 0.6, inf.sph + 140); place(inf.chainEls[1], tIn + 0.75, inf.sph + 140); place(inf.chainEls[3], tIn + 0.9, inf.sph + 140);
          var gone = function (a, at) { tl.to(e[a], { autoAlpha: 0, scale: 0.6, duration: 0.2, ease: 'power2.in' }, at); };
          var m1 = tIn + 1.6;
          tl.to(e[0], { x: C.p[1] - C.p[0], rotation: 300, duration: 0.55, ease: 'power2.in' }, m1);
          gone(0, m1 + 0.55); gone(1, m1 + 0.55);
          tl.fromTo(e[2], { autoAlpha: 0, scale: 0.3, transformOrigin: '50% 100%' }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'back.out(2.4)' }, m1 + 0.55);
          var m2 = m1 + 1.5;
          tl.to(e[2], { x: C.p[2] - C.p[1], rotation: 300, duration: 0.6, ease: 'power2.in' }, m2);
          gone(2, m2 + 0.6); gone(3, m2 + 0.6);
          tl.fromTo(e[4], { autoAlpha: 0, scale: 0.3, transformOrigin: '50% 100%' }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'back.out(2.4)' }, m2 + 0.6);
        }

        /* phone two on a phone-sized screen: it takes over from the first */
        var tSwap = tText + (tEnd - tText) * 0.55;
        tSwaps[k] = tSwap;
        if (mob && inf.two) {
          var a = inf.phones[seq[0]].querySelector('.pl-in'), b = inf.phones[seq[1]].querySelector('.pl-in');
          var ca = inf.caps[seq[0]], cb = inf.caps[seq[1]];
          tl.fromTo(b, { x: W, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out' }, tSwap);
          tl.fromTo(inf.phones[seq[1]].querySelector('.pl-sh'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'none' }, tSwap + 0.5);
          tl.to(a, { x: -W * 0.7, autoAlpha: 0, duration: 0.7, ease: 'power2.in' }, tSwap);
          tl.fromTo(cb, { x: W * 0.5, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.7, ease: 'power3.out' }, tSwap + 0.1);
          tl.to(ca, { x: -W * 0.5, autoAlpha: 0, duration: 0.6, ease: 'power2.in' }, tSwap);
        }

        if (k < 2) {
          api.textOut(inf.say, tEnd + 0.15);
          tOuts[k] = tEnd + 0.5;
          tl.to(inf.el, { x: -W * 0.35, autoAlpha: 0, duration: 0.7, ease: 'power2.in' }, tOuts[k]);
          tNext = tOuts[k];
          tOuts[k] = tNext + 0.7;
        } else {
          tOuts[k] = tEnd + 0.5;
          tNext = tOuts[k];
        }
        api.label(t0, inf.g.id);
      });

      /* ---------- the closing overview: pull back from the last phone onto the full shelf ---------- */
      var last = info[2], tD = tNext;
      api.textOut(last.say, tD - 0.35);
      zoomTo(last, tD, true);
      tl.fromTo(set, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: 'none', immediateRender: false }, tD);
      tl.to(last.el, { autoAlpha: 0, duration: 0.35, ease: 'none' }, tD + 0.05);
      tl.fromTo(title, { y: 70, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'expo.out', immediateRender: false }, tD + 1.0);
      tl.fromTo(sub, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: 'power3.out', immediateRender: false }, tD + 1.35);
      var tH2 = tD + 1.9;
      api.hold(tH2, 2);
      var len = tH2 + 1.8;

      /* ---------- toy: pop the props ---------- */
      var toy = false;
      function pop(v) {
        gsap.killTweensOf(v);
        gsap.timeline()
          .fromTo(v, { y: 0, scaleX: 1, scaleY: 1, transformOrigin: '50% 100%' }, { y: -34, scaleX: 0.92, scaleY: 1.1, duration: 0.18, ease: 'power2.out' })
          .to(v, { y: 0, scaleX: 1.08, scaleY: 0.9, duration: 0.16, ease: 'power2.in' })
          .to(v, { scaleX: 1, scaleY: 1, duration: 0.5, ease: 'elastic.out(1.1,.4)' });
      }
      function onClick(e) {
        if (!toy || api.reduced) return;
        var o = e.target.closest ? e.target.closest('.pl-pop') : null;
        if (o) pop(o.querySelector('.pl-v'));
      }
      if (el.__plClick) el.removeEventListener('click', el.__plClick);
      el.__plClick = onClick; el.addEventListener('click', onClick);
      api.live(3, len, function (on) { toy = on; });

      /* ---------- videos: play only while their own part of the scene is on screen ---------- */
      var ovLive = 0;
      function ovPlay(on) {
        ovLive += on ? 1 : -1;
        ovPhones.forEach(function (v) {
          if (ovLive > 0) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
        });
      }
      api.live(0, tStart + 0.9, ovPlay);
      api.live(tD, len, ovPlay);

      /* Sound follows the visitor into a section. Browsers refuse sound before the first click or key press,
         so a section starts muted then and unmutes on the first gesture; each phone has its own Sound button
         and only one phone is audible at a time. Same pattern as the Slotro trailer. */
      function hasGesture() { var ua = navigator.userActivation; return !ua || ua.hasBeenActive; }
      var ui = info.map(function (inf) {
        var U = { inf: inf, vids: inf.vids, btns: inf.btns, want: !!inf.g.sound, idx: 0, live: false, silent: [] };
        inf.vids.forEach(function (v, i) { U.silent[i] = false; });
        return U;
      });
      function paint(U) {
        U.btns.forEach(function (b, i) {
          var on = !U.vids[i].muted;
          b.textContent = on ? 'Sound on' : 'Sound off';
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
          b.hidden = !!U.silent[i];
          if (b.parentNode) b.parentNode.style.visibility = (!U.silent[i] || b.parentNode.querySelector('.pl-chip')) ? '' : 'hidden';
        });
      }
      function applySound(U, forced) {
        var can = forced || hasGesture();
        U.vids.forEach(function (v, i) {
          v.muted = !(U.want && can && i === U.idx && !U.silent[i]);
          if (!v.muted) v.volume = 0.25;
        });
        paint(U);
      }
      function probe(U, i) {
        /* if a browser can tell that a clip has no audio track, hide its Sound button */
        var v = U.vids[i];
        setTimeout(function () {
          if (!U.live || v.paused || v.currentTime < 0.6) return;
          var none = ('mozHasAudio' in v) ? v.mozHasAudio === false :
            (v.audioTracks && typeof v.audioTracks.length === 'number') ? v.audioTracks.length === 0 :
            ('webkitAudioDecodedByteCount' in v) ? v.webkitAudioDecodedByteCount === 0 : false;
          if (none) { U.silent[i] = true; applySound(U); }
        }, 1600);
      }
      function startStage(U, k) {
        U.live = true;
        U.idx = (mob && info[k].two) ? info[k].g.match : 0;
        applySound(U);
        U.vids.forEach(function (v, i) {
          try {
            var m = (k === 0 && i === 0) ? ovPhones[0] : (k === 2 && i === 1) ? ovPhones[2] : null;
            v.currentTime = (m && m.readyState > 1) ? m.currentTime : 0;
          } catch (e) {}
          var p = v.play();
          if (p && p.catch) p.catch(function () {
            if (!U.live) return;
            if (!v.muted) { v.muted = true; paint(U); }
            var p2 = v.play(); if (p2 && p2.catch) p2.catch(function () {});
          });
          probe(U, i);
        });
        paint(U);
      }
      function stopStage(U) {
        U.live = false;
        U.vids.forEach(function (v) { v.pause(); v.muted = true; });
        paint(U);
      }
      ui.forEach(function (U, k) {
        api.live(tIns[k] - 0.4, tOuts[k], function (on) { if (on) startStage(U, k); else stopStage(U); });
        if (mob && info[k].two) {
          api.live(tSwaps[k], tOuts[k], function (on) {
            if (!U.live && on) return;
            U.idx = on ? 1 - info[k].g.match : info[k].g.match;
            applySound(U);
          });
        }
        U.btns.forEach(function (b, i) {
          b.addEventListener('click', function () {
            if (!U.vids[i].muted) U.want = false;
            else { U.want = true; U.idx = i; }
            applySound(U, true);
          });
        });
      });
      function gesture(e) {
        if (e && e.target && e.target.closest && e.target.closest('.vol')) return;
        ui.forEach(function (U) {
          if (U.live && U.want && U.vids[U.idx] && U.vids[U.idx].muted && !U.silent[U.idx]) applySound(U, true);
        });
      }
      if (window.__plGesture) { window.removeEventListener('pointerdown', window.__plGesture, true); window.removeEventListener('keydown', window.__plGesture, true); }
      window.__plGesture = gesture;
      window.addEventListener('pointerdown', gesture, true);
      window.addEventListener('keydown', gesture, true);
      ui.forEach(function (U) { applySound(U); });
      api.onLeave(function () {
        ovLive = 0; ovPhones.forEach(function (v) { v.pause(); });
        ui.forEach(stopStage);
      });

      return len;
    }
  });
})();
