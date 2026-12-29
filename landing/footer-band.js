// Footer band: the icon, the width of the page. Davey's parts stand in a row (a button, a tick, a switch, a radio, a
// screen, a slider, the Describe bubble, a picture). Left of the slanted seam they are blueprint: wire outlines
// engraved with fine rules, after Plank's band. Right of it they are the finished thing in the icon's colours. The
// seam follows the pointer anywhere over the footer, with the icon's arrow riding it, and drifts when nobody is
// there. Runs only while on screen, at 30fps; reduced motion gets it still (it still follows a pointer).
(function () {
  var band = document.querySelector('.word-band'), canvas = band && band.querySelector('canvas'), foot = document.querySelector('.foot');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  if (!ctx || !ctx.roundRect) return; // older browsers keep the plain split from the stylesheet

  var WIRE = '#8FD0FF', NIGHT = '#0A1F55', BLUEPRINT = '#123A8C', INK = '#15161C';
  var RED = '#FF4F45', YELLOW = '#FFC928', GREEN = '#2FC85A', BLUE = '#1C7BFF';
  function box(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
  function dot(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); }
  function paint(c, colour) { c.fillStyle = colour; c.fill(); }
  function edge(c, colour, w) { c.strokeStyle = colour; c.lineWidth = w; c.stroke(); }
  function check(c) { c.beginPath(); c.moveTo(32, 51); c.lineTo(45, 64); c.lineTo(68, 37); }
  function bubble(c) { box(c, 10, 16, 80, 54, 18); c.moveTo(28, 68); c.lineTo(22, 88); c.lineTo(46, 70); c.closePath(); }
  function cross(c, x, y, w, h) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y + h); c.moveTo(x + w, y); c.lineTo(x, y + h); }

  // Each part on a 100 unit square: its outline (wire and engraving share it), any inner wires, and the real thing.
  var PARTS = [
    { out: function (c) { box(c, 6, 30, 88, 40, 20); }, wire: function (c) { box(c, 30, 46, 40, 8, 4); },
      real: function (c) { box(c, 6, 30, 88, 40, 20); paint(c, BLUE); box(c, 30, 46, 40, 8, 4); paint(c, '#fff'); } },
    { out: function (c) { box(c, 16, 16, 68, 68, 18); }, wire: check, bold: 8,
      real: function (c) { box(c, 16, 16, 68, 68, 18); paint(c, GREEN); check(c); c.lineCap = c.lineJoin = 'round'; edge(c, '#fff', 10); } },
    { out: function (c) { box(c, 6, 28, 88, 44, 22); }, wire: function (c) { dot(c, 72, 50, 16); },
      real: function (c) { box(c, 6, 28, 88, 44, 22); paint(c, YELLOW); dot(c, 72, 50, 16); paint(c, '#fff'); } },
    { out: function (c) { dot(c, 50, 50, 34); }, wire: function (c) { dot(c, 50, 50, 15); },
      real: function (c) { dot(c, 50, 50, 34); paint(c, '#fff'); edge(c, RED, 9); dot(c, 50, 50, 16); paint(c, RED); } },
    { out: function (c) { box(c, 10, 8, 80, 84, 14); },
      wire: function (c) { c.beginPath(); c.roundRect(18, 16, 64, 20, 5); c.roundRect(18, 42, 30, 42, 5); c.roundRect(52, 42, 30, 18, 5); c.roundRect(52, 66, 30, 18, 5); },
      real: function (c) { box(c, 10, 8, 80, 84, 14); paint(c, '#fff'); [[18, 16, 64, 20, RED], [18, 42, 30, 42, YELLOW], [52, 42, 30, 18, GREEN], [52, 66, 30, 18, BLUE]].forEach(function (t) { box(c, t[0], t[1], t[2], t[3], 5); paint(c, t[4]); }); } },
    { out: function (c) { box(c, 6, 42, 88, 16, 8); }, wire: function (c) { dot(c, 62, 50, 18); },
      real: function (c) { box(c, 6, 42, 88, 16, 8); paint(c, '#fff'); box(c, 6, 42, 56, 16, 8); paint(c, BLUE); dot(c, 62, 50, 18); paint(c, '#fff'); edge(c, BLUE, 7); } },
    { out: bubble, wire: function (c) { c.beginPath(); [30, 50, 70].forEach(function (x) { c.moveTo(x + 6, 43); c.arc(x, 43, 6, 0, Math.PI * 2); }); },
      real: function (c) { bubble(c); paint(c, RED); [30, 50, 70].forEach(function (x) { dot(c, x, 43, 6.5); paint(c, '#fff'); }); } },
    { out: function (c) { box(c, 10, 14, 80, 72, 14); }, wire: function (c) { cross(c, 14, 18, 72, 64); },
      real: function (c) { box(c, 10, 14, 80, 72, 14); paint(c, BLUE); c.save(); c.clip(); dot(c, 68, 36, 10); paint(c, YELLOW); c.beginPath(); c.moveTo(4, 92); c.lineTo(38, 46); c.lineTo(58, 70); c.lineTo(70, 58); c.lineTo(100, 92); c.closePath(); paint(c, GREEN); c.restore(); box(c, 10, 14, 80, 72, 14); edge(c, '#fff', 6); } }
  ];

  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W = 0, H = 0, dpr = 1, bg = null, seam = .5, goal = .5, over = false, py = .6, seen = false, last = 0, pending = 0;
  function layer(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function gridBack(c) {
    var x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, H), step = 48 * dpr;
    g.addColorStop(0, BLUEPRINT); g.addColorStop(1, NIGHT);
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.fillStyle = 'rgba(143,208,255,.16)';
    for (var i = step / 2; i < W; i += step) x.fillRect(Math.round(i), 0, dpr, H);
    for (var j = step / 2; j < H; j += step) x.fillRect(0, Math.round(j), W, dpr);
    return c;
  }
  // one row, or two on a narrow band
  function each(t, draw) {
    var n = PARTS.length, rows = W < H * 3.2 ? 2 : 1, per = Math.ceil(n / rows), cell = Math.min(H / rows * .66, W / per * .84);
    var gap = (W - cell * per) / per, rowH = H / rows;
    PARTS.forEach(function (p, i) {
      var col = i % per, row = Math.floor(i / per), bob = still ? 0 : Math.sin(t * 1.3 + i * .9) * cell * .06, tilt = still ? 0 : Math.sin(t * .8 + i * 1.7) * .06;
      ctx.save();
      ctx.translate(gap / 2 + col * (cell + gap) + cell / 2, row * rowH + rowH / 2 + bob);
      ctx.rotate(tilt); ctx.translate(-cell / 2, -cell / 2); ctx.scale(cell / 100, cell / 100);
      draw(p, cell);
      ctx.restore();
    });
  }
  function engraved(p) {
    p.out(ctx);
    ctx.save(); ctx.clip();
    ctx.fillStyle = 'rgba(143,208,255,.34)';
    for (var y = 0; y < 100; y += 6) ctx.fillRect(0, y, 100, 1.8);
    ctx.restore();
    ctx.lineJoin = ctx.lineCap = 'round';
    p.out(ctx); edge(ctx, WIRE, 2.6);
    p.wire(ctx); edge(ctx, WIRE, p.bold || 3.4);
  }
  function arrow(x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-560, -500);
    ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 16 * dpr; ctx.shadowOffsetY = 8 * dpr;
    var path = new Path2D('M560 500L846 760L716 772L790 930L712 966L640 806L560 884Z');
    ctx.lineJoin = 'round'; ctx.lineWidth = 34; ctx.strokeStyle = '#fff'; ctx.stroke(path);
    ctx.shadowColor = 'transparent'; ctx.fillStyle = INK; ctx.fill(path);
    ctx.restore();
  }
  function frame(t) {
    if (!W) return;
    var k = H * .1348, x = seam * W;
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(bg, 0, 0);
    each(t, engraved);
    ctx.save();
    ctx.beginPath(); ctx.moveTo(x + k, 0); ctx.lineTo(W, 0); ctx.lineTo(W, H); ctx.lineTo(x - k, H); ctx.closePath(); ctx.clip();
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#D8EEFF'); g.addColorStop(1, '#8CC4FF');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    each(t, function (p, cell) {
      ctx.save(); ctx.globalAlpha = .28; ctx.translate(0, 7); p.out(ctx); paint(ctx, NIGHT); ctx.restore();
      p.real(ctx);
    });
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(x + k * 1.04, -H * .02); ctx.lineTo(x - k * 1.04, H * 1.02); edge(ctx, '#fff', 7 * dpr);
    var y = H * py;
    // the arrow sits on the line at whatever height the pointer is
    arrow(x + k - 2 * k * py, y, Math.min(.24, H / 1600) * (dpr > 1 ? 1 : 1.15));
  }
  function setup() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.round(canvas.clientWidth * dpr); H = Math.round(canvas.clientHeight * dpr);
    if (!W || !H) { W = 0; return; }
    canvas.width = W; canvas.height = H;
    bg = gridBack(layer(W, H));
  }
  function ease(t) {
    if (!over) { goal = still ? .5 : .5 + Math.sin(t * .45) * .32; py += (.55 - py) * .08; }
    seam += (goal - seam) * (still ? 1 : .16);
  }
  function draw(now) { var t = now / 1000; ease(t); frame(t); }
  function tick(now) {
    pending = 0;
    if (!seen || document.hidden) return;
    if (now - last > 33) { last = now; draw(now); }
    kick();
  }
  function kick() { if (!pending && seen && !document.hidden && !still) pending = requestAnimationFrame(tick); }

  (foot || band).addEventListener('pointermove', function (e) {
    var r = canvas.getBoundingClientRect();
    over = true; goal = Math.max(.02, Math.min(.98, (e.clientX - r.left) / r.width));
    py = Math.max(.14, Math.min(.72, (e.clientY - r.top) / r.height));
    if (still) draw(performance.now());
  }, { passive: true });
  (foot || band).addEventListener('pointerleave', function () { over = false; });

  setup(); draw(performance.now());
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; if (seen) draw(performance.now()); kick(); }).observe(band);
  else { seen = true; kick(); }
  document.addEventListener('visibilitychange', kick);
  // iOS fires resize as the toolbar slides; only a width change needs a redraw
  window.addEventListener('resize', function () { if (Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2)) !== W) { setup(); draw(performance.now()); } });
})();
