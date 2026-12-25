/* The desk of fix.html, with the parts of the PC inside its tower. The scroll is a tour: first the whole desk, then a stop at every part, where the camera comes close and its ticket drops in.
   A tag or a button of the dock jumps to its stop. Every part is laid out at its close-up size and scaled down, so it is always sharp. Ticks are not stored anywhere. */
(function () {
  var S = window.SVScroll, fix = document.querySelector('.fix'), bench = fix.querySelector('.bench'), $$ = function (s) { return [].slice.call(fix.querySelectorAll(s)); };
  // the tickets work with or without the bench: three ticks and the stamp comes down
  $$('.tk').forEach(function (t) { var c = [].slice.call(t.querySelectorAll('input')), st = t.querySelector('.stamp'); t.addEventListener('change', function () { var all = c.every(function (x) { return x.checked; }); if (all !== !!st.textContent) st.textContent = all ? 'Fixed!' : ''; }); });
  var tall = matchMedia('(min-height: 600px)'), narrow = matchMedia('(max-width: 820px)'); if (S.off) return;

  /* The desk is drawn in its own units (the SVG of fix.html): 1600 x 900 on wide screens, 400 x 420 on phones. Where each part sits: centre x, centre y and visible width there, turn in degrees,
     and its tag: x, y and which side of the tag sits there (l, r or c for the centre). On phones the tag is a pin on the part. PC(x, y) counts from the corner of the tower. */
  var PC = function (x, y, w, turn, tag) { return [[985 + x * 1.06, 85 + y * 1.06, w * 1.06, turn].concat(tag), [194 + x * .505, 2 + y * .505, w * .505, turn]]; };
  var SPOT = { fps: PC(150, 274, 262, 0, [975, 398, 'r']), ram: PC(205, 94, 124, 90, [1416, 142, 'l']), slow: PC(95, 196, 128, 0, [975, 293, 'r']), hot: PC(324, 180, 82, 0, [1416, 276, 'l']), disk: PC(293, 427, 96, 0, [1416, 538, 'l']), dead: PC(80, 427, 84, 0, [975, 538, 'r']),
    stutter: [[240, 466, 390, 0, 240, 606, 'c'], [92, 125, 168, 0]], hz: [[630, 491, 310, 0, 630, 606, 'c'], [92, 233, 140, 0]], wifi: [[684, 238, 214, 0, 684, 334, 'c'], [54, 28, 92, 0]],
    aim: [[690, 690, 72, 0, 690, 778, 'c'], [197, 345, 52, 0]], phone: [[130, 690, 64, 0, 130, 778, 'c'], [268, 345, 50, 0]], calls: [[1120, 692, 118, 0, 1120, 778, 'c'], [350, 348, 82, 0]] };
  // the part of each 900 x 520 drawing that is really drawn: left, top, right, bottom
  var ART = { monitor: [68, 12, 830, 498], gpu: [22, 82, 872, 430], ram: [28, 68, 876, 432], ssd: [34, 166, 836, 352], hdd: [128, 18, 770, 500], dust: [208, 8, 690, 510], power: [212, 22, 688, 498], mouse: [292, 2, 606, 506], router: [62, 40, 836, 486], phone: [306, 2, 592, 516], headset: [194, 24, 706, 508] };
  var tks = $$('.tk').map(function (el, i) { var k = el.dataset.id, a = ART[el.querySelector('img').getAttribute('src').match(/(\w+)\.svg/)[1]] || [0, 0, 900, 520]; return { el: el, id: k, art: a, bx: (a[0] + a[2]) / 1800, by: (a[1] + a[3]) / 1040, spot: SPOT[k] || [[880, 700, 90, 0, 880, 778, 'c'], [130, 390, 50, 0]], part: el.querySelector('.part'), tag: el.querySelector('.tag'), ticket: el.querySelector('.ticket') }; });
  var dock = $$('.dock button'), lens = fix.querySelector('.cam'), lead = fix.querySelector('.lead'), veil = fix.querySelector('.veil'), wall = fix.querySelector('.wall'), title = fix.querySelector('h1'), say = fix.querySelector('.bench-say');
  var n = tks.length, LEAD = .9, W, H, U, mid, FW, tx, ty, cam = { x: 0, y: 0, s: 1, pos: 0 }, goal = null, on = -2, run = false, here = false;
  function size() {
    W = bench.clientWidth; H = bench.clientHeight; var m = narrow.matches;
    var sky = m ? 156 : 78, room = H - sky - (m ? 66 : 74), dw = m ? 400 : 1600, dh = m ? 420 : 724; // the whole desk fits between the menu (on phones, the title) and the dock
    U = Math.min(W / dw, room / dh); mid = { x: dw / 2, y: m ? dh / 2 : 443, tx: W / 2, ty: sky + room / 2 };
    FW = m ? Math.min(W * .74, H * .4) : Math.min(W * .43, H * .82); tx = m ? W * .5 : W * .28; ty = m ? 82 + FW * .29 : H * .5;
    fix.style.setProperty('--fw', FW + 'px');
    tks.forEach(function (t) { var p = t.spot[m ? 1 : 0]; t.x = p[0]; t.y = p[1]; t.k = p[2] / ((t.art[2] - t.art[0]) / 900) * U / FW; t.turn = p[3]; t.tag.classList.toggle('c', p[6] === 'c' && !m); t.lx = m ? p[0] : p[4]; t.ly = m ? p[1] : p[5]; t.side = m ? 'c' : p[6]; t.tw = t.tag.offsetWidth; t.tt = t.tag.offsetHeight; t.th = t.ticket.offsetHeight;
      t.part.style.transformOrigin = t.bx * 100 + '% ' + t.by * 100 + '%'; });
  }
  function stop(i) { return i < 0 ? { x: mid.x, y: mid.y, s: 1, tx: mid.tx, ty: mid.ty } : { x: tks[i].x, y: tks[i].y, s: Math.max(1.5, Math.min(3, 1 / tks[i].k)), tx: tx, ty: ty }; } // small parts come out of the tower instead of the camera going in further
  function mix(a, b, t) { return a + (b - a) * t; }
  function aim(pos) { // pos: -1 the whole desk, 0 the first part, 1 the second...
    var i = Math.floor(pos), q = pos - i, t = S.clamp((q - .3) / .4); t = t * t * (3 - 2 * t);
    var a = stop(Math.max(-1, Math.min(i, n - 1))), b = stop(Math.min(i + 1, n - 1)), dip = 1 - .42 * Math.sin(Math.PI * t) * (i >= 0 && i < n - 1 ? 1 : 0);
    return { x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), s: Math.exp(mix(Math.log(a.s), Math.log(b.s), t)) * dip, tx: mix(a.tx, b.tx, t), ty: mix(a.ty, b.ty, t), pos: pos };
  }
  function paint() {
    var c = cam, near = Math.round(c.pos), wide = S.clamp(1 - (c.s - 1) / .55), m = narrow.matches;
    var z = c.s * U; lens.setAttribute('transform', 'translate(' + (c.tx - c.x * z) + ' ' + (c.ty - c.y * z) + ') scale(' + z + ')'); lead.style.opacity = wide; veil.style.opacity = 1 - wide;
    wall.style.setProperty('--cx', (c.tx - c.x * z) + 'px'); wall.style.setProperty('--cy', (c.ty - c.y * z) + 'px');
    title.style.translate = (-(1 - wide) * 110) + 'vw 0'; title.style.opacity = wide; say.style.opacity = wide; title.style.visibility = say.style.visibility = wide > .06 ? '' : 'hidden';
    tks.forEach(function (t, i) {
      var close = S.clamp((.5 - Math.abs(c.pos - i)) / .24); close = close * close * (3 - 2 * close);
      var k = mix(t.k * c.s, 1, close), x = (t.x - c.x) * z + c.tx, y = (t.y - c.y) * z + c.ty, w = FW * k, seen = x > -w && x < W + w && y > -w && y < H + w;
      t.part.style.visibility = seen ? '' : 'hidden'; if (seen) t.part.style.transform = 'translate3d(' + (x - FW * t.bx) + 'px,' + (y - FW * .5778 * t.by) + 'px,0) rotate(' + t.turn * (1 - close) + 'deg) scale(' + k + ')';
      t.tag.style.visibility = wide > .3 ? '' : 'hidden'; t.tag.style.opacity = wide;
      if (wide > .3) { var gx = (t.lx - c.x) * z + c.tx, gy = (t.ly - c.y) * z + c.ty - t.tt / 2; gx -= t.side === 'r' ? t.tw : t.side === 'c' ? t.tw / 2 : 0; t.tag.style.transform = 'translate3d(' + Math.max(6, Math.min(W - t.tw - 6, gx)) + 'px,' + gy + 'px,0)'; }
      var r = c.pos - i, v = S.clamp(1 - Math.abs(r) / .46); t.ticket.classList.toggle('on', v > 0);
      if (v > 0) { var e = 1 - S.ease(Math.min(1, v * 1.7)), dir = r < 0 ? -1 : 1; t.ticket.style.transform = m ? 'translate3d(' + (e * -dir * 115) + '%,0,0) rotate(' + (e * -dir * 9) + 'deg)' : 'translate3d(0,' + (Math.max(-H / 2 + 88, Math.min(H / 2 - 84 - t.th, -t.th / 2)) + e * dir * -H * 1.05) + 'px,0) rotate(' + (1.2 + e * dir * 11) + 'deg)'; }
    });
    if (near !== on) {
      on = near; tks.forEach(function (t, i) { t.part.classList.toggle('on', i === near); t.part.classList.remove('hot'); t.part.style.clipPath = i === near ? 'none' : t.clip; });
      dock.forEach(function (b, i) { b.setAttribute('aria-current', String(i - 1 === near)); });
      var d = dock[near + 1], box = d && d.parentNode; if (box && box.scrollWidth > box.clientWidth) box.scrollTo({ left: d.offsetLeft - box.clientWidth / 2 + d.offsetWidth / 2, behavior: 'smooth' });
    }
  }
  function tick() { // the camera follows the scroll with a little weight, so a jump becomes a flight
    var far = 0; ['x', 'y', 'tx', 'ty', 'pos'].forEach(function (k) { var d = goal[k] - cam[k]; far = Math.max(far, Math.abs(d) * (k === 'pos' ? 400 : 1)); cam[k] += d * .16; });
    var r = Math.log(goal.s / cam.s); cam.s *= Math.exp(r * .16); far = Math.max(far, Math.abs(r) * 400);
    if (far < .3) { cam = Object.assign({}, goal); run = false; paint(); return; }
    paint(); if (here) requestAnimationFrame(tick); else run = false;
  }
  function go(i) { var top = fix.getBoundingClientRect().top + scrollY, room = fix.offsetHeight - H; scrollTo({ top: i < 0 ? top : top + room * (LEAD + i) / (LEAD + n - 1), behavior: 'instant' }); }
  tks.forEach(function (t, i) {
    var a = t.art, hot = function (v) { return function () { t.part.classList.toggle('hot', v && on < 0); }; };
    t.clip = 'inset(' + a[1] / 5.2 + '% ' + (900 - a[2]) / 9 + '% ' + (520 - a[3]) / 5.2 + '% ' + a[0] / 9 + '%)'; // only what is drawn can be touched
    [t.tag, t.part].forEach(function (el) { el.addEventListener('click', function () { if (on !== i) go(i); }); el.addEventListener('pointerenter', hot(true)); el.addEventListener('pointerleave', hot(false)); });
  });
  dock.forEach(function (b, i) { b.addEventListener('click', function () { go(i - 1); }); });
  var last = '';
  S.pin('.fix', function (p, a, now) {
    here = now; if (!tall.matches) { if (last) { last = ''; lens.removeAttribute('transform'); $$('[style]').forEach(function (el) { el.removeAttribute('style'); }); } return; }
    var sig = innerWidth + 'x' + innerHeight, fresh = sig !== last; if (fresh) { last = sig; size(); }
    var pos = p * (LEAD + n - 1); pos = pos < LEAD ? -1 + pos / LEAD : pos - LEAD;
    goal = aim(pos); if (fresh) { cam = Object.assign({}, goal); on = -2; paint(); }
    if (!run && now) { run = true; requestAnimationFrame(tick); }
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { last = last && ' '; S.kick(); });
  var want = tks.findIndex(function (t) { return '#fx-' + t.id === location.hash; }); // fix.html#fx-wifi opens on that part
  S.measure(); if (want > -1) addEventListener('load', function () { requestAnimationFrame(function () { go(want); }); });
})();
