/* library.html: the search box and the topic filters (with one of them the shelves open into a wall of results), the arrows of each shelf and the Short taken off it, whose answer opens here.
   Works on the cards already in the page; the search stays in the address (?q= and ?t=) so it can be shared, and goes nowhere else. Without this file every cover is a plain link to its page. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var S = window.SVScroll, calm = !S || S.off, q = $('#q'), books = $('.books'), items = $$('.books li'), chips = $$('.chips button'), n = $('[data-n]'), none = $('.none');
  var fold = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  var url = new URLSearchParams(location.search), topic = url.get('t') || '';
  if (!chips.some(function (c) { return c.dataset.t === topic; })) topic = '';
  q.value = url.get('q') || '';
  var hay = items.map(function (li) { var t = fold(li.dataset.q + ' ' + li.textContent); return t + ' ' + t.replace(/-/g, '') + ' '; }), still = n.textContent;
  function run(first) {
    var words = fold(q.value).split(/[^a-z0-9+.]+/).filter(Boolean), shown = 0, flat = !!(topic || words.length);
    items.forEach(function (li, i) {
      var ok = (!topic || (' ' + li.dataset.t + ' ').indexOf(' ' + topic + ' ') > -1) && words.every(function (w) { return hay[i].indexOf(w.length > 3 ? w.replace(/(ing|s)$/, '') : w) > -1; });
      li.hidden = !ok; if (ok) shown++;
    });
    books.classList.toggle('flat', flat);
    chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c.dataset.t === topic)); });
    n.textContent = flat ? shown + (shown === 1 ? ' Short' : ' Shorts') + ' found, newest first' : still; none.hidden = shown > 0;
    if (!first) { var p = new URLSearchParams(); if (q.value.trim()) p.set('q', q.value.trim()); if (topic) p.set('t', topic); history.replaceState(null, '', location.pathname + (String(p) ? '?' + p : '')); }
    if (!flat) arrows();
  }
  function change() { if (document.startViewTransition && !calm) document.startViewTransition(function () { run(); }); else run(); }
  chips.forEach(function (c) { c.addEventListener('click', function () { topic = c.dataset.t; change(); }); });
  q.addEventListener('input', function () { run(); });
  q.form.addEventListener('submit', function (e) { e.preventDefault(); run(); $('.lib-list').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); });

  /* the arrows of each shelf */
  var rows = $$('.shelf').map(function (el) { var x = $('.row-x', el), b = $$('.shelf-go button', el); b.forEach(function (k) { k.addEventListener('click', function () { x.scrollBy({ left: k.dataset.d * x.clientWidth * .75, behavior: calm ? 'auto' : 'smooth' }); }); }); x.addEventListener('scroll', function () { edge(r); }, { passive: true }); var r = { el: el, x: x, b: b }; return r; });
  function edge(r) { var left = r.x.scrollLeft, room = r.x.scrollWidth - r.x.clientWidth; r.b[0].disabled = left < 4; r.b[1].disabled = left > room - 4; }
  function arrows() { rows.forEach(function (r) { r.el.classList.toggle('fits', r.x.scrollWidth <= r.x.clientWidth + 4); edge(r); }); }
  addEventListener('resize', arrows);

  /* a Short off the shelf */
  var dlg = $('.book'), pic = $('.bk-cover img'), at = null, go = $$('.bk-nav button');
  function list() { var on = items.filter(function (li) { return !li.hidden && $('.cd-a', li); }); return books.classList.contains('flat') ? on.sort(function (a, b) { return a.style.getPropertyValue('--i') - b.style.getPropertyValue('--i'); }) : on; }
  function fill(li) {
    var a = $('.cd', li), yt = 'https://www.youtube.com/shorts/' + li.dataset.v, l = list(), i = l.indexOf(li); at = li;
    pic.src = $('img', li).src; $('.bk-cover').href = $('.bk-yt').href = yt; $('.bk-more').href = a.href; $('#bk-t').textContent = $('b', a).textContent; $('.bk-a').textContent = $('.cd-a', li).textContent;
    $('.bk-s').textContent = $('small', a).textContent; go[0].disabled = i < 1; go[1].disabled = i > l.length - 2; dlg.scrollTop = 0;
  }
  function morph(from, act, to) { // the cover itself travels between the shelf and the open book
    if (!document.startViewTransition || calm) { act(); return; }
    from.style.viewTransitionName = 'cover'; var t = document.startViewTransition(function () { from.style.viewTransitionName = ''; act(); to().style.viewTransitionName = 'cover'; });
    t.finished.finally(function () { from.style.viewTransitionName = to().style.viewTransitionName = ''; });
  }
  if (dlg && dlg.showModal) {
    books.addEventListener('click', function (e) {
      var a = e.target.closest('.cd'), li = a && a.parentNode; if (!li || !$('.cd-a', li) || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault();
      morph($('.cd-img', li), function () { fill(li); dlg.showModal(); $('#bk-t').focus({ preventScroll: true }); document.documentElement.classList.add('has-book'); }, function () { return $('.bk-cover'); });
    });
    var shut = function () { var li = at, r = li.getBoundingClientRect(), seen = r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; var end = function () { dlg.close(); $('.cd', li).focus({ preventScroll: seen }); }; if (seen) morph($('.bk-cover'), end, function () { return $('.cd-img', li); }); else end(); };
    dlg.addEventListener('close', function () { document.documentElement.classList.remove('has-book'); }); dlg.addEventListener('cancel', function (e) { e.preventDefault(); shut(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) shut(); }); $('.bk-x').addEventListener('click', shut);
    var step = function (d) { var l = list(), li = l[l.indexOf(at) + d]; if (!li) return; fill(li); $('.cd', li).scrollIntoView({ block: 'nearest', inline: 'center' }); };
    go.forEach(function (b) { b.addEventListener('click', function () { step(+b.dataset.d); }); });
    dlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1); });
  }

  var more = $('.pr-more');
  if (more) more.addEventListener('click', function () { var h = $$('.pr [data-more]'); h.forEach(function (li) { li.hidden = false; }); more.remove(); var a = h[0] && h[0].querySelector('a'); if (a) a.focus({ preventScroll: true }); });
  if (q.value || topic) run(true); else arrows();
  if (calm) return;
  S.add('.lib-top h1 span', function (el, p) { el.style.translate = (-p * 40) + '% 0'; }, { out: true });
  S.add('.lib-top h1 mark', function (el, p) { el.style.translate = (p * 30) + '% 0'; el.style.rotate = (p * 7) + 'deg'; }, { out: true });
  S.add('.tp', function (el, p, i) { el.style.translate = [40, -90, 70, -30][i] * p + 'px ' + [0, -160, -60, -220][i] * p + 'px'; el.style.rotate = [3, -26, 18, 40][i] * p + 'deg'; }, { out: true });
  // the covers of a shelf stand up one after the other as it comes in
  S.add('.shelf li', function (el, e, i, o) { var k = S.clamp(e * 1.7 - (Math.min(1, Math.max(-1, o)) + 1) * .3); el.style.rotate = k < 1 ? (1 - k) * -16 + 'deg' : ''; }, { at: .4 });
  S.add('.shelf-h h2', S.move.left, { at: .3 }); S.add('.end', function (el, e) { el.style.translate = (1 - e) * 160 + 'px 0'; }, { at: .5 });
  S.add('.pr li', S.move.fan, { at: .34 }); S.add('.proof h2 mark', S.move.mark, { at: .55 }); S.measure();
})();
