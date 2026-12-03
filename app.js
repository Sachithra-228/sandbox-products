(function () {
  'use strict';
  var ICON = {
    pulse: '<path d="M3 12h4l2.5-7 5 14 2.5-7h4"/>',
    blueprint: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11M13 13h4M13 16h3"/>',
    map: '<path d="M9 4 3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5zM9 4v13.5M15 6.5V20"/>',
    drive: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 14.5V21M9.8 11 3.5 9.2M14.2 11l6.3-1.8"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    chart: '<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6M20 16V6"/>',
    cap: '<path d="M2 9.5 12 5l10 4.5L12 14zM6 11.5V16c1.5 1.5 3.7 2.2 6 2.2s4.5-.7 6-2.2v-4.5M22 9.5V15"/>',
    people: '<circle cx="9" cy="8" r="3.4"/><path d="M3 20c.4-3.6 3-5.6 6-5.6s5.6 2 6 5.6M15.5 5.2a3.2 3.2 0 0 1 0 6M17.5 14.8c2 .7 3.2 2.5 3.5 5.2"/>'
  };
  var root = document.documentElement;
  var reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var svg = function (p) { return '<svg viewBox="0 0 24 24">' + p + '</svg>'; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var safe = function (u) { return /^https:\/\//i.test(u || '') ? u : ''; };
  var host = function (u) { try { return new URL(u).host.replace(/^www\./, ''); } catch (e) { return ''; } };
  var num = function (i) { return '<span class="num">' + String(i + 1).padStart(2, '0') + '</span>'; };
  var text = function (line) { return '<p>' + (line ? esc(line) : '<span class="muted">Details coming soon.</span>') + '</p>'; };
  var link = function (url) { return ' href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"'; };
  var open = function (url) {
    return url ? '<span class="open"><span><b>Open</b><small>' + esc(host(url)) + '</small></span><i>' + svg('<path d="M5 12h14M13 6l6 6-6 6"/>') + '</i></span>'
      : '<span class="open off"><span><b>Link coming soon</b></span></span>';
  };
  var icon = function (k) { return '<span class="ic">' + svg(ICON[k] || ICON.chart) + '</span>'; };

  function group(p, i) {
    var subs = p.items.map(function (s, j) {
      var url = safe(s.url), tag = url ? 'a' : 'div';
      return '<' + tag + ' class="sub" style="--j:' + j + '"' + (url ? link(url) : ' aria-disabled="true"') + '>' + icon(s.icon) + '<h4>' + esc(s.name) + '</h4>' + text(s.line) + open(url) + '</' + tag + '>';
    }).join('');
    return '<div class="card group live" style="--i:' + i + '"><span class="glow"></span><div class="g-head">'
      + (p.brand === 'calybrate' ? '<img class="cal" src="assets/calybrate.png" alt="">' : '')
      + '<div><h3>' + esc(p.name) + '</h3>' + text(p.line) + '</div>' + num(i) + '</div><div class="g-items">' + subs + '</div></div>';
  }
  function single(p, i) {
    var url = safe(p.url), tag = url ? 'a' : 'div';
    return '<' + tag + ' class="card ' + (url ? 'live' : 'soon') + '" style="--i:' + i + '"' + (url ? link(url) : ' aria-disabled="true"') + '><span class="glow"></span>'
      + '<span class="c-top">' + icon(p.icon) + (p.group ? '<span class="grp">' + esc(p.group) + '</span>' : '') + '</span>'
      + num(i) + '<h3>' + esc(p.name) + '</h3>' + text(p.line) + open(url) + '</' + tag + '>';
  }

  var list = window.SANDBOX_PRODUCTS || [];
  var grid = document.getElementById('grid');
  grid.innerHTML = list.map(function (p, i) { return p.items ? group(p, i) : single(p, i); }).join('');
  var ready = list.filter(function (p) { return p.items ? p.items.some(function (s) { return safe(s.url); }) : safe(p.url); }).length;
  document.getElementById('count').textContent = list.length + ' products · ' + ready + ' ready to open';

  /* soft light that follows the pointer on a card */
  grid.addEventListener('pointermove', function (e) {
    var c = e.target.closest('.card.live'); if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty('--x', (e.clientX - r.left) + 'px');
    c.style.setProperty('--y2', (e.clientY - r.top) + 'px');
  });

  /* the products appear only when asked for, then the page glides down to them */
  var products = document.getElementById('products'), see = document.getElementById('see');
  function showProducts() {
    root.classList.add('show');
    setTimeout(function () { products.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }, 60);
  }
  see.addEventListener('click', function (e) {
    e.preventDefault();
    if (!root.classList.contains('show') && !reduce) {
      var r = see.getBoundingClientRect(), b = document.createElement('span');
      b.className = 'burst'; b.style.left = (r.left + r.width / 2) + 'px'; b.style.top = (r.top + r.height / 2) + 'px';
      document.body.appendChild(b); setTimeout(function () { b.remove(); }, 850);
    }
    showProducts();
  });
  if (location.hash === '#products') showProducts();

  /* the floating shapes: pick one up, move it, throw it. Double-click sends it home. */
  (function () {
    var hero = document.querySelector('.hero'), items = [], frame = 0;
    function put(s) { s.el.style.translate = s.x.toFixed(1) + 'px ' + s.y.toFixed(1) + 'px'; }
    function limits(s) {
      var r = s.el.getBoundingClientRect(), h = hero.getBoundingClientRect();
      s.minX = s.x - (r.left - h.left); s.maxX = s.x + (h.right - r.right);
      s.minY = s.y - (r.top - h.top); s.maxY = s.y + (h.bottom - r.bottom);
    }
    function keep(s, bounce) {
      if (s.x < s.minX) { s.x = s.minX; s.vx *= -bounce; } else if (s.x > s.maxX) { s.x = s.maxX; s.vx *= -bounce; }
      if (s.y < s.minY) { s.y = s.minY; s.vy *= -bounce; } else if (s.y > s.maxY) { s.y = s.maxY; s.vy *= -bounce; }
    }
    function glide() {
      var moving = false;
      items.forEach(function (s) {
        if (s.held || (Math.abs(s.vx) < 0.15 && Math.abs(s.vy) < 0.15)) return;
        s.x += s.vx; s.y += s.vy; s.vx *= 0.95; s.vy *= 0.95; keep(s, 0.72); put(s); moving = true;
      });
      frame = moving ? requestAnimationFrame(glide) : 0;
    }
    Array.prototype.forEach.call(document.querySelectorAll('.shapes i'), function (el) {
      var s = { el: el, x: 0, y: 0, vx: 0, vy: 0, held: false };
      items.push(s);
      el.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        try { el.setPointerCapture(e.pointerId); } catch (x) { /* pointer already gone */ }
        el.classList.remove('homing');
        s.held = true; s.vx = s.vy = 0; s.px = e.clientX; s.py = e.clientY; limits(s); el.classList.add('held');
      });
      el.addEventListener('pointermove', function (e) {
        if (!s.held) return;
        var dx = e.clientX - s.px, dy = e.clientY - s.py;
        s.px = e.clientX; s.py = e.clientY; s.x += dx; s.y += dy; s.vx = dx; s.vy = dy; keep(s, 0); put(s);
      });
      function drop() {
        if (!s.held) return;
        s.held = false; el.classList.remove('held');
        s.vx = Math.max(-28, Math.min(28, s.vx)); s.vy = Math.max(-28, Math.min(28, s.vy));
        if (reduce) { s.vx = s.vy = 0; } else if (!frame) frame = requestAnimationFrame(glide);
      }
      el.addEventListener('pointerup', drop);
      el.addEventListener('pointercancel', drop);
      el.addEventListener('dblclick', function () { s.x = s.y = s.vx = s.vy = 0; el.classList.add('homing'); put(s); });
    });
    var width = window.innerWidth;
    window.addEventListener('resize', function () {
      if (window.innerWidth === width) return; /* phones resize the height while scrolling */
      width = window.innerWidth; items.forEach(function (s) { s.x = s.y = s.vx = s.vy = 0; put(s); });
    });
  })();

  /* loading screen: the brand intro, once per visit. A click or tap skips it. */
  var loader = document.getElementById('loader');
  var DURATION = 2950, frame = 0, hold = 0, backup = 0, closed = false;
  function finish() {
    if (closed) return;
    closed = true;
    cancelAnimationFrame(frame); clearTimeout(hold); clearTimeout(backup);
    root.classList.add('leaving', 'ready'); /* the doors slide apart */
    setTimeout(function () { root.classList.remove('boot', 'leaving'); }, 1050);
    try { sessionStorage.setItem('sbp-seen', '1'); } catch (e) { /* private window */ }
  }
  function play() {
    var pct = document.getElementById('ld-pct'), start = null;
    function step(now) {
      if (start === null) start = now;
      var t = Math.min((now - start) / DURATION, 1), v = Math.round((1 - Math.pow(1 - t, 3)) * 100);
      pct.textContent = ('00' + v).slice(-3);
      if (t < 1) frame = requestAnimationFrame(step); else hold = setTimeout(finish, 240);
    }
    frame = requestAnimationFrame(step);
    backup = setTimeout(finish, DURATION + 2500); /* in case animation frames are paused */
    loader.addEventListener('click', finish);
  }
  if (root.classList.contains('boot')) play(); else root.classList.add('ready');
})();
