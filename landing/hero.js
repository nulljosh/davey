// The hero, which is the icon at work. One screen, twice: as text on the blueprint and as the real thing on the sky,
// split by a slanted seam. It types what was asked, both sides draw part by part from the engine's own scenes
// (hero-demo.js, from tools/hero-demo.mjs), then the seam drifts until someone takes it. Ticking a box or typing a
// name on the real side rewrites the text side, because underneath it is text. Reduced motion gets it still.
(function () {
  var D = window.DAVEY_DEMO, seam = document.getElementById('seam');
  if (!seam || !D || !D.scenes || !D.scenes.length) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var el = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  var said = document.getElementById('said'), saidText = said && said.querySelector('bdi'), chips = document.getElementById('chips');

  var sideText = seam.appendChild(el('div', 'side side-text')), textCells = sideText.appendChild(el('div', 'cells')), pre = textCells.appendChild(el('pre'));
  pre.setAttribute('aria-hidden', 'true');
  var sideReal = seam.appendChild(el('div', 'side side-real')), realCells = sideReal.appendChild(el('div', 'cells'));
  seam.appendChild(el('span', 'side-tag as', 'Text'));
  seam.appendChild(el('span', 'side-tag real', 'Screen'));
  seam.appendChild(el('div', 'bar'));
  var range = seam.appendChild(el('input', 'seam-range'));
  range.type = 'range'; range.min = 0; range.max = 100; range.value = 50;
  range.setAttribute('aria-label', 'Slide between the screen as text and as the real thing');
  var NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), path = document.createElementNS(NS, 'path');
  svg.setAttribute('class', 'pointer'); svg.setAttribute('viewBox', '545 485 316 496'); svg.setAttribute('aria-hidden', 'true');
  path.setAttribute('d', 'M560 500L846 760L716 772L790 930L712 966L640 806L560 884Z');
  path.setAttribute('fill', '#15161C'); path.setAttribute('stroke', '#fff'); path.setAttribute('stroke-width', '30'); path.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(path); seam.appendChild(svg);

  var maxCols = Math.max.apply(null, D.scenes.map(function (s) { return s.cols; }));
  var scene, at = 0, lines = [], rows = [], parts = [], frac = .5, run = 0, touched = false, onscreen = true;

  // one cell size per scene, inside a stage whose height only follows the width, so switching never jumps the page
  function size() {
    if (!scene) return;
    var W = seam.clientWidth, narrow = W < 600, padX = narrow ? 10 : 48, padY = narrow ? 36 : 56;
    var H = Math.round(narrow ? Math.max(340, W * 1.02) : Math.min(600, Math.max(440, W * .56)));
    var probe = textCells.appendChild(el('span', '', '0000000000'));
    probe.style.cssText = 'position:absolute;visibility:hidden;font-size:100px';
    var ch = probe.getBoundingClientRect().width / 1000 || .602;
    textCells.removeChild(probe);
    var cols = narrow ? scene.cols : Math.max(scene.cols, Math.min(maxCols, 40));
    var fs = Math.min(24, (W - padX * 2) / (ch * cols), (H - padY * 2) / (1.2 * scene.rows));
    seam.style.height = H + 'px';
    seam.style.setProperty('--fs', fs.toFixed(2) + 'px');
    seam.style.setProperty('--k', (H * .1348).toFixed(1) + 'px');
    place(frac);
  }
  function place(f) {
    frac = Math.max(0, Math.min(1, f));
    var W = seam.clientWidth, k = seam.clientHeight * .1348;
    // past either edge far enough that the slant clears the corner
    seam.style.setProperty('--p', (frac * (W + 2 * k) - k).toFixed(1) + 'px');
    range.value = Math.round(frac * 100);
  }

  var pad = function (s, n) { while (s.length < n) s += ' '; return s; };
  function write(r, col, text) {
    var line = pad(lines[r] || '', col);
    lines[r] = line.slice(0, col) + text + line.slice(col + text.length);
    if (rows[r]) rows[r].textContent = lines[r];
  }
  function flash(r) {
    var d = rows[r];
    if (!d) return;
    d.className = 'hot';
    setTimeout(function () { d.className = ''; }, 500);
  }

  // the real side, one element per part, from realPart()'s answers
  function make(p, n, buttons) {
    var box = el('div', 'part p-' + p.kind);
    box.style.cssText = '--c:' + p.col + ';--r:' + p.row + ';--w:' + p.width + ';--h:' + p.height;
    if (p.kind === 'heading') box.appendChild(el('strong', '', p.text));
    else if (p.kind === 'input') {
      var f = box.appendChild(el('input'));
      f.type = 'text'; f.placeholder = p.placeholder; f.autocomplete = 'off'; f.spellcheck = false;
      f.setAttribute('aria-label', p.placeholder);
      f.addEventListener('input', function () {
        var room = p.width - 4, v = f.value || p.placeholder;
        v = v.length > room ? v.slice(v.length - room) : v + new Array(room - v.length + 1).join('_');
        write(p.row, p.col, '[ ' + v + ' ]'); flash(p.row);
      });
    } else if (p.kind === 'checkbox') {
      var label = box.appendChild(el('label')), c = label.appendChild(el('input'));
      c.type = 'checkbox'; c.checked = !!p.on; label.appendChild(el('span', '', p.label));
      c.addEventListener('change', function () { write(p.row, p.col + 1, c.checked ? '✓' : ' '); flash(p.row); });
    } else if (p.kind === 'button') {
      var b = box.appendChild(el('button', '', p.label));
      b.type = 'button';
      if (/sign out/i.test(p.label)) box.className += ' danger';
      else if (buttons === 0) box.className += ' primary';
      b.addEventListener('click', function () { flash(p.row); });
    } else if (p.kind === 'select') {
      var s = box.appendChild(el('span', '', p.value));
      s.appendChild(el('i'));
    } else if (p.kind === 'text') box.appendChild(el('span', '', p.lines.join(' ')));
    else if (p.kind === 'divider') box.appendChild(el('i'));
    else if (p.kind === 'table') {
      var t = box.appendChild(el('table')), head = t.createTHead().insertRow();
      p.head.forEach(function (h) { head.appendChild(el('th', '', h)); });
      var body = t.appendChild(el('tbody'));
      p.body.forEach(function (r) { var tr = body.insertRow(); r.forEach(function (v) { tr.insertCell().textContent = v; }); });
    }
    return box;
  }

  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var awake = function () { return (document.hidden || !onscreen) ? wait(400).then(awake) : Promise.resolve(); };

  function show(i) {
    var id = ++run;
    at = i; scene = D.scenes[i];
    [textCells, realCells].forEach(function (c) { c.style.setProperty('--cols', scene.cols); c.style.setProperty('--rows', scene.rows); });
    pre.textContent = ''; realCells.textContent = '';
    lines = []; rows = [];
    for (var r = 0; r < scene.rows; r++) { lines.push(''); rows.push(pre.appendChild(el('div'))); }
    realCells.appendChild(el('div', 'card-face'));
    var buttons = 0;
    parts = scene.parts.map(function (p, n) {
      if (p.kind === 'screen') return null;
      var node = realCells.appendChild(make(p, n, buttons));
      if (p.kind === 'button') buttons++;
      return node;
    });
    size();
    if (chips) Array.prototype.forEach.call(chips.children, function (c, n) { c.setAttribute('aria-pressed', n === i ? 'true' : 'false'); });
    function step(n) {
      scene.steps[n].forEach(function (c) { lines[c[0]] = c[1]; rows[c[0]].textContent = c[1]; });
      if (parts[n]) parts[n].classList.add('on');
    }
    if (still) { if (saidText) saidText.textContent = scene.said; scene.steps.forEach(function (_, n) { step(n); }); return Promise.resolve(); }
    if (saidText) saidText.textContent = '';
    if (said) said.classList.add('caret');
    var q = wait(200);
    scene.said.split('').forEach(function (ch) {
      q = q.then(function () { if (id !== run) return; if (saidText) saidText.textContent += ch; return wait(touched ? 8 : 24); });
    });
    return scene.steps.reduce(function (p, _, n) {
      return p.then(awake).then(function () {
        if (id !== run) return;
        if (said) said.classList.remove('caret');
        step(n);
        scene.steps[n].forEach(function (c) { if (n) flash(c[0]); });
        return wait(170);
      });
    }, q);
  }

  if (chips) D.scenes.forEach(function (s, i) {
    var b = chips.appendChild(el('button'));
    b.type = 'button'; b.appendChild(el('i')); b.appendChild(document.createTextNode(s.name));
    b.addEventListener('click', function () { touched = true; show(i); });
  });

  // drag anywhere on the stage except a control; the range input does the same for keys
  var held = false;
  function to(e) { var r = seam.getBoundingClientRect(); place((e.clientX - r.left) / r.width); }
  seam.addEventListener('pointerdown', function (e) {
    touched = true;
    if (e.target.closest('input, label, button')) return;
    held = true; seam.classList.add('held');
    if (seam.setPointerCapture) seam.setPointerCapture(e.pointerId);
    to(e);
  });
  seam.addEventListener('pointermove', function (e) { if (held) to(e); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) {
    seam.addEventListener(n, function () { held = false; seam.classList.remove('held'); });
  });
  seam.addEventListener('focusin', function () { touched = true; });
  range.addEventListener('input', function () { touched = true; place(range.value / 100); });

  var width = 0;
  addEventListener('resize', function () { if (seam.clientWidth !== width) { width = seam.clientWidth; size(); } });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { onscreen = es[0].isIntersecting; }).observe(seam);

  show(0);
  width = seam.clientWidth;
  if (still) return;
  // untouched, the seam swings from one side to the other and the next screen arrives now and then
  var t = 0, last = 0, since = 0;
  requestAnimationFrame(function tick(now) {
    var dt = last ? Math.min(64, now - last) : 16;
    last = now;
    if (!touched) {
      if (onscreen && !document.hidden) {
        t += dt; since += dt;
        place(.5 - Math.sin(t / 2100) * .2);
        if (since > 11000) { since = 0; show((at + 1) % D.scenes.length); }
      }
      requestAnimationFrame(tick);
    }
  });
})();
