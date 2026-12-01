// Hero scene, after Plank and Keyrate. The artboard under the title types what a screen is for into its Describe bar,
// then draws the screen part by part from real engine steps (hero-demo.js, from scripts/hero-demo.mjs): each part
// lands on the rows it changed, which flash. Review sweeps the screen, then the strip below says it was copied as
// text. The readout under the buttons says the same in one line. Loose parts drift at three depths. Every layer
// eases toward the scroll position at its own speed and leans away from the pointer on desktop. Reduced motion gets
// a still scene.
(function () {
  var D = window.DAVEY_DEMO, hasDemo = !!(D && D.scenes && D.scenes.length);
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var el = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  var board = hasDemo && document.getElementById('board'), ground = document.querySelector('.ground');
  var screen, term, file, said, stages = [];
  if (board) {
    var ed = board.appendChild(el('div', 'ed')), bar = ed.appendChild(el('div', 'ed-bar'));
    bar.appendChild(el('i')); bar.appendChild(el('i')); bar.appendChild(el('i'));
    file = bar.appendChild(el('b'));
    var st = bar.appendChild(el('span', 'stages'));
    ['describe', 'draw', 'review', 'copy'].forEach(function (s) { stages.push(st.appendChild(el('span', '', s))); });
    var ask = ed.appendChild(el('div', 'ask'));
    ask.appendChild(el('em', '', 'Describe'));
    said = ask.appendChild(el('span', 'said'));
    screen = ed.appendChild(el('div', 'board')).appendChild(el('pre', 'screen'));
    term = ed.appendChild(el('pre', 'term'));
  }
  var cmd = document.getElementById('rCmd'), rsaid = document.getElementById('rSaid');
  var say = function (c, s) { if (cmd) cmd.textContent = c; if (rsaid) rsaid.textContent = s; };

  var onscreen = true, hero = document.querySelector('.hero');
  if ('IntersectionObserver' in window && hero) new IntersectionObserver(function (es) { onscreen = es[0].isIntersecting; }).observe(hero);
  var awake = function () { return (document.hidden || !onscreen) ? wait(400).then(awake) : Promise.resolve(); };

  function draw(lines) {
    screen.innerHTML = '';
    lines.forEach(function (l) { screen.appendChild(el('div', '', l)); });
  }
  function lit(n) { stages.forEach(function (s, i) { s.className = i < n ? 'done' : i === n ? 'on' : ''; }); }
  var blank = function (s) { var out = []; for (var i = 0; i < s.rows; i++) out.push(''); return out; };
  var copied = function (s) { return '<b>Copied as text</b>  ' + s.rows + ' lines, pastes into a README, a chat or a commit'; };

  function play(s) {
    file.textContent = s.name; term.textContent = ''; lit(-1); said.textContent = ''; said.className = 'said';
    var last = blank(s); s.steps.forEach(function (st) { st.forEach(function (c) { last[c[0]] = c[1]; }); });
    if (still) { said.textContent = s.said; draw(last); lit(4); term.innerHTML = copied(s); say('describe', s.said); return Promise.resolve(); }
    draw(blank(s));
    lit(0); said.className = 'said caret'; say('describe', '');
    var q = wait(500);
    s.said.split('').forEach(function (ch) {
      q = q.then(awake).then(function () { said.textContent += ch; if (rsaid) rsaid.textContent = said.textContent; return wait(ch === ' ' ? 30 : 34 + Math.random() * 36); });
    });
    return q.then(function () { said.className = 'said'; return wait(400); })
      .then(function () {
        // each part lands on the rows it touches; they flash as it arrives
        lit(1); say('draw', s.steps.length - 1 + ' parts on one screen');
        return s.steps.reduce(function (p, st) {
          return p.then(awake).then(function () {
            var rows = screen.children;
            st.forEach(function (c) { rows[c[0]].textContent = c[1]; rows[c[0]].className = 'hot'; });
            return wait(420).then(function () { Array.prototype.forEach.call(rows, function (r) { r.className = ''; }); return wait(140); });
          });
        }, Promise.resolve());
      })
      .then(function () {
        lit(2); say('review', 'no overlaps, every field has a label');
        var rows = screen.children, k = 0;
        return (function sweep() {
          if (k > 0) rows[k - 1].className = '';
          if (k >= rows.length) return wait(200);
          rows[k++].className = 'hot'; return wait(Math.max(30, 520 / rows.length)).then(sweep);
        })();
      })
      .then(function () { lit(3); term.innerHTML = copied(s); say('copy', s.rows + ' lines of text, ready to paste'); return wait(900); })
      .then(function () { lit(4); return wait(2600); });
  }
  if (board) {
    if (still) play(D.scenes[0]);
    else (function loop(i) { play(D.scenes[i % D.scenes.length]).then(function () { loop(i + 1); }); })(0);
  }

  // loose parts and typed lines at three depths; the middle stays clear for the title
  var sky = document.getElementById('sky'), layers = [];
  if (sky) {
    var seed = 11, rnd = function () { return (seed = (seed * 16807) % 2147483647) / 2147483647; };
    var few = innerWidth < 600;
    var words = ['[ OK ]', '[x]', '(●)', '[●━━]', '[▾ ]', '"Email"', '# Title', '[Sign in]', '★★★☆☆', '▂▄▁▇▅', '◄ ►', '---', '[ ]', '| A | B |', '✓ Saved', '▸ Inbox', '[____]', '⚠', '( )'];
    var depths = [
      { cls: 'far', n: 12, size: 22, lag: .7, o: .45, tilt: 10, spin: .02 },
      { cls: 'mid', n: 9, size: 36, lag: .35, o: .75, tilt: 20, spin: .04 },
      { cls: 'near', n: 6, size: 58, lag: -.35, o: .95, tilt: 34, spin: .08 }
    ];
    depths.forEach(function (d, di) {
      var layer = sky.appendChild(el('div', 'layer ' + d.cls));
      var n = few ? (d.cls === 'near' ? 0 : Math.ceil(d.n / 2)) : d.n;
      for (var i = 0; i < n; i++) {
        // stratified: alternate sides, each token its own slice of height, jittered so none pile up
        var side = i % 2, slot = Math.floor(i / 2), slots = Math.ceil(n / 2);
        var band = d.cls === 'far' ? 24 : 13;
        var x = side ? 96 - band + rnd() * band - 6 : 2 + rnd() * band;
        var y = 4 + (slot + .15 + rnd() * .7) * (64 / slots);
        var hot = d.cls !== 'far' && rnd() < .25;
        var t = layer.appendChild(el('span', 'tok' + (hot ? ' hot' : ''), words[(i * 7 + di * 5 + 2) % words.length]));
        t.style.cssText = 'left:' + x.toFixed(1) + '%;top:' + y.toFixed(1) + '%;--s:' + d.size + 'px;opacity:' + d.o + ';' +
          'animation-duration:' + (5 + rnd() * 5).toFixed(1) + 's;animation-delay:' + (-rnd() * 10).toFixed(1) + 's;--r:' + Math.round(rnd() * 30 - 15) + 'deg';
        t.dataset.spin = ((rnd() < .5 ? -1 : 1) * d.spin * (.6 + rnd() * .8)).toFixed(3);
      }
      layers.push({ layer: layer, lag: d.lag, tilt: d.tilt, toks: Array.prototype.slice.call(layer.children) });
    });
  }

  // parallax, eased toward the target each frame so a flick of the wheel glides; the copy lifts and fades
  var copy = document.querySelector('.hero-copy');
  if (still) return;
  var now = { y: scrollY, px: 0, py: 0 }, goal = { y: scrollY, px: 0, py: 0 }, running = false;
  function frame() {
    var moving = false;
    for (var k in now) { var dd = goal[k] - now[k]; now[k] = Math.abs(dd) < .05 ? goal[k] : now[k] + dd * .12; if (now[k] !== goal[k]) moving = true; }
    var y = now.y;
    if (y < innerHeight * 1.4) {
      if (ground) ground.style.transform = 'translate3d(' + (now.px * 8).toFixed(2) + 'px,' + (y * .55 + now.py * 5).toFixed(2) + 'px,0)';
      layers.forEach(function (L) {
        L.layer.style.transform = 'translate3d(' + (now.px * L.tilt).toFixed(2) + 'px,' + (y * L.lag + now.py * L.tilt * .6).toFixed(2) + 'px,0)';
        L.toks.forEach(function (t) { t.style.rotate = (y * t.dataset.spin).toFixed(2) + 'deg'; });
      });
      if (copy) { copy.style.transform = 'translate3d(0,' + (y * .2).toFixed(2) + 'px,0)'; copy.style.opacity = Math.max(0, 1 - y / (innerHeight * .7)); }
    }
    running = moving;
    if (moving) requestAnimationFrame(frame);
  }
  function kick() { if (!running) { running = true; requestAnimationFrame(frame); } }
  addEventListener('scroll', function () { goal.y = scrollY; kick(); }, { passive: true });
  if (matchMedia('(pointer: fine)').matches) addEventListener('pointermove', function (e) {
    goal.px = -(e.clientX / innerWidth - .5) * 2; goal.py = -(e.clientY / innerHeight - .5) * 2; kick();
  }, { passive: true });
})();
