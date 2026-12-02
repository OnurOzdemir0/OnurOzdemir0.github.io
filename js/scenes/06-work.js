/* 06 work: a corridor, the camera pans across three rooms. Encore, Limina, Tigloos. */
(function () {
  'use strict';

  var html =
    '<div class="pan">' +
      '<div class="wall"></div><div class="floor"></div><div class="skirt"></div>' +
      '<div class="jamb j1"></div><div class="jamb j2"></div>' +

      /* ---------- room 1: Encore, the terminal prints the bullets ---------- */
      '<div class="room r1">' +
        '<div class="head">' +
          '<p class="meta lab">01 / The terminal</p>' +
          '<h2 class="display">Encore</h2>' +
          '<p class="meta when">05/2025 to 09/2026, Istanbul &middot; <a data-capture href="https://encore.com.tr/home-en/" target="_blank" rel="noopener">encore.com.tr</a></p>' +
          '<p class="say"><span class="ph">Software Engineer</span></p>' +
        '</div>' +
        '<div class="rig" data-w="420" data-h="500" style="width:420px;height:500px">' +
          '<div class="rig-in">' +
            '<div class="pr-counter"></div><div class="pr-shadow"></div>' +
            '<div class="rc"><div class="rc-in">' +
              '<p class="h hd"><b>Encore</b></p>' +
              '<p class="h hd">Software Engineer</p>' +
              '<p class="h hd">05/2025 to 09/2026</p>' +
              '<hr class="hd">' +
              '<ol>' +
                '<li>Worked on Migros XLR POS systems as an official NCR Voyix Gold Partner.</li>' +
                '<li>Built C# and .NET tools for automated builds and rollouts.</li>' +
                '<li>Worked on CI/CD pipelines and Linux cluster infrastructure.</li>' +
              '</ol>' +
              '<hr class="ft"><div class="rc-bar ft"></div><div class="rc-tear ft"></div>' +
            '</div></div>' +
            '<svg class="pr" viewBox="0 0 320 150" width="320" height="150" aria-hidden="true">' +
              '<defs>' +
                '<linearGradient id="prTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d7178"/><stop offset="1" stop-color="#585c62"/></linearGradient>' +
                '<linearGradient id="prFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f6369"/><stop offset=".45" stop-color="#4a4d52"/><stop offset="1" stop-color="#383b40"/></linearGradient>' +
                '<linearGradient id="prSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".12" stop-color="#000" stop-opacity="0"/><stop offset=".88" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>' +
                '<radialGradient id="prLed"><stop offset="0" stop-color="#b6ffb0"/><stop offset=".45" stop-color="#2fe05a"/><stop offset="1" stop-color="#14902f"/></radialGradient>' +
              '</defs>' +
              '<path d="M44 16Q46 12 52 12H268Q274 12 276 16L306 62Q309 67 302 67H18Q11 67 14 62Z" fill="url(#prTop)"/>' +
              '<path d="M14 66H306V126Q306 140 292 140H28Q14 140 14 126Z" fill="url(#prFront)"/>' +
              '<path d="M14 66H306V126Q306 140 292 140H28Q14 140 14 126Z" fill="url(#prSide)"/>' +
              '<path d="M18 66.5H302" stroke="#8a8f97" stroke-width="1.6" stroke-linecap="round" fill="none"/>' +
              '<path d="M14 98H306" stroke="#2c2e32" stroke-width="2" fill="none"/><path d="M14 100H306" stroke="#6a6e75" stroke-width="1" opacity=".7" fill="none"/>' +
              '<rect x="38" y="42" width="244" height="14" rx="6" fill="#0b0c0e"/>' +
              '<rect x="38" y="42" width="244" height="14" rx="6" fill="none" stroke="#7b8088" stroke-width="1" opacity=".6"/>' +
              '<text x="30" y="92" font-family="Arial Black, Archivo Black, Arial, Helvetica, sans-serif" font-weight="900" font-size="27" letter-spacing="3" fill="#eceff3">NCR</text>' +
              '<rect x="204" y="78" width="46" height="9" rx="4.5" fill="#34373c"/><rect x="204" y="78" width="46" height="9" rx="4.5" fill="none" stroke="#777c84" stroke-width=".8"/>' +
              '<circle class="pr-led" cx="278" cy="82.5" r="9" fill="#2fe05a" opacity=".28"/><circle class="pr-led" cx="278" cy="82.5" r="5" fill="url(#prLed)"/>' +
              '<rect x="26" y="106" width="102" height="30" rx="5" fill="#0C1020" stroke="#2c3350" stroke-width="1"/>' +
              '<image href="media/logos/encore-white.png" x="38" y="109" width="78" height="30" preserveAspectRatio="xMidYMid meet"/>' +
              '<g fill="#25272b"><rect x="196" y="108" width="94" height="3" rx="1.5"/><rect x="196" y="115" width="94" height="3" rx="1.5"/><rect x="196" y="122" width="94" height="3" rx="1.5"/></g>' +
              '<g fill="#6a6e75" opacity=".5"><rect x="196" y="111" width="94" height="1"/><rect x="196" y="118" width="94" height="1"/><rect x="196" y="125" width="94" height="1"/></g>' +
            '</svg>' +
            '<svg class="pr pr-lip" viewBox="0 0 320 150" width="320" height="150" aria-hidden="true">' +
              '<path d="M38 51H282V50Q282 56 276 56H44Q38 56 38 50Z" fill="#2a2c30"/><path d="M42 56H278" stroke="#8a8f97" stroke-width="1.4" stroke-linecap="round"/>' +
            '</svg>' +
          '</div>' +
        '</div>' +
      '</div>' +

      /* ---------- room 2: Limina, the truck window ---------- */
      '<div class="room r2">' +
        '<div class="head">' +
          '<p class="meta lab">02 / The truck window</p>' +
          '<h2 class="display">Limina Games</h2>' +
          '<p class="meta when">10/2023 to 08/2024, Istanbul &middot; <a data-capture href="https://liminagames.com/" target="_blank" rel="noopener">liminagames.com</a></p>' +
          '<p class="say"><span class="ph">Unity Developer Intern</span></p>' +
          '<ul class="slips" style="--acc:var(--c-delivery)">' +
            '<li class="slip card-paper">Kept the build and deployment pipeline running for an app with <span class="count">300,000+</span> downloads.</li>' +
            '<li class="slip card-paper">Designed and implemented interaction mechanics in Unity and C#.</li>' +
            '<li class="slip card-paper">Made 3D models in Blender. Even filmed viral TikToks.</li>' +
          '</ul>' +
        '</div>' +
        '<div class="rig" data-w="560" data-h="470" style="width:560px;height:470px">' +
          '<div class="rig-in">' +
            '<div class="tr-shadow"></div>' +
            '<div class="tr-truck" style="position:absolute;inset:0">' +
              '<div class="tr-body"></div><div class="tr-cab"></div><div class="tr-glass"></div>' +
              '<div class="tr-wheel" style="left:64px"></div><div class="tr-wheel" style="left:440px"></div>' +
              '<div class="tr-mark"><img src="media/logos/limina.svg" alt="Limina Games" width="512" height="512"></div>' +
              '<div class="tr-win"><img src="media/limina/gow-2.jpg" alt="Grill on Wheels, the serving window" width="1600" height="900"></div>' +
              '<div class="tr-ledge"></div><div class="tr-awn"></div>' +
              '<div class="tr-post" style="bottom:236px"><img src="media/limina/gow-1.jpg" alt="Grill on Wheels, customers at the truck window" width="1600" height="900"></div>' +
              '<div class="tr-post" style="bottom:166px"><img src="media/limina/gow-3.jpg" alt="Grill on Wheels, making a pizza" width="1600" height="900"></div>' +
              '<div class="tr-post" style="bottom:96px"><img src="media/limina/gow-4.jpg" alt="Grill on Wheels, the burger topping station" width="1600" height="900"></div>' +
              '<div class="tr-leg" style="left:150px"></div><div class="tr-leg" style="left:262px"></div>' +
              '<div class="tr-sign card-paper"><img src="media/logos/grill-on-wheels.png" alt="Grill on Wheels" width="1197" height="606"></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      /* ---------- room 3: Tigloos, the garage door ---------- */
      '<div class="room r3">' +
        '<div class="head">' +
          '<p class="meta lab">03 / The garage</p>' +
          '<h2 class="display">Tigloos</h2>' +
          '<p class="meta when">08/2023 to 10/2023, Istanbul &middot; <a data-capture href="https://tigloos.com/" target="_blank" rel="noopener">tigloos.com</a></p>' +
          '<p class="say"><span class="ph">Unreal Engine Developer Intern, mobile games</span></p>' +
          '<ul class="slips" style="--acc:#8D8672">' +
            '<li class="slip card-paper">Wrote C++ gameplay and interaction systems in Unreal Engine for mobile.</li>' +
            '<li class="slip card-paper">Worked with designers to bring features into the main build.</li>' +
            '<li class="slip card-paper">Prototyped quickly.</li>' +
          '</ul>' +
        '</div>' +
        '<div class="rig" data-w="560" data-h="360" data-x="48" style="width:560px;height:360px">' +
          '<div class="rig-in">' +
            '<div class="gr-roof"></div><div class="gr-wall"></div>' +
            '<div class="gr-sign card-paper"><img src="media/logos/tigloos.png" alt="Tigloos Games" width="300" height="163"></div>' +
            '<div class="gr-open">' +
              '<img src="media/tigloos/mustang-shelby.jpg" alt="Yellow Mustang Shelby in a garage" width="1600" height="900">' +
              '<div class="gr-door"></div><div class="gr-roll"></div>' +
            '</div>' +
            '<p class="meta gr-cap">Tigloos\'s mobile car game</p>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="zoom" aria-hidden="true">' +
      '<div class="zscrim"></div>' +
      '<img class="zm zl" src="media/limina/gow-2.jpg" alt="" width="1600" height="900">' +
      '<img class="zm zl" src="media/limina/gow-1.jpg" alt="" width="1600" height="900">' +
      '<img class="zm zl" src="media/limina/gow-3.jpg" alt="" width="1600" height="900">' +
      '<img class="zm zl" src="media/limina/gow-4.jpg" alt="" width="1600" height="900">' +
      '<img class="zm zt" src="media/tigloos/mustang-shelby.jpg" alt="" width="1600" height="900">' +
      '<img class="zm zt" src="media/tigloos/vw-type2.jpg" alt="" width="1600" height="900">' +
      '<img class="zm zt" src="media/tigloos/mercedes-g.jpg" alt="" width="1600" height="900">' +
      '<img class="zm zt" src="media/tigloos/koenigsegg-regera.jpg" alt="" width="1600" height="900">' +
      '<img class="zm zt" src="media/tigloos/nissan-z.jpg" alt="" width="1600" height="900">' +
      '<img class="zm zt" src="media/tigloos/cadillac.jpg" alt="" width="1600" height="900">' +
      '<p class="meta zcap">Tigloos&#39;s mobile car game</p>' +
    '</div>';

  Film.scene({
    id: 'work', crumb: 'Work Experience', no: '04', color: '#1F2B4D', thumb: 'media/tigloos/koenigsegg-regera.jpg', enter: 'flood',
    html: html,
    build: function (api) {
      var tl = api.tl, mobile = api.mobile || api.vw(100) < 761;
      var vw = api.vw(100), vh = api.vh(100);
      var q = api.q, qa = api.qa;

      /* ---- fit each rig: scale by --k, anchor to the right (desktop) or centre (mobile) ---- */
      var geo = [];
      qa('.rig').forEach(function (rig, i) {
        var W = +rig.dataset.w, H = +rig.dataset.h, X = +(rig.dataset.x || 0), head = rig.parentNode.querySelector('.head');
        var k, R;
        if (mobile) {
          var used = head.offsetTop + head.offsetHeight + 16;
          k = Math.min(vw * 0.94 / W, (vh * 0.93 - used) / (H + X), 1.6);
          k = Math.max(k, 0.3);
          R = Math.round((vw - W * k) / 2);
        } else {
          k = Math.min(vw * 0.5 / W, (vh * 0.91 - 80) / (H + X), 1.9);
          R = Math.round(vw * 0.06);
        }
        rig.style.right = R + 'px';
        rig.style.setProperty('--k', k.toFixed(3));
        geo[i] = { W: W, H: H, k: k, R: R, B: parseFloat(getComputedStyle(rig).bottom) || 0 };
      });
      /* where a design-space box of rig i sits on screen when its room is at rest */
      function src(i, x, bottom, w, h) {
        var g = geo[i], left = vw - g.R - g.W * g.k, base = vh - g.B;
        return { left: left + x * g.k, top: base - (bottom + h) * g.k, width: w * g.k, height: h * g.k };
      }
      /* the big picture rect: ~70-85% of the stage, 16:9 on desktop, 3:2 on phones */
      var big = (function () {
        var top = mobile ? 60 : 72, availH = vh - top - 40, w, h;
        if (mobile) { w = vw * 0.98; h = Math.min(w / 1.5, availH); }
        else { w = Math.min(vw * 0.84, availH * 16 / 9, 1900); h = w * 9 / 16; }
        return { left: (vw - w) / 2, top: top + (availH - h) / 2, width: w, height: h };
      })();

      var ins = qa('.rig-in');
      var say = qa('.head .say');
      gsap.set(say, { autoAlpha: 0 });
      gsap.set('.pan', { xPercent: 0 });

      /* ===== ROOM 1: Encore ===== */
      var P1 = 9.2;
      var jambs = qa('.jamb'); gsap.set(jambs, { autoAlpha: 0 });
      tl.to(jambs[0], { autoAlpha: 1, duration: 0.7, ease: 'power1.out' }, P1).to(jambs[0], { autoAlpha: 0, duration: 0.7, ease: 'power1.in' }, P1 + 2.3);

      tl.from(q('.r1 .lab'), { y: 18, autoAlpha: 0, duration: 0.6, ease: 'expo.out' }, 0.1);
      tl.from(q('.r1 .display'), { y: 70, autoAlpha: 0, duration: 0.8, ease: 'expo.out' }, 0.2);
      tl.from(q('.r1 .when'), { y: 14, autoAlpha: 0, duration: 0.6, ease: 'expo.out' }, 0.5);
      tl.from(ins[0], { y: -420, autoAlpha: 0, duration: 0.9, ease: 'back.out(1.4)' }, 0.2);
      tl.to(ins[0], { scaleY: 0.95, duration: 0.1, ease: 'power2.in' }, 0.95);
      tl.to(ins[0], { scaleY: 1, duration: 0.35, ease: 'back.out(3)' }, 1.05);
      tl.from(qa('.pr-led'), { autoAlpha: 0, duration: 0.15, ease: 'steps(2)', repeat: 3 }, 1.4);

      api.text(say[0], 0.9);

      // receipt prints line by line (at the big, readable size)
      var rc = q('.rc'), rin = q('.rc-in');
      var LH = 20;
      var lis = rin.querySelectorAll('li'), ol = rin.querySelector('ol');
      var hds = rin.querySelectorAll('.hd');
      var hdEnd = hds[hds.length - 1].offsetTop + hds[hds.length - 1].offsetHeight + 10;
      var marks = [hdEnd];
      Array.prototype.forEach.call(lis, function (li) { marks.push(ol.offsetTop + li.offsetTop + li.offsetHeight + 10); });
      var full = rin.offsetHeight;
      function steps(from, to) { return 'steps(' + Math.max(1, Math.round((to - from) / LH)) + ')'; }
      gsap.set(rc, { height: 0 });
      var prev = 0, at = [1.6, 2.8, 4.6, 6.4], dur = [0.8, 1.2, 1.4, 1.3];
      marks.forEach(function (m, i) {
        tl.to(rc, { height: m, duration: dur[i], ease: steps(prev, m) }, at[i]);
        prev = m;
      });
      tl.to(rc, { height: full, duration: 0.7, ease: 'power1.out' }, 7.9);
      api.stop(4.4); api.stop(8.6);

      /* ===== PAN 1 -> 2 ===== */
      tl.to('.pan', { xPercent: -33.3333, duration: 2.6, ease: 'power1.inOut' }, P1);

      /* ===== ROOM 2: Limina ===== */
      var truck = q('.tr-truck'), wheels = qa('.tr-wheel'), posts = qa('.tr-post');
      tl.from(truck, { x: 560, duration: 2.0, ease: 'power3.out' }, P1 + 0.6);
      tl.fromTo(wheels, { rotation: 0 }, { rotation: 720, duration: 2.0, ease: 'power3.out' }, P1 + 0.6);
      tl.to(ins[1], { scaleY: 0.96, duration: 0.1, ease: 'power2.in' }, P1 + 2.6);
      tl.to(ins[1], { scaleY: 1, duration: 0.35, ease: 'back.out(3)' }, P1 + 2.7);
      tl.from(posts, { y: -80, autoAlpha: 0, duration: 0.5, ease: 'back.out(1.7)', stagger: 0.18 }, P1 + 2.8);
      tl.from(q('.tr-sign'), { y: -120, autoAlpha: 0, duration: 0.6, ease: 'back.out(1.7)' }, P1 + 3.3);
      var t2 = api.text(say[1], P1 + 3.2);
      var slips2 = qa('.r2 .slip');
      tl.from(slips2[0], { y: -90, rotation: -4, autoAlpha: 0, duration: 0.6, ease: 'back.out(1.5)' }, t2 - 0.1);
      tl.from(slips2[1], { y: -90, rotation: 4, autoAlpha: 0, duration: 0.6, ease: 'back.out(1.5)' }, t2 + 0.6);
      tl.from(slips2[2], { y: -90, rotation: -3, autoAlpha: 0, duration: 0.6, ease: 'back.out(1.5)' }, t2 + 0.95);
      api.stop(t2 + 1.4);

      var cnt = q('.count');
      cnt.textContent = '0';
      api.beat(t2 + 0.3, function () {
        var o = { v: 0 };
        return gsap.to(o, {
          v: 300000, duration: 1.6, ease: 'power2.out',
          onUpdate: function () { cnt.textContent = o.v >= 299999.5 ? '300,000+' : Math.round(o.v).toLocaleString('en-US'); }
        });
      });

      /* ---- zoom layer: the camera pushes in on each screenshot, one after another ---- */
      var scrim = q('.zscrim'), zl = qa('.zm.zl'), zt = qa('.zm.zt'), zcap = q('.zcap');
      gsap.set(qa('.zm'), { autoAlpha: 0 });
      gsap.set(scrim, { autoAlpha: 0 });
      gsap.set(zcap, { autoAlpha: 0, left: big.left, top: big.top + big.height + 12 });
      var head2 = q('.r2 .head'), head3 = q('.r3 .head');
      var BIG = { left: big.left, top: big.top, width: big.width, height: big.height };

      var zs = t2 + 1.8, STEP = 1.55;
      var limSrc = [src(1, 150, 150, 250, 126), src(1, 18, 236, 112, 62), src(1, 18, 166, 112, 62), src(1, 18, 96, 112, 62)];
      tl.to(scrim, { autoAlpha: 1, duration: 0.6, ease: 'power1.out' }, zs);
      tl.to(head2, { autoAlpha: 0, duration: 0.4 }, zs).set(head2, { pointerEvents: 'none' }, zs);
      tl.to(ins[1], { opacity: 0.06, duration: 0.6 }, zs);
      zl.forEach(function (im, i) {
        var a = zs + i * STEP;
        gsap.set(im, limSrc[i]);
        tl.set(im, { autoAlpha: 1 }, a);
        tl.fromTo(im, limSrc[i], Object.assign({ duration: 0.85, ease: 'power3.inOut', immediateRender: false }, BIG), a);
        if (i < zl.length - 1) tl.set(zl.slice(0, i + 1), { autoAlpha: 0 }, a + STEP + 0.84);
      });
      api.stop(zs + 1.2); api.stop(zs + 4.6);
      var zEnd = zs + (zl.length - 1) * STEP + 0.85 + 1.0;
      tl.to(zl[3], Object.assign({ duration: 0.8, ease: 'power3.inOut' }, limSrc[3]), zEnd);
      tl.set(zl[3], { autoAlpha: 0 }, zEnd + 0.8);
      tl.to(scrim, { autoAlpha: 0, duration: 0.6 }, zEnd);
      tl.to(ins[1], { opacity: 1, duration: 0.6 }, zEnd);
      tl.to(head2, { autoAlpha: 1, duration: 0.5 }, zEnd + 0.3).set(head2, { pointerEvents: 'auto' }, zEnd + 0.3);
      api.stop(zEnd + 0.9);

      /* ===== PAN 2 -> 3 ===== */
      var pan2 = zEnd + 1.0;
      tl.to('.pan', { xPercent: -66.6667, duration: 2.6, ease: 'power1.inOut' }, pan2);
      tl.to(jambs[1], { autoAlpha: 1, duration: 0.7, ease: 'power1.out' }, pan2).to(jambs[1], { autoAlpha: 0, duration: 0.7, ease: 'power1.in' }, pan2 + 2.0);

      /* ===== ROOM 3: Tigloos ===== */
      var g0 = pan2 + 0.5;
      tl.from(ins[2], { y: -420, autoAlpha: 0, duration: 0.9, ease: 'back.out(1.3)' }, g0);
      tl.to(ins[2], { scaleY: 0.97, duration: 0.1, ease: 'power2.in' }, g0 + 0.75);
      tl.to(ins[2], { scaleY: 1, duration: 0.35, ease: 'back.out(3)' }, g0 + 0.85);
      var t3 = api.text(say[2], g0 + 1.0);
      var slips3 = qa('.r3 .slip');
      slips3.forEach(function (s, i) {
        tl.from(s, { y: -90, rotation: i % 2 ? 4 : -4, autoAlpha: 0, duration: 0.55, ease: 'back.out(1.5)' }, t3 + 0.1 + i * 0.5);
      });
      var door = q('.gr-door'), car0 = q('.gr-open > img');
      var d0 = t3 + 1.3;
      gsap.set(car0, { autoAlpha: 0 });
      tl.set(car0, { autoAlpha: 1 }, d0 + 0.2);
      tl.to(door, { scaleY: 0, duration: 1.6, ease: 'power2.inOut' }, d0);
      tl.to(q('.gr-roll'), { height: 4, autoAlpha: 0.0, duration: 1.3, ease: 'power2.inOut' }, d0 + 0.3);
      tl.from(q('.gr-cap'), { y: 10, autoAlpha: 0, duration: 0.5 }, d0 + 1.2);
      api.stop(d0 - 0.1);

      var openR = src(2, 30, 0, 500, 281), z0 = d0 + 1.9, CAR = 0.8;
      tl.to(scrim, { autoAlpha: 1, duration: 0.6, ease: 'power1.out' }, z0);
      tl.to(head3, { autoAlpha: 0, duration: 0.4 }, z0).set(head3, { pointerEvents: 'none' }, z0);
      tl.to(ins[2], { opacity: 0.06, duration: 0.6 }, z0);
      gsap.set(zt[0], openR);
      tl.set(zt[0], { autoAlpha: 1 }, z0);
      tl.fromTo(zt[0], openR, Object.assign({ duration: 0.85, ease: 'power3.inOut', immediateRender: false }, BIG), z0);
      tl.to(zcap, { autoAlpha: 1, duration: 0.5 }, z0 + 0.6);
      for (var ci = 1; ci < zt.length; ci++) {
        gsap.set(zt[ci], BIG);
        tl.to(zt[ci], { autoAlpha: 1, duration: 0.35, ease: 'power1.out' }, z0 + 1.1 + (ci - 1) * CAR);
      }
      api.stop(z0 + 1.0);
      var endCars = z0 + 1.1 + (zt.length - 2) * CAR + 0.35;
      api.hold(endCars + 0.4, 2.2);

      /* labels */
      api.label(0, 'encore');
      api.label(P1, 'limina');
      api.label(pan2, 'tigloos');

      return Math.round((endCars + 2.2) * 10) / 10;
    }
  });
})();
