/* questions.html: the monitor that answers the notes and the name decoder (decoder.js), both moved by the scroll (scroll.js). Nothing typed here leaves the page. */
(function () {
  var S = window.SVScroll, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  /* the desk: the scroll goes through the nine notes and a click takes you to one */
  var desk = $('.desk'), qs = $$('.q'), notes = $$('.notes button'), box = $('.notes'), n = qs.length, on = -1;
  if (!S.off) {
    var put = function (i) {
      if (i === on) return; on = i;
      qs.forEach(function (q, k) { q.classList.toggle('on', k === i); }); notes.forEach(function (b, k) { if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      if (box.scrollWidth > box.clientWidth) box.scrollTo({ left: notes[i].offsetLeft - box.clientWidth / 2 + 42, behavior: 'smooth' });
    };
    var go = function (i) { scrollTo({ top: desk.getBoundingClientRect().top + scrollY + (desk.offsetHeight - innerHeight) * (i + .5) / n, behavior: 'instant' }); };
    notes.forEach(function (b, i) { b.addEventListener('click', function () { $('.qs').setAttribute('aria-live', 'polite'); go(i); }); });
    put(0); S.pin('.desk', function (p) { put(Math.min(n - 1, Math.floor(p * n))); });
    if (/^#q-\d$/.test(location.hash)) addEventListener('load', function () { requestAnimationFrame(function () { go(+location.hash.slice(3) - 1); }); });
    S.add('.dw', S.move.zig, { at: .35 }); S.add('.cab h2 mark', S.move.mark, { at: .4 });
  }

  /* the decoder */
  var form = $('.dec-form'), input = $('input', form), out = $('.dec-out'), sum = $('.dec-sum'), fam = $('.dec-fam'), pic = $('.dec-pic'), tries = $$('.dec-try button'), timer;
  var dec = $('.dec'), wide = matchMedia('(min-width: 900px) and (min-height: 740px)'), live = $('.dec [role=status]'), own = false, pieces = [], shown = 0;
  var PIC = [[/graphics/, 'gpu', 1000, 539], [/processor/, 'cpu', 460, 481], [/Memory/, 'ram', 640, 337], [/Drive/, 'ssd', 560, 220], [/Power/, 'psu', 560, 383]];
  function show() {
    var r = window.SVDecode(input.value); out.textContent = ''; sum.textContent = ''; pieces = [];
    tries.forEach(function (b) { b.setAttribute('aria-pressed', String(b.textContent === input.value)); });
    if (!r) { fam.textContent = input.value.trim() ? 'Not a name we can read yet' : 'Type a name from the box or the shop'; sum.textContent = input.value.trim() ? 'It reads GeForce and Radeon cards, Ryzen and Intel Core chips, DDR memory, PCIe drives and 80 Plus power supplies.' : ''; S.measure(); return; }
    fam.textContent = r.family; var im = PIC.filter(function (x) { return x[0].test(r.family); })[0]; if (pic.getAttribute('src') !== 'assets/parts/' + im[1] + '.webp') { pic.width = im[2]; pic.height = im[3]; pic.src = 'assets/parts/' + im[1] + '.webp'; }
    r.pieces.forEach(function (p, i) {
      var li = document.createElement('li'), b = document.createElement('b'), k = document.createElement('strong'), d = document.createElement('p');
      li.style.setProperty('--n', i); li.style.setProperty('--c', Math.max(0, p.t.length - 3) + Math.max(0, r.pieces.length - 4)); b.textContent = p.t; k.textContent = p.k; d.textContent = p.d; li.append(b, k, d); out.append(li);
    });
    sum.textContent = r.sum + ' '; var a = document.createElement('a'); a.href = 'v/' + r.link + '.html'; a.textContent = 'See the Short'; sum.append(a); pieces = [].slice.call(out.children); S.kick(); if (!wide.matches || S.off) S.measure();
  }
  function mine() { own = true; shown = -1; dec.classList.add('tap'); live.setAttribute('aria-live', 'polite'); } // from here on the scroll no longer changes the name
  input.addEventListener('focus', mine); input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(show, 220); });
  form.addEventListener('submit', function (e) { e.preventDefault(); mine(); clearTimeout(timer); show(); });
  tries.forEach(function (b) { b.addEventListener('click', function () { mine(); input.value = b.textContent; show(); }); });
  show();
  // the scroll types a name, letter by letter, and pulls it apart on the shelf; then the next one
  var NAMES = ['RTX 5070 Ti', 'Ryzen 7 9800X3D', 'DDR5-6000 CL30 2x16GB'];
  if (!S.off) live.setAttribute('aria-live', 'off');
  S.pin('.dec', function (p, near, here) {
    if (!here) { own = false; dec.classList.remove('tap'); return; }
    var pin = wide.matches, pos = Math.min(p * NAMES.length, NAMES.length - .001), i = pin ? Math.floor(pos) : 0, q = pin ? pos - i : 1, open;
    if (own) open = 1; else if (!i) open = S.clamp((near - .45) / .5); else open = S.clamp((q - .24) / .28);
    if (!own && pin && i < NAMES.length - 1) open = Math.min(open, S.clamp((1 - q) / .1)); // the pieces close again before the next name
    if (!own) {
      if (i !== shown) { shown = i; input.value = NAMES[i]; show(); }
      var len = i ? Math.ceil(S.clamp(q / .24) * NAMES[i].length) : pin ? NAMES[0].length : Math.ceil(S.clamp((near - .2) / .4) * NAMES[0].length), txt = NAMES[i].slice(0, Math.max(1, len));
      if (input.value !== txt) input.value = txt;
    }
    var e = S.ease(open), mid = (pieces.length - 1) / 2; if (!pin) e = 1;
    pieces.forEach(function (li, k) { var b = li.firstChild; b.style.translate = ((mid - k) * 100 * (1 - e)) + '% ' + (-Math.sin(open * Math.PI) * (pin ? 14 : 0)) + '%'; b.style.rotate = ((k - mid) * 5 * (1 - e)) + 'deg'; b.style.scale = .8 + .2 * e; b.style.transformOrigin = '50% 100%'; b.style.opacity = own || !i || !pin ? '' : S.clamp((q - .06) / .1); [1, 2].forEach(function (c) { li.children[c].style.opacity = e; }); });
    sum.style.opacity = pin ? open : ''; pic.style.translate = ((1 - e) * 60) + '% 0'; pic.style.opacity = e;
  });
  if (!S.off) S.add('.dec-out li', function (el, e, i) { if (!wide.matches) el.style.translate = ((i % 2 ? 1 : -1) * 60 * (1 - e)) + '% 0'; else el.style.translate = ''; }, { at: .3 });
  S.measure();
})();
