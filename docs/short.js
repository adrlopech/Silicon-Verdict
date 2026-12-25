/* The page of one Short (docs/v/): its cover tips over as the page leaves, the narration lights up line by line like a teleprompter, the sources fan out and the shelf fills. scroll.js does the counting. */
(function () {
  var S = window.SVScroll; if (S.off) return;
  S.add('.ans-cover', function (el, p) { el.style.rotate = p * 26 + 'deg'; }, { out: true });
  S.add('.ans-part', function (el, p) { el.style.translate = p * 120 + 'px 0'; el.style.rotate = p * 20 + 'deg'; }, { out: true });
  S.add('.ans h1', function (el, p) { el.style.translate = p * 90 + 'px 0'; }, { out: true });
  var lines = [].slice.call(document.querySelectorAll('.lines li')), mids = [], on = -1;
  S.add('.lines li', function (el, p, i) { // the line nearest to the middle of the window
    mids[i] = Math.abs(p - .5); var k = -1, best = 9; mids.forEach(function (m, j) { if (m < best) { best = m; k = j; } });
    if (k !== on) { if (lines[on]) lines[on].classList.remove('on'); on = k; lines[k].classList.add('on'); }
  }, { full: true });
  S.add('.pr li', S.move.fan, { at: .34 }); S.add('.said h2 mark, .proof h2 mark, .rel h2 mark', S.move.mark, { at: .5 });
  S.add('.rel li', function (el, e, i) { var k = S.clamp(e * 1.6 - i * .09); el.style.rotate = k < 1 ? (1 - k) * -16 + 'deg' : ''; }, { at: .42 });
  S.measure();
})();
