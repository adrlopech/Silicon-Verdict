/* Home page: "What's wrong with your PC?", the name decoder (decoder.js) and "Ask for a Short". Nothing typed here leaves the page. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var moved = function () { dispatchEvent(new Event('resize')); }; // home.js measures the sections again

  /* symptoms */
  var fix = $('.fix'), tabs = $$('[role=tab]', fix), panels = $$('[role=tabpanel]', fix);
  function pick(i, focus) {
    tabs.forEach(function (t, k) { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; panels[k].classList.toggle('on', k === i); });
    if (focus) tabs[i].focus(); else if (tabs[i].parentNode.scrollWidth > tabs[i].parentNode.clientWidth) tabs[i].parentNode.scrollTo({ left: tabs[i].offsetLeft - 20, behavior: 'smooth' });
  }
  fix.classList.add('js');
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { pick(i); });
    t.addEventListener('keydown', function (e) { var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key], to = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : d ? (i + d + tabs.length) % tabs.length : -1; if (to > -1) { e.preventDefault(); pick(to, true); } });
  });
  pick(0);

  /* decoder */
  var form = $('.dec-form'), box = $('input', form), out = $('.dec-out'), sum = $('.dec-sum'), fam = $('.dec-fam'), timer;
  function show() {
    var r = window.SVDecode(box.value); out.textContent = ''; sum.textContent = '';
    if (!r) { fam.textContent = box.value.trim() ? 'Not a name we can read yet' : 'Type a name from the box or the shop'; sum.textContent = box.value.trim() ? 'It reads GeForce and Radeon cards, Ryzen and Intel Core chips, DDR memory, PCIe drives and 80 Plus power supplies.' : ''; moved(); return; }
    fam.textContent = r.family;
    r.pieces.forEach(function (p, i) {
      var li = document.createElement('li'), b = document.createElement('b'), k = document.createElement('strong'), d = document.createElement('p');
      li.style.setProperty('--n', i); b.textContent = p.t; k.textContent = p.k; d.textContent = p.d; li.append(b, k, d); out.append(li);
    });
    sum.textContent = r.sum + ' '; var a = document.createElement('a'); a.href = 'v/' + r.link + '.html'; a.textContent = 'See the Short'; sum.append(a); moved();
  }
  box.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(show, 220); });
  form.addEventListener('submit', function (e) { e.preventDefault(); clearTimeout(timer); show(); });
  $$('.dec-try button').forEach(function (b) { b.addEventListener('click', function () { box.value = b.textContent; show(); }); });
  show();

  /* ask for a Short */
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
})();
