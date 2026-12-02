/* 07 more: a shelf of tapes (side projects), then a passport (education). */
(function () {
  'use strict';

  var TAPES = [
    { id: 'pond', short: 'Campus Creek', title: 'Saving the Campus Creek', tag: 'Unreal Engine 5, C++', lc: '#3E9B4F', img: 'media/extra-pond.jpg', rg: [36, 18, 1208, 680],
      body: 'Inspired by a creek that once flowed through the Özyeğin campus. Shown at the World Water Day exhibition By the Creek, where professors including rector Esra Gençtürk played it. Built in Unreal Engine 5 and C++, mentored by Volkan Mengi. Still playable in the Pavilion building.',
      links: [['https://youtu.be/HLbWQ0_G_BU', 'Watch the video'], ['https://lnkd.in/dYgHuWMR', 'Download on itch.io'],
              ['https://www.linkedin.com/posts/onurozdemir0_i-am-delighted-to-inform-that-recently-my-ugcPost-7189568897610637316-KWuS/', 'Exhibition post']] },
    { id: 'hall', short: 'Hallway', title: 'Procedural hallway', tag: 'Unreal Engine 5.1', lc: '#F26B1D', img: 'media/extra-hallway.jpg', rg: [62, 37, 1156, 646],
      body: 'A hallway that builds itself, inspired by The Shining.',
      links: [['https://youtu.be/IqnP_dSTLzw', 'Watch the video']] },
    { id: 'icarus', short: 'Icarus', title: 'Icarus', tag: 'Epic MegaJam 2023', lc: '#FFC21A', img: 'media/extra-icarus.jpg', rg: [305, 0, 670, 447],
      body: 'A mecha auto-battler in Unreal Engine, made for the Epic MegaJam.',
      links: [['https://youtu.be/sF05mBz9ybk', 'Watch the video']] },
    { id: 'moot', short: 'TÜBİTAK Moot Court', title: 'TÜBİTAK Moot Court', tag: 'Unity, TÜBİTAK 3005', lc: '#5BA3E8', card: 'moot',
      body: 'Only programmer on a TÜBİTAK 3005 project: a mock trial simulation for law students, built in Unity for web, mobile, desktop and VR.',
      links: [['https://me.ozyegin.edu.tr/en/events/35761/virtual-reality-supported-moot-court-simulations-in-legal-education', 'Faculty of Law workshop, April 2025'],
              ['https://lnkd.in/p/d3jQM2uH', 'LinkedIn post']] },
    { id: 'jam', short: 'Awards', title: 'Sandbox & YGA Game Jam 2022', tag: 'Game Maker, VoxEdit', lc: '#E8556A', card: 'jam',
      body: 'Second place with a team of four from the Özyeğin Game Development Club, on the theme Protect and Save Forests.',
      links: [['https://www.ozyegin.edu.tr/en/announcements/23795/game-developed-by-ozyegin-university%E2%80%99s-team-honored-with-an-award-at-game-jam', 'University announcement'],
              ['https://onurozdemir.itch.io/', 'More games on itch.io']] }
  ];

  function esc(s) { return s.replace(/&/g, '&amp;'); }

  function cardHtml(t) {
    if (t.card === 'moot') {
      return '<div class="card moot"><span class="wm">3005</span><p class="k">' + esc(t.tag) + '</p>' +
        '<div class="h">TÜBİTAK<br>Moot Court</div>' +
        '<ul class="chips"><li>Web</li><li>Mobile</li><li>Desktop</li><li>VR</li></ul>' +
        '<div class="rules"><i></i><i></i><i></i></div></div>';
    }
    return '<div class="card jam"><p class="k">' + esc(t.tag) + '</p>' +
      '<div class="h">Sandbox &amp; YGA<br>Game Jam 2022</div>' +
      '<ul class="chips"><li>Second place</li><li>Protect and Save Forests</li></ul>' +
      '<div class="podium"><b class="p3"></b><b class="p1"></b><b class="p2"><svg class="cube"><use href="#cube"/></svg><em>2</em></b></div></div>';
  }

  var spines = '', viss = '', copies = '';
  TAPES.forEach(function (t, i) {
    spines += '<div class="spine" style="left:' + (28 + i * 90) + 'px;--lc:' + t.lc + '"><div class="lb"><span>' + t.short + '</span></div></div>';
    viss += '<div class="vis' + (t.card ? ' is-card' : '') + '" style="--lc:' + t.lc + '"><div class="vis-in">' +
      (t.img ? '<img src="' + t.img + '" alt="" width="1280" height="720">' : cardHtml(t)) +
      '</div><span class="scr l"></span><span class="scr r"></span></div>';
    var lk = t.links.map(function (l) {
      return '<a class="btn-film alt" data-capture target="_blank" rel="noopener" href="' + l[0] + '">' + l[1] + '</a>';
    }).join('');
    copies += '<div class="copy c' + i + '">' +
      '<p class="meta tag-m">' + String(i + 1).padStart(2, '0') + ' / ' + esc(t.tag) + '</p>' +
      '<h2 class="ttl">' + esc(t.title) + '</h2>' +
      '<p class="say"><span class="ph">' + esc(t.body) + '</span></p>' +
      '<p class="lnks meta">' + lk + '</p>' +
      '</div>';
  });

  var html =
    '<div class="set"><div class="wall"></div><div class="floor"></div></div>' +
    copies + viss +
    '<div class="copy ced"><p class="meta tag-m">Passport</p><h2 class="ttl">Education</h2></div>' +
    '<div class="rig shelf-rig" data-w="520" data-h="330" style="width:520px;height:330px"><div class="rig-in">' +
      '<div class="shelf"></div><div class="shelf-top"></div><div class="shelf-board"></div><div class="sh-cube-sh"></div><svg class="cube sh-cube"><use href="#cube"/></svg>' + spines +
    '</div></div>' +
    '<div class="rig pp-rig" data-w="900" data-h="420" style="width:900px;height:420px"><div class="rig-in">' +
      '<div class="pp-shadow"></div>' +
      '<div class="pp-book">' +
        '<div class="pp-page pp-l"><p class="meta pp-top">Passport</p>' +
          '<p class="stamp s1" style="--sc:#7B2D8E"><b>Özyeğin University</b>B.Sc. in Computer Science</p></div>' +
        '<div class="pp-page pp-r"><p class="meta pp-top">&nbsp;</p>' +
          '<p class="stamp s2" style="--sc:#1F5FA8"><b>Erasmus</b>Timișoara, Romania, 2024 to 2025</p>' +
          '<div class="s3"><p class="stamp" style="--sc:#B3262F"><b>English</b>TOEFL iBT 110 of 120, C1 Advanced, July 2026</p><svg class="cube"><use href="#cube"/></svg></div></div>' +
      '</div>' +
    '</div></div>';

  Film.scene({
    id: 'more', crumb: 'More', no: '05', color: '#5B3A8C', thumb: 'media/extra-icarus.jpg', enter: 'flood',
    html: html,
    build: function (api) {
      var tl = api.tl, mobile = api.mobile || api.vw(100) < 761;
      var vw = api.vw(100), vh = api.vh(100);
      var q = api.q, qa = api.qa;

      var cps = qa('.copy'), ced = q('.ced');
      var tapeCopies = cps.slice(0, TAPES.length);
      var rigs = qa('.rig'), ins = qa('.rig-in');
      var spEls = qa('.spine'), visEls = qa('.vis');

      /* fit rigs */
      var usedAll = 0;
      cps.forEach(function (c) { gsap.set(c, { autoAlpha: 1 }); usedAll = Math.max(usedAll, c.offsetTop + c.offsetHeight); });
      var shelfTop = vh;
      rigs.forEach(function (rig) {
        var isPP = rig.classList.contains('pp-rig');
        if (isPP && mobile) { rig.dataset.w = 380; rig.dataset.h = 640; rig.style.width = '380px'; rig.style.height = '640px'; }
        var W = +rig.dataset.w, H = +rig.dataset.h, k;
        if (!isPP) {
          /* the shelf is now a small progress prop; the visuals take the stage */
          k = mobile ? Math.min(vw * 0.6 / W, vh * 0.17 / H, 0.6) : Math.min(vw * 0.24 / W, vh * 0.14 / H, 0.75);
          var bot = Math.round(vh * (mobile ? 0.03 : 0.04));
          rig.style.bottom = bot + 'px';
          rig.style.right = (mobile ? Math.round((vw - W * k) / 2) : Math.round(vw * 0.03)) + 'px';
          shelfTop = vh - bot - H * k;
        } else if (!mobile) {
          k = Math.min(vw * 0.62 / W, vh * 0.58 / H, 1.5);
          rig.style.right = Math.round((vw - W * k) / 2) + 'px';
        } else {
          k = Math.min(vw * 0.92 / W, (vh * 0.93 - 100 - 16) / H, 1.25);
          k = Math.max(k, 0.3);
          rig.style.right = Math.round((vw - W * k) / 2) + 'px';
        }
        rig.style.setProperty('--k', k.toFixed(3));
      });

      /* size and place the big visuals: right side on desktop, under the copy on mobile */
      var bandTop = mobile ? usedAll + 14 : 80, bandBot = shelfTop - (mobile ? 12 : 18);
      var bandH = Math.max(120, bandBot - bandTop), pad = mobile ? 6 : 10, vmax = 0;
      var vSize = [];
      TAPES.forEach(function (t, i) {
        var asp = t.img ? t.rg[2] / t.rg[3] : (mobile ? 1.45 : 1.75);
        var Wf = Math.min(mobile ? vw * 0.94 : vw * 0.58, bandH * asp);
        if (t.img) Wf = Math.min(Wf, t.rg[2] * 1.2 + 2 * pad); /* never past 1.2x native */
        var Hf = Wf / asp;
        var v = visEls[i], inn = v.firstChild;
        v.style.width = Math.round(Wf) + 'px'; v.style.height = Math.round(Hf) + 'px';
        v.style.right = (mobile ? Math.round((vw - Wf) / 2) : Math.round(vw * 0.03)) + 'px';
        v.style.top = Math.round(bandTop + (bandH - Hf) / 2) + 'px';
        v.style.setProperty('--pad', pad + 'px');
        if (t.img) {
          var iw = Wf - 2 * pad, ih = Hf - 8 - 2 * pad, rg = t.rg;
          var sc = Math.max(iw / rg[2], ih / rg[3]), img = inn.firstChild;
          img.style.width = Math.round(1280 * sc) + 'px'; img.style.height = Math.round(720 * sc) + 'px';
          img.style.left = Math.round(iw / 2 - (rg[0] + rg[2] / 2) * sc) + 'px';
          img.style.top = Math.round(ih / 2 - (rg[1] + rg[3] / 2) * sc) + 'px';
        }
        vSize[i] = [Wf, Hf];
      });
      gsap.set(cps, { autoAlpha: 0 });
      gsap.set(qa('.copy .say'), { autoAlpha: 0 });
      gsap.set(visEls, { autoAlpha: 0 });
      gsap.set(rigs[1], { autoAlpha: 0 });

      /* shelf arrives */
      tl.from(ins[0], { y: -440, autoAlpha: 0, duration: 0.9, ease: 'back.out(1.4)' }, 0.1);
      tl.to(ins[0], { scaleY: 0.96, duration: 0.1, ease: 'power2.in' }, 0.95);
      tl.to(ins[0], { scaleY: 1, duration: 0.35, ease: 'back.out(3)' }, 1.05);
      tl.from(spEls, { y: -260, autoAlpha: 0, duration: 0.6, ease: 'back.out(1.6)', stagger: 0.12 }, 0.5);

      /* each tape: its copy flicks in while the visual pops off the shelf and keeps growing to its peak size */
      var STEP = 4.4, s0 = 1.4, end = s0;
      TAPES.forEach(function (t, i) {
        var s = s0 + i * STEP, c = tapeCopies[i], v = visEls[i], sp = spEls[i];
        tl.set(c, { autoAlpha: 1 }, s);
        tl.from(c.querySelector('.tag-m'), { y: 16, autoAlpha: 0, duration: 0.5, ease: 'expo.out' }, s + 0.05);
        tl.from(c.querySelector('.ttl'), { y: 50, autoAlpha: 0, duration: 0.7, ease: 'expo.out' }, s + 0.15);
        api.text(c.querySelector('.say'), s + 0.5);
        tl.from(c.querySelector('.lnks'), { y: 14, autoAlpha: 0, duration: 0.5, ease: 'expo.out' }, s + 1.1);
        tl.to(sp, { y: -22, duration: 0.35, ease: 'power2.out' }, s);
        tl.fromTo(v, { x: vSize[i][0] * 0.22, y: vSize[i][1] * 0.6, scale: 0.4, rotation: -3, autoAlpha: 0 },
          { x: 0, y: 0, scale: 0.8, rotation: 0, autoAlpha: 1, duration: 0.8, ease: 'expo.out', immediateRender: false }, s + 0.1);
        tl.to(v, { scale: 1, duration: STEP - 1.6, ease: 'power1.inOut' }, s + 0.9);
        var x = s + STEP - 0.5;
        end = x + 0.4;
        tl.to(c, { autoAlpha: 0, y: -14, duration: 0.4, ease: 'power2.in' }, x);
        tl.set(c, { y: 0 }, x + 0.41);
        tl.to(v, { y: 40, autoAlpha: 0, duration: 0.45, ease: 'power2.in' }, x);
        tl.to(sp, { y: 0, duration: 0.35, ease: 'back.out(2)' }, x + 0.05);
      });

      /* passport */
      var p0 = end + 0.1;
      tl.to(ins[0], { y: 140, autoAlpha: 0, duration: 0.55, ease: 'power2.in' }, p0 - 0.1);
      tl.set(rigs[0], { autoAlpha: 0 }, p0 + 0.5);
      tl.set(rigs[1], { autoAlpha: 1 }, p0);
      tl.from(ins[1], { y: -460, autoAlpha: 0, rotation: -3, duration: 0.9, ease: 'back.out(1.4)', immediateRender: false }, p0 + 0.1);
      tl.to(ins[1], { scaleY: 0.96, duration: 0.1, ease: 'power2.in' }, p0 + 0.95);
      tl.to(ins[1], { scaleY: 1, duration: 0.35, ease: 'back.out(3)' }, p0 + 1.05);
      tl.set(ced, { autoAlpha: 1 }, p0);
      tl.from(ced.querySelector('.tag-m'), { y: 16, autoAlpha: 0, duration: 0.5, ease: 'expo.out' }, p0 + 0.2);
      tl.from(ced.querySelector('.ttl'), { y: 60, autoAlpha: 0, duration: 0.8, ease: 'expo.out' }, p0 + 0.3);

      var stamps = qa('.stamp'), sAt = [p0 + 1.7, p0 + 3.3, p0 + 4.9], rot = [-4, 3, -1.5];
      var cube = q('.s3 .cube');
      gsap.set(cube, { autoAlpha: 0 });
      stamps.forEach(function (st, i) {
        var last = i === 2;
        tl.fromTo(st, { scale: 1.9, autoAlpha: 0, rotation: rot[i] + (i % 2 ? -9 : 9) }, { scale: 1, autoAlpha: 1, rotation: rot[i], duration: 0.3, ease: 'back.out(1.7)', immediateRender: true }, sAt[i] + (last ? 0.45 : 0));
        tl.to(ins[1], { y: 5, duration: 0.07, ease: 'power2.out' }, sAt[i] + (last ? 0.67 : 0.22));
        tl.to(ins[1], { y: 0, duration: 0.3, ease: 'back.out(3)' }, sAt[i] + (last ? 0.74 : 0.29));
        api.stop(sAt[i] + 0.9);
      });
      /* the cube drops, stamps the last one, and hops off */
      tl.fromTo(cube, { y: -420, x: 0, autoAlpha: 0, scaleY: 1 }, { y: 0, autoAlpha: 1, duration: 0.5, ease: 'power2.in', immediateRender: false }, sAt[2]);
      tl.to(cube, { scaleY: 0.82, duration: 0.07, ease: 'power2.out' }, sAt[2] + 0.5);
      tl.to(cube, { scaleY: 1, y: -70, x: 150, rotation: 90, duration: 0.45, ease: 'power2.out' }, sAt[2] + 0.58);
      tl.to(cube, { y: 60, x: 280, rotation: 180, autoAlpha: 0, duration: 0.45, ease: 'power2.in' }, sAt[2] + 1.03);

      /* one beat: the last stamp thumps the whole page */
      api.beat(sAt[2] + 0.7, function () {
        return gsap.fromTo(rigs[1], { rotation: 0 }, { rotation: 0.6, duration: 0.09, yoyo: true, repeat: 3, ease: 'sine.inOut' });
      });
      api.hold(sAt[2] + 1.6, 3);

      api.label(0, 'tapes');
      api.label(p0, 'passport');

      var len = sAt[2] + 4.6;
      return Math.max(14, Math.min(40, Math.round(len * 10) / 10));
    }
  });
})();
