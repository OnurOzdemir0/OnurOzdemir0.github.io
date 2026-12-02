/* 08 credits. End credits roll up the black stage and come to rest on the contact block:
   the email in display type with the yellow cube as its full stop. */
(function () {
  'use strict';

  function row(role, name, sub) {
    return '<div class="c-row"><div class="c-role meta">' + role + '</div><div class="c-name">' + name + (sub ? '<small>' + sub + '</small>' : '') + '</div></div>';
  }

  var HTML =
    '<div class="set"><div class="c-view"><div class="c-roll"><div class="c-col">' +

      '<div class="c-title"><span class="meta c-dim">End credits</span><p class="display">Onur Özdemir</p></div>' +

      '<div class="c-sec"><p class="c-h meta">Roles</p>' +
        row('Software Engineer', 'Encore', '05/2025 to 09/2026') +
        row('Unity Developer Intern', 'Limina Games', '10/2023 to 08/2024') +
        row('Unreal Engine Developer Intern', 'Tigloos', '08/2023 to 10/2023') +
      '</div>' +

      '<div class="c-sec"><p class="c-h meta">Games</p>' +
        row('Poker roguelike', 'Slotro') +
        row('Mobile arcade game', 'Delivery Guy') +
        row('Arcade football', 'FutbolSim') +
      '</div>' +

      '<div class="c-sec"><p class="c-h meta">Playable ads</p>' +
        row('Cube blast playable', 'Toon Blast') +
        row('3D merge playable', 'Kitchen Masters') +
        row('Luna playable', 'Block Jam 3D') +
      '</div>' +

      '<div class="c-sec"><p class="c-h meta">Made with</p>' +
        row('Engines', 'Unity, Unreal Engine') +
        row('Languages', 'C#, C++') +
        row('Playables', 'Luna Playworks') +
        row('3D models', 'Blender') +
      '</div>' +

      '<div class="c-sec"><p class="c-h meta">Education</p>' +
        row('B.Sc. in Computer Science', 'Özyeğin University') +
      '</div>' +


      '<div class="c-end">' +
        '<span class="meta">Contact</span>' +
        '<div class="c-mailwrap"><a class="display c-mail" href="mailto:onur.ozdemir@ozu.edu.tr" data-capture>onur.ozdemir<wbr><span class="c-at">@ozu.edu.tr</span><svg class="cube" aria-hidden="true"><use href="#cube"/></svg></a></div>' +
        '<ul class="c-links meta">' +
          '<li><a class="btn-film alt" data-capture href="https://github.com/OnurOzdemir0" target="_blank" rel="noopener">GitHub</a></li>' +
          '<li><a class="btn-film alt" data-capture href="https://www.linkedin.com/in/onurozdemir0/" target="_blank" rel="noopener">LinkedIn</a></li>' +
          '<li><a class="btn-film alt" data-capture href="https://onurozdemir.itch.io/" target="_blank" rel="noopener">itch.io</a></li>' +
          '<li><a class="btn-film alt" data-capture href="https://www.artstation.com/onurozfe" target="_blank" rel="noopener">ArtStation</a></li>' +
        '</ul>' +
        '<div class="c-again"><button type="button" class="btn-film" data-capture>Watch again</button></div>' +
        '<p class="c-foot meta">Onur Özdemir, Istanbul</p>' +
      '</div>' +

    '</div></div></div></div>';

  Film.scene({
    id: 'credits', crumb: 'Contact', no: '06', color: '#16130F', thumb: 'media/slotro-poster.jpg', enter: 'flood',
    html: HTML,
    build: function (api) {
      var tl = api.tl;
      var roll = api.q('.c-roll'), end = api.q('.c-end'), cube = api.q('.c-mail .cube');
      var again = api.q('.c-again .btn-film');
      if (again && !again._wired) { again._wired = true; again.addEventListener('click', function () { Film.go('open'); }); }

      var H = api.vh(100);
      var endMid = end.offsetTop + end.offsetHeight / 2;
      var yEnd = H * 0.5 - endMid;
      var tailDist = Math.min(220, Math.abs(yEnd) * 0.2);
      var yMid = yEnd + tailDist;
      var dist = H - yMid;
      var D1 = Math.max(12, Math.min(26, dist / 150));
      var v = dist / D1;
      var tailDur = 2 * tailDist / v;

      var t0 = 0.6;
      gsap.set(cube, { autoAlpha: 0 });
      tl.fromTo(roll, { y: H }, { y: yMid, duration: D1, ease: 'none' }, t0);
      tl.to(roll, { y: yEnd, duration: tailDur, ease: 'power2.out' }, t0 + D1);

      var tRest = t0 + D1 + tailDur;
      for (var s = 4; s < D1; s += 4) api.stop(t0 + s);

      // beat: the cube lands as the full stop
      api.beat(tRest - 0.6, function () {
        var b = gsap.timeline();
        b.fromTo(cube, { autoAlpha: 1, y: -api.vh(55), scaleY: 1, scaleX: 1, transformOrigin: '50% 100%' }, { y: 0, duration: 0.5, ease: 'power2.in' });
        b.to(cube, { scaleY: 0.7, scaleX: 1.2, duration: 0.08, ease: 'power2.out' });
        b.to(cube, { scaleY: 1, scaleX: 1, duration: 0.5, ease: 'back.out(2.5)' });
        return b;
      });

      // the button only exists from the rest frame on
      var againBox = api.q('.c-again');
      tl.fromTo(againBox, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' }, tRest - 0.4);

      var holdAt = tRest + 0.8;
      api.label(holdAt, 'contact');
      api.hold(holdAt, 8);
      return holdAt + 4;
    }
  });
})();
