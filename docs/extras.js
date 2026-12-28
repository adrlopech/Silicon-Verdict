/* "Ask for a Short", the doors of the home page and the link that closes every page, moved by scroll.js. Nothing typed here leaves the page. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  var S = window.SVScroll;

  /* ask for a Short: index.html */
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
    what.placeholder = k[1]; l1.textContent = k[0]; l2.textContent = t + k[2]; text.textContent = k[0] + ' ' + t + k[2]; $('.req-card').classList.toggle('long', t.length > 26); $$('.req-obs img').forEach(function (im) { im.classList.toggle('on', im.dataset.k === kind); });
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

  var M = S.move, plate = $('.req-obs');
  S.add('.req-card', function (el, p) { var q = S.clamp(p / .5); q = 1 - S.ease(q); el.style.translate = (q * 60) + '% ' + (q * 30) + '%'; el.style.rotate = (q * 32 - (p - .5) * 14) + 'deg'; plate.style.translate = '0 ' + (18 - p * 36) + '%'; plate.style.rotate = ((p - .5) * -20) + 'deg'; }, { full: true });
  S.add('.req-side > *', M.left, { at: .38 }); S.add('.req-done li', M.fan);
  })();

  /* home */
  if ($('.doors')) { S.add('.wk-card', S.move.right, { at: .3 }); S.add('.wk-next', S.move.left, { at: .4 }); S.add('.wk-d', S.move.fan, { at: .3 }); S.add('.dr li', S.move.fan, { at: .45 }); }
  S.add('.next b', S.move.left, { at: .5 }); S.add('.next img', S.move.drift, { full: true });
  S.measure();
})();
