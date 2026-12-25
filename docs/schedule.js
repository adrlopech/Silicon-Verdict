/* Release schedule (#schedule), live against the visitor's clock:
   - each card is Scheduled, Next or "Published · Watch ↗" from its publish time (data-at, UTC); a published card becomes a link to the Short;
   - the hours are shown in the visitor's own zone by default (Intl), or in Madrid / New York from the selector;
   - the week strip lights today, fades the days already gone and ticks the days whose Shorts are all out;
   - the countdown to the next Short (and the hero pill) runs every second.
   Written for the markup of scripts/update_week_schedule.py; nothing here loads from a third party or stores anything. */
(function () {
  var cards = [].slice.call(document.querySelectorAll('.wk-card[data-at]'));
  if (!cards.length) return;
  var $ = function (s) { return document.querySelector(s); };
  var clock = $('[data-next-clock]'), title = $('[data-next-title]'), units = $('[data-next-units]'), pill = $('[data-next-pill]'), cover = $('[data-next-cover]');
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var LOCAL = 'local', tz = LOCAL;
  var localZone = (function () { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return ''; } })();
  var CITY = { 'Europe/Madrid': 'Madrid', 'America/New_York': 'New York' };

  function zoneOpt() { return tz === LOCAL ? {} : { timeZone: tz }; }
  function zoneLabel() {
    if (tz !== LOCAL) return CITY[tz] || tz;
    var city = (localZone.split('/').pop() || '').replace(/_/g, ' ');
    return city ? 'your time · ' + city : 'your time';
  }
  function fmt(d, extra) {
    var o = zoneOpt(); for (var k in extra) o[k] = extra[k];
    try { return new Intl.DateTimeFormat('en-GB', o).format(d); } catch (e) { return d.toUTCString(); }
  }
  function hm(d) { return fmt(d, { hour: '2-digit', minute: '2-digit', hour12: false }); }
  function dayKey(d) { // YYYY-MM-DD in the zone on screen
    try { var o = zoneOpt(); o.year = 'numeric'; o.month = '2-digit'; o.day = '2-digit'; return new Intl.DateTimeFormat('en-CA', o).format(d); }
    catch (e) { return d.toISOString().slice(0, 10); }
  }

  function release(card) { // a published Short becomes a link to YouTube (scheduled videos stay private until their hour)
    if (card.tagName === 'A') return card;
    var a = document.createElement('a');
    for (var i = 0; i < card.attributes.length; i++) a.setAttribute(card.attributes[i].name, card.attributes[i].value);
    a.href = 'https://www.youtube.com/shorts/' + card.getAttribute('data-vid');
    a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', 'Watch ' + ((card.querySelector('.wk-title') || {}).textContent || 'this Short') + ' on YouTube');
    while (card.firstChild) a.appendChild(card.firstChild);
    card.parentNode.replaceChild(a, card);
    return a;
  }

  function paintTimes() {
    cards.forEach(function (c) {
      var t = c.querySelector('.wk-time'); if (!t) return;
      var d = new Date(c.getAttribute('data-at'));
      t.textContent = (hm(d) + ' ' + (tz === LOCAL ? '' : (CITY[tz] || ''))).trim();
      t.title = fmt(d, { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', hour12: false }) + ' (' + zoneLabel() + ')';
    });
  }

  function paintWeek(now) {
    var today = dayKey(new Date(now));
    [].slice.call(document.querySelectorAll('.wk-d[data-date]')).forEach(function (li) {
      var d = li.getAttribute('data-date'), slots = (li.getAttribute('data-slots') || '').split(',').filter(Boolean);
      var done = slots.length > 0 && slots.every(function (s) { return Date.parse(s) <= now; });
      li.classList.toggle('today', d === today);
      li.classList.toggle('past', d < today && !done);
      li.classList.toggle('done', done);
      var em = li.querySelector('em');
      if (em && slots.length) em.textContent = done ? (slots.length > 1 ? 'Both out' : 'Out') : (slots.length > 1 ? slots.length + ' Shorts' : '1 Short');
      if (d === today) li.setAttribute('aria-current', 'date'); else li.removeAttribute('aria-current');
    });
    [].slice.call(document.querySelectorAll('.wk-day[data-date]')).forEach(function (el) {
      var d = el.getAttribute('data-date');
      el.classList.toggle('is-today', d === today);
      el.classList.toggle('is-past', d < today);
    });
  }

  function tick() {
    var now = Date.now(), next = null;
    cards = cards.map(function (c) {
      var at = Date.parse(c.getAttribute('data-at')), state = c.querySelector('.wk-state');
      c.classList.remove('is-next', 'is-soon', 'is-out');
      if (at <= now) {
        c = release(c); c.classList.add('is-out');
        if (state && state.textContent !== 'Published · Watch ↗') state.textContent = 'Published · Watch ↗';
      } else {
        c.classList.add('is-soon');
        if (state) state.textContent = 'Scheduled';
        if (!next || at < next.at) next = { at: at, card: c };
      }
      return c;
    });
    paintWeek(now);
    if (!next) {
      if (clock) clock.textContent = 'All six are out';
      if (title) title.textContent = 'The next week is being made. Watch this week’s six on YouTube or TikTok.';
      if (units) units.hidden = true;
      var last = cards[cards.length - 1].querySelector('.wk-thumb img'); if (cover && last && cover.hidden) { cover.src = last.getAttribute('src'); cover.hidden = false; }
      if (pill) pill.textContent = 'Two new Shorts every Tue · Thu · Sat';
      return;
    }
    next.card.classList.add('is-next');
    var im = next.card.querySelector('.wk-thumb img'); if (cover && im && cover.getAttribute('src') !== im.getAttribute('src')) { cover.src = im.getAttribute('src'); cover.hidden = false; }
    var st = next.card.querySelector('.wk-state'); if (st) st.textContent = 'Next';
    var left = Math.max(0, Math.floor((next.at - now) / 1000));
    var d = Math.floor(left / 86400), h = Math.floor(left % 86400 / 3600), m = Math.floor(left % 3600 / 60), s = left % 60;
    var when = new Date(next.at);
    if (clock) {
      var txt = fmt(when, { weekday: 'short' }) + ' ' + hm(when), zl = zoneLabel(), sm = clock.querySelector('small');
      if (!(clock.firstChild && clock.firstChild.nodeValue === txt && sm && sm.textContent === zl)) {
        clock.textContent = txt; var z = document.createElement('small'); z.textContent = zl; clock.appendChild(z);
      }
    }
    if (title) title.textContent = (next.card.querySelector('.wk-title') || {}).textContent || '';
    if (units) {
      units.hidden = false;
      var set = function (k, v) { var el = units.querySelector('[data-u="' + k + '"]'); if (el && el.textContent !== String(v)) el.textContent = v; };
      set('d', d); set('h', pad(h)); set('m', pad(m)); set('s', pad(s));
    }
    if (pill) { var pt = 'Next Short in ' + (d ? d + 'd ' : '') + (d || h ? h + 'h ' : '') + pad(m) + 'm'; if (pill.textContent !== pt) pill.textContent = pt; }
  }

  // time zone selector: Local (default, from Intl) / Madrid / New York
  var btns = [].slice.call(document.querySelectorAll('.tz button[data-tz]'));
  if (localZone) { var lb = btns.filter(function (b) { return b.getAttribute('data-tz') === LOCAL; })[0]; if (lb) lb.title = localZone.replace(/_/g, ' '); }
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      tz = b.getAttribute('data-tz');
      btns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      paintTimes(); tick();
    });
  });

  paintTimes();
  tick();
  // every second, always from the wall clock, so a sleeping tab never leaves the countdown frozen
  setInterval(function () { if (!document.hidden) tick(); }, 1000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });
})();
