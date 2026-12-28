/* pipeline.html: the scroll moves the line. `pos` counts machines: at 3 the light of the third one is in the middle of the card. scroll.js does the counting. */
(function () {
  var S = window.SVScroll, line = document.querySelector('.line'), $$ = function (s) { return [].slice.call(line.querySelectorAll(s)); }; if (S.off) return;
  var track = $$('.track')[0], mcs = $$('.mc'), cards = $$('.stp .card'), txs = [$$('.intro')[0]].concat($$('.tx')), stps = $$('.stp'), keys = $$('.dock button'), panel = $$('.panel')[0], wall = $$('.wall')[0], legs = $$('.belt i')[0], twin = $$('.twin')[0], blank = $$('.blank')[0], film = $$('.c5 img'), slips = $$('.slip');
  var FROM = .4, TO = 7.98, on = -1, tall = matchMedia('(min-height: 560px)'), D = 640, cw = 200, ray = document.createElement('span'), clipped = []; ray.className = 'ray'; track.parentNode.parentNode.appendChild(ray); ray.setAttribute('aria-hidden', 'true');
  mcs.forEach(function (m, i) { m.style.setProperty('--k', i + 1); });
  function size() { var w = innerWidth; cw = cards[0].offsetWidth || 200; D = w < 821 ? Math.max(330, w * .95) : Math.max(520, Math.min(760, w * .44)); track.style.setProperty('--d', D + 'px'); }
  function put(n) {
    if (n === on) return; on = n;
    txs.forEach(function (t, i) { t.classList.toggle('now', i === n); t.classList.toggle('gone', i < n); });
    mcs.forEach(function (m, i) { m.classList.toggle('on', i === n - 1); }); panel.classList.toggle('red', n === 3 || n === 6);
    keys.forEach(function (b, i) { b.classList.toggle('past', i < n - 1); if (i === n - 1) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    if (n > 2) line.querySelectorAll('img[loading]').forEach(function (im) { im.removeAttribute('loading'); });
  }
  function paint(p) {
    if (!tall.matches) { cards.concat(twin, blank).forEach(function (c) { c.removeAttribute('style'); }); clipped = []; return; } // a phone on its side reads the list
    var pos = FROM + (TO - FROM) * p, near = Math.max(1, Math.min(7, Math.round(pos))), dx = (near - pos) * D, half = cw / 2, i;
    track.style.transform = 'translate3d(' + (-pos * D) + 'px,0,0)'; wall.style.transform = 'translate3d(' + (-(pos * D * .4) % 136) + 'px,0,0)'; legs.style.transform = 'translate3d(' + (-(pos * D) % 160) + 'px,0,0)';
    for (i = 0; i < 7; i++) { // each version of the card starts where the light of its machine is
      var c = S.clamp(((i + 1 - pos) * D + half) / cw), v = c >= 1 ? 'inset(0 0 0 100%)' : c <= 0 ? 'none' : 'inset(0 0 0 ' + (c * 100) + '%)';
      if (clipped[i] !== v) { clipped[i] = v; cards[i].style.clipPath = v; cards[i].style.visibility = c >= 1 ? 'hidden' : ''; }
    }
    var hit = Math.abs(dx) < half; ray.style.opacity = hit ? 1 : 0; if (hit) { ray.style.transform = 'translateX(' + dx + 'px)'; ray.style.setProperty('--rc', near === 3 || near === 6 ? '#FF2D3D' : '#FFD60A'); }
    [3, 6].forEach(function (g, k) { var q = S.clamp(((pos - g) * D + half * .4) / (half * 2.4)); slips[k].style.opacity = q > 0 && q < 1 ? 1 : 0; slips[k].style.transform = 'translate(' + (-(1 - q) * cw * .5) + 'px,' + (-Math.sin(q * Math.PI) * 90 - (1 - q) * 60 + q * 80) + 'px) rotate(' + (q * 200) + 'deg)'; });
    var f = Math.max(0, Math.min(film.length - 1, Math.floor((pos - 4.9) / .85 * film.length))); film.forEach(function (im, k) { im.classList.toggle('on', k === f); });
    var out = S.ease(S.clamp((pos - 7.35) / .5)), far = innerWidth < 821 ? Math.min(cw * .56, innerWidth * .25) : cw * .58; // one goes to each channel
    cards[6].style.transform = 'translateX(' + (-out * far) + 'px) rotate(' + (-out * 4) + 'deg)'; twin.style.transform = 'translateX(' + (out * far) + 'px) rotate(' + (out * 4) + 'deg)'; twin.style.visibility = out ? 'visible' : 'hidden'; [blank].concat(cards.slice(0, 6)).forEach(function (el) { el.style.opacity = out ? 0 : ''; });
    put(pos < 1 - half / D ? 0 : Math.max(1, Math.min(7, Math.floor(pos + half / D))));
  }
  function go(n) { var top = line.getBoundingClientRect().top + scrollY, at = n + (n === 7 ? .95 : .42); scrollTo({ top: top + (line.offsetHeight - innerHeight) * (at - FROM) / (TO - FROM), behavior: 'smooth' }); }
  keys.forEach(function (b, i) { b.addEventListener('click', function () { go(i + 1); }); });
  size(); addEventListener('resize', size); paint(0);
  line.addEventListener('focusin', function (e) { var i = stps.findIndex(function (s) { return s.contains(e.target); }); if (i > -1 && i + 1 !== on) go(i + 1); });
  S.pin('.line', paint); S.measure();
})();
