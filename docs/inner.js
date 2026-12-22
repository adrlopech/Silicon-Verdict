/* Inner pages: the objects of the header drift apart as the page scrolls. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var po = [].slice.call(document.querySelectorAll('.po')), V = [[-.18, .22, -.03], [.1, .45, .08], [-.12, .6, -.09]], on = false;
  if (!po.length) return;
  function paint() { on = false; var y = Math.min(scrollY, 900); po.forEach(function (o, i) { var v = V[i % 3]; o.style.transform = 'translate3d(' + y * v[0] + 'px,' + y * v[1] + 'px,0) rotate(' + y * v[2] + 'deg)'; }); }
  addEventListener('scroll', function () { if (!on) { on = true; requestAnimationFrame(paint); } }, { passive: true });
})();
