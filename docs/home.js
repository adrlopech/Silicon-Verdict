/* The scroll-driven parts of the home page. No dependencies, nothing from a third party, nothing stored.
   One loop reads the scroll position, eases it and moves: the stage (the PC flies apart, then a Short plays frame by frame inside the phone),
   the numbers band, the rail of Shorts, the seven steps, the deck of formats and the ring of looks. With reduced motion only the filters run. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  // format filters
  var chips = $$('.chips button[data-f]'), items = $$('.bento li[data-cat]');
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var f = c.getAttribute('data-f');
      chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
      items.forEach(function (li) { li.hidden = !(f === 'all' || li.getAttribute('data-cat') === f); });
      remeasure();
    });
  });

  var root = document.documentElement;
  if (!root.classList.contains('fx')) return;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var ease = function (t) { return t * t * (3 - 2 * t); };
  var wide = matchMedia('(min-width: 821px)');
  var vh = innerHeight, vw = innerWidth, boxes = {};

  /* 1 the stage */
  var stage = $('.stage'), copy = $('.hero-copy'), phone = $('.phone'), rays = $('.rays'), anat = $('.anat'), hint = $('.hint'), sbar = $('.scrubbar'), sfill = $('.scrubbar i');
  var beats = $$('.beat'), obs = $$('.ob'), ctx = $('canvas', phone).getContext('2d');
  var FLY = { 'ob-gpu': [-60, 10, -50], 'ob-tower': [60, 20, 40], 'ob-cpu': [40, 60, 160], 'ob-ram': [-30, 60, -120], 'ob-fan': [-40, -40, -220], 'ob-ssd': [40, -50, 140] };
  var fly = obs.map(function (o) { return FLY[o.classList[1]]; });
  var N = 120, PER = 20, frames = new Array(N), drawn = -1, INTRO = .15, OUT = .97;
  function nearest(i) { for (var d = 0; d < N; d++) { if (frames[i - d]) return i - d; if (frames[i + d]) return i + d; } return -1; }
  function draw(i) {
    var k = nearest(i); if (k < 0 || k === drawn) return;
    ctx.drawImage(frames[k], 0, 0, 432, 768); drawn = k; phone.classList.add('live');
  }
  function load() { // one frame of every beat first, then the gaps, so a fast scroll always has something to show
    var saver = navigator.connection && navigator.connection.saveData, order = [], seen = {};
    [20, 10, 5, 2, 1].forEach(function (step) { if (saver && step < 10) return; for (var i = 0; i < N; i += step) if (!seen[i]) { seen[i] = 1; order.push(i); } });
    var at = 0;
    function next() {
      if (at >= order.length) return;
      var i = order[at++], im = new Image();
      im.src = 'assets/scrub/' + ('00' + i).slice(-3) + '.webp';
      im.decode().then(function () { frames[i] = im; if (Math.abs(i - want) < 3) { drawn = -1; draw(want); } }, function () {}).then(next);
    }
    for (var n = 0; n < 6; n++) next();
  }
  var want = 0, beatOn = -1;
  function paintStage(p, mx, my) {
    var a = ease(clamp(p / INTRO, 0, 1)), b = clamp((p - INTRO) / (OUT - INTRO), 0, 1), small = !wide.matches;
    rays.style.transform = 'rotate(' + (p * 150) + 'deg)';
    copy.style.transform = 'translate3d(0,' + (-a * 70) + 'vh,0)'; copy.style.opacity = 1 - clamp(a * 1.6 - .4, 0, 1); copy.style.visibility = a > .95 ? 'hidden' : '';
    var from = small ? .07 : .24, rest = small ? -.40 * vh : -phone.offsetHeight / 2, y = from * vh * (1 - a) + rest * a;
    phone.style.transform = 'translate(-50%,' + y + 'px) rotate(' + ((1 - a) * -5) + 'deg)';
    obs.forEach(function (o, i) {
      var f = fly[i], q = a * 1.25, par = (i % 3 + 1) * 7 * (1 - a);
      o.style.transform = 'translate(-50%,-50%) translate3d(' + (f[0] * q * vw / 100 + mx * par) + 'px,' + (f[1] * q * vh / 100 + my * par) + 'px,0) rotate(calc(var(--r) + ' + (f[2] * q) + 'deg))';
      o.style.visibility = a >= .99 ? 'hidden' : '';
    });
    anat.classList.toggle('on', a > .8); sbar.classList.toggle('on', a > .8); hint.classList.toggle('off', p > .012);
    sfill.style.transform = 'scaleX(' + b + ')';
    var pos = b * 6, n = Math.min(5, Math.floor(pos)), local = clamp((pos - n) / .86, 0, 1);
    if (n !== beatOn) { beatOn = n; beats.forEach(function (el, i) { el.classList.toggle('on', i === n); }); }
    want = n * PER + Math.round(local * (PER - 1)); draw(want);
  }

  /* 2 band */
  var band = $('.band'), bandIn = $('.band-in');

  /* 3 rail */
  var rail = $('.rail'), track = $('.rail-track'), railX = 0;
  track.addEventListener('focusin', function (e) { // tabbing to a card brings it on screen through the scroll
    if (!wide.matches) return;
    var card = e.target.closest('.latest, .vw-card, .rail-end'); if (!card || !e.target.matches(':focus-visible')) return;
    var x = card.getBoundingClientRect().left - track.getBoundingClientRect().left;
    scrollTo({ top: boxes.rail.top + clamp(x - vw * .2, 0, railX), behavior: 'instant' });
  });

  /* 5 pipeline: the drawings move to the sticky side */
  var side = $('.pipe-stage'), stps = $$('.stp'), ills = stps.map(function (s) { var c = $('.ill', s).cloneNode(true); if ($('[id]', c)) c.innerHTML = c.innerHTML.replace(/pg-(yt|tt)/g, 'st-$1'); if (s.classList.contains('is-gate')) c.classList.add('gate'); side.appendChild(c); return c; }), stepOn = -1;

  /* 6 deck */
  var deck = $('.deck'), cards = $$('.fmt', deck);

  /* 7 ring; palettes from remotion_studio/src/motion/looks.ts (accent, second accent, background) */
  var P = { obsidian: ['#00F0FF', '#007AFF', '#05070C'], ocean: ['#4DC3FF', '#0A4DFF', '#030B1F'], indigo: ['#8FA8FF', '#3B3FF0', '#060921'], cobalt: ['#9BE8FF', '#4C8DFF', '#061552'], glass: ['#7CC8FF', '#4A6BFF', '#040A1C'], paper: ['#0A5CFF', '#00B3FF', '#EAF2FF'], ice: ['#E4F1FF', '#7FA6D6', '#050B16'], blueprint: ['#A6DCFF', '#2F6BFF', '#0A2A66'], neon: ['#5CF2FF', '#1E6BFF', '#04060F'], midnight: ['#9CC4FF', '#2B5BFF', '#030617'], steel: ['#6FB7FF', '#3A5F8F', '#07101C'], electric: ['#2DA8FF', '#0B3BFF', '#02061E'], frost: ['#BFE3FF', '#5C8DE8', '#0A1426'], deepsea: ['#35D0FF', '#0A5AA8', '#021426'] };
  var looks = $('.looks'), ring = $('.ring'), lks = $$('.lk'), go = $$('.looks-ctl button'), ctl = $('.looks-ctl'), lookOn = -1, R = 0;
  go.forEach(function (b, i) { b.addEventListener('click', function () { scrollTo({ top: boxes.looks.top + (boxes.looks.h - vh) * (i / 13 * .94 + .03), behavior: 'smooth' }); }); });
  function paintLooks(p) {
    var t = clamp((p - .03) / .94, 0, 1) * 13, n = Math.round(t);
    ring.style.transform = 'translateZ(' + (-R) + 'px) rotateY(' + (-t * 360 / 14) + 'deg)';
    if (n === lookOn) return; lookOn = n;
    var id = lks[n].getAttribute('data-look-id'), c = P[id];
    looks.style.setProperty('--lk-ac', c[0]); looks.style.setProperty('--lk-ac2', c[1]); looks.style.setProperty('--lk-bg', c[2]); looks.classList.toggle('light', id === 'paper');
    lks.forEach(function (l, i) { l.classList.toggle('on', i === n); });
    go.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === n)); });
    if (ctl.scrollWidth > ctl.clientWidth) ctl.scrollLeft = go[n].offsetLeft - ctl.clientWidth / 2 + go[n].clientWidth / 2;
  }

  function measure() {
    vh = innerHeight; vw = innerWidth;
    if (wide.matches) { railX = Math.max(0, track.scrollWidth + 2 * parseFloat(getComputedStyle($('.rail-view')).paddingLeft) - root.clientWidth); rail.style.setProperty('--rail-h', (vh + railX) + 'px'); }
    else { railX = 0; track.style.transform = ''; }
    var w = lks[0].offsetWidth; R = w / 2 / Math.tan(Math.PI / 14) * 1.12;
    lks.forEach(function (l, i) { l.style.transform = 'rotateY(' + (i * 360 / 14) + 'deg) translateZ(' + R + 'px)'; });
    [['stage', stage], ['band', band], ['rail', rail], ['deck', deck], ['looks', looks]].forEach(function (x) { var r = x[1].getBoundingClientRect(); boxes[x[0]] = { top: r.top + scrollY, h: r.height }; });
    dirty = true;
  }
  function remeasure() { if (root.classList.contains('fx') && boxes) requestAnimationFrame(measure); }

  var y = scrollY, mx = 0, my = 0, tx = 0, ty = 0, dirty = true;
  addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { tx = e.clientX / vw - .5; ty = e.clientY / vh - .5; } }, { passive: true });
  var near = function (b) { return y + vh > b.top - 200 && y < b.top + b.h + 200; };
  var prog = function (b) { return clamp((y - b.top) / Math.max(1, b.h - vh), 0, 1); };
  function frame() {
    requestAnimationFrame(frame);
    var target = scrollY, d = target - y;
    y = Math.abs(d) < .4 || Math.abs(d) > vh * 2.5 ? target : y + d * .2; // a short glide; long jumps (menu links) land at once
    mx += (tx - mx) * .08; my += (ty - my) * .08;
    if (!dirty && d === 0 && Math.abs(tx - mx) + Math.abs(ty - my) < .002) return;
    dirty = false;
    if (near(boxes.stage)) paintStage(prog(boxes.stage), mx, my);
    if (near(boxes.band)) bandIn.style.transform = 'translate3d(' + (-Math.max(0, y + vh - boxes.band.top) * .32) + 'px,0,0)';
    if (wide.matches && near(boxes.rail)) track.style.transform = 'translate3d(' + (-clamp(y - boxes.rail.top, 0, railX)) + 'px,0,0)';
    var n = 0; stps.forEach(function (s, i) { var r = s.getBoundingClientRect(); if (r.top + r.height / 2 < vh * .82) n = i; });
    if (n !== stepOn) { stepOn = n; stps.forEach(function (s, i) { s.classList.toggle('on', i === n); ills[i].classList.toggle('on', i === n); ills[i].classList.toggle('past', i < n); }); }
    if (near(boxes.deck)) {
      var q = 1 - ease(clamp((y + vh * .95 - boxes.deck.top) / (vh * .7), 0, 1)), per = vw > 1100 ? 6 : vw > 560 ? 3 : 2, step = cards[0].offsetWidth * 1.1;
      cards.forEach(function (c, i) { var o = i % per - (per - 1) / 2; c.style.transform = q > .001 ? 'translate3d(' + (-o * step * q) + 'px,' + (Math.abs(o) * 14 * q + 60 * q) + 'px,0) rotate(' + (o * 7 * q) + 'deg)' : ''; });
    }
    if (near(boxes.looks)) paintLooks(prog(boxes.looks));
  }
  addEventListener('resize', measure); addEventListener('load', function () { measure(); load(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  measure(); frame();
})();
