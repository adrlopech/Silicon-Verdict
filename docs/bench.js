/* The workbench of fix.html. The scroll is a tour: first the whole bench, then a stop at every part, where the camera comes close and its ticket drops in.
   A tag or a button of the dock jumps to its stop. Every part is laid out at its close-up size and scaled down, so it is always sharp. Ticks are not stored anywhere. */
(function () {
  var S = window.SVScroll, fix = document.querySelector('.fix'), bench = fix.querySelector('.bench'), $$ = function (s) { return [].slice.call(fix.querySelectorAll(s)); };
  // the tickets work with or without the bench: three ticks and the stamp comes down
  $$('.tk').forEach(function (t) { var c = [].slice.call(t.querySelectorAll('input')), st = t.querySelector('.stamp'); t.addEventListener('change', function () { var all = c.every(function (x) { return x.checked; }); if (all !== !!st.textContent) st.textContent = all ? 'Fixed!' : ''; }); });
  var tall = matchMedia('(min-height: 600px)'), narrow = matchMedia('(max-width: 820px)'); if (S.off) return;

  // where each part sits: centre x, centre y and width, in % of the bench (wide screens, phones)
  var SPOT = { stutter: [[36, 53, 26], [28, 50, 46]], hz: [[60, 55, 22], [75, 51, 38]], fps: [[66, 22, 21], [71, 25, 40]], ram: [[87, 20, 16], [23, 25, 32]], slow: [[47, 23, 13], [17, 37, 28]], disk: [[87, 40, 14], [50, 37, 25]], wifi: [[13, 54, 17], [83, 37, 28]],
    aim: [[47, 77, 14], [17, 65.5, 30]], phone: [[25, 77, 13], [50, 65.5, 30]], calls: [[69, 77, 13], [83, 65.5, 30]], hot: [[87, 74, 13], [32, 79.5, 28]], dead: [[9, 77, 11], [70, 79.5, 28]] };
  var tks = $$('.tk').map(function (el, i) { var k = el.dataset.id; return { el: el, id: k, spot: SPOT[k] || [[12 + i * 7 % 80, 40, 12], [15 + i * 31 % 70, 92, 24]], part: el.querySelector('.part'), tag: el.querySelector('.tag'), ticket: el.querySelector('.ticket') }; });
  var dock = $$('.dock button'), desk = fix.querySelector('.desk'), wall = fix.querySelector('.wall'), title = fix.querySelector('h1'), say = fix.querySelector('.bench-say');
  var n = tks.length, LEAD = .9, W, H, FW, tx, ty, HZ, cam = { x: 0, y: 0, s: 1, pos: 0 }, goal = null, on = -2, run = false, here = false;
  function size() {
    W = bench.clientWidth; H = bench.clientHeight; var m = narrow.matches;
    HZ = (m ? .585 : .65) * H; FW = m ? Math.min(W * .74, H * .4) : Math.min(W * .43, H * .82); tx = m ? W * .5 : W * .28; ty = m ? 82 + FW * .29 : H * .5;
    fix.style.setProperty('--fw', FW + 'px');
    tks.forEach(function (t) { var p = t.spot[m ? 1 : 0]; t.x = p[0] / 100 * W; t.y = p[1] / 100 * H; t.k = p[2] / 100 * (m ? W : Math.min(W, H * 1.62)) / FW; t.tw = t.tag.offsetWidth; t.th = t.ticket.offsetHeight; });
  }
  function stop(i) { return i < 0 ? { x: W / 2, y: H / 2, s: 1, tx: W / 2, ty: H / 2 } : { x: tks[i].x, y: tks[i].y, s: 1 / tks[i].k, tx: tx, ty: ty }; }
  function mix(a, b, t) { return a + (b - a) * t; }
  function aim(pos) { // pos: -1 the whole bench, 0 the first part, 1 the second...
    var i = Math.floor(pos), q = pos - i, t = S.clamp((q - .3) / .4); t = t * t * (3 - 2 * t);
    var a = stop(Math.max(-1, Math.min(i, n - 1))), b = stop(Math.min(i + 1, n - 1)), dip = 1 - .42 * Math.sin(Math.PI * t) * (i >= 0 && i < n - 1 ? 1 : 0);
    return { x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), s: Math.exp(mix(Math.log(a.s), Math.log(b.s), t)) * dip, tx: mix(a.tx, b.tx, t), ty: mix(a.ty, b.ty, t), pos: pos };
  }
  function paint() {
    var c = cam, near = Math.round(c.pos), wide = S.clamp(1 - (c.s - 1) / .55), m = narrow.matches;
    desk.style.transform = 'translate3d(0,' + ((HZ - c.y) * c.s + c.ty) + 'px,0)'; wall.style.setProperty('--cx', (c.tx - c.x * c.s) + 'px'); wall.style.setProperty('--cy', (c.ty - c.y * c.s) + 'px');
    title.style.translate = (-(1 - wide) * 110) + 'vw 0'; title.style.opacity = wide; say.style.opacity = wide; title.style.visibility = say.style.visibility = wide ? '' : 'hidden';
    tks.forEach(function (t, i) {
      var k = t.k * c.s, x = (t.x - c.x) * c.s + c.tx, y = (t.y - c.y) * c.s + c.ty, w = FW * k, seen = x > -w && x < W + w && y > -w && y < H + w;
      t.part.style.visibility = seen ? '' : 'hidden'; if (seen) t.part.style.transform = 'translate3d(' + (x - FW / 2) + 'px,' + (y - FW * .289) + 'px,0) scale(' + k + ')';
      t.part.style.opacity = i === near || near < 0 ? 1 : Math.max(.22, wide);
      t.tag.style.visibility = wide > .3 ? '' : 'hidden'; t.tag.style.opacity = wide;
      if (wide > .3) t.tag.style.transform = 'translate3d(' + Math.max(6, Math.min(W - t.tw - 6, x - t.tw / 2)) + 'px,' + (y + w * (m ? .21 : .28)) + 'px,0)';
      var r = c.pos - i, v = S.clamp(1 - Math.abs(r) / .46); t.ticket.classList.toggle('on', v > 0);
      if (v > 0) { var e = 1 - S.ease(Math.min(1, v * 1.7)), dir = r < 0 ? -1 : 1; t.ticket.style.transform = m ? 'translate3d(' + (e * -dir * 115) + '%,0,0) rotate(' + (e * -dir * 9) + 'deg)' : 'translate3d(0,' + (Math.max(-H / 2 + 88, Math.min(H / 2 - 84 - t.th, -t.th / 2)) + e * dir * -H * 1.05) + 'px,0) rotate(' + (1.2 + e * dir * 11) + 'deg)'; }
    });
    if (near !== on) {
      on = near; tks.forEach(function (t, i) { t.part.classList.toggle('on', i === near); });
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
  tks.forEach(function (t, i) { t.tag.addEventListener('click', function () { go(i); }); });
  dock.forEach(function (b, i) { b.addEventListener('click', function () { go(i - 1); }); });
  var last = '';
  S.pin('.fix', function (p, a, now) {
    here = now; if (!tall.matches) { if (last) { last = ''; $$('[style]').forEach(function (el) { el.removeAttribute('style'); }); } return; }
    var sig = innerWidth + 'x' + innerHeight, fresh = sig !== last; if (fresh) { last = sig; size(); }
    var pos = p * (LEAD + n - 1); pos = pos < LEAD ? -1 + pos / LEAD : pos - LEAD;
    goal = aim(pos); if (fresh) { cam = Object.assign({}, goal); on = -2; paint(); }
    if (!run && now) { run = true; requestAnimationFrame(tick); }
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { last = last && ' '; S.kick(); });
  var want = tks.findIndex(function (t) { return '#fx-' + t.id === location.hash; }); // fix.html#fx-wifi opens on that part
  S.measure(); if (want > -1) addEventListener('load', function () { requestAnimationFrame(function () { go(want); }); });
})();
