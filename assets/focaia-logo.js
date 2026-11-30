/* FocaIA: la "f" del logo fa un doppio inchino gommoso verso "IA".
   La lettera si piega davvero: ogni punto del contorno ruota attorno al piede
   in proporzione all'altezza, così il gambo si curva e la testa si inclina senza stacchi. */
(function () {
  var paths = document.querySelectorAll('.fia-f');
  if (!paths.length) return;
  var CMDS = [["M",1004.0,1379.0],["Q",1004.0,1354.0,996.0,1324.0],["Q",988.0,1294.0,970.0,1273.0],["Q",949.0,1248.0,923.0,1235.0],["Q",897.0,1222.0,845.0,1222.0],["Q",766.0,1222.0,721.0,1277.0],["Q",676.0,1332.0,625.0,1460.0],["Q",585.0,1443.0,560.0,1372.0],["Q",535.0,1301.0,535.0,1067.0],["L",535.0,988.0],["L",811.0,988.0],["L",811.0,880.0],["L",537.0,880.0],["L",537.0,817.4],["L",537.0,754.7],["L",537.0,692.1],["L",537.0,629.5],["L",537.0,566.8],["L",537.0,504.2],["L",537.0,441.5],["L",537.0,378.9],["L",537.0,316.3],["L",537.0,253.6],["L",537.0,191.0],["Q",537.0,152.0,555.0,130.5],["Q",573.0,109.0,602.0,99.0],["Q",626.0,91.0,665.0,83.5],["Q",704.0,76.0,735.0,73.0],["L",735.0,0.0],["L",60.0,0.0],["L",60.0,73.0],["Q",86.0,75.0,110.5,78.0],["Q",135.0,81.0,154.0,88.0],["Q",186.0,100.0,197.5,122.5],["Q",209.0,145.0,209.0,182.0],["L",209.0,245.5],["L",209.0,308.9],["L",209.0,372.4],["L",209.0,435.8],["L",209.0,499.3],["L",209.0,562.7],["L",209.0,626.2],["L",209.0,689.6],["L",209.0,753.1],["L",209.0,816.5],["L",209.0,880.0],["L",6.0,880.0],["L",6.0,988.0],["L",209.0,988.0],["Q",209.0,1095.0,240.0,1195.5],["Q",271.0,1296.0,336.0,1375.0],["Q",399.0,1453.0,502.0,1501.0],["Q",605.0,1549.0,744.0,1549.0],["Q",868.0,1549.0,936.0,1502.0],["Q",1004.0,1455.0,1004.0,1379.0],["Z"]];
  var PIV = [375, 330], Y0 = 330, Y1 = 960, DUR = 3600;
  var KEYS = [[0,0],[.38,0],[.46,15],[.52,3],[.60,15],[.66,10],[.74,-3],[.80,1.4],[.86,-.5],[.92,0],[1,0]];
  function ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function angleAt(u) {
    for (var k = 1; k < KEYS.length; k++) {
      if (u <= KEYS[k][0]) { var a = KEYS[k - 1], b = KEYS[k]; return a[1] + (b[1] - a[1]) * ease((u - a[0]) / (b[0] - a[0])); }
    }
    return 0;
  }
  function bent(deg) {
    var out = '';
    for (var i = 0; i < CMDS.length; i++) {
      var c = CMDS[i];
      if (c[0] === 'Z') { out += 'Z'; continue; }
      out += c[0];
      for (var k = 1; k < c.length; k += 2) {
        var t = Math.min(1, Math.max(0, (c[k + 1] - Y0) / (Y1 - Y0))); t = t * t * (3 - 2 * t);
        var a = -deg * t * Math.PI / 180, co = Math.cos(a), si = Math.sin(a), dx = c[k] - PIV[0], dy = c[k + 1] - PIV[1];
        out += (k > 1 ? ' ' : '') + (PIV[0] + dx * co - dy * si).toFixed(1) + ' ' + (PIV[1] + dx * si + dy * co).toFixed(1);
      }
    }
    return out;
  }
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // Si muove solo il logo visibile sullo schermo
  var visible = new Set();
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? visible.add(e.target) : visible.delete(e.target); }); });
    paths.forEach(function (p) { io.observe(p.ownerSVGElement); });
  } else paths.forEach(function (p) { visible.add(p.ownerSVGElement); });
  var last = '';
  function tick(now) {
    if (visible.size && !document.hidden) {
      var d = bent(angleAt((now % DUR) / DUR));
      if (d !== last) { last = d; paths.forEach(function (p) { if (visible.has(p.ownerSVGElement)) p.setAttribute('d', d); }); }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
