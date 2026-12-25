/* formats.html: the show of the twenty formats. The scroll, the remote, the arrow keys and a sideways swipe change the channel; a click on the phone plays its scene again. scroll.js does the counting. */
(function () {
  var S = window.SVScroll, show = document.querySelector('.show'), $$ = function (s) { return [].slice.call(show.querySelectorAll(s)); }; if (S.off) return;
  var fms = $$('.fm'), keys = $$('.keys button'), box = show.querySelector('.keys'), lcd = show.querySelector('.lcd'), step = $$('.updn button'), n = fms.length, on = -1, here = false, tall = matchMedia('(min-height: 600px)');
  function put(i) {
    if (i === on) return; on = i;
    fms.forEach(function (f, k) { f.classList.toggle('on', k === i); if (Math.abs(k - i) < 3) f.querySelectorAll('img[loading]').forEach(function (im) { im.removeAttribute('loading'); }); }); // the next covers are fetched before their turn
    keys.forEach(function (b, k) { b.setAttribute('aria-current', String(k === i)); });
    lcd.children[0].textContent = (i < 9 ? '0' : '') + (i + 1); lcd.children[1].textContent = keys[i].getAttribute('aria-label'); step[0].disabled = !i; step[1].disabled = i === n - 1;
    if (box.scrollWidth > box.clientWidth) box.scrollTo({ left: keys[i].offsetLeft - box.clientWidth / 2 + 25, behavior: 'smooth' });
  }
  function go(i) { if (i < 0 || i >= n) return; var top = show.getBoundingClientRect().top + scrollY, room = show.offsetHeight - innerHeight; scrollTo({ top: top + room * (i + .5) / n, behavior: 'instant' }); }
  keys.forEach(function (b, i) { b.addEventListener('click', function () { go(i); }); });
  step.forEach(function (b) { b.addEventListener('click', function () { go(on + +b.dataset.d); }); });
  show.addEventListener('click', function (e) { var ph = e.target.closest('.fm-ph'); if (!ph) return; var li = ph.parentNode; li.classList.remove('on'); void li.offsetWidth; li.classList.add('on'); });
  addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d && here && tall.matches && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); go(on + d); } });
  var from = null;
  show.addEventListener('touchstart', function (e) { var t = e.touches[0]; from = e.touches.length > 1 || e.target.closest('.remote') || t.clientX < 28 || t.clientX > innerWidth - 28 ? null : [t.clientX, t.clientY]; }, { passive: true });
  show.addEventListener('touchend', function (e) { if (!from) return; var t = e.changedTouches[0], x = t.clientX - from[0], y = t.clientY - from[1]; from = null; if (Math.abs(x) > 56 && Math.abs(x) > Math.abs(y) * 2) go(on + (x < 0 ? 1 : -1)); }, { passive: true });
  put(0);
  S.pin('.show', function (p, a, now) { here = now && p < 1; put(Math.min(n - 1, Math.floor(p * n))); });
  S.measure(); if (/^#f-/.test(location.hash)) addEventListener('load', function () { var i = fms.findIndex(function (f) { return '#' + f.id === location.hash; }); requestAnimationFrame(function () { go(i); }); });
})();
