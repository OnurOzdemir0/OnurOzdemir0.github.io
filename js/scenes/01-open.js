/* 01 open. The cube drops into a dark room, the lights come up on paper, the name is set,
   the blast board stands on a plinth (hold: play it). */
(function () {
  'use strict';

  /* the contents page: every chapter once, as a table. Rows jump there; "Play" opens the web build.
     A chapter with sub-items (game projects) lists each game on its own line with its own Play. */
  var CH = [
    ['playables', '02', 'Playables', '', '', [
      ['toon-blast', 'Toon Blast', 'play/ball-pool/'],
      ['kitchen-masters', 'Kitchen Masters', 'play/cake-merge/'],
      ['block-jam', 'Block Jam 3D', '']
    ]],
    ['slotro', '03', 'Game Projects', '', '', [
      ['slotro', 'Slotro', 'slotro'],
      ['delivery', 'Delivery Guy', 'delivery-guy'],
      ['futbolsim', 'FutbolSim', 'futbolsim']
    ]],
    ['work', '04', 'Work Experience', 'Encore, Limina Games, Tigloos', ''],
    ['more', '05', 'More', 'Campus Creek, Hallway, Icarus, TÜBİTAK Moot Court, Awards', ''],
    ['credits', '06', 'Contact', 'GitHub, LinkedIn, itch.io, ArtStation', '']
  ];
  var nBuilds = CH.reduce(function (n, c) { return n + (c[4] ? 1 : 0) + (c[5] || []).filter(function (g) { return g[2]; }).length; }, 0);
  function play(id, name) {
    if (id.indexOf('/') > -1)           // a playable ad: its own page, new tab
      return '<a class="o-play" href="' + id + '" target="_blank" rel="noopener" aria-label="Play ' + name + ' in a new tab">Play</a>';
    return '<button type="button" class="o-play" data-play="' + id + '" aria-label="Play ' + name + ' in the browser">Play</button>';
  }
  function ln(k, v) { return '<p class="o-ln2"><span>' + k + '</span><span>' + v + '</span></p>'; }
  var TOC =
    '<nav class="o-toc" aria-label="Contents"><div class="o-rc">' +
      '<header class="o-rc-top">' +
        '<p class="display o-rc-logo">Onur Özdemir</p>' +
        '<p class="o-rc-sub">Game developer, Istanbul</p>' +
      '</header>' +
      '<div class="o-rc-meta">' +
        '<p><span>Table: Contents</span><span>Items: ' + CH.length + '</span></p>' +
        '<p><span>Guest: you</span><span></span></p>' +
      '</div>' +
      '<p class="o-rc-order">Order</p>' +
      '<ol>' + CH.map(function (c) {
        return '<li class="o-row">' +
          '<button type="button" class="o-go" data-go="' + c[0] + '">' +
            '<span class="o-no">' + c[1] + '</span>' +
            '<span class="o-it"><span class="o-nm">' + c[2] + '</span>' + (c[3] ? '<span class="o-ds">@ ' + c[3] + '</span>' : '') + '</span>' +
          '</button>' +
          (c[4] ? play(c[4], c[2]) : '<span class="o-play o-nil" aria-hidden="true">' + c[1] + '</span>') +
          (c[5] ? '<ul class="o-sub">' + c[5].map(function (g) {
            return '<li><button type="button" class="o-go o-sg" data-go="' + g[0] + '">@ ' + g[1] + '</button>' + (g[2] ? play(g[2], g[1]) : '') + '</li>';
          }).join('') + '</ul>' : '') +
        '</li>';
      }).join('') + '</ol>' +
      '<div class="o-rc-sum">' +
        ln('Luna playables:', '3') + ln('Web builds:', String(nBuilds)) + ln('Tools:', 'Unity, C#, Luna') +
        '<p class="o-ln2 o-tot"><span>Total:</span><span>' + CH.length + ' chapters</span></p>' +
      '</div>' +
      '<footer class="o-rc-foot">' +
        '<p>*Pick a line to go there*</p>' +
        '<i class="o-bar" aria-hidden="true"></i>' +
        '<p class="o-rc-fine">01 / 06</p>' +
      '</footer>' +
    '</div></nav>';

  var HTML =
    '<div class="set">' +
      '<div class="wall"></div><div class="floor"></div>' +
      '<div class="o-dark"></div>' +
      '<p class="meta o-cue" aria-hidden="true"><span>Scroll</span><span>down<i>&#8595;</i></span></p>' +

      '<div class="o-title">' +
        '<span class="meta o-who">Onur Özdemir, Istanbul</span>' +
        '<p class="display o-name"><span class="o-ln"><span>Onur</span></span><span class="o-ln"><span>Özdemir</span></span></p>' +
      '</div>' +

      '<div class="prop o-cube"><i class="o-sh"></i><div class="o-drop"><svg class="cube" aria-hidden="true"><use href="#cube"/></svg></div></div>' +

      '<div class="say o-sayA"><span class="ph">I develop <em>games</em>.</span> <span class="ph">Mostly in Unity and C#.</span></div>' +
      '<div class="say o-sayB"><span class="ph">Games for PC, web and mobile.</span> <span class="ph">Playable ads for Luna and the web.</span></div>' +

      '<ul class="o-tags">' +
        '<li class="card-paper tag"><b>3</b><span class="meta">Luna playables</span></li>' +
        '<li class="card-paper tag"><b>Unity, C#, Luna</b><span class="meta">Tools</span></li>' +
      '</ul>' +

      TOC +
      '<div class="o-cab">' +
        '<i class="o-cabsh"></i>' +
        '<div class="o-unit">' +
          '<div class="o-screen"><div class="o-board" data-capture role="group" aria-label="Block blast mini game. Tap or click a group of matching blocks to blast it."></div></div>' +
          '<div class="o-plinth"><div class="o-plate card-paper meta">Play it. Tap a group of matching blocks.</div></div>' +
        '</div>' +
      '</div>' +
    '</div>';

  Film.scene({
    id: 'open', crumb: 'Hello', no: '01', color: '#16130F', thumb: 'media/blockjam-game.jpg', enter: 'cut',
    html: HTML,
    build: function (api) {
      var tl = api.tl;
      var board = api.q('.o-board');
      var sayA = api.q('.o-sayA'), sayB = api.q('.o-sayB');
      var tags = api.qa('.o-tags li');
      var lines = api.qa('.o-ln > span');
      var cube = api.q('.o-cube'), drop = api.q('.o-drop'), cubeSvg = api.q('.o-cube .cube'), cubeSh = api.q('.o-cube .o-sh');
      var unit = api.q('.o-unit'), cabsh = api.q('.o-cabsh'), plate = api.q('.o-plate');
      var rollX = api.mobile ? -api.vw(4) : -api.vw(24);

      gsap.set([sayA, sayB], { autoAlpha: 0 });
      gsap.set(tags, { autoAlpha: 0 });

      // ---- cut: black room, the cube falls in
      var land = 0.7;
      tl.fromTo(drop, { y: -api.vh(115) }, { y: 0, duration: land - 0.1, ease: 'power2.in' }, 0.1);
      tl.fromTo(cube, { x: rollX }, { x: rollX, duration: 0.01 }, 0);
      tl.fromTo(cubeSh, { autoAlpha: 0, scaleX: 0.3 }, { autoAlpha: 1, scaleX: 1, duration: 0.5, ease: 'power2.in' }, 0.2);
      tl.to(drop, { scaleY: 0.78, scaleX: 1.16, duration: 0.08, ease: 'power2.out' }, land);
      tl.to(drop, { scaleY: 1, scaleX: 1, duration: 0.45, ease: 'back.out(2.2)' }, land + 0.08);

      // ---- the scroll cue: fills the dark first frame, leaves as the lights come up
      var cue = api.q('.o-cue');
      tl.fromTo(cue, { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: 60, duration: 0.6, ease: 'power1.in' }, 0.15);

      // ---- lights come up on the paper room
      tl.fromTo('#s-open .o-dark', { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.8, ease: 'power1.inOut' }, 0.75);

      // ---- the cube rolls home under the title
      tl.to(cube, { x: 0, duration: 1.1, ease: 'power2.inOut' }, 1.5);
      tl.fromTo(cubeSvg, { rotation: 0 }, { rotation: -360, duration: 1.1, ease: 'power2.inOut' }, 1.5);

      // ---- the name is set, line by line
      tl.fromTo(api.q('.o-who'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 1.9);
      tl.fromTo(lines, { yPercent: 140 }, { yPercent: 0, duration: 0.85, ease: 'power4.out', stagger: 0.14 }, 2.0);

      // ---- plinth and board dropped in from above
      var cabAt = 3.2;
      tl.fromTo(unit, { y: -api.vh(120) }, { y: 0, duration: 0.8, ease: 'power3.in' }, cabAt);
      tl.to(unit, { scaleY: 0.96, scaleX: 1.02, duration: 0.07, ease: 'power2.out' }, cabAt + 0.8);
      tl.to(unit, { scaleY: 1, scaleX: 1, duration: 0.5, ease: 'back.out(2.4)' }, cabAt + 0.87);
      tl.fromTo(cabsh, { autoAlpha: 0, scaleX: 0.5 }, { autoAlpha: 1, scaleX: 1, duration: 0.6, ease: 'power2.in' }, cabAt + 0.2);

      // ---- subtitles
      var tA = api.text(sayA, 4.7);
      var tOutA = api.textOut(sayA, tA);
      var bAt = tOutA + 0.5;
      var tB = api.text(sayB, bAt);

      // beat: the glance labels are dealt onto the floor
      api.beat(bAt + 0.3, function () {
        return gsap.fromTo(tags, { autoAlpha: 0, y: -api.vh(30) }, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'back.out(1.7)', stagger: 0.14 });
      });

      // ---- the contents page: sayB clears, the name and the labels make way, a receipt is printed full height
      var toc = api.q('.o-toc'), rc = api.q('.o-rc'), rows = api.qa('.o-toc .o-row, .o-toc .o-rc-sum p, .o-toc .o-rc-foot');
      var title = api.q('.o-title'), tagUl = api.q('.o-tags');
      var tocAt = api.textOut(sayB, tB + 0.1) + 0.1;
      tl.to([title, tagUl], { autoAlpha: 0, y: -18, duration: 0.45, ease: 'power2.in' }, tocAt - 0.1);
      tl.fromTo(toc, { autoAlpha: 0, y: api.vh(70), rotation: 4 }, { autoAlpha: 1, y: 0, rotation: api.mobile ? -0.6 : -1.4, duration: 0.8, ease: 'power3.out' }, tocAt);
      tl.fromTo(rc, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power1.out' }, tocAt + 0.05);
      tl.fromTo(rows, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ease: 'none', stagger: 0.06 }, tocAt + 0.3);
      var tocDone = tocAt + 0.3 + 0.2 + 0.06 * (rows.length - 1);
      if (api.mobile) {               // on a phone the receipt covers the board: read it, then it is lifted away
        api.hold(tocDone, 4);
        tl.to(toc, { autoAlpha: 0, y: -api.vh(20), rotation: -4, duration: 0.5, ease: 'power2.in' }, tocDone + 0.6);
        tl.to([title, tagUl], { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out' }, tocDone + 1.0);
        tocDone += 1.4;
      }
      api.q('.o-toc').addEventListener('click', function (e) {
        var b = e.target.closest('.o-go'); if (b) Film.go(b.dataset.go);
      });

      // the invitation: a paper label set on the plinth
      var holdAt = tocDone + 0.1;
      tl.fromTo(plate, { autoAlpha: 0, y: -24, rotation: -3 }, { autoAlpha: 1, y: 0, rotation: -0.6, duration: 0.6, ease: 'back.out(1.7)' }, bAt + 0.4);

      api.label(holdAt, 'play');
      api.hold(holdAt, 9);
      // playable from the moment the board lands until the scene leaves
      api.live(cabAt + 1.4, holdAt + 5.5, function (on) { board.classList.toggle('is-live', on); });

      // ---- the toy: mounted while the scene is on, destroyed when it leaves
      var hero = null, token = 0;
      // fetch the 3D toy (and three.js) right away so the board is never blank or a still when it lands
      var heroMod = import(new URL('js/blast-hero.js', document.baseURI).href);
      heroMod.then(function () { return import('three'); }).catch(function () {});
      api.onEnter(function () {
        var my = ++token;
        heroMod.then(function (m) {
          if (my !== token) return;
          hero = m.mountBlastHero(board);
        }).catch(function () { board.dataset.state = 'fallback'; });
      });
      api.onLeave(function () {
        token++;
        if (hero) { try { hero.destroy(); } catch (e) { /* noop */ } hero = null; }
        board.classList.remove('is-live');
      });

      return holdAt + 5.5;
    }
  });
})();
