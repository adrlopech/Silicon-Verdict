/* Release schedule (#schedule): marks each card of the week as out, next or scheduled from its publish time (data-at, UTC), turns the released ones into
   YouTube links (scheduled videos are private until their hour), lights today in the week strip and counts down to the next Short. Written for
   scripts/update_week_schedule.py; nothing here loads from a third party. */
(function () {
  var cards = [].slice.call(document.querySelectorAll('.wk-card[data-at]'));
  if (!cards.length) return;
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var $ = function (s) { return document.querySelector(s); };
  var clock = $('[data-next-clock]'), title = $('[data-next-title]'), units = $('[data-next-units]'), pill = $('[data-next-pill]');
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };

  function madrid(d) { // "Tue 17:00" in Madrid time, whatever the visitor's zone
    try {
      var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(d);
      var get = function (t) { return (parts.filter(function (p) { return p.type === t; })[0] || {}).value; };
      return get('weekday') + ' ' + get('hour') + ':' + get('minute');
    } catch (e) { return DAYS[d.getUTCDay()] + ' ' + pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()) + ' UTC'; }
  }

  function release(card) { // a released Short becomes a link to YouTube
    if (card.tagName === 'A') return card;
    var a = document.createElement('a');
    for (var i = 0; i < card.attributes.length; i++) a.setAttribute(card.attributes[i].name, card.attributes[i].value);
    a.href = 'https://www.youtube.com/shorts/' + card.getAttribute('data-vid');
    a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', 'Watch ' + (card.querySelector('.wk-title') || {}).textContent + ' on YouTube');
    while (card.firstChild) a.appendChild(card.firstChild);
    card.parentNode.replaceChild(a, card);
    return a;
  }

  function tick() {
    var now = Date.now(), next = null;
    cards = cards.map(function (c) {
      var at = Date.parse(c.getAttribute('data-at')), state = c.querySelector('.wk-state');
      c.classList.remove('is-next', 'is-soon', 'is-out');
      if (at <= now) { c = release(c); c.classList.add('is-out'); if (state) state.textContent = 'Out now'; }
      else { c.classList.add('is-soon'); if (state) state.textContent = 'Scheduled'; if (!next || at < next.at) next = { at: at, card: c }; }
      return c;
    });
    if (!next) {
      if (clock) clock.textContent = 'All six are out';
      if (title) title.textContent = 'The next week is being made. Watch this week’s six on YouTube or TikTok.';
      if (units) units.hidden = true;
      if (pill) pill.textContent = 'Two new Shorts every Tue · Thu · Sat';
      return;
    }
    next.card.classList.add('is-next');
    var st = next.card.querySelector('.wk-state'); if (st) st.textContent = 'Next';
    var left = Math.max(0, Math.floor((next.at - now) / 1000));
    var d = Math.floor(left / 86400), h = Math.floor(left % 86400 / 3600), m = Math.floor(left % 3600 / 60), s = left % 60;
    if (clock) { clock.textContent = madrid(new Date(next.at)); var z = document.createElement('small'); z.textContent = 'Madrid'; clock.appendChild(z); }
    if (title) title.textContent = (next.card.querySelector('.wk-title') || {}).textContent || '';
    if (units) {
      units.hidden = false;
      var set = function (k, v) { var el = units.querySelector('[data-u="' + k + '"]'); if (el) el.textContent = v; };
      set('d', d); set('h', pad(h)); set('m', pad(m)); set('s', pad(s));
    }
    if (pill) pill.textContent = 'Next Short in ' + (d ? d + 'd ' : '') + (d || h ? h + 'h ' : '') + pad(m) + 'm';
  }

  // today in the week strip (Madrid date)
  try {
    var today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date());
    [].slice.call(document.querySelectorAll('.wk-d[data-date="' + today + '"], .wk-day[data-date="' + today + '"]')).forEach(function (el) {
      el.classList.add(el.classList.contains('wk-d') ? 'today' : 'is-today');
    });
  } catch (e) {}

  tick();
  setInterval(tick, 1000);
})();
