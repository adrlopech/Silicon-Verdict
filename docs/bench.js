/* The desk of fix.html, with the parts of the PC inside its tower: in 3D (setup3d.js) or, where that cannot run, as a flat drawing. The scroll is a tour: first the whole desk, then a stop at every part, where the camera comes close and its ticket drops in.
   A tag or a button of the dock jumps to its stop. Every part is laid out at its close-up size and scaled down, so it is always sharp. Ticks are not stored anywhere. */
(function () {
  var S = window.SVScroll, fix = document.querySelector('.fix'), bench = fix.querySelector('.bench'), $$ = function (s) { return [].slice.call(fix.querySelectorAll(s)); };
  // the tickets work with or without the bench: three ticks and the stamp comes down
  $$('.tk').forEach(function (t) { var c = [].slice.call(t.querySelectorAll('input')), st = t.querySelector('.stamp'); var b = fix.querySelector('.dock [data-to="' + t.dataset.id + '"]'); t.addEventListener('change', function () { var all = c.every(function (x) { return x.checked; }); if (all === !!st.textContent) return; st.textContent = all ? 'Fixed!' : ''; if (b) { b.classList.toggle('done', all); b.setAttribute('aria-label', b.querySelector('span').textContent + (all ? ', fixed' : '')); } }); });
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
  var settled = false, n = tks.length, LEAD = .9, W, H, U, mid, FW, tx, ty, cam = { x: 0, y: 0, s: 1, pos: 0 }, goal = null, on = -2, run = false, here = false, deep = false, view = null, live = false, scene3 = null, mouse = [0, 0], over = -1;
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
    if (deep) { hud(c.pos, view ? view.wide : S.clamp(-c.pos * 1.6)); return; }
    var z = c.s * U; lens.setAttribute('transform', 'translate(' + (c.tx - c.x * z) + ' ' + (c.ty - c.y * z) + ') scale(' + z + ')'); lead.style.opacity = wide; veil.style.opacity = 1 - wide;
    wall.style.setProperty('--cx', (c.tx - c.x * z) + 'px'); wall.style.setProperty('--cy', (c.ty - c.y * z) + 'px');
    tks.forEach(function (t, i) {
      var close = S.clamp((.5 - Math.abs(c.pos - i)) / .24); close = close * close * (3 - 2 * close);
      var k = mix(t.k * c.s, 1, close), x = (t.x - c.x) * z + c.tx, y = (t.y - c.y) * z + c.ty, w = FW * k, seen = x > -w && x < W + w && y > -w && y < H + w;
      t.part.style.visibility = seen ? '' : 'hidden'; if (seen) t.part.style.transform = 'translate3d(' + (x - FW * t.bx) + 'px,' + (y - FW * .5778 * t.by) + 'px,0) rotate(' + t.turn * (1 - close) + 'deg) scale(' + k + ')';
      t.tag.style.visibility = wide > .3 ? '' : 'hidden'; t.tag.style.opacity = wide;
      if (wide > .3) { var gx = (t.lx - c.x) * z + c.tx, gy = (t.ly - c.y) * z + c.ty - t.tt / 2; gx -= t.side === 'r' ? t.tw : t.side === 'c' ? t.tw / 2 : 0; t.tag.style.transform = 'translate3d(' + Math.max(6, Math.min(W - t.tw - 6, gx)) + 'px,' + gy + 'px,0)'; }
    });
    hud(c.pos, wide);
  }
  /* what lies over the picture in both versions: the title, the tickets and the dock */
  function hud(pos, wide) {
    var near = Math.round(pos), m = narrow.matches;
    title.style.translate = (-(1 - wide) * 110) + 'vw 0'; title.style.opacity = wide; say.style.opacity = wide; title.style.visibility = say.style.visibility = wide > .06 ? '' : 'hidden';
    tks.forEach(function (t, i) {
      var r = pos - i, v = S.clamp(1 - Math.abs(r) / .46); t.ticket.classList.toggle('on', v > 0);
      if (v > 0) { var e = 1 - S.ease(Math.min(1, v * 1.7)), dir = r < 0 ? -1 : 1; t.ticket.style.transform = m ? 'translate3d(' + (e * -dir * 115) + '%,0,0) rotate(' + (e * -dir * 9) + 'deg)' : 'translate3d(0,' + (Math.max(-H / 2 + 88, Math.min(H / 2 - 84 - t.th, -t.th / 2)) + e * dir * -H * 1.05) + 'px,0) rotate(' + (1.2 + e * dir * 11) + 'deg)'; }
    });
    if (near !== on) {
      on = near; if (settled) mark(); tks.forEach(function (t, i) { t.part.classList.toggle('on', i === near); t.part.classList.remove('hot'); t.part.style.clipPath = i === near ? 'none' : t.clip; });
      dock.forEach(function (b, i) { b.setAttribute('aria-current', String(i - 1 === near)); });
      var d = dock[near + 1], box = d && d.parentNode; if (box && box.scrollWidth > box.clientWidth) box.scrollTo({ left: d.offsetLeft - box.clientWidth / 2 + d.offsetWidth / 2, behavior: 'smooth' });
    }
  }
  function tick() { // the camera follows the scroll with a little weight, so a jump becomes a flight
    var far = 0; ['x', 'y', 'tx', 'ty', 'pos'].forEach(function (k) { var d = goal[k] - cam[k]; far = Math.max(far, Math.abs(d) * (k === 'pos' ? 400 : 1)); cam[k] += d * .16; });
    var r = Math.log(goal.s / cam.s); cam.s *= Math.exp(r * .16); far = Math.max(far, Math.abs(r) * 400);
    if (far < .3) { cam = Object.assign({}, goal); run = false; paint(); return; }
    paint(); if (here && !view) requestAnimationFrame(tick); else run = false;
  }
  function go(i) { var top = fix.getBoundingClientRect().top + scrollY, room = fix.offsetHeight - H; scrollTo({ top: i < 0 ? top : top + room * (LEAD + i) / (LEAD + n - 1), behavior: 'instant' }); }
  tks.forEach(function (t, i) {
    var a = t.art, hot = function (v) { return function () { t.part.classList.toggle('hot', v && on < 0); }; };
    t.clip = 'inset(' + a[1] / 5.2 + '% ' + (900 - a[2]) / 9 + '% ' + (520 - a[3]) / 5.2 + '% ' + a[0] / 9 + '%)'; // only what is drawn can be touched
    [t.tag, t.part].forEach(function (el) { el.addEventListener('click', function () { if (on !== i) go(i); }); el.addEventListener('pointerenter', hot(true)); el.addEventListener('pointerleave', hot(false)); });
  });
  dock.forEach(function (b, i) { b.addEventListener('click', function () { go(i - 1); }); });
  var last = '';
  /* The 3D desk. It is asked for only where it can run, and drawn only while it is on screen; a slow machine gets fewer pixels, not fewer frames. */
  var canvas = fix.querySelector('.scene'), wires = fix.querySelector('.wires path'), dpr = 1, slow = 0, before = 0, built = '';
  var SIDE = { ram: 'r', hot: 'r', fps: 'r', slow: 'l', disk: 'b', dead: 'b' }; // where the tag of a part inside the tower goes: right, left or below
  function fit() { var m = narrow.matches; dpr = Math.min(devicePixelRatio || 1, m ? 2 : 1.5) * (1 - .25 * slow); scene3.size(W, H, dpr); }
  function build() {
    var m = narrow.matches; built = String(m); fix.classList.remove('ready'); view = null; if (scene3) { var old = scene3, c = canvas.cloneNode(); scene3 = null; canvas.replaceWith(c); canvas = c; old.dispose(); }
    canvas.addEventListener('webglcontextlost', function (e) { if (scene3 && e.target === canvas) { e.preventDefault(); flat(); } }); // the graphics chip took the memory back
    window.SVSetup(canvas, tks.map(function (t) { return t.id; }), { narrow: m }).then(function (s) { if (built !== String(m) || !deep) { s.dispose(); return; } scene3 = s; fit(); S.kick(); (window.requestIdleCallback || setTimeout)(function () { s.warm().catch(function () {}); }); /* the close-ups are prepared now, so the first flight does not stumble */ if (here && !live) { live = true; requestAnimationFrame(play); } }).catch(flat);
  }
  function flat() { built = ''; deep = false; view = null; scene3 = null; fix.classList.remove('deep', 'ready'); last = ''; S.kick(); }
  function play(now) {
    if (!here || !deep) { live = false; return; }
    requestAnimationFrame(play); if (!goal) return;
    // nothing to follow: 60 frames a second at most, and 30 on a phone, which keeps it cool. While something moves, every frame counts
    var busy = goal.pos !== cam.pos || over !== wasOver || mouse[0] !== wasX; if (busy) { wasOver = over; wasX = mouse[0]; restless = now; }
    var least = now - restless < 900 ? 0 : narrow.matches ? 30 : 14; if (now - before < least) return;
    var d = goal.pos - cam.pos; if (Math.abs(d) > 1.6) cam.pos = goal.pos - Math.sign(d) * 1.2; // a jump does not leaf through every ticket on the way
    cam.pos += (goal.pos - cam.pos) * .16; if (Math.abs(goal.pos - cam.pos) < .0005) cam.pos = goal.pos;
    if (scene3) {
      var gap = now - before; before = now; if (gap < 250 && !least) { slowness = slowness * .96 + (gap > 24 ? .04 : 0); if (slowness > .55 && slow < 2) { slow++; slowness = 0; fit(); } }
      view = scene3.frame(goal.pos, now, mouse[0], mouse[1], over); if (!fix.classList.contains('ready')) fix.classList.add('ready'); tags();
    }
    paint();
  }
  var slowness = 0, wasOver = -1, wasX = 0, restless = 0, wire = '';
  function tags() {
    var v = view, m = narrow.matches, path = '';
    tks.forEach(function (t, i) {
      var p = v.pts[i], show = p && v.wide > .3; t.tag.style.visibility = show ? 'visible' : 'hidden'; if (!show) return;
      var side = m ? '' : SIDE[t.id] || 'c', u = v.under[i], x = p[0], y = p[1]; t.tag.classList.toggle('c', side === 'c' || side === 'b'); t.tag.classList.toggle('hot', over === i);
      if (side === 'r') { x = v.right + 26; path += 'M' + p[0] + ' ' + p[1] + 'H' + x; } else if (side === 'l') { x = v.left - 26 - t.tw; path += 'M' + p[0] + ' ' + p[1] + 'H' + (v.left - 26); } else if (side === 'b') { x -= t.tw / 2 + (t.id === 'disk' ? 44 : 0); y = v.foot + 30; } else if (side === 'c') { x = u[0] - t.tw / 2 - (t.id === 'wifi' ? 96 : 0); y = u[1] + (t.id === 'wifi' ? -24 : 24); } else x -= t.tw / 2;
      t.tag.style.opacity = v.wide; t.tag.style.transform = 'translate3d(' + Math.max(6, Math.min(W - t.tw - 6, x)) + 'px,' + (y - t.tt / 2) + 'px,0)';
    });
    if (path !== wire) wires.setAttribute('d', (wire = path) || 'M0 0'); wires.style.opacity = v.wide * .85;
  }
  bench.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse' || !scene3) return; mouse = [e.clientX / W * 2 - 1, e.clientY / H * 2 - 1]; over = e.target === canvas && on < 0 ? scene3.pick(e.clientX, e.clientY - bench.getBoundingClientRect().top) : tks.findIndex(function (t) { return t.tag === e.target; }); canvas.style.cursor = over > -1 ? 'pointer' : ''; });
  bench.addEventListener('click', function (e) { if (e.target !== canvas || !scene3 || on > -1) return; var i = scene3.pick(e.clientX, e.clientY - bench.getBoundingClientRect().top); if (i > -1) go(i); });
  (function () {
    if (!tall.matches || (navigator.connection && navigator.connection.saveData) || /[?&]flat\b/.test(location.search)) return;
    var ok = false; try { ok = !!document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }); } catch (e) { /* the flat desk stays */ } if (!ok) return;
    deep = true; fix.classList.add('deep'); var js = document.createElement('script'); js.src = 'setup3d.js?v=73071fe6'; js.onload = build; js.onerror = flat; document.head.appendChild(js);
  })();
  S.pin('.fix', function (p, a, now) {
    here = now; if (!tall.matches) { if (last) { last = ''; lens.removeAttribute('transform'); $$('[style]').forEach(function (el) { el.removeAttribute('style'); }); } return; }
    var sig = innerWidth + 'x' + innerHeight, fresh = sig !== last; if (fresh) { last = sig; size(); if (deep && window.SVSetup && built && built !== String(narrow.matches)) build(); else if (scene3) fit(); }
    var pos = p * (LEAD + n - 1); pos = pos < LEAD ? -1 + pos / LEAD : pos - LEAD;
    goal = aim(pos); if (fresh) { cam = Object.assign({}, goal); on = -2; paint(); }
    if (view || deep) { if (now && !live) { live = true; requestAnimationFrame(play); } } else if (!run && now) { run = true; requestAnimationFrame(tick); }
  });
  /* the arrow keys and a sideways swipe go to the next part, Escape goes back to the whole desk */
  addEventListener('keydown', function (e) {
    if (!here || !tall.matches || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || document.documentElement.classList.contains('menu-open')) return;
    var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d && on + d >= -1 && on + d < n) { e.preventDefault(); go(on + d); } else if (e.key === 'Escape' && on > -1) go(-1);
  });
  var from = null;
  bench.addEventListener('touchstart', function (e) { var t = e.touches[0]; from = e.touches.length > 1 || e.target.closest('.dock') || t.clientX < 28 || t.clientX > innerWidth - 28 ? null : [t.clientX, t.clientY]; }, { passive: true });
  bench.addEventListener('touchend', function (e) { if (!from || !tall.matches) return; var t = e.changedTouches[0], x = t.clientX - from[0], y = t.clientY - from[1], i = on + (x < 0 ? 1 : -1); from = null; if (Math.abs(x) > 56 && Math.abs(x) > Math.abs(y) * 2 && i >= -1 && i < n) go(i); }, { passive: true });
  /* the address follows the part on the bench, so it can be shared and the way back from a Short ends on the same ticket */
  var note;
  function mark() { clearTimeout(note); note = setTimeout(function () { var h = on > -1 ? '#fx-' + tks[on].id : ''; if (location.hash !== h) history.replaceState(null, '', location.pathname + location.search + h); }, 500); }
  var part = function () { return tks.findIndex(function (t) { return '#fx-' + t.id === location.hash; }); };
  addEventListener('hashchange', function () { var i = part(); if (i > -1 && i !== on) go(i); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { last = last && ' '; S.kick(); });
  var want = part(); // fix.html#fx-wifi opens on that part
  S.measure(); addEventListener('load', function () { requestAnimationFrame(function () { if (want > -1) go(want); settled = true; }); });
})();
