/* The shared scroll engine: every movement is a function of where the page is, so it plays forwards, backwards and stops with the finger. No dependencies.
   SVScroll.add(selector, fn, {at, full, out}): fn(el, e, i, o) with e from 0 (the element touches the bottom of the window) to 1 (it has climbed `at` of it); with `full`, from 0 (enters) to 1 (has left); with `out`, for the first screen, from 0 (the page at rest) to 1 (has left).
     o is its place across its row, from -1 to 1. Use `translate`, `rotate` and `scale`: `transform` stays free for hover effects.
   SVScroll.pin(selector, fn): fn(p, approach) for a tall section with a sticky child: p from 0 to 1 while it is held, approach from 0 to 1 while it arrives.
   With reduced motion nothing is registered and the page stays as written. */
window.SVScroll = (function () {
  var off = matchMedia('(prefers-reduced-motion: reduce)').matches, rules = [], pins = [], items = [], y = scrollY, vh = innerHeight, max = 1, running = false, dirty = true;
  var clamp = function (v) { return Math.max(0, Math.min(1, v)); }, ease = function (t) { return 1 - Math.pow(1 - t, 3); };
  function top(el) { var t = 0; while (el) { t += el.offsetTop; el = el.offsetParent; } return t; } // the place in the layout: what this file moves does not change it
  function measure() {
    vh = innerHeight; max = Math.max(1, document.documentElement.scrollHeight - vh); items = [];
    rules.forEach(function (r) {
      [].forEach.call(document.querySelectorAll(r.sel), function (el, i) {
        if (!el.offsetParent) return;
        var t = top(el), h = el.offsetHeight, box = el.parentElement, x = el.offsetLeft - (box.offsetParent === el.offsetParent ? box.offsetLeft : 0);
        var a = Math.max(0, t - vh), b = r.full ? t + h : Math.min(a + vh * r.at, max); // the last things of a page still arrive
        items.push({ el: el, i: i, o: box.clientWidth ? ((x + el.offsetWidth / 2) / box.clientWidth - .5) * 2 : 0, a: r.out ? 0 : t < vh && !r.full ? -1 : r.full ? t - vh : a, b: b, r: r, last: -1 });
      });
    });
    pins.forEach(function (p) { var el = document.querySelector(p.sel); p.t = top(el); p.h = el.offsetHeight; p.last = -9; });
    dirty = true; kick();
  }
  function frame() {
    var d = scrollY - y; y = Math.abs(d) < .4 || Math.abs(d) > vh * 2.5 ? scrollY : y + d * .2;
    if (!dirty && d === 0) { running = false; return; }
    dirty = false; requestAnimationFrame(frame);
    for (var k = 0; k < items.length; k++) {
      var m = items[k], p = m.b <= m.a || m.a < 0 && !m.r.full && !m.r.out ? 1 : clamp((y - m.a) / (m.b - m.a));
      if (p !== m.last) { m.last = p; m.r.fn(m.el, m.r.full ? p : ease(p), m.i, m.o); }
    }
    pins.forEach(function (n) { var now = y + vh > n.t && y < n.t + n.h; if (now || n.last !== -9) { n.fn(clamp((y - n.t) / Math.max(1, n.h - vh)), clamp((y + vh - n.t) / vh), now); n.last = now ? y : -9; } });
  }
  function kick() { if (!running) { running = true; requestAnimationFrame(frame); } }
  if (!off) {
    addEventListener('scroll', kick, { passive: true }); addEventListener('resize', measure); addEventListener('load', measure);
    var wait; new ResizeObserver(function () { clearTimeout(wait); wait = setTimeout(measure, 60); }).observe(document.body);
  }
  /* the movements shared by the pages */
  var move = {
    fan: function (el, e, i, o) { var q = 1 - e; el.style.translate = (-o * 90 * q) + 'px ' + (130 * q) + 'px'; el.style.rotate = (o * 9 * q) + 'deg'; el.style.scale = 1 - .12 * q; },
    left: function (el, e) { el.style.translate = (-130 * (1 - e)) + 'px 0'; }, right: function (el, e) { el.style.translate = (130 * (1 - e)) + 'px 0'; },
    zig: function (el, e, i) { el.style.translate = ((i % 2 ? 1 : -1) * 110 * (1 - e)) + 'px 0'; }, rise: function (el, e) { el.style.translate = '0 ' + (80 * (1 - e)) + 'px'; },
    spin: function (el, p) { el.style.rotate = (p * 70) + 'deg'; }, drift: function (el, p) { el.style.translate = '0 ' + ((p - .5) * -90) + 'px'; el.style.rotate = ((p - .5) * -16) + 'deg'; },
    mark: function (el, e) { el.style.clipPath = e > .995 ? '' : 'inset(-10% ' + (100 - e * 100) + '% -10% -5%)'; }
  };
  return { off: off, clamp: clamp, ease: ease, move: move, measure: function () { if (!off) measure(); }, kick: function () { dirty = true; kick(); },
    add: function (sel, fn, o) { if (!off) { o = o || {}; rules.push({ sel: sel, fn: fn, at: o.at || .5, full: !!(o.full || o.out), out: !!o.out }); } }, pin: function (sel, fn) { if (!off) pins.push({ sel: sel, fn: fn }); } };
})();
