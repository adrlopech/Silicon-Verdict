/* The page of one Short (docs/v/): its cover swings as the page moves, the sources slide in and the next Shorts fan out. scroll.js does the counting. */
(function () {
  var S = window.SVScroll; if (S.off) return;
  S.add('.ans-cover', function (el, p) { var k = p; el.style.rotate = k * 16 + 'deg'; el.style.translate = '0 ' + k * 34 + '%'; el.style.scale = 1 - k * .14; }, { out: true });
  S.add('.ans h1', function (el, p) { el.style.translate = p * 90 + 'px 0'; }, { out: true });
  S.add('.ans-rays', S.move.spin, { out: true });
  S.add('.src li', S.move.zig, { at: .36 }); S.add('.src-none, .said', S.move.rise, { at: .3 }); S.add('.more-of h2 mark, .rel h2 mark', S.move.mark, { at: .5 }); S.add('.rel .grid > li', S.move.fan, { at: .5 });
  S.measure();
})();
