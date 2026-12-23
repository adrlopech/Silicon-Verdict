/* v3 interactions, shared by the home page and Under the hood. No dependencies, nothing loaded from a third party, nothing stored.
   Home:   the looks viewer (#looks), the format filters (#formats), the hero loop video (reduced motion, missing file).
   Hood:   the table of contents with scroll-spy (desktop rail and the phone "Jump to section"), command tabs, Copy buttons,
           and the "Show full history" button of the changelog timeline. */
(function () {
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  /* ── Looks viewer ── palettes from remotion_studio/src/motion/looks.ts (accent, second accent, background), with the backdrop and camera */
  var LOOKS = {
    obsidian: ['#00F0FF', '#007AFF', '#05070C', 'glow', 'drift'], ocean: ['#4DC3FF', '#0A4DFF', '#030B1F', 'aurora', 'push'],
    indigo: ['#8FA8FF', '#3B3FF0', '#060921', 'aurora', 'orbit'], cobalt: ['#9BE8FF', '#4C8DFF', '#061552', 'mesh', 'handheld'],
    glass: ['#7CC8FF', '#4A6BFF', '#040A1C', 'orbs', 'drift'], paper: ['#0A5CFF', '#00B3FF', '#EAF2FF', 'dots', 'still'],
    ice: ['#E4F1FF', '#7FA6D6', '#050B16', 'mono', 'still'], blueprint: ['#A6DCFF', '#2F6BFF', '#0A2A66', 'blueprint', 'drift'],
    neon: ['#5CF2FF', '#1E6BFF', '#04060F', 'stripes', 'handheld'], midnight: ['#9CC4FF', '#2B5BFF', '#030617', 'bokeh', 'push'],
    steel: ['#6FB7FF', '#3A5F8F', '#07101C', 'circuit', 'drift'], electric: ['#2DA8FF', '#0B3BFF', '#02061E', 'waves', 'orbit'],
    frost: ['#BFE3FF', '#5C8DE8', '#0A1426', 'spotlight', 'still'], deepsea: ['#35D0FF', '#0A5AA8', '#021426', 'rain', 'push'],
    studio: ['#1F5BFF', '#FFD43B', '#F5F5F2', 'plain', 'still']
  };
  var lkv = document.querySelector('[data-lkv]');
  if (lkv) {
    var pills = $$('[data-look-id]', lkv), frame = lkv.querySelector('.lkv-frame'), img = lkv.querySelector('[data-lkv-img]');
    var nameEl = lkv.querySelector('[data-lkv-name]'), metaEl = lkv.querySelector('[data-lkv-meta]'), pal = lkv.querySelector('[data-lkv-pal]');
    var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
    pills.forEach(function (b) { // three swatches per pill, from the real palette
      var p = LOOKS[b.getAttribute('data-look-id')]; if (!p) return;
      var sw = document.createElement('span'); sw.className = 'lkv-sw'; sw.setAttribute('aria-hidden', 'true');
      [p[0], p[1], p[2]].forEach(function (c) { var i = document.createElement('i'); i.style.background = c; sw.appendChild(i); });
      b.appendChild(sw);
    });
    var cur = null, swapT = 0;
    function show(id, focus) {
      var p = LOOKS[id]; if (!p || id === cur) { if (focus) pills.filter(function (b) { return b.getAttribute('data-look-id') === id; })[0].focus(); return; }
      cur = id;
      pills.forEach(function (b) {
        var on = b.getAttribute('data-look-id') === id;
        b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1;
        if (on) {
          if (focus) b.focus();
          var row = b.parentNode; // keep the active pill in view inside the phone carousel, without moving the page
          if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: b.offsetLeft - row.clientWidth / 2 + b.clientWidth / 2, behavior: RM ? 'auto' : 'smooth' });
        }
      });
      lkv.style.setProperty('--lk-ac', p[0]); lkv.style.setProperty('--lk-ac2', p[1]);
      if (nameEl) nameEl.textContent = cap(id);
      if (metaEl) metaEl.textContent = p[3] + ' · ' + p[4] + ' camera';
      if (pal) pal.innerHTML = [['Accent', p[0]], ['Second', p[1]], ['Background', p[2]]].map(function (x) { return '<span><i style="background:' + x[1] + '"></i>' + x[0] + ' <b class="lk-hex">' + x[1] + '</b></span>'; }).join(' ');
      var src = 'assets/looks/' + id + '.webp', alt = 'The opening frame in the ' + cap(id) + ' look';
      if (RM || !frame) { img.src = src; img.alt = alt; return; }
      // cross-fade: a new layer fades in over the old one, then replaces it
      var next = new Image(); next.width = 360; next.height = 640; next.decoding = 'async'; next.alt = alt; next.className = 'out';
      next.onload = function () {
        frame.insertBefore(next, frame.querySelector('.lkv-label'));
        requestAnimationFrame(function () { next.classList.remove('out'); });
        clearTimeout(swapT);
        swapT = setTimeout(function () { $$('img', frame).forEach(function (el) { if (el !== next) el.remove(); }); img = next; img.setAttribute('data-lkv-img', ''); }, 650);
      };
      next.src = src;
    }
    pills.forEach(function (b, i) {
      b.addEventListener('click', function () { show(b.getAttribute('data-look-id')); });
      b.addEventListener('keydown', function (e) {
        var k = e.key, n = pills.length, j = -1;
        if (k === 'ArrowRight' || k === 'ArrowDown') j = (i + 1) % n;
        else if (k === 'ArrowLeft' || k === 'ArrowUp') j = (i - 1 + n) % n;
        else if (k === 'Home') j = 0; else if (k === 'End') j = n - 1;
        if (j < 0) return;
        e.preventDefault(); show(pills[j].getAttribute('data-look-id'), true);
      });
    });
    var first = pills.filter(function (b) { return b.getAttribute('aria-checked') === 'true'; })[0] || pills[0];
    if (first) show(first.getAttribute('data-look-id'));
  }

  /* ── Format filters ── */
  var chips = $$('.chips button[data-f]');
  if (chips.length) {
    var items = $$('.bento li[data-cat]');
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        var f = c.getAttribute('data-f');
        chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
        items.forEach(function (li) { li.hidden = !(f === 'all' || li.getAttribute('data-cat') === f); });
      });
    });
  }

  /* ── Hero loop video: still with reduced motion, and gone (the cover stays) if the file cannot play ── */
  $$('video.lt-loop').forEach(function (v) {
    if (RM) { v.removeAttribute('autoplay'); v.pause(); }
    var drop = function () { if (v.parentNode) v.parentNode.removeChild(v); };
    v.addEventListener('error', drop, true);
    var srcs = $$('source', v); if (srcs.length) srcs[srcs.length - 1].addEventListener('error', drop);
  });

  /* ── Under the hood: TOC scroll-spy (desktop rail and phone menu share it) ── */
  var tocLinks = $$('.doc-toc a[href^="#"], .toc-m a[href^="#"]');
  if (tocLinks.length) {
    var ids = []; tocLinks.forEach(function (a) { var id = a.getAttribute('href').slice(1); if (ids.indexOf(id) < 0) ids.push(id); });
    var secs = ids.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var spy = function () {
      var cur = secs[0] ? secs[0].id : '', line = window.innerHeight * 0.3;
      secs.forEach(function (s) { if (s.getBoundingClientRect().top <= line) cur = s.id; });
      if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 4 && secs.length) cur = secs[secs.length - 1].id;
      tocLinks.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + cur;
        a.classList.toggle('on', on);
        if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
    };
    window.addEventListener('scroll', spy, { passive: true }); window.addEventListener('resize', spy); spy();
    $$('.toc-m a').forEach(function (a) { a.addEventListener('click', function () { var d = a.closest('details'); if (d) d.open = false; }); });
  }

  /* ── Command tabs (Generate, Render & QA, Publish, Maintenance) ── */
  $$('[role="tablist"].cmdtabs').forEach(function (list) {
    var tabs = $$('[role="tab"]', list);
    function sel(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1;
        var p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on;
      });
      if (focus) t.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { sel(t); });
      t.addEventListener('keydown', function (e) {
        var j = -1;
        if (e.key === 'ArrowRight') j = (i + 1) % tabs.length; else if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = tabs.length - 1;
        if (j >= 0) { e.preventDefault(); sel(tabs[j], true); }
      });
    });
  });

  /* ── Copy buttons: copy the command lines (never the "$" prompts), then "Copied ✓" for 1.8 s ── */
  function legacyCopy(t) {
    return new Promise(function (ok, no) {
      var ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? ok() : no(); } catch (e) { no(e); } finally { ta.remove(); }
    });
  }
  function copyText(t) { // the Clipboard API first, the old textarea route when it is missing or refused
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t).catch(function () { return legacyCopy(t); });
    return legacyCopy(t);
  }
  $$('.copy[data-copy-for]').forEach(function (b) {
    var label = b.querySelector('span') || b, idle = label.textContent, t0 = 0;
    b.addEventListener('click', function () {
      var pre = document.getElementById(b.getAttribute('data-copy-for')); if (!pre) return;
      var lines = $$('.ln', pre).map(function (l) { return l.textContent; });
      copyText(lines.join('\n')).then(function () {
        b.classList.add('done'); label.textContent = 'Copied ✓'; b.setAttribute('aria-label', 'Copied');
        clearTimeout(t0); t0 = setTimeout(function () { b.classList.remove('done'); label.textContent = idle; b.setAttribute('aria-label', 'Copy command'); }, 1800);
      }, function () { // no clipboard access at all: select the command so ⌘C / Ctrl+C takes it
        var sel = window.getSelection(), rg = document.createRange(), ls = $$('.ln', pre);
        rg.setStartBefore(ls[0]); rg.setEndAfter(ls[ls.length - 1]); sel.removeAllRanges(); sel.addRange(rg);
        label.textContent = 'Selected: press ⌘C';
        clearTimeout(t0); t0 = setTimeout(function () { label.textContent = idle; }, 2500);
      });
    });
  });

  /* ── Changelog: the newest eight show, the rest open on demand ── */
  $$('.ctl-more').forEach(function (b) {
    var list = b.previousElementSibling, label = b.getAttribute('data-more-label') || b.textContent;
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') === 'true';
      $$('[data-more]', list).forEach(function (li) { li.hidden = open; });
      b.setAttribute('aria-expanded', String(!open));
      b.textContent = open ? label : 'Show only the latest updates';
    });
  });
})();
