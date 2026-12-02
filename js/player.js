/* In-page game player. window.Player = { open(id), close() }.
   Any element with data-play="slotro|delivery-guy|futbolsim" opens it. */
(function () {
  'use strict';

  var GAMES = {
    'slotro':       { title: 'Slotro',       aw: 16,  ah: 9,   mb: 31, hint: 'Best in landscape. Turn your phone sideways.' },
    'delivery-guy': { title: 'Delivery Guy', aw: 960, ah: 600, mb: 75, hint: '' },
    'futbolsim':    { title: 'FutbolSim',    aw: 960, ah: 600, mb: 18, hint: '' }
  };

  var root = document.documentElement;
  var el = null, iframe = null, trigger = null;
  var heldVideos = [], inerted = [];

  function reduced() {
    return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function build(id, g) {
    var o = document.createElement('div');
    o.className = 'pl';
    o.setAttribute('role', 'dialog');
    o.setAttribute('aria-modal', 'true');
    o.setAttribute('aria-labelledby', 'pl-title');
    o.style.setProperty('--aw', g.aw);
    o.style.setProperty('--ah', g.ah);
    o.dataset.game = id;
    o.innerHTML =
      '<div class="pl-col">' +
        '<div class="pl-bar">' +
          '<div class="pl-id"><h2 class="pl-title" id="pl-title"></h2><p class="pl-meta"></p></div>' +
          '<div class="pl-actions">' +
            '<button type="button" class="pl-btn pl-fs">Fullscreen</button>' +
            '<button type="button" class="pl-btn pl-close">Close</button>' +
          '</div>' +
        '</div>' +
        '<div class="pl-frame"></div>' +
        '<p class="pl-hint"></p>' +
      '</div>';
    o.querySelector('.pl-title').textContent = g.title;
    o.querySelector('.pl-meta').textContent = 'Unity WebGL · about ' + g.mb + ' MB, loads on open';
    var hint = o.querySelector('.pl-hint');
    hint.textContent = g.hint;
    if (!g.hint) hint.hidden = true;
    if (!o.requestFullscreen && !o.webkitRequestFullscreen) o.querySelector('.pl-fs').hidden = true;
    return o;
  }

  function holdVideos() {
    heldVideos = [];
    var vs = document.querySelectorAll('video');
    for (var i = 0; i < vs.length; i++) {
      if (!vs[i].paused && !vs[i].ended) heldVideos.push(vs[i]);
      vs[i].pause();
    }
  }

  function resumeVideos() {
    var list = heldVideos; heldVideos = [];
    list.forEach(function (v) {
      if (!v.isConnected) return;
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    });
  }

  function inertPage() {
    inerted = [];
    var kids = document.body.children;
    for (var i = 0; i < kids.length; i++) {
      var k = kids[i];
      if (k === el || k.tagName === 'SCRIPT' || k.hasAttribute('inert')) continue;
      k.setAttribute('inert', '');
      inerted.push(k);
    }
  }

  function uninertPage() {
    inerted.forEach(function (k) { k.removeAttribute('inert'); });
    inerted = [];
  }

  function focusables() {
    var list = [].slice.call(el.querySelectorAll('button')).filter(function (b) { return !b.hidden; });
    if (iframe) list.push(iframe);
    return list;
  }

  function focusGame() {
    if (!iframe) return;
    iframe.focus();
    try { iframe.contentWindow.focus(); } catch (e) { /* cross-origin */ }
  }

  function fsElement() { return document.fullscreenElement || document.webkitFullscreenElement || null; }

  function exitFs() {
    var fn = document.exitFullscreen || document.webkitExitFullscreen;
    if (!fn) return;
    try { var p = fn.call(document); if (p && p.catch) p.catch(function () {}); } catch (e) { /* not fullscreen */ }
  }

  function toggleFullscreen() {
    var f = el && el.querySelector('.pl-frame');
    if (!f) return;
    if (fsElement()) { exitFs(); return; }
    var req = f.requestFullscreen || f.webkitRequestFullscreen;
    if (!req) return;
    var p = req.call(f);
    if (p && p.catch) p.catch(function () {});
  }

  function syncFsLabel() {
    var b = el && el.querySelector('.pl-fs');
    if (b) b.textContent = fsElement() ? 'Exit fullscreen' : 'Fullscreen';
  }

  function open(id) {
    var g = GAMES[id];
    if (!g || el) return;
    trigger = document.activeElement;
    el = build(id, g);
    document.body.appendChild(el);
    inertPage();
    holdVideos();
    root.classList.add('is-playing');

    iframe = document.createElement('iframe');
    iframe.className = 'pl-iframe';
    iframe.title = g.title;
    iframe.setAttribute('allow', 'fullscreen; autoplay; gamepad');
    iframe.setAttribute('allowfullscreen', '');
    iframe.addEventListener('load', focusGame);
    iframe.src = 'play/' + id + '/index.html';
    el.querySelector('.pl-frame').appendChild(iframe);

    if (reduced()) el.classList.add('is-open');
    else requestAnimationFrame(function () { requestAnimationFrame(function () { if (el) el.classList.add('is-open'); }); });

    window.dispatchEvent(new CustomEvent('film:modal', { detail: { open: true } }));
    focusGame();
  }

  function close() {
    if (!el) return;
    if (fsElement()) exitFs();
    iframe.src = 'about:blank';
    iframe.remove();
    el.remove();
    iframe = null; el = null;
    uninertPage();
    root.classList.remove('is-playing');
    window.dispatchEvent(new CustomEvent('film:modal', { detail: { open: false } }));
    resumeVideos();
    var t = trigger; trigger = null;
    if (t && t.isConnected && t.focus) {
      try { t.focus({ preventScroll: true }); } catch (e) { t.focus(); }
    }
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-play]');
    if (t) {
      e.preventDefault();
      open(t.getAttribute('data-play'));
      return;
    }
    if (!el) return;
    if (e.target.closest('.pl-close')) { close(); return; }
    if (e.target.closest('.pl-fs')) { toggleFullscreen(); return; }
    if (e.target === el || e.target.classList.contains('pl-col')) close();
  });

  document.addEventListener('keydown', function (e) {
    if (!el) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    var list = focusables();
    if (!list.length) return;
    var i = list.indexOf(document.activeElement);
    var n = e.shiftKey ? (i <= 0 ? list.length - 1 : i - 1) : (i === list.length - 1 ? 0 : i + 1);
    e.preventDefault();
    if (list[n] === iframe) focusGame(); else list[n].focus();
  }, true);

  /* key events inside the iframe never reach this document, so the game page forwards Escape */
  window.addEventListener('message', function (e) {
    if (e.origin !== location.origin || !e.data || e.data.player !== 'close') return;
    if (iframe && e.source === iframe.contentWindow) close();
  });

  /* keep wheel and touch scrolling from reaching the film while the sheet is up */
  ['wheel', 'touchmove'].forEach(function (n) {
    document.addEventListener(n, function (e) {
      if (el && el.contains(e.target)) e.stopPropagation();
    }, { passive: true });
  });

  document.addEventListener('fullscreenchange', syncFsLabel);
  document.addEventListener('webkitfullscreenchange', syncFsLabel);

  window.Player = { open: open, close: close };
})();
