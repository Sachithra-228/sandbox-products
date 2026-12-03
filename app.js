(function () {
  'use strict';
  var ICON = {
    pulse: '<path d="M3 12h4l2.5-7 5 14 2.5-7h4"/>',
    blueprint: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11M13 13h4M13 16h3"/>',
    drive: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 14.5V21M9.8 11 3.5 9.2M14.2 11l6.3-1.8"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    chart: '<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6M20 16V6"/>',
    cap: '<path d="M2 9.5 12 5l10 4.5L12 14zM6 11.5V16c1.5 1.5 3.7 2.2 6 2.2s4.5-.7 6-2.2v-4.5M22 9.5V15"/>',
    people: '<circle cx="9" cy="8" r="3.4"/><path d="M3 20c.4-3.6 3-5.6 6-5.6s5.6 2 6 5.6M15.5 5.2a3.2 3.2 0 0 1 0 6M17.5 14.8c2 .7 3.2 2.5 3.5 5.2"/>'
  };
  var svg = function (p) { return '<svg viewBox="0 0 24 24">' + p + '</svg>'; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var safe = function (u) { return /^https:\/\//i.test(u || '') ? u : ''; };
  var host = function (u) { try { return new URL(u).host.replace(/^www\./, ''); } catch (e) { return ''; } };

  var list = window.SANDBOX_PRODUCTS || [];
  var grid = document.getElementById('grid');
  grid.innerHTML = list.map(function (p, i) {
    var url = safe(p.url), tag = url ? 'a' : 'div';
    var attrs = url ? ' href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"' : ' aria-disabled="true"';
    return '<' + tag + ' class="card ' + (url ? 'live' : 'soon') + '" style="--i:' + i + '"' + attrs + '>'
      + '<span class="glow"></span><span class="c-top"><span class="ic">' + svg(ICON[p.icon] || ICON.chart) + '</span>'
      + (p.brand === 'calybrate' ? '<img class="cal" src="assets/calybrate.png" alt="Calybrate">' : (p.group ? '<span class="grp">' + esc(p.group) + '</span>' : '')) + '</span>'
      + '<span class="num">' + String(i + 1).padStart(2, '0') + '</span><h3>' + esc(p.name) + '</h3>'
      + '<p>' + (p.line ? esc(p.line) : '<span class="muted">Details coming soon.</span>') + '</p>'
      + (url ? '<span class="open"><span><b>Open</b><small>' + esc(host(url)) + '</small></span><i>' + svg('<path d="M5 12h14M13 6l6 6-6 6"/>') + '</i></span>'
        : '<span class="open off"><span><b>Link coming soon</b></span></span>')
      + '</' + tag + '>';
  }).join('');

  var live = list.filter(function (p) { return safe(p.url); }).length;
  document.getElementById('count').textContent = list.length + ' products · ' + live + ' ready to open';

  /* soft light that follows the pointer on a card */
  grid.addEventListener('pointermove', function (e) {
    var c = e.target.closest('.card.live'); if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty('--x', (e.clientX - r.left) + 'px');
    c.style.setProperty('--y', (e.clientY - r.top) + 'px');
  });

  /* loading screen: the brand intro, once per visit. A click or tap skips it. */
  var root = document.documentElement, loader = document.getElementById('loader');
  var DURATION = 2900, frame = 0, hold = 0, backup = 0, closed = false;
  function finish() {
    if (closed) return;
    closed = true;
    cancelAnimationFrame(frame); clearTimeout(hold); clearTimeout(backup);
    root.classList.add('leaving', 'ready');
    setTimeout(function () { root.classList.remove('boot', 'leaving'); }, 900);
    try { sessionStorage.setItem('sbp-seen', '1'); } catch (e) { /* private window */ }
  }
  function play() {
    var pct = document.getElementById('ld-pct'), bar = document.getElementById('ld-fill'), stage = document.getElementById('ld-stage'), start = null;
    function step(now) {
      if (start === null) start = now;
      var t = Math.min((now - start) / DURATION, 1), v = Math.round((1 - Math.pow(1 - t, 3)) * 100);
      pct.textContent = v + '%'; bar.style.width = v + '%';
      stage.textContent = t < 0.34 ? 'People' : t < 0.68 ? 'Power' : 'Performance';
      if (t < 1) frame = requestAnimationFrame(step); else hold = setTimeout(finish, 260);
    }
    frame = requestAnimationFrame(step);
    backup = setTimeout(finish, DURATION + 2500); /* in case animation frames are paused */
    loader.addEventListener('click', finish);
  }
  if (root.classList.contains('boot')) play(); else root.classList.add('ready');
})();
