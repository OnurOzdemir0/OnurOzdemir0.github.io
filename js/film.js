/* film.js — STUB conductor. Implements the CONTRACT.md surface with plain native scroll.
   The engine agent replaces this file with the full engine (flick, holds, HUD, index, Watch, transitions).
   Scene code written against this stub must keep working unchanged. */
(function () {
  'use strict';
  var html = document.documentElement;
  var Q = new URLSearchParams(location.search);
  var defs = [];
  var listeners = {};
  var Film = window.Film = {
    scene: function (d) { defs.push(d); },
    go: function (name) { if (!M) return; var t = M.labels[name]; if (t == null) return; scrollToTime(t); },
    progress: function () { return M ? M.progress() : 0; },
    watch: function () {},
    on: function (evt, fn) { (listeners[evt] = listeners[evt] || []).push(fn); },
    _debug: {}
  };
  function emit(evt, v) { (listeners[evt] || []).forEach(function (f) { f(v); }); }

  var M = null, scenes = [], beats = [], lives = [], stops = [], holds = [];
  var TRANS = 1.2;                 // stub transition length (timeline seconds)
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mobile = matchMedia('(pointer: coarse)').matches || innerWidth < 760;

  function words(el) { return (el.textContent || '').trim().split(/\s+/).filter(Boolean).length; }

  function makeApi(sc) {
    var el = sc.el, tl = sc.tl;
    var api = {
      el: el, tl: tl, reduced: reduced, mobile: mobile,
      q: function (s) { return el.querySelector(s); },
      qa: function (s) { return Array.prototype.slice.call(el.querySelectorAll(s)); },
      vw: function (n) { return innerWidth * n / 100; },
      vh: function (n) { return innerHeight * n / 100; },
      text: function (node, at) {
        var phs = node.querySelectorAll('.ph'); phs = phs.length ? Array.prototype.slice.call(phs) : [node];
        tl.set(node, { autoAlpha: 1 }, Math.max(0, at - 0.001));
        var t = at;
        phs.forEach(function (p) {
          var w = Math.max(1, words(p));
          var d = 0.45 + 0.03 * w;
          tl.fromTo(p, { autoAlpha: 0, y: '0.35em', filter: 'blur(6px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: d, ease: 'power3.out', immediateRender: true }, t);
          t += d;
          stops.push(sc.start + t);
          t += 0.35 + 0.09 * w;       // reading time
        });
        return t;
      },
      textOut: function (node, at) {
        tl.to(node, { autoAlpha: 0, y: '-0.4em', duration: 0.4, ease: 'power2.in' }, at);
        tl.set(node, { y: 0 }, at + 0.41);
        return at + 0.4;
      },
      stop: function (at) { stops.push(sc.start + at); },
      hold: function (at, dur) { holds.push({ at: sc.start + at, dur: dur }); stops.push(sc.start + at); },
      beat: function (at, make) { beats.push({ at: sc.start + at, make: make, inst: null, done: false }); },
      label: function (at, name) { sc.labels.push({ at: at, name: name }); },
      onEnter: function (fn) { sc.enter.push(fn); },
      onLeave: function (fn) { sc.leave.push(fn); },
      live: function (from, to, fn) { lives.push({ from: sc.start + from, to: sc.start + to, fn: fn, on: false }); }
    };
    return api;
  }

  function build() {
    var sections = Array.prototype.slice.call(document.querySelectorAll('#stage > section.L'));
    var byId = {}; defs.forEach(function (d) { byId[d.id] = d; });
    M = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
    var cursor = 0;
    sections.forEach(function (el, i) {
      var d = byId[el.dataset.id];
      if (!d) return;
      if (d.html != null) el.innerHTML = d.html;
      var sc = { def: d, id: d.id, el: el, tl: gsap.timeline(), start: 0, end: 0, labels: [], enter: [], leave: [], active: false };
      var tIn = scenes.length ? TRANS : 0;
      sc.start = cursor + tIn;
      var dur = 10;
      try { dur = Number(d.build(makeApi(sc))) || 10; }
      catch (e) { console.error('[film] scene ' + d.id + ' failed to build', e); }
      sc.tl.set({}, {}, dur);                              // pad to the declared length
      M.add(sc.tl, sc.start);
      // visibility + stub transition: crossfade through the chapter colour
      if (scenes.length) {
        var prev = scenes[scenes.length - 1];
        M.set(el, { autoAlpha: 1 }, cursor + tIn * 0.5);
        M.set(prev.el, { autoAlpha: 0 }, cursor + tIn * 0.5);
        M.fromTo('#fx', { backgroundColor: d.color || '#16130F', autoAlpha: 0 }, { autoAlpha: 1, duration: tIn * 0.5, immediateRender: false }, cursor);
        M.to('#fx', { autoAlpha: 0, duration: tIn * 0.5 }, cursor + tIn * 0.5);
      } else {
        gsap.set(el, { autoAlpha: 1 });
      }
      M.addLabel(d.id, sc.start);
      sc.labels.forEach(function (l) { M.addLabel(l.name, sc.start + l.at); });
      sc.end = sc.start + dur;
      sc.spanStart = cursor; // includes the transition in
      cursor = sc.end;
      scenes.push(sc);
    });
    gsap.set('#fx', { autoAlpha: 0 });
    M.set({}, {}, cursor + 0.5);
    Film._debug = { M: M, scenes: scenes, beats: beats, stops: stops, holds: holds };
  }

  var lastT = 0;
  function update() {
    var t = M.time(), fwd = t >= lastT;
    beats.forEach(function (b) {
      if (fwd && !b.done && lastT <= b.at && t >= b.at) {
        b.done = true; if (!b.inst) b.inst = b.make(); b.inst.timeScale(1).play(0);
      } else if (!fwd && b.done && t < b.at) {
        b.done = false; if (b.inst) b.inst.timeScale(2.9).reverse();
      }
    });
    scenes.forEach(function (s, i) {
      var nextStart = scenes[i + 1] ? scenes[i + 1].spanStart : Infinity;
      var on = t >= s.spanStart && t < nextStart;
      if (on !== s.active) {
        s.active = on; s.el.classList.toggle('is-active', on);
        (on ? s.enter : s.leave).forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
        if (on) emit('scene', s.id);
      }
    });
    lives.forEach(function (l) {
      var on = t >= l.from && t <= l.to;
      if (on !== l.on) { l.on = on; l.fn(on); }
    });
    lastT = t;
  }

  var st = null, total = 0, k = 0.11;
  function scrollToTime(t) { var y = (t / total) * (document.documentElement.scrollHeight - innerHeight); window.scrollTo(0, y); }

  function start() {
    if (html.classList.contains('is-read')) return;
    if (!window.gsap) { html.className = 'js is-read'; return; }
    build();
    total = M.duration();
    M.eventCallback('onUpdate', update);

    var sceneId = Q.get('scene'), tq = Q.get('t');
    if (sceneId && tq != null) {
      // Frozen screenshot mode: seek and stop.
      var sc = scenes.filter(function (s) { return s.id === sceneId; })[0];
      var target = sc ? sc.start + parseFloat(tq) : 0;
      M.seek(target, false);
      lastT = target;
      beats.forEach(function (b) { if (b.at <= target) { b.done = true; b.inst = b.inst || b.make(); b.inst.progress(1).pause(); } });
      scenes.forEach(function (s) { if (s.active) { s.el.classList.add('is-active'); } });
      update();
      html.classList.add('is-frozen');
      window.__filmReady = true;
      return;
    }

    document.getElementById('scroll').style.height = (innerHeight * (1 + total * k)) + 'px';
    var proxy = { t: 0 };
    st = ScrollTrigger.create({
      trigger: '#scroll', start: 'top top', end: 'bottom bottom', scrub: 0.7,
      animation: gsap.to(proxy, { t: 1, ease: 'none', paused: true, onUpdate: function () { M.progress(proxy.t); } })
    });
    update();
    if (sceneId) requestAnimationFrame(function () { Film.go(sceneId); });
    window.__filmReady = true;
  }

  function ready() {
    if (!window.gsap) { html.className = 'js is-read'; return; }
    gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
