/* The small tools and the scroll of the home page, fix.html, decoder.html and questions.html, through scroll.js: "What's wrong with your PC?", the name decoder (decoder.js) and "Ask for a Short". Nothing typed here leaves the page. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var moved = function () { dispatchEvent(new Event('resize')); }; // home.js measures the sections again

  var S = window.SVScroll;

  /* symptoms: fix.html */
  var fix = $('.fix'); if (fix) (function () {
  var tabs = $$('[role=tab]', fix), panels = $$('[role=tabpanel]', fix);
  var held = matchMedia('(min-width: 821px) and (min-height: 700px), (max-width: 820px) and (min-height: 620px)'), at = -1;
  var parts = panels.map(function (p) { return { ob: $('.fx-ob', p), h: $('h3', p), li: $$('.fx-do li', p), v: $$('.fx-v li', p) }; });
  function go(i) { var t = fix.getBoundingClientRect().top + scrollY; scrollTo({ top: t + (i + .8) / tabs.length * (fix.offsetHeight - innerHeight), behavior: 'instant' }); }
  function pinned() { return !S.off && held.matches; }
  function choose(i, focus) { if (pinned()) { go(i); if (focus) tabs[i].focus({ preventScroll: true }); } else pick(i, focus); }
  function pick(i, focus) {
    at = i;
    tabs.forEach(function (t, k) { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; panels[k].classList.toggle('on', k === i); });
    if (focus) tabs[i].focus(); else if (tabs[i].parentNode.scrollWidth > tabs[i].parentNode.clientWidth) tabs[i].parentNode.scrollTo({ left: tabs[i].offsetLeft - 20, behavior: 'smooth' });
  }
  fix.classList.add('js');
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { choose(i); });
    t.addEventListener('keydown', function (e) { var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key], to = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : d ? (i + d + tabs.length) % tabs.length : -1; if (to > -1) { e.preventDefault(); choose(to, true); } });
  });
  pick(0);
  // held on screen, the scroll walks through the symptoms: the part flies in, the checks arrive one by one and the part flies out
  S.pin('.fix', function (p, near) {
    if (!pinned()) { if (fix.dataset.moved) { fix.dataset.moved = ''; parts.forEach(function (x) { [x.ob, x.h].concat(x.li, x.v).forEach(function (el) { el.style.translate = el.style.rotate = el.style.opacity = ''; }); }); } return; }
    fix.dataset.moved = '1';
    var n = tabs.length, pos = Math.min(p * n, n - .001), i = Math.floor(pos), q = pos - i, x = parts[i];
    if (i !== at) pick(i);
    if (!i) q = Math.max(q, near * .56); if (i === n - 1) q = Math.min(q, .84); // the first is already there on arrival, the last one stays
    var a = S.ease(S.clamp(q / .3)), z = S.clamp((q - .84) / .16); z = z * z;
    x.ob.style.translate = ((1 - a) * 70 - z * 80) + '% ' + ((1 - a) * -26 - z * 20) + '%'; x.ob.style.rotate = ((1 - a) * 38 - z * 26) + 'deg';
    x.h.style.translate = (1 - S.ease(S.clamp(q / .22))) * 60 + 'px 0';
    x.li.forEach(function (li, k) { var e = S.ease(S.clamp((q - .06 - k * .13) / .2)); li.style.opacity = e; li.style.translate = (1 - e) * 90 + 'px 0'; });
    x.v.forEach(function (li, k) { var e = S.ease(S.clamp((q - .12 - k * .08) / .24)); li.style.translate = '0 ' + (1 - e) * 170 + '%'; });
  });
  })();

  /* decoder: decoder.html */
  if ($('.dec')) (function () {
  var form = $('.dec-form'), box = $('input', form), out = $('.dec-out'), sum = $('.dec-sum'), fam = $('.dec-fam'), timer;
  var dec = $('.dec'), wideDec = matchMedia('(min-width: 900px) and (min-height: 700px)'), live = $('.dec [role=status]'), own = false, pieces = [], shown = 0;
  function show() {
    var r = window.SVDecode(box.value); out.textContent = ''; sum.textContent = '';
    if (!r) { fam.textContent = box.value.trim() ? 'Not a name we can read yet' : 'Type a name from the box or the shop'; sum.textContent = box.value.trim() ? 'It reads GeForce and Radeon cards, Ryzen and Intel Core chips, DDR memory, PCIe drives and 80 Plus power supplies.' : ''; moved(); return; }
    fam.textContent = r.family;
    r.pieces.forEach(function (p, i) {
      var li = document.createElement('li'), b = document.createElement('b'), k = document.createElement('strong'), d = document.createElement('p');
      li.style.setProperty('--n', i); b.textContent = p.t; k.textContent = p.k; d.textContent = p.d; li.append(b, k, d); out.append(li);
    });
    sum.textContent = r.sum + ' '; var a = document.createElement('a'); a.href = 'v/' + r.link + '.html'; a.textContent = 'See the Short'; sum.append(a); pieces = [].slice.call(out.children); S.kick(); if (!wideDec.matches || S.off) moved();
  }
  function mine() { own = true; shown = -1; live.setAttribute('aria-live', 'polite'); } // from here on the scroll no longer changes the name
  box.addEventListener('focus', mine); box.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(show, 220); });
  form.addEventListener('submit', function (e) { e.preventDefault(); mine(); clearTimeout(timer); show(); });
  $$('.dec-try button').forEach(function (b) { b.addEventListener('click', function () { mine(); box.value = b.textContent; show(); }); });
  show();
  // the scroll types a name, letter by letter, and pulls it apart; then the next one
  var NAMES = ['RTX 5070 Ti', 'Ryzen 7 9800X3D', 'DDR5-6000 CL30 2x16GB'];
  if (!S.off) { live.setAttribute('aria-live', 'off'); dec.classList.add('by-scroll'); }
  S.pin('.dec', function (p, near, here) {
    if (!here) { own = false; return; }
    var pin = wideDec.matches, pos = Math.min(p * NAMES.length, NAMES.length - .001), i = pin ? Math.floor(pos) : 0, q = pin ? pos - i : 1, open;
    if (own) open = 1;
    else if (!i) open = S.clamp((near - .45) / .55);
    else open = S.clamp((q - .3) / .3);
    if (!own && pin && i < NAMES.length - 1) open = Math.min(open, S.clamp((1 - q) / .1)); // the pieces close again before the next name
    if (!own) {
      if (i !== shown) { shown = i; box.value = NAMES[i]; show(); }
      var len = i ? Math.ceil(S.clamp(q / .3) * NAMES[i].length) : pin ? NAMES[0].length : Math.ceil(S.clamp((near - .2) / .4) * NAMES[0].length), txt = NAMES[i].slice(0, Math.max(1, len));
      if (box.value !== txt) box.value = txt;
    }
    if (!pin) { pieces.forEach(function (li) { li.style.translate = li.style.rotate = li.style.scale = ''; }); return; }
    var e = S.ease(open), mid = (pieces.length - 1) / 2;
    pieces.forEach(function (li, k) { li.style.translate = ((mid - k) * 101 * (1 - e)) + '% ' + ((1 - e) * 46 - Math.sin(open * Math.PI) * 16) + '%'; li.style.rotate = ((k - mid) * 7 * (1 - e)) + 'deg'; li.style.scale = .72 + .28 * e; li.style.opacity = own || !i ? '' : S.clamp((q - .06) / .1); });
    sum.style.opacity = open;
  });
  if (!S.off) S.add('.dec-out li', function (el, e, i) { if (!wideDec.matches) { el.style.translate = ((i % 2 ? 1 : -1) * 70 * (1 - e)) + '% 0'; el.style.rotate = ((i % 2 ? 1 : -1) * 8 * (1 - e)) + 'deg'; } }, { at: .3 });
  })();

  /* ask for a Short: questions.html */
  if ($('.req')) (function () {
  var req = $('.req'), what = $('#ask-what'), shapes = $$('.req-kind button'), l1 = $('.req-card b'), l2 = $('.req-card mark'), text = $('.req-text'), copy = $('.req-copy'), same = $('.req-same'), ok = $('.req-ok'), index = null, asked = false;
  var K = { whatif: ['What if', 'your PC had no GPU', '?'], versus: ['Which is better:', 'OLED or IPS', '?'], fix: ['How do I fix', 'a PC that turns itself off', '?'], decode: ['What does', 'X870E', ' mean?'] }, kind = 'whatif';
  function load() { if (asked) return; asked = true; fetch('library-index.json').then(function (r) { return r.json(); }).then(function (j) { index = j; draw(); }, function () { asked = false; }); }
  var STOP = ' the a an of to in is it my your you pc for and or if had with what how do does which better mean fix that i on have really at was no not were be has all '.split(' ');
  function find(s) {
    var w = s.toLowerCase().split(/[^a-z0-9]+/).filter(function (x) { return x && STOP.indexOf(x) < 0; }); if (!index || !w.length) return [];
    return index.map(function (v) { var t = ' ' + v.t.toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' '; return [w.filter(function (x) { return t.indexOf(' ' + x) > -1; }).length / w.length, v]; }).filter(function (x) { return x[0] >= .5; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, 2);
  }
  function draw() {
    var k = K[kind], own = what.value.trim().replace(/[?.!\s]+$/, ''), t = own || k[1];
    what.placeholder = k[1]; l1.textContent = k[0]; l2.textContent = t + k[2]; text.textContent = k[0] + ' ' + t + k[2]; $('.req-card').classList.toggle('long', t.length > 26);
    same.textContent = ''; var hit = own ? find(own) : [];
    if (hit.length) { same.append(document.createTextNode('Maybe already answered: ')); hit.forEach(function (h, i) { var a = document.createElement('a'); a.href = 'v/' + h[1].s + '.html'; a.textContent = h[1].t; if (i) same.append(document.createTextNode(' · ')); same.append(a); }); }
  }
  shapes.forEach(function (b) { b.addEventListener('click', function () { kind = b.dataset.k; shapes.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); draw(); }); });
  what.addEventListener('focus', load); what.addEventListener('input', function () { ok.textContent = ''; draw(); });
  copy.addEventListener('click', function () {
    var done = function () { ok.textContent = 'Copied. Paste it as a comment on the newest Short.'; }, fail = function () { getSelection().selectAllChildren(text); ok.textContent = 'Select the text above and copy it.'; };
    if (navigator.clipboard) navigator.clipboard.writeText(text.textContent).then(done, fail); else fail();
  });
  req.classList.add('js'); draw();

  var M = S.move, plate = $('.req-card img');
  S.add('.req-card', function (el, p) { var q = S.clamp(p / .5); q = 1 - S.ease(q); el.style.translate = (q * 60) + '% ' + (q * 30) + '%'; el.style.rotate = (q * 32 - (p - .5) * 14) + 'deg'; plate.style.translate = '0 ' + (30 - p * 60) + '%'; plate.style.rotate = ((p - .5) * -26) + 'deg'; }, { full: true });
  S.add('.req-side > *', M.left, { at: .38 }); S.add('.req-done li', M.fan);
  S.add('.faq > details', M.right, { at: .32 }); S.add('.trust', M.rise, { at: .3 }); S.add('.ask-side img', M.drift, { full: true });
  })();

  /* home */
  if ($('.doors')) { S.add('.wk-card', S.move.fan, { at: .42 }); S.add('.wk-d', S.move.fan, { at: .3 }); S.add('.wk-next', S.move.right, { at: .4 }); S.add('.dr li', S.move.fan, { at: .45 }); }
  S.add('.next b', S.move.left, { at: .5 }); S.add('.next img', S.move.drift, { full: true });
  S.measure();
})();
