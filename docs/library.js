/* library.html: the search box and the topic filters. Works on the cards already in the page; the search stays in the address (?q= and ?t=) so it can be shared, and goes nowhere else. */
(function () {
  var q = document.getElementById('q'), items = [].slice.call(document.querySelectorAll('.lib-list .grid > li')), chips = [].slice.call(document.querySelectorAll('.chips button')), n = document.querySelector('[data-n]'), none = document.querySelector('.none');
  var fold = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  var url = new URLSearchParams(location.search), topic = url.get('t') || '';
  if (!chips.some(function (c) { return c.dataset.t === topic; })) topic = '';
  q.value = url.get('q') || '';
  var hay = items.map(function (li) { return fold(li.dataset.q) + ' '; });
  function run(first) {
    var words = fold(q.value).split(/[^a-z0-9+.]+/).filter(Boolean), shown = 0;
    items.forEach(function (li, i) {
      var ok = (!topic || (' ' + li.dataset.t + ' ').indexOf(' ' + topic + ' ') > -1) && words.every(function (w) { return hay[i].indexOf(w.length > 3 ? w.replace(/(ing|s)$/, '') : w) > -1; });
      li.hidden = !ok; if (ok) shown++;
    });
    chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c.dataset.t === topic)); });
    n.textContent = shown + (shown === 1 ? ' Short' : ' Shorts') + (words.length || topic ? ' found' : ', newest first'); none.hidden = shown > 0;
    if (!first) { var p = new URLSearchParams(); if (q.value.trim()) p.set('q', q.value.trim()); if (topic) p.set('t', topic); history.replaceState(null, '', location.pathname + (String(p) ? '?' + p : '')); }
  }
  function change() { if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(function () { run(); }); else run(); }
  chips.forEach(function (c) { c.addEventListener('click', function () { topic = c.dataset.t; change(); }); });
  q.addEventListener('input', function () { run(); });
  q.form.addEventListener('submit', function (e) { e.preventDefault(); run(); document.querySelector('.lib-list').scrollIntoView(); });
  var more = document.querySelector('.pr-more');
  if (more) more.addEventListener('click', function () { var h = [].slice.call(document.querySelectorAll('.pr [data-more]')); h.forEach(function (li) { li.hidden = false; }); more.remove(); var a = h[0] && h[0].querySelector('a'); if (a) a.focus({ preventScroll: true }); });
  if (q.value || topic) run(true);
})();
