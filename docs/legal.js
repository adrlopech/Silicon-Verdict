/* Terms and Privacy: the contract, the eye and the clauses follow the scroll. No dependencies, nothing stored, nothing sent. It sleeps when nothing moves; with reduced motion it does nothing. */
(function () {
  var root = document.documentElement; if (!root.classList.contains('fx')) return;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (v) { return Math.max(0, Math.min(1, v)); }, k = function (v, a, b) { return clamp((v - a) / (b - a)); }, ease = function (t) { return t * t * (3 - 2 * t); }, mix = function (a, b, t) { return a + (b - a) * t; };
  var vh = innerHeight, small = false, y = scrollY, top = $('.top'), pin = $('.pin'), bar = $('.bar i'), full = 1, topH = 0, mx = 0, my = 0, tx = 0, ty = 0, pointer = false;

  /* the contract */
  var sheet = $('.sheet'), ticks = $$('.sheet li'), seal = $('.seal'), rays = $('.rays'), copy = $('.deed-copy');
  function paintDeed(p) {
    var a = ease(k(p, 0, .42)), n = k(p, .3, .78) * ticks.length, s = k(p, .8, .88);
    sheet.style.transform = 'translate3d(0,' + mix(small ? vh * .62 : vh * .5, 0, a) + 'px,0) rotate(' + mix(9, small ? 1.2 : 2.2, a) + 'deg)';
    if (small) copy.style.opacity = 1 - k(a, .35, .8);
    ticks.forEach(function (t, i) { t.classList.toggle('on', n >= i + .6); });
    seal.style.opacity = s ? 1 : 0; seal.style.transform = 'rotate(' + mix(-46, -14, s) + 'deg) scale(' + mix(2.6, 1, s * s) + ')'; rays.style.transform = 'rotate(' + p * 60 + 'deg)';
  }
  if (sheet) sheet.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible') && scrollY < (topH - vh) * .8) scrollTo({ top: (topH - vh) * .9, behavior: 'instant' }); });

  /* the eye */
  var eye = $('.eye'), iris = $('.e-iris'), lash = $('.e-lash'), clip = $('.e-clip'), lid = $('.e-top'), words = $$('.struck li'), wcopy = $('.watch-copy');
  function paintEye(p) {
    var a = ease(k(p, .12, .36)), shut = ease(k(p, .3, .82)), c = mix(-90, 490, shut);
    clip.setAttribute('d', 'M20 200Q320 ' + c + ' 620 200Q320 490 20 200Z'); lid.setAttribute('d', 'M20 200Q320 ' + c + ' 620 200');
    lash.style.opacity = k(shut, .85, 1); iris.setAttribute('transform', 'translate(' + mx * 150 * (1 - shut) + ' ' + (my * 90 * (1 - shut) + shut * 60) + ')');
    wcopy.style.transform = 'translate3d(0,' + -a * vh * .5 + 'px,0)'; wcopy.style.opacity = 1 - a; wcopy.style.visibility = a > .98 ? 'hidden' : '';
    eye.style.transform = small ? 'translate3d(0,' + -a * wcopy.offsetHeight * .92 + 'px,0)' : 'scale(' + mix(1, 1.1, a) + ')';
    words.forEach(function (w, i) { var q = ease(k(p, .3 + i * .08, .44 + i * .08)); w.style.opacity = q; w.style.transform = 'translate3d(' + (1 - q) * -60 + 'px,0,0)'; w.style.setProperty('--s', ease(k(p, .4 + i * .08, .48 + i * .08))); });
  }

  /* the index and the clauses */
  var tiles = $$('.index li'), index = $('.index'), iTop = 0, cls = $$('.cl').map(function (e) { return { e: e, num: $$('.num', e)[0], big: $$('.big', e)[0], rows: $$('.txt > p, .txt > ul > li, .txt > .callout, .txt > .contact', e), top: 0, h: 0, at: [] }; });
  function measure() {
    vh = innerHeight; small = innerWidth <= 820; topH = top.offsetHeight; full = root.scrollHeight - vh; if (index) iTop = index.getBoundingClientRect().top + scrollY; if (copy && !small) copy.style.opacity = '';
    cls.forEach(function (c) { var r = c.e.getBoundingClientRect(); c.top = r.top + scrollY; c.h = r.height; c.at = c.rows.map(function (x) { var t = x.style.transform; x.style.transform = ''; var v = x.getBoundingClientRect().top + scrollY; x.style.transform = t; return v; }); });
    dirty = true; kick();
  }
  function paintClause(c) {
    c.num.style.setProperty('--p', clamp((y + vh * .72 - c.top) / (c.h * .8)));
    var v = (y + vh / 2 - c.top - c.h / 2) / (vh + c.h); c.big.style.transform = 'translate3d(0,' + v * (small ? 40 : 110) + 'px,0) rotate(' + v * -34 + 'deg)';
    c.rows.forEach(function (r, i) { var q = 1 - ease(k(y + vh, c.at[i], c.at[i] + vh * .24)); if (r.tagName !== 'P') r.style.transform = q ? 'translate3d(' + (small ? 0 : q * 70) + 'px,' + q * 30 + 'px,0)' : ''; r.classList.toggle('on', c.at[i] < y + vh * .74); }); // rows slide, they never fade: the text can be read at any moment
  }
  var dirty = true, running = false;
  function kick() { if (!running) { running = true; requestAnimationFrame(frame); } }
  function frame() {
    var d = scrollY - y; y = Math.abs(d) < .4 || Math.abs(d) > vh * 2.5 ? scrollY : y + d * .22;
    var look = eye && pointer && y < topH; if (look) { mx += (tx - mx) * .12; my += (ty - my) * .12; } var still = !look || Math.abs(tx - mx) + Math.abs(ty - my) < .003;
    if (!dirty && d === 0 && still) { running = false; return; }
    var all = dirty; dirty = false; requestAnimationFrame(frame);
    bar.style.transform = 'scaleX(' + clamp(y / full) + ')';
    if (all || y < topH) { var p = clamp(y / Math.max(1, topH - vh)); if (sheet) paintDeed(p); else paintEye(p); }
    if (index && (all || y + vh > iTop)) tiles.forEach(function (t, i) { var q = 1 - ease(k(y + vh, iTop + 60 + i * 14, iTop + vh * .5 + i * 14)); t.style.transform = q ? 'translate3d(0,' + q * 130 + 'px,0) rotate(' + q * (i % 2 ? 7 : -7) + 'deg)' : ''; });
    cls.forEach(function (c) { if (all || (y + vh > c.top - 100 && y < c.top + c.h + 100)) paintClause(c); });
  }
  if (eye) addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; pointer = true; var r = eye.getBoundingClientRect(); tx = Math.max(-.6, Math.min(.6, (e.clientX - r.left - r.width / 2) / innerWidth)); ty = Math.max(-.6, Math.min(.6, (e.clientY - r.top - r.height / 2) / vh)); if (scrollY < topH) kick(); }, { passive: true });
  addEventListener('scroll', kick, { passive: true }); addEventListener('resize', measure); addEventListener('load', measure); if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  measure();
})();
