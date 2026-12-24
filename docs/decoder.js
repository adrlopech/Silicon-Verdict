/* Reads the name of a PC part piece by piece. `SVDecode(text)` is pure (tests/test_decoder.py runs it with Node): it returns {family, pieces: [{t, k, d}], sum, link} or null.
   It reads the maker's naming pattern; it does not know whether that exact model was ever sold. */
(function (root) {
  var P = function (t, k, d) { return { t: t, k: k, d: d }; };

  function geforce(s) {
    var m = s.match(/\b(RTX|GTX)\s*-?\s*(\d{1,2})(\d)0(?:\s*(TI\s*SUPER|TI|SUPER|D))?(?:\s*(LAPTOP|MOBILE|MAX-?Q))?\b/); if (!m) return null;
    var gen = +m[2], tier = +m[3] * 10, year = { 9: 2014, 10: 2016, 16: 2019, 20: 2018, 30: 2020, 40: 2022, 50: 2025 }[gen];
    if (!year || tier < 10) return null;
    var level = tier >= 90 ? 'the top of the range' : tier >= 80 ? 'high end' : tier >= 70 ? 'upper middle' : tier >= 60 ? 'the middle, the most popular step' : 'entry level';
    var p = [P(m[1], 'Line', m[1] === 'RTX' ? 'NVIDIA cards with hardware for ray tracing and DLSS.' : 'NVIDIA cards from before ray tracing hardware.'),
      P(String(gen), 'Generation', 'The ' + gen + ' series, launched in ' + year + '. A higher number is newer.'), P(String(tier), 'Tier', 'How strong it is inside its generation: ' + level + '.')];
    if (m[4]) p.push(m[4] === 'D' ? P('D', 'Version', 'A version for the Chinese market, with reduced features.') : P(m[4].replace(/\s+/g, ' ').replace('TI', 'Ti').replace('SUPER', 'Super'), 'Version', 'A faster version of the same tier.'));
    if (m[5]) p.push(P('Laptop', 'Kind', 'The laptop version: slower than the desktop card with the same number.'));
    return { family: 'NVIDIA graphics card', pieces: p, sum: 'Compare both numbers: a high tier from an older generation can beat a low tier from a new one.', link: 'what-does-rtx-5070-ti-mean' };
  }

  function radeon(s) {
    var m = s.match(/\bRX\s*-?\s*(\d)(\d)(\d)(\d)(?:\s*(XTX|XT|GRE|S|M))?\b/), y, tier, p;
    if (m) {
      y = { 5: 2019, 6: 2020, 7: 2022, 9: 2025 }[m[1]]; if (!y) return null;
      tier = m[1] === '9' ? m[3] + m[4] : m[2] + m[3] + m[4];
      p = [P('RX', 'Line', "AMD's Radeon cards for games."), P(m[1] + (m[1] === '9' ? m[2] : ''), 'Generation', 'The RX ' + m[1] + '000 series, first launched in ' + y + '.'),
        P(tier, 'Tier', 'How strong it is inside its generation. Higher is faster.' + (m[1] === '9' ? ' From this series on, 60 and 70 mean about the same as in NVIDIA names.' : ''))];
      if (m[5]) p.push(P(m[5], 'Version', { XT: 'The faster version of the model.', XTX: 'The fastest version, above XT.', GRE: 'A cut-down version that sits just below the full model.', S: 'A laptop version tuned for lower power.', M: 'The laptop version.' }[m[5]]));
      return { family: 'AMD graphics card', pieces: p, sum: m[5] ? 'With AMD, always check the letters: they can change the speed as much as the number.' : 'Without letters, this is the plain version. An XT with the same number is faster.', link: 'radeon-at-todays-price' };
    }
    return null;
  }

  function ryzen(s) {
    var m = s.match(/\bRYZEN\s*AI\s*(?:MAX\+?\s*)?(\d)?\s*(HX|H|PRO)?\s*(?:PRO\s*)?(\d)(\d\d)\b/);
    if (m) return { family: 'AMD laptop processor', pieces: [P('Ryzen AI', 'Line', 'Laptop chips with a built-in engine for AI tasks.')].concat(m[1] ? [P(m[1], 'Tier', 'Like Ryzen 5, 7 and 9: higher means more cores.')] : [], m[2] ? [P(m[2], 'Kind', 'The power class of the laptop. HX is the highest.')] : [],
      [P(m[3], 'Series', 'The series of the chip. Higher is newer.'), P(m[4], 'Model', 'Its place inside the series. Higher is faster.')]), sum: 'AMD uses this shorter number only for its AI laptop chips.', link: 'what-does-ryzen-7-7800x3d-mean' };
    m = s.match(/\bRYZEN\s*([3579])\s*(?:PRO\s*)?(\d)(\d)(\d)(\d)\s*(X3D|HX3D|XT|X|GE|GT|G|F|HX|HS|H|U|C|E)?\b/); if (!m) return null;
    var y = { 1: 2017, 2: 2018, 3: 2019, 4: 2020, 5: 2020, 7: 2022, 8: 2024, 9: 2024 }[m[2]]; if (!y) return null;
    var f = m[6] || '', lap = /^(HX3D|HX|HS|H|U|C|E)$/.test(f) && f !== 'E';
    var p = [P('Ryzen ' + m[1], 'Tier', { 3: 'Basic use.', 5: 'The middle: enough for most games.', 7: 'High: usually eight cores.', 9: 'The top: the most cores.' }[m[1]]),
      P(m[2], 'Series', lap ? 'The ' + m[2] + '000 series of laptop chips.' : 'The ' + m[2] + '000 series, launched on desktops in ' + y + '.'), P(m[3] + m[4] + m[5], 'Model', 'Its place inside the series. Higher is usually faster.')];
    var D = { X3D: 'Extra cache stacked on the chip. The one to look for if you play games.', XT: 'A slightly faster re-release.', X: 'Higher clock speeds than the plain model.', G: 'With stronger integrated graphics, so it can work without a graphics card.', GE: 'Integrated graphics and lower power.', GT: 'With integrated graphics.', F: 'Without integrated graphics: it needs a graphics card.',
      HX3D: 'A top laptop chip with stacked cache.', HX: 'The most powerful laptop chips.', HS: 'For thin gaming laptops.', H: 'For powerful laptops.', U: 'For light laptops with long battery life.', C: 'For Chromebooks.', E: 'A low-power version.' };
    if (f) p.push(P(f, 'Version', D[f]));
    return { family: lap ? 'AMD laptop processor' : 'AMD processor', pieces: p, sum: lap ? 'Careful with laptops: a high first digit can hide an older design, so look up the exact chip.' : f === 'X3D' ? 'Extra cache often helps games more than extra cores do.' : 'For games, an X3D chip usually beats one with more cores.', link: 'what-does-ryzen-7-7800x3d-mean' };
  }

  var IS = { KS: 'A hand-picked, faster K: unlocked, for overclocking.', KF: 'Unlocked for overclocking and without integrated graphics, so it needs a graphics card.', K: 'Unlocked for overclocking.', F: 'Without integrated graphics: it needs a graphics card.', T: 'Low power, for small quiet PCs.', HX: 'The most powerful laptop chips.', HK: 'A laptop chip unlocked for overclocking.', H: 'For powerful laptops.', P: 'For thin laptops.', U: 'For light laptops with long battery life.', V: 'For very light laptops, with the memory built into the chip package.', S: 'A special edition.', X: 'An extreme edition.' };
  function ultra(s) {
    var m = s.match(/\bULTRA\s*(X?)([3579])\s*-?\s*(?:PROCESSOR\s*)?([1-4])(\d\d)\s*(KS|KF|K|F|T|HX|H|U|V)?(?:\s*(PLUS))?\b/); if (!m) return null;
    var p = [P('Core Ultra', 'Line', "Intel's current name. It replaced Core i in 2023."), P(m[1] + m[2], 'Tier', 'Like the old i5, i7 and i9. Higher usually means more cores.' + (m[1] ? ' The X marks the version with the larger built-in graphics.' : '')),
      P(m[3], 'Series', 'Series ' + m[3] + '. It works like the old generation number.'), P(m[4], 'Model', 'Its place inside the series. Higher is faster.')];
    if (m[5]) p.push(P(m[5], 'Version', IS[m[5]])); if (m[6]) p.push(P('Plus', 'Refresh', 'An improved version of the same chip.'));
    return { family: 'Intel processor', pieces: p, sum: 'Read the letters first: they tell you whether you also need a graphics card.', link: 'what-does-core-ultra-7-265k-mean' };
  }
  function core(s) {
    var m = s.match(/\bI([3579])\s*-?\s*(\d{3,5})\s*(G\d|KS|KF|K|F|T|HX|HK|H|P|U|S|X)?\b/); if (!m) return null;
    var n = m[2], g, r;
    if (n.length === 5) { g = n.slice(0, 2); r = n.slice(2); } else if (n.length === 4 && n[0] === '1') { g = n.slice(0, 2); r = n.slice(2); } else if (n.length === 4) { g = n[0]; r = n.slice(1); } else { g = ''; r = n; }
    var y = { 2: 2011, 3: 2012, 4: 2013, 5: 2015, 6: 2015, 7: 2017, 8: 2017, 9: 2018, 10: 2020, 11: 2021, 12: 2021, 13: 2022, 14: 2023 }[g]; if (g && !y) return null;
    var p = [P('Core i' + m[1], 'Tier', { 3: 'Basic use.', 5: 'The middle: enough for most games.', 7: 'High: more cores for work and games.', 9: 'The top of the range.' }[m[1]])];
    p.push(g ? P(g, 'Generation', 'Generation ' + g + ', which reached desktops in ' + y + '. Higher is newer.') : P('1st', 'Generation', 'Three digits: the first generation, from around 2009.'));
    p.push(P(r, 'Model', 'Its place inside the generation. Higher is faster.'));
    var f = m[3] || ''; if (f) p.push(P(f, 'Version', f[0] === 'G' ? 'A laptop chip with better built-in graphics. A higher G is stronger.' : IS[f]));
    return { family: 'Intel processor', pieces: p, sum: /F$/.test(f) ? 'No picture without a graphics card: that is what the F means.' : 'The generation matters as much as the tier: a new i5 often beats an old i7.', link: 'what-does-core-i7-14700kf-mean' };
  }

  function ddr(s) {
    var m = s.match(/\bDDR([2345])\s*-?\s*(\d{3,5})?/); if (!m) return null;
    var sp = +m[2] || 0, c = s.match(/\bC(?:L|AS)?\s*(\d{2})\b/), cl = c ? +c[1] : 0, x = s.match(/\b(\d)\s*X\s*(\d{1,3})\s*GB/), g = s.match(/\b(\d{1,3})\s*GB/);
    var p = [P('DDR' + m[1], 'Generation', 'It must match your motherboard: generations do not fit in each other’s slots.')];
    if (sp) p.push(P(String(sp), 'Speed', sp + ' million transfers a second, or about ' + (Math.round(sp * 8 / 100) / 10) + ' GB/s on each channel.'));
    if (cl) p.push(P('CL' + cl, 'Delay', cl + ' cycles of waiting' + (sp ? ', which is about ' + (Math.round(cl * 20000 / sp) / 10) + ' nanoseconds at this speed.' : '. Lower is better at the same speed.')));
    if (x) p.push(P(x[1] + '×' + x[2] + ' GB', 'Kit', x[1] + ' sticks, ' + x[1] * x[2] + ' GB in total.' + (x[1] === '2' ? ' Two matching sticks run in dual channel.' : ''))); else if (g) p.push(P(g[1] + ' GB', 'Size', 'How much it holds.'));
    return { family: 'Memory', pieces: p, sum: sp ? 'Turn on XMP or EXPO in the BIOS, or it may run slower than this label says.' : 'Look for the speed and the CL number too.', link: 'what-does-ddr5-6000-cl30-mean' };
  }

  function pcie(s) {
    var m = s.match(/\b(?:PCI-?E|PCI EXPRESS|GEN)\s*(?:GEN\s*)?([1-6])(?:\.0)?(?:\s*X\s*(1|2|4|8|16)\b)?/); if (!m) return null;
    var lane = { 1: .25, 2: .5, 3: .985, 4: 1.969, 5: 3.938, 6: 7.563 }[m[1]], w = +m[2] || 0, v = s.match(/([\d.,]{3,6})\s*MB\/?S?/), p = [P('PCIe ' + m[1] + '.0', 'Link', 'The generation of the connection. Each one doubles the one before, and they work with each other.')];
    if (w) p.push(P('x' + w, 'Lanes', w + (w === 1 ? ' lane: ' : ' lanes: ') + 'up to about ' + Math.round(lane * w * 10) / 10 + ' GB/s in total.'));
    if (/NVME/.test(s)) p.push(P('NVMe', 'Language', 'How the drive talks to the PC. Much faster than the old SATA drives.')); if (/M\.?2\b/.test(s)) p.push(P('M.2', 'Shape', 'The small stick that screws onto the motherboard.'));
    if (v) p.push(P(v[1] + ' MB/s', 'Top speed', 'Reading one big file in a row: the best case, not everyday use.'));
    return { family: 'Drive or card connection', pieces: p, sum: 'For everyday speed, look at random reads and endurance, not only at the big number.', link: 'what-does-pcie-4-x4-nvme-mean' };
  }

  function psu(s) {
    var m = s.match(/\b80\s*(?:\+|PLUS)\s*(WHITE|BRONZE|SILVER|GOLD|PLATINUM|TITANIUM)?/), w = s.match(/\b(\d{3,4})\s*W(?:ATTS?)?\b/); if (!m) return null;
    var g = m[1] || 'WHITE', eff = { WHITE: 80, BRONZE: 85, SILVER: 88, GOLD: 90, PLATINUM: 92, TITANIUM: 94 }[g], p = [P('80 Plus', 'Program', 'An efficiency certificate. It says nothing about build quality.')];
    if (m[1]) p.push(P(g[0] + g.slice(1).toLowerCase(), 'Grade', 'About ' + eff + ' percent efficient at half load in the 115 V test. The rest turns into heat.')); if (w) p.push(P(w[1] + ' W', 'Output', 'The most it can deliver, not what your PC always uses.'));
    return { family: 'Power supply', pieces: p, sum: 'Add up what your parts need, leave some headroom, and read a review of the exact model.', link: 'what-does-80-plus-gold-750w-mean' };
  }

  function decode(text) {
    var s = String(text || '').slice(0, 80).toUpperCase().replace(/[®™,()]/g, ' ').replace(/\s+/g, ' ').trim();
    var all = [geforce, radeon, ryzen, ultra, core, ddr, psu, pcie];
    for (var i = 0; i < all.length; i++) { var r = all[i](s); if (r) return r; }
    var bare = s.match(/^([2-5]0[5-9]0(?: ?(?:TI|SUPER|TI SUPER))?)$/); if (bare) return geforce('RTX ' + bare[1]); // "5070 Ti"
    bare = s.match(/^([1-9]\d00X3D|[1-9]\d\d0X3D)$/); if (bare) return ryzen('RYZEN ' + (/^[79]9/.test(bare[1]) ? 9 : /^\d[56]/.test(bare[1]) ? 5 : 7) + ' ' + bare[1]); // "9800X3D"
    return null;
  }

  if (typeof module !== 'undefined' && module.exports) { module.exports = decode; return; }
  root.SVDecode = decode;
})(typeof window !== 'undefined' ? window : this);
