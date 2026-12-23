/* The scroll-driven parts of Under the hood. No dependencies, nothing from a third party, nothing stored. One loop reads the scroll, eases it and moves only the
   section on screen: the bonnet, the dealt cards, the clock (the scroll is the playhead), the pile of rules, the strips, the wall of games, the request of the LLM layer,
   the slabs of the stack, the code window and the timeline. It sleeps when nothing moves. With reduced motion it does nothing: the page is complete without it. */
(function () {
  var root = document.documentElement; if (!root.classList.contains('fx')) return;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); }, k = function (v, a, b) { return clamp((v - a) / (b - a), 0, 1); }, ease = function (t) { return t * t * (3 - 2 * t); }, mix = function (a, b, t) { return a + (b - a) * t; };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var vh = innerHeight, vw = innerWidth, y = scrollY, small = false;

  /* 1 the bonnet */
  var hood = $('.hood'), lid = $('.lid'), bay = $('.bay'), parts = $$('.part'), spin = $$('.spin img'), ports = $$('.ports li');
  var FROM = [[0, 40, 0], [-30, 0, 0], [30, 0, 0], [20, -40, 60], [-20, -40, -50]];
  function paintHood(p) {
    var a = ease(k(p, .03, .72)), b = ease(k(p, .3, .95));
    lid.style.transform = 'rotateX(' + a * 92 + 'deg)'; lid.style.visibility = a > .985 ? 'hidden' : '';
    parts.forEach(function (o, i) { var f = FROM[i], q = 1 - b; o.style.transform = 'translate(-50%,-50%) translate3d(' + f[0] * q + 'vw,' + (f[1] * q + (p - .9) * -8) + 'vh,0) rotate(calc(var(--r, 0deg) + ' + f[2] * q + 'deg)) scale(' + mix(.8, 1, b) + ')'; });
    spin.forEach(function (o, i) { o.style.transform = 'rotate(' + p * (i ? -900 : 900) + 'deg)'; });
    ports.forEach(function (o, i) { var q = 1 - ease(k(p, .42 + i * .03, .72 + i * .03)); o.style.transform = q ? 'translate3d(0,' + q * 220 + 'px,0)' : ''; });
  }
  $('.ports').addEventListener('focusin', function () { if (hood.getBoundingClientRect().bottom > vh * 1.2) scrollTo({ top: hood.offsetTop + hood.offsetHeight - vh, behavior: 'instant' }); }); // tabbing opens it

  /* 2 the cards of the series */
  var deal = $('.deal'), cards = $$('.dl');
  function paintDeal(b) { var q = 1 - ease(k(y + vh, b.top + vh * .05, b.top + vh * .75)); cards.forEach(function (c, i) { c.style.transform = q > .001 ? 'translate3d(' + (small ? 0 : (2 - i) * 46 * q) + '%,' + (90 + Math.abs(i - 2) * 26) * q + 'px,0) rotate(' + (i - 2) * 8 * q + 'deg)' : ''; }); }

  /* 3 the clock */
  var clock = $('.clock'), pin = $('.clock-pin'), run = el('div', 'clock-run'); clock.insertBefore(run, pin); run.appendChild(pin);
  var SC = [[0, 2.2, 'Scene 1 · hook'], [2.4, 5.1, 'Scene 2 · tier board'], [5.3, 8.5, 'Scene 3 · control center']], END = 8.7;
  var WORDS = [[0, 'One'], [.3, 'of'], [.52, 'these'], [.9, 'gets'], [1.25, 'an'], [1.5, 'F.', 2.2], [2.4, 'Watch'], [2.85, 'the'], [3.15, 'S-tier'], [3.65, 'slot'], [4.02, 'fill'], [4.38, 'last.', 5.1], [5.3, 'Airplane'], [5.95, 'mode'], [6.4, 'cuts'], [6.8, 'Wi-Fi'], [7.25, 'and'], [7.6, 'Bluetooth.', 8.5]].map(function (w, i, a) { return { t: w[0], w: w[1], e: w[2] || a[i + 1][0] }; });
  var CAPS = [[0, 3], [3, 6], [6, 9], [9, 12], [12, 15], [15, 18]], ACT = [[1.5, 2.2, 'select “F”', 'select'], [3.65, 5.05, 'drag chip → S', 'drag'], [5.95, 6.35, 'click', 'click'], [6.4, 8.5, 'toggle', 'toggle']];
  // where the cursor is: second, x and y in % of the phone, 1 = pressed
  var PTR = [[0, 92, 74, 0], [1.3, 50, 62, 0], [1.5, 50, 49, 1], [2.1, 88, 50, 0], [2.6, 78, 66, 0], [3.5, 52, 73, 0], [3.65, 52, 73, 1], [4.6, 48, 28, 1], [4.8, 48, 28, 0], [5.4, 60, 60, 0], [5.95, 80, 34, 0], [6.3, 80, 34, 1], [6.7, 80, 34, 0], [7.4, 88, 64, 0], [9, 88, 64, 0]];
  var ph = $('.ph'), scenes = $$('.sc', ph), cap = $('.cap'), ptr = $('.ptr'), chip = $('.chip'), slot = $('.slot'), tg = $$('.tg'), live = $('.live'), lane = el('div', 'lane'), acts = $$('.acts li'), PX = 190, wEls, aEls, capOn = -1, drop = null;
  ['Scenes', 'Narration', 'Captions', 'Cursor'].forEach(function (n) { live.appendChild(el('span', 'tag', n)); }); live.appendChild(lane); live.appendChild(el('span', 'head'));
  function build() {
    PX = small ? 150 : 190; lane.textContent = '';
    var put = function (row, a, b, text) { var e = el('i', 'L' + row, text); e.style.left = a * PX + 'px'; e.style.width = (b - a) * PX - 4 + 'px'; lane.appendChild(e); return e; };
    SC.forEach(function (s) { put(0, s[0], s[1], s[2]); });
    wEls = WORDS.map(function (w) { var e = put(1, w.t, w.e, w.w); e.style.padding = 0; e.style.fontSize = small ? '.74rem' : ''; return e; });
    CAPS.forEach(function (c) { put(2, WORDS[c[0]].t, WORDS[c[1] - 1].e, WORDS.slice(c[0], c[1]).map(function (w) { return w.w.toUpperCase(); }).join(' ')).style.padding = 0; });
    aEls = ACT.map(function (a) { var e = put(3, a[0], a[1], a[2]); if (a[3] === 'click') { e.style.padding = 0; e.style.justifyContent = 'center'; } return e; });
    var tags = $$('.tag', live), rows = small ? [10, 50, 90, 130] : [16, 70, 124, 178]; tags.forEach(function (t, i) { t.style.top = rows[i] + 'px'; });
  }
  function paintClock(p) {
    var t = k(p, .1, .97) * END, play = p > .085; ph.classList.toggle('play', play);
    lane.style.transform = 'translate3d(' + (live.offsetWidth * .3 - t * PX) + 'px,0,0)';
    var now = -1; WORDS.forEach(function (w, i) { var on = play && t >= w.t && t < w.e; wEls[i].classList.toggle('on', on); if (t >= w.t) now = i; });
    ACT.forEach(function (a, i) { var on = play && t >= a[0] && t < a[1]; aEls[i].classList.toggle('on', on); acts[i].classList.toggle('on', on); });
    scenes.forEach(function (s, i) { s.classList.toggle('on', play && t >= SC[i][0] && (t < SC[i][1] + .15 || i === 2)); });
    scenes[0].classList.toggle('sel', t >= 1.5);
    var c = 0; CAPS.forEach(function (x, i) { if (now >= x[0]) c = i; });
    if (c !== capOn) { capOn = c; cap.textContent = ''; WORDS.slice(CAPS[c][0], CAPS[c][1]).forEach(function (w) { cap.appendChild(el('span', '', w.w)); cap.appendChild(document.createTextNode(' ')); }); }
    [].forEach.call(cap.children, function (s, i) { s.classList.toggle('on', play && CAPS[c][0] + i === now); }); cap.style.opacity = play ? 1 : 0;
    var n = 0; while (n < PTR.length - 2 && t >= PTR[n + 1][0]) n++;
    var A = PTR[n], B = PTR[n + 1], q = ease(k(t, A[0], B[0])); ptr.style.opacity = play ? 1 : 0; ptr.classList.toggle('hit', !!A[3]);
    ptr.style.transform = 'translate3d(' + mix(A[1], B[1], q) * ph.clientWidth / 100 + 'px,' + mix(A[2], B[2], q) * ph.clientHeight / 100 + 'px,0) scale(' + (A[3] ? .88 : 1) + ')';
    if (!drop) { drop = [slot.offsetLeft + slot.offsetParent.offsetLeft * 0 + slot.offsetWidth / 2 - chip.offsetLeft - 0, slot.offsetTop - chip.offsetTop]; }
    var d = ease(k(t, 3.65, 4.6)); chip.style.transform = 'translate(' + (-50 * (1 - d)) + '%,0) translate(' + (drop[0] - chip.offsetWidth / 2) * d + 'px,' + drop[1] * d + 'px) rotate(' + Math.sin(d * Math.PI) * -9 + 'deg)';
    tg[0].classList.toggle('on', t >= 6.3); tg[1].classList.toggle('on', t < 6.8); tg[2].classList.toggle('on', t < 7.6);
  }

  /* 4 the pile of rules */
  var pile = $('.pile'), rl = $$('.rl'), rTop = [];
  function paintPile() { rl.forEach(function (r, i) { var next = rTop[i + 1]; if (next === undefined) return; var q = k(y, next - vh, next - 100); r.style.transform = q ? 'scale(' + (1 - q * .07) + ') rotate(' + q * (i % 2 ? 1 : -1) * 1.2 + 'deg)' : ''; }); }

  /* 5 the strips */
  var amb = $('.amb'), strips = $$('.amb-row'); strips.forEach(function (r) { var u = r.firstElementChild; for (var i = 0; i < 2; i++) { var c = u.cloneNode(true); c.setAttribute('aria-hidden', 'true'); r.appendChild(c); } });

  /* 6 the wall of games: each row repeats so that it covers the screen while it slides */
  var wall = $('.wall'), wallIn = el('div', 'wall-in'), rows = $$('.wrow'); rows.forEach(function (r) { wallIn.appendChild(r); var own = $$('a', r); for (var i = 0; i < 2; i++) own.forEach(function (a) { var c = a.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.tabIndex = -1; r.appendChild(c); }); }); wall.appendChild(wallIn);

  /* 7 the request */
  var llm = $('.llm'), steps = $$('.cascade li'), rack = $('.rack'), req = $('.req'), models = $$('.models li'), gates = $$('.gt'), done = $('.done'), stops = [], stepOn = -1;
  function paintLLM(p) {
    var s = k(p, .04, .96) * 5, i = Math.min(4, Math.floor(s)), at = Math.min(5, i + 1), u = ease(k(s - i, .0, .42));
    var from = stops[i], to = stops[at]; if (from) { var arc = Math.sin(u * Math.PI) * (i < 3 ? -46 : 0); req.style.transform = 'translate3d(' + (mix(from[0], to[0], u) + arc) + 'px,' + mix(from[1], to[1], u) + 'px,0)'; }
    var st = [s > .7, s > 1.7, s > 2.5];
    models.forEach(function (m, j) { m.classList.toggle('bad', j < 2 && st[j]); m.classList.toggle('good', j === 2 && st[2]); m.classList.toggle('now', i < 3 && j === i && !(j < 2 && st[j])); });
    gates[0].classList.toggle('ok', s > 3.45); gates[1].classList.toggle('ok', s > 4.35); done.classList.toggle('ok', s > 4.6); req.classList.toggle('ok', s > 2.5); req.textContent = s > 2.5 ? 'JSON' : small ? 'ask' : 'script?';
    if (i !== stepOn) { stepOn = i; steps.forEach(function (e, j) { e.classList.toggle('on', j === i); }); }
  }
  
  /* 8 the slabs */
  var stack = $('.stack'), slabsIn = $('.slabs'), layers = $$('.layer'), layOn = -1, slabs = layers.map(function (l) { var s = el('div', 'slab'); $$('.lg .mono', l).forEach(function (m) { s.appendChild(m.cloneNode(true)); }); slabsIn.appendChild(s); return s; });
  function paintStack(p) {
    var open = ease(k(p, 0, .14)), s = k(p, .1, .98) * 5, n = Math.min(4, Math.floor(s)), H = slabs[0].offsetHeight, gap = mix(H * .06, H * (small ? .2 : .32), open);
    slabs.forEach(function (e, i) { var near = 1 - Math.min(1, Math.abs(s - .5 - i) / .75), z = (2 - i) * gap; e.style.zIndex = 5 - i; e.style.transform = 'translate3d(' + ease(near) * -H * .3 * open + 'px,' + -z + 'px,0) rotateX(58deg) rotateZ(-38deg)'; });
    if (n !== layOn) { layOn = n; layers.forEach(function (l, i) { l.classList.toggle('on', i === n); slabs[i].classList.toggle('on', i === n); }); }
  }

  /* 9 the window, 11 the timeline */
  var map = $('.map'), ide = $('.ide'), log = $('.log'), ctl = $('.ctl'), rowsLog = $$('.ctl-i'), counts = $$('[data-count], [data-to]');
  new MutationObserver(function () { requestAnimationFrame(measure); }).observe(ctl, { attributes: true, subtree: true, attributeFilter: ['hidden'] });
  $$('.map details').forEach(function (d) { d.addEventListener('toggle', function () { requestAnimationFrame(measure); }); }); $('.cmdtabs').addEventListener('click', function () { requestAnimationFrame(measure); });

  var list = [
    [hood, function (b) { paintHood(pr(b)); }], [deal, paintDeal], [run, function (b) { paintClock(pr(b)); }], [pile, paintPile],
    [amb, function (b) { var q = y + vh - b.top; strips[0].style.transform = 'translate3d(' + -q * .5 + 'px,0,0)'; strips[1].style.transform = 'translate3d(' + (q * .5 - strips[1].offsetWidth / 3) + 'px,0,0)'; }],
    [wall, function (b) { var q = (y + vh - b.top) / (vh + b.h) - .5; rows.forEach(function (r, i) { r.style.transform = 'translate3d(' + ((i % 2 ? 1 : -1) * q * 900 - r.offsetWidth / 2 + 1350) + 'px,0,0)'; }); }],
    [llm, function (b) { paintLLM(pr(b)); }], [stack, function (b) { paintStack(pr(b)); }],
    [map, function (b) { var q = 1 - ease(k(y + vh, b.top + vh * .3, b.top + vh * 1.05)); ide.style.transform = q ? 'rotateX(' + q * 38 + 'deg) scale(' + (1 - q * .12) + ')' : ''; }],
    [log, function () { var top = ctl.getBoundingClientRect(), line = vh * .68 - top.top; ctl.style.setProperty('--p', clamp(line / top.height, 0, 1)); rowsLog.forEach(function (r) { if (!r.hidden) r.classList.toggle('on', r.offsetTop + 20 < line); }); }]
  ].map(function (x) { return { el: x[0], f: x[1], top: 0, h: 0 }; });
  function pr(b) { return clamp((y - b.top) / Math.max(1, b.h - vh), 0, 1); }
  function measure() {
    vh = innerHeight; vw = innerWidth; var s = vw <= 820; if (s !== small || !wEls) { small = s; build(); } drop = null;
    (vw <= 1180 ? ['429', '503', '200'] : ['429 · parked', '503 · rests 25 s', '200 · answered']).forEach(function (t, i) { $('em', models[i]).textContent = t; });
    list.forEach(function (b) { var r = b.el.getBoundingClientRect(); b.top = r.top + scrollY; b.h = r.height; });
    var at = list[3].top; rl.forEach(function (r, i) { rTop[i] = at; at += r.offsetHeight + parseFloat(getComputedStyle(pile).rowGap || 0); });
    var mid = function (e, x) { return [e.offsetLeft + e.offsetWidth * x, e.offsetTop + e.offsetHeight / 2]; }, m = models[0], x = m.offsetLeft + m.offsetWidth * (small ? .73 : vw <= 1180 ? .68 : .6);
    stops = [[x, -10]].concat(models.slice(0, 3).map(function (e) { return [x, e.offsetTop + e.offsetHeight / 2]; }), [mid(gates[0], .5), mid(gates[1], .5)]); stops[4][1] -= gates[0].offsetHeight / 2; stops[5][1] -= gates[1].offsetHeight / 2;
    dirty = true; kick();
  }
  var dirty = true, running = false;
  function kick() { if (!running) { running = true; requestAnimationFrame(frame); } }
  function frame() {
    var d = scrollY - y; y = Math.abs(d) < .4 || Math.abs(d) > vh * 2.5 ? scrollY : y + d * .22;
    if (!dirty && d === 0) { running = false; return; }
    var all = dirty; dirty = false; requestAnimationFrame(frame);
    list.forEach(function (b) { if (all || (y + vh > b.top - 200 && y < b.top + b.h + 200)) b.f(b); });
  }
  addEventListener('scroll', kick, { passive: true }); addEventListener('resize', measure); addEventListener('load', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) {
    if (!e.isIntersecting) return; io.unobserve(e.target); var t = e.target; t.classList.add('in');
    var to = +(t.getAttribute('data-count') || t.getAttribute('data-to')); if (!to) return;
    var t0 = performance.now(); (function step(n) { var q = clamp((n - t0) / 900, 0, 1); t.textContent = Math.round(to * (1 - Math.pow(1 - q, 3))); if (q < 1) requestAnimationFrame(step); })(t0);
  }); }, { rootMargin: '0px 0px -18% 0px' });
  $$('.h2').concat(counts, $('.cmds')).forEach(function (e) { io.observe(e); });
  measure();
})();
