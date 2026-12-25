/* The scroll-driven parts of the home page and of the pages that hold one part each (pipeline, formats, looks): what a page does not have is skipped. No dependencies, nothing from a third party, nothing stored.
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
  var stage = $('.stage'), copy = $('.hero-copy'), phone = $('.phone'), rays = $('.rays'), anat = $('.anat'), hint = $('.hint'), sbar = $('.scrubbar'), sfill = $('.scrubbar i'), duo = $$('.duo span'), moods = $$('.mood');
  var beats = $$('.beat'), obs = $$('.ob'), ctx = stage && $('canvas', phone).getContext('2d', { alpha: false });
  var FLY = { 'ob-gpu': [-60, 10, -50], 'ob-tower': [60, 20, 40], 'ob-cpu': [40, 60, 160], 'ob-ram': [-30, 60, -120], 'ob-fan': [-40, -40, -220], 'ob-ssd': [40, -50, 140], 'ob-far1': [-24, -36, 80], 'ob-far2': [26, -40, -90], 'ob-far3': [22, 30, 120] };
  var fly = obs.map(function (o) { return FLY[o.classList[1]]; });
  var N = 120, PER = 20, INTRO = .18, OUT = .97, drawn = -1, dir = 1;
  /* the Short: one pack of 20 stills per beat (scripts/pack_scrub.py), fetched when the scroll gets near it. Only the stills around the current one are kept
     decoded, as bitmaps decoded off the main thread, so memory stays flat (about 40 MB instead of 160) and drawing never waits for a decode. */
  var blobs = new Array(N), bits = new Array(N), busy = {}, packs = {}, ready = false, saver = !!(navigator.connection && navigator.connection.saveData);
  function pack(b) {
    if (b < 0 || b > 5 || packs[b] || !self.createImageBitmap) return; packs[b] = 1;
    if (saver) { fetch('assets/scrub/' + ('00' + (b * PER + 15)).slice(-3) + '.webp').then(function (r) { return r.blob(); }).then(function (x) { blobs[b * PER + 15] = x; decode(); }, function () { packs[b] = 0; }); return; }
    fetch('assets/scrub/' + b + '.bin').then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (buf) {
      var len = new DataView(buf), at = PER * 4;
      for (var i = 0; i < PER; i++) { var l = len.getUint32(i * 4, true); blobs[b * PER + i] = new Blob([new Uint8Array(buf, at, l)], { type: 'image/webp' }); at += l; }
      decode();
    }).catch(function () { packs[b] = 0; });
  }
  function decode() {
    var lo = want - (dir > 0 ? 6 : 16), hi = want + (dir > 0 ? 16 : 6);
    if (saver) { lo = want - PER; hi = want + PER; }
    for (var i = 0; i < N; i++) {
      if (bits[i] && (i < lo - 8 || i > hi + 8)) { bits[i].close(); bits[i] = null; }
      else if (i >= lo && i <= hi && blobs[i] && !bits[i] && !busy[i]) (function (i) {
        busy[i] = 1;
        createImageBitmap(blobs[i]).then(function (bm) { busy[i] = 0; bits[i] = bm; if (Math.abs(i - want) <= Math.abs(drawn - want) || drawn < 0) draw(want); }, function () { busy[i] = 0; });
      })(i);
    }
  }
  function draw(i) {
    var k = -1; for (var d = 0; d < N && k < 0; d++) { if (bits[i - d]) k = i - d; else if (bits[i + d]) k = i + d; }
    if (k < 0 || k === drawn) return;
    ctx.drawImage(bits[k], 0, 0, 432, 768); if (drawn < 0) phone.classList.add('live'); drawn = k;
  }
  var want = 0, beatOn = -1;
  function paintStage(p, mx, my) {
    var a = ease(clamp(p / INTRO, 0, 1)), b = clamp((p - INTRO) / (OUT - INTRO), 0, 1), small = !wide.matches;
    rays.style.transform = 'rotate(' + (p * 150) + 'deg)';
    copy.style.transform = 'translate3d(0,' + (-a * 70) + 'vh,0)'; copy.style.opacity = 1 - clamp(a * 1.6 - .4, 0, 1); copy.style.visibility = a > .95 ? 'hidden' : '';
    var from = small ? .07 : .24, rest = small ? -.40 * vh : -phone.offsetHeight / 2, y = from * vh * (1 - a) + rest * a;
    phone.style.transform = 'translate(-50%,' + y + 'px) rotate(' + ((1 - a) * -5) + 'deg)';
    obs.forEach(function (o, i) {
      var f = fly[i], q = Math.pow(a, 1.7) * 1.35, par = (i > 5 ? 3 : (i % 3 + 1) * 8) * (1 - a);
      o.style.transform = 'translate(-50%,-50%) translate3d(' + (f[0] * q * vw / 100 + mx * par) + 'px,' + (f[1] * q * vh / 100 + my * par) + 'px,0) rotate(calc(var(--r) + ' + (f[2] * q) + 'deg))';
      o.style.visibility = a >= .99 ? 'hidden' : '';
    });
    var on = a > .985, w = ease(clamp((a - .3) / .4, 0, 1));
    duo.forEach(function (el, i) { el.style.transform = 'translate3d(' + ((i ? 1 : -1) * (1 - w) * 70) + 'vw,0,0) rotate(-3deg)'; el.style.opacity = w > 0 && !on ? 1 : 0; });
    anat.classList.toggle('on', on); sbar.classList.toggle('on', on); hint.classList.toggle('off', p > .012);
    sfill.style.transform = 'scaleX(' + b + ')';
    var pos = b * 6, n = Math.min(5, Math.floor(pos)), local = clamp((pos - n) / .86, 0, 1);
    if (n !== beatOn) { beatOn = n; beats.forEach(function (el, i) { el.classList.toggle('on', i === n); }); }
    moods[0].classList.toggle('on', on && n === 2); moods[1].classList.toggle('on', on && n === 5);
    var next = n * PER + Math.round(local * (PER - 1));
    if (next !== want) { dir = next > want ? 1 : -1; want = next; if (ready) decode(); draw(want); }
    if (ready) { pack(n); if (p > .004) pack(n + 1); if (b > 0) pack(n + 2); }
  }

  /* 2 band */
  var band = $('.band'), bandIn = $('.band-in');

  /* 3 rail */
  var rail = $('.rail'), track = $('.rail-track'), railX = 0;
  if (track) track.addEventListener('focusin', function (e) { // tabbing to a card brings it on screen through the scroll
    if (!wide.matches) return;
    var card = e.target.closest('.latest, .vw-card, .rail-end'); if (!card || !e.target.matches(':focus-visible')) return;
    var x = card.getBoundingClientRect().left - track.getBoundingClientRect().left;
    scrollTo({ top: boxes.rail.top + clamp(x - vw * .2, 0, railX), behavior: 'instant' });
  });

  /* 5 pipeline: the drawings move to the sticky side */
  var side = $('.pipe-stage'), stps = $$('.stp'), ills = stps.map(function (s) { var c = $('.ill', s).cloneNode(true); if ($('[id]', c)) c.innerHTML = c.innerHTML.replace(/pg-(yt|tt)/g, 'st-$1'); if (s.classList.contains('is-gate')) c.classList.add('gate'); side.appendChild(c); return c; }), stepOn = -1, steps = $('.steps'), wire = $('.wire i'), mids = [];

  /* 9 vote */
  var vote = $('.vote'), ab = $$('.vote-ab b');

  /* 6 deck */
  var deck = $('.deck'), cards = $$('.fmt', deck);

  /* 7 ring; palettes from remotion_studio/src/motion/looks.ts (accent, second accent, background) */
  var P = { obsidian: ['#00F0FF', '#007AFF', '#05070C'], ocean: ['#4DC3FF', '#0A4DFF', '#030B1F'], indigo: ['#8FA8FF', '#3B3FF0', '#060921'], cobalt: ['#9BE8FF', '#4C8DFF', '#061552'], glass: ['#7CC8FF', '#4A6BFF', '#040A1C'], paper: ['#0A5CFF', '#00B3FF', '#EAF2FF'], ice: ['#E4F1FF', '#7FA6D6', '#050B16'], blueprint: ['#A6DCFF', '#2F6BFF', '#0A2A66'], neon: ['#5CF2FF', '#1E6BFF', '#04060F'], midnight: ['#9CC4FF', '#2B5BFF', '#030617'], steel: ['#6FB7FF', '#3A5F8F', '#07101C'], electric: ['#2DA8FF', '#0B3BFF', '#02061E'], frost: ['#BFE3FF', '#5C8DE8', '#0A1426'], deepsea: ['#35D0FF', '#0A5AA8', '#021426'], studio: ['#1F5BFF', '#FFD43B', '#F5F5F2'] };
  var looks = $('.looks'), ring = $('.ring'), lks = $$('.lk'), go = $$('.looks-ctl button'), ctl = $('.looks-ctl'), lookOn = -1, R = 0;
  go.forEach(function (b, i) { b.addEventListener('click', function () { scrollTo({ top: boxes.looks.top + (boxes.looks.h - vh) * (i / (lks.length - 1) * .94 + .03), behavior: 'smooth' }); }); });
  if (looks && 'IntersectionObserver' in window) { // the frames are fetched and decoded a little before the ring turns up, so its first turn does not stutter
    var early = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; early.disconnect();
      var js = document.createElement('script'); js.src = 'worlds.js?v=4f85badc'; js.onload = function () { looks.classList.add('living'); wakeWorld(); }; document.head.appendChild(js);
      lks.reduce(function (q, l) { return q.then(function () { var im = $('img', l); im.loading = 'eager'; return im.decode().catch(function () {}); }); }, Promise.resolve());
    }, { rootMargin: '200% 0px' });
    early.observe(looks);
  }
  /* the living world behind the ring: worlds.js paints any instant of it; here it gets a clock, the pointer and the clicks. It runs only while the section is on screen */
  var world = $('.world'), pen = world && world.getContext('2d', { alpha: false }), say = $('.looks-say p'), pause = $('.looks-pause'), W = { on: false, live: false, id: '', old: '', since: 9, t: 6, hit: 99, n: 0, last: 0, q: 1, slow: 0 };
  var touch = matchMedia('(hover: none)').matches;
  function fgOf(i) { // the type and the object of a look without its background, fetched only for the looks about to reach the front
    var l = lks[(i + lks.length) % lks.length]; if (l.querySelector('.fg')) return;
    var im = new Image(); im.className = 'fg'; im.alt = ''; im.width = 450; im.height = 800; im.decoding = 'async'; im.onload = function () { l.classList.add('ready'); };
    im.src = 'assets/looks/' + l.getAttribute('data-look-id') + '-fg.webp'; l.insertBefore(im, l.querySelector('span'));
  }
  function sizeWorld() { var d = Math.min(devicePixelRatio || 1, 1.5) * W.q, w = world.clientWidth, h = world.clientHeight, k = Math.min(1, 1500 / Math.max(w * d, 1)); world.width = Math.round(w * d * k); world.height = Math.round(h * d * k); }
  function paintWorld() {
    var w = world.width, h = world.height, s = { t: W.t, hit: W.hit, n: W.n, hx: W.hx, hy: W.hy, px: W.px, py: W.py, quiet: .3 };
    if (W.since < .75 && W.old) { // the new world opens from the card
      SVWorlds.drawWorld(pen, W.old, w, h, s);
      var e = W.since / .75, cy = h * (W.mid || .5); e = 1 - Math.pow(1 - e, 3);
      pen.save(); pen.beginPath(); pen.arc(w / 2, cy, e * Math.hypot(w, h) * .62, 0, 7); pen.clip(); SVWorlds.drawWorld(pen, W.id, w, h, s); pen.restore();
    } else SVWorlds.drawWorld(pen, W.id, w, h, s);
  }
  function runWorld(now) {
    if (!W.on || !window.SVWorlds) { W.live = false; return; }
    requestAnimationFrame(runWorld);
    var calm = touch && W.since > .8 && W.hit > 1; if (calm && now - W.last < 30) return; // a phone paints the world 30 times a second: the ring keeps its 60
    var dt = Math.min(.05, (now - W.last) / 1000 || .016); W.slow = W.slow * .95 + (now - W.last > (calm ? 48 : 26) ? .05 : 0); W.last = now;
    if (W.slow > .6 && W.q > .5) { W.q *= .75; W.slow = 0; sizeWorld(); } // a slow machine gets fewer pixels, not fewer frames
    var still = pause.getAttribute('aria-pressed') === 'true';
    if (!still) W.t += dt;
    if (still && !W.dirty && W.since > .8 && W.hit > 2) return;
    W.dirty = false; W.since += dt; W.hit += dt;
    if (W.tx != null) { W.px += (W.tx - W.px) * .14; W.py += (W.ty - W.py) * .14; }
    paintWorld();
  }
  function wakeWorld() { if (W.on && !W.live && window.SVWorlds) { W.live = true; W.last = performance.now(); sizeWorld(); requestAnimationFrame(runWorld); } }
  function toWorld(e) { var r = world.getBoundingClientRect(), u = 1920 / r.height; return [(e.clientX - r.left) * u, (e.clientY - r.top) * u]; }
  var pin = $('.looks-pin');
  if (looks) {
  pin.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; var q = toWorld(e); W.tx = q[0]; W.ty = q[1]; if (W.px == null) { W.px = q[0]; W.py = q[1]; } W.dirty = true; }, { passive: true });
  pin.addEventListener('pointerleave', function () { W.tx = W.px = undefined; });
  pin.addEventListener('click', function (e) { if (e.target.closest('button')) return; var q = toWorld(e); W.hx = q[0]; W.hy = q[1]; W.hit = 0; W.n++; W.dirty = true; if (touch) { W.tx = q[0]; W.ty = q[1]; if (W.px == null) { W.px = q[0]; W.py = q[1]; } } });
  pause.addEventListener('click', function () { var on = pause.getAttribute('aria-pressed') !== 'true'; pause.setAttribute('aria-pressed', String(on)); pause.textContent = on ? 'Play the motion' : 'Pause the motion'; });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { W.on = es[0].isIntersecting; wakeWorld(); }).observe(pin);
  }

  function paintLooks(p) {
    var t = clamp((p - .03) / .94, 0, 1) * (lks.length - 1), n = Math.round(t);
    ring.style.transform = 'translateZ(' + (-R) + 'px) rotateY(' + (-t * 360 / lks.length) + 'deg)';
    if (n === lookOn) return; lookOn = n;
    var id = lks[n].getAttribute('data-look-id'), c = P[id];
    looks.style.setProperty('--lk-ac', c[0]); looks.style.setProperty('--lk-ac2', c[1]); looks.style.setProperty('--lk-bg', c[2]); looks.classList.toggle('light', id === 'paper' || id === 'studio');
    lks.forEach(function (l, i) { l.classList.toggle('on', i === n); });
    if (W.id !== id) { W.old = W.id; W.id = id; W.since = 0; W.hit = 99; W.dirty = true; } fgOf(n); fgOf(n + 1); fgOf(n - 1);
    var tx = lks[n].querySelector('span'); say.innerHTML = '<b>' + tx.querySelector('i').textContent + '</b> ' + (touch ? tx.querySelector('em').textContent.replace('click', 'tap') : tx.querySelector('em').textContent); // text of this very page
    go.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === n)); });
    if (ctl.scrollWidth > ctl.clientWidth) ctl.scrollLeft = go[n].offsetLeft - ctl.clientWidth / 2 + go[n].clientWidth / 2;
  }

  function measure() {
    vh = innerHeight; vw = innerWidth;
    if (!rail) railX = 0; else if (wide.matches) { railX = Math.max(0, track.offsetWidth + 2 * parseFloat(getComputedStyle($('.rail-view')).paddingLeft) - root.clientWidth); rail.style.setProperty('--rail-h', (vh + railX) + 'px'); }
    else { railX = 0; track.style.transform = ''; }
    var w = looks ? lks[0].offsetWidth : 0; R = w / 2 / Math.tan(Math.PI / lks.length) * 1.12;
    lks.forEach(function (l, i) { l.style.transform = 'rotateY(' + (i * 360 / lks.length) + 'deg) translateZ(' + R + 'px)'; });
    [['stage', stage], ['band', band], ['rail', rail], ['deck', deck], ['looks', looks], ['pipe', steps], ['vote', vote]].forEach(function (x) { if (!x[1]) return; var r = x[1].getBoundingClientRect(); boxes[x[0]] = { top: r.top + scrollY, h: r.height }; });
    mids = stps.map(function (s) { var r = s.getBoundingClientRect(); return r.top + scrollY + r.height / 2; });
    if (looks) { var rv = $('.ring-view').getBoundingClientRect(), pr = pin.getBoundingClientRect(); if (W.live) sizeWorld(); W.dirty = true; W.mid = pr.height ? (rv.top - pr.top + rv.height / 2) / pr.height : .5; }
    dirty = true; kick();
  }
  function remeasure() { if (root.classList.contains('fx') && boxes) requestAnimationFrame(measure); }

  var y = scrollY, mx = 0, my = 0, tx = 0, ty = 0, dirty = true;
  addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { tx = e.clientX / vw - .5; ty = e.clientY / vh - .5; if (boxes.stage && near(boxes.stage)) kick(); } }, { passive: true });
  var near = function (b) { return !!b && y + vh > b.top - 200 && y < b.top + b.h + 200; };
  var prog = function (b) { return clamp((y - b.top) / Math.max(1, b.h - vh), 0, 1); };
  var running = false;
  function kick() { if (!running) { running = true; requestAnimationFrame(frame); } } // the loop sleeps as soon as everything has settled
  function frame() {
    var target = scrollY, d = target - y;
    y = Math.abs(d) < .4 || Math.abs(d) > vh * 2.5 ? target : y + d * .2; // a short glide; long jumps (menu links) land at once
    mx += (tx - mx) * .08; my += (ty - my) * .08;
    var still = Math.abs(tx - mx) + Math.abs(ty - my) < .002 || !near(boxes.stage);
    if (!dirty && d === 0 && still) { running = false; return; }
    dirty = false; requestAnimationFrame(frame);
    if (near(boxes.stage)) paintStage(prog(boxes.stage), mx, my);
    if (near(boxes.band)) bandIn.style.transform = 'translate3d(' + (-Math.max(0, y + vh - boxes.band.top) * .32) + 'px,0,0)';
    if (wide.matches && near(boxes.rail)) track.style.transform = 'translate3d(' + (-clamp(y - boxes.rail.top, 0, railX)) + 'px,0,0)';
    if (near(boxes.pipe)) wire.style.transform = 'scaleY(' + clamp((y + vh * .62 - mids[0]) / (mids[6] - mids[0]), 0, 1) + ')';
    var n = 0; mids.forEach(function (m, i) { if (m - y < vh * .82) n = i; });
    if (n !== stepOn) { stepOn = n; stps.forEach(function (s, i) { s.classList.toggle('on', i === n); ills[i].classList.toggle('on', i === n); ills[i].classList.toggle('past', i < n); }); }
    if (near(boxes.deck)) {
      var q = 1 - ease(clamp((y + vh * .95 - boxes.deck.top) / (vh * .7), 0, 1)), per = vw > 1100 ? 6 : vw > 560 ? 3 : 2, step = cards[0].offsetWidth * 1.1;
      cards.forEach(function (c, i) { var o = i % per - (per - 1) / 2; c.style.transform = q > .001 ? 'translate3d(' + (-o * step * q) + 'px,' + (Math.abs(o) * 14 * q + 60 * q) + 'px,0) rotate(' + (o * 7 * q) + 'deg)' : ''; });
    }
    if (near(boxes.vote)) { var v = 1 - ease(clamp((y + vh - boxes.vote.top - boxes.vote.h * .4) / (boxes.vote.h * .45), 0, 1)); ab.forEach(function (el, i) { el.style.translate = '0 ' + (v * (i ? 34 : 60)) + '%'; }); }
    if (near(boxes.looks)) paintLooks(prog(boxes.looks));
  }
  addEventListener('resize', measure); addEventListener('scroll', kick, { passive: true });
  addEventListener('load', function () { measure(); ready = true; if (near(boxes.stage)) pack(Math.floor(want / PER)); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  // the marker is drawn when its heading comes on screen
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -18% 0px' });
  $$('.h2, .vote h2').forEach(function (h) { io.observe(h); });
  measure();
})();
