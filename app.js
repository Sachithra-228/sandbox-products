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
    people: '<circle cx="9" cy="8" r="3.4"/><path d="M3 20c.4-3.6 3-5.6 6-5.6s5.6 2 6 5.6M15.5 5.2a3.2 3.2 0 0 1 0 6M17.5 14.8c2 .7 3.2 2.5 3.5 5.2"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', back: '<path d="M19 12H5M11 6l-6 6 6 6"/>', out: '<path d="M7 17 17 7M9 7h8v8"/>',
    doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    dl: '<path d="M12 4v11M7 10l5 5 5-5M4 20h16"/>', full: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', home: '<path d="M4 11 12 4l8 7M6 10v10h12V10"/>'
  };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var svg = function (k) { return '<svg viewBox="0 0 24 24">' + (ICON[k] || ICON.chart) + '</svg>'; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var safe = function (u) { return /^https:\/\//i.test(u || '') ? u : ''; };
  var host = function (u) { try { return new URL(u).host.replace(/^www\./, ''); } catch (e) { return ''; } };
  var ext = function (u) { return ' href="' + esc(u) + '" target="_blank" rel="noopener noreferrer"'; };
  var icon = function (k) { return '<span class="ic">' + svg(k) + '</span>'; };
  var text = function (line) { return '<p>' + (line ? esc(line) : '<span class="muted">Details coming soon.</span>') + '</p>'; };
  var num = function (i) { return '<span class="num">' + String(i + 1).padStart(2, '0') + '</span>'; };

  /* ---------------- the product list ---------------- */
  var list = window.SANDBOX_PRODUCTS || [], flat = [];
  list.forEach(function (p) { if (p.items) p.items.forEach(function (s) { s.family = p.name; flat.push(s); }); else flat.push(p); });
  var bySlug = function (s) { return flat.filter(function (p) { return p.slug === s; })[0]; };
  var DOCS = window.SANDBOX_DOCS || { docs: {} };
  var docsOf = function (slug) { return (DOCS.docs && DOCS.docs[slug]) || []; };
  var prod = function (p) { return safe(p.live && p.live.production); };
  var dev = function (p) { return safe(p.live && p.live.development); };

  function openRow(p) {
    var label = prod(p) ? (dev(p) ? 'Live · Development' : 'Live') : 'Coming soon', n = docsOf(p.slug).length;
    return '<span class="open' + (prod(p) ? '' : ' off') + '"><span><b>Open</b><small>' + label + (n ? ' · ' + n + ' document' + (n > 1 ? 's' : '') : '') + '</small></span><i>' + svg('arrow') + '</i></span>';
  }
  function group(p, i) {
    var subs = p.items.map(function (s, j) { return '<a class="sub" style="--j:' + j + '" href="#/p/' + s.slug + '">' + icon(s.icon) + '<h4>' + esc(s.name) + '</h4>' + text(s.line) + openRow(s) + '</a>'; }).join('');
    return '<div class="card group live" style="--i:' + i + '"><span class="glow"></span><div class="g-head">' + (p.brand === 'calybrate' ? '<img class="cal" src="assets/calybrate.png" alt="">' : '')
      + '<div><h3>' + esc(p.name) + '</h3>' + text(p.line) + '</div>' + num(i) + '</div><div class="g-items">' + subs + '</div></div>';
  }
  function single(p, i) {
    return '<a class="card live' + (prod(p) ? '' : ' soon') + '" style="--i:' + i + '" href="#/p/' + p.slug + '"><span class="glow"></span><span class="c-top">' + icon(p.icon) + (p.group ? '<span class="grp">' + esc(p.group) + '</span>' : '') + '</span>'
      + num(i) + '<h3>' + esc(p.name) + '</h3>' + text(p.line) + openRow(p) + '</a>';
  }
  var grid = $('#grid');
  grid.innerHTML = list.map(function (p, i) { return p.items ? group(p, i) : single(p, i); }).join('');
  var liveCount = list.filter(function (p) { return p.items ? p.items.some(prod) : prod(p); }).length;
  $('#count').textContent = list.length + ' products · ' + liveCount + ' live';
  grid.addEventListener('pointermove', function (e) {
    var c = e.target.closest('.card.live'); if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty('--x', (e.clientX - r.left) + 'px'); c.style.setProperty('--y2', (e.clientY - r.top) + 'px');
  });

  /* ---------------- one product, with its sidebar ---------------- */
  var page = $('#product'), urls = [];
  function freeUrls() { urls.forEach(function (u) { URL.revokeObjectURL(u); }); urls = []; }
  function sideList(cur) {
    return list.map(function (p) {
      var items = p.items || [p];
      return (p.items ? '<p>' + esc(p.name) + '</p>' : '') + items.map(function (s) { return '<a class="' + (s.slug === cur ? 'on' : '') + (p.items ? ' kid' : '') + '" href="#/p/' + s.slug + '">' + svg(s.icon) + '<span>' + esc(s.name) + '</span></a>'; }).join('');
    }).join('');
  }
  function envCard(label, sub, url, primary) {
    return '<a class="env' + (primary ? ' primary' : '') + '"' + ext(url) + '><span><small>' + sub + '</small><b>' + label + '</b><em>' + esc(host(url)) + '</em></span><i>' + svg('out') + '</i></a>';
  }
  function overview(p) {
    var envs = (prod(p) ? envCard('Live', 'Production', prod(p), true) : '') + (dev(p) ? envCard('Development', 'Where new work is tested', dev(p), false) : '');
    return '<h2>Open the product</h2>' + (envs ? '<div class="envs">' + envs + '</div>' : '<div class="empty-box"><b>Link coming soon</b><span>This product does not have an address here yet.</span></div>');
  }
  function documents(p, docId) {
    var ds = docsOf(p.slug);
    if (!ds.length) return '<h2>Documents</h2><div class="empty-box"><b>No documents yet</b><span>Documents for ' + esc(p.full || p.name) + ' will appear here.</span></div>';
    return '<h2>Documents</h2><div class="doclist">' + ds.map(function (d) {
      return '<a class="docrow' + (d.id === docId ? ' on' : '') + '" href="#/p/' + p.slug + '/docs/' + d.id + '"><span class="ic">' + svg('doc') + '</span><span><b>' + esc(d.title) + '</b><small>' + esc(d.note) + '</small></span><i>' + svg('lock') + '</i></a>';
    }).join('') + '</div><div id="viewer"></div>';
  }
  function renderProduct(slug, tab, docId) {
    var p = bySlug(slug); if (!p) { go('#/products'); return; }
    freeUrls();
    var n = docsOf(p.slug).length, t = tab === 'docs' ? 'docs' : 'overview';
    page.innerHTML = '<div class="pv"><aside class="side"><a class="back" href="#/products">' + svg('back') + ' All products</a>'
      + '<div class="side-id">' + icon(p.icon) + '<div><small>' + esc(p.family || p.group || 'Sandbox') + '</small><b>' + esc(p.name) + '</b></div></div>'
      + '<nav class="tabs"><a class="' + (t === 'overview' ? 'on' : '') + '" href="#/p/' + p.slug + '">' + svg('home') + '<span>Overview</span></a><a class="' + (t === 'docs' ? 'on' : '') + '" href="#/p/' + p.slug + '/docs">' + svg('doc') + '<span>Documents</span>' + (n ? '<em>' + n + '</em>' : '') + '</a></nav>'
      + '<div class="side-go">' + (prod(p) ? '<a class="btn-y"' + ext(prod(p)) + '>Live ' + svg('out') + '</a>' : '<span class="btn-off">Live link coming soon</span>') + (dev(p) ? '<a class="btn-line"' + ext(dev(p)) + '>Development ' + svg('out') + '</a>' : '') + '</div>'
      + '<details class="side-all"' + (window.innerWidth > 900 && window.innerHeight > 820 ? ' open' : '') + '><summary>Other products</summary><div class="side-list">' + sideList(p.slug) + '</div></details></aside>'
      + '<div class="pmain"><header><p class="kick">' + esc(p.family || p.group || 'Sandbox product') + '</p><h1>' + esc(p.full || p.name) + '</h1>' + text(p.line) + '</header>'
      + (t === 'docs' ? documents(p, docId) : overview(p) + (n ? '<a class="more" href="#/p/' + p.slug + '/docs">' + n + ' document' + (n > 1 ? 's' : '') + ' to preview ' + svg('arrow') + '</a>' : ''))
      + '</div></div>';
    if (t === 'docs' && docId) { var d = docsOf(p.slug).filter(function (x) { return x.id === docId; })[0]; if (d) openDoc(d); }
  }

  /* ---------------- documents: stored encrypted, opened with the access code ---------------- */
  var KEY = 'sbp-code';
  function sess(v) { try { if (v === undefined) return sessionStorage.getItem(KEY); if (v === null) sessionStorage.removeItem(KEY); else sessionStorage.setItem(KEY, v); } catch (e) { return null; } }
  function bytes(s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }
  function norm(c) { return String(c || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
  async function decrypt(doc, code) {
    var base = await crypto.subtle.importKey('raw', new TextEncoder().encode(norm(code)), 'PBKDF2', false, ['deriveKey']);
    var key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: bytes(DOCS.salt), iterations: DOCS.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    var res = await fetch(doc.file); if (!res.ok) throw new Error('missing');
    return crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(doc.iv) }, key, await res.arrayBuffer());
  }
  function lockForm(doc, message) {
    var v = $('#viewer'); if (!v) return;
    v.innerHTML = '<form class="lockbox" autocomplete="off"><span class="ic">' + svg('lock') + '</span><b>' + esc(doc.title) + ' is private</b><span>Enter the access code to open it.</span>'
      + '<div><input type="password" aria-label="Access code" placeholder="Access code" autocapitalize="none" spellcheck="false"><button class="btn-y" type="submit">Open</button></div><p role="alert">' + (message || '') + '</p></form>';
    $('form', v).addEventListener('submit', function (e) { e.preventDefault(); var c = $('input', v).value; if (norm(c)) openDoc(doc, c); });
  }
  async function openDoc(doc, typed) {
    var v = $('#viewer'); if (!v) return;
    var code = typed || sess();
    if (!code) { lockForm(doc); return; }
    if (!window.crypto || !crypto.subtle) { lockForm(doc, 'Please open this page over https.'); return; }
    v.innerHTML = '<div class="lockbox"><span class="spin"></span><span>Opening ' + esc(doc.title) + '…</span></div>';
    var data;
    try { data = await decrypt(doc, code); } catch (e) {
      if (!v.isConnected) return;
      var missing = e && e.message === 'missing';
      if (!missing) sess(null);
      lockForm(doc, missing ? 'The file could not be loaded. Try again.' : (typed ? 'That code is not correct.' : '')); return;
    }
    if (!v.isConnected) return;
    sess(norm(code));
    var pdf = doc.kind === 'pdf', url = URL.createObjectURL(new Blob([data], { type: pdf ? 'application/pdf' : 'text/html' })); urls.push(url);
    v.innerHTML = '<div class="vbox"><div class="vbar"><b>' + esc(doc.title) + '</b><span><button type="button" data-v="full">' + svg('full') + ' Full screen</button><a href="' + url + '" download="' + esc(doc.name) + '">' + svg('dl') + ' Download</a><a href="#/p/' + esc(page.dataset.slug) + '/docs">' + svg('x') + ' Close</a></span></div><div class="vbody"></div></div>';
    var body = $('.vbody', v);
    if (pdf && navigator.pdfViewerEnabled === false) body.innerHTML = '<div class="lockbox"><b>This browser cannot show a PDF inside the page</b><span>Download it to read it.</span><a class="btn-y" href="' + url + '" download="' + esc(doc.name) + '">Download the PDF</a></div>';
    else {
      var f = document.createElement('iframe'); f.title = doc.title;
      if (pdf) f.src = url + '#view=FitH';
      else { f.setAttribute('sandbox', 'allow-scripts allow-modals allow-downloads'); f.srcdoc = new TextDecoder().decode(data); } /* no same-origin: the document cannot reach the portal */
      body.appendChild(f);
    }
    $('[data-v="full"]', v).addEventListener('click', function () { var box = $('.vbox', v); if (box.requestFullscreen) box.requestFullscreen(); });
    v.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  /* ---------------- views: landing, products, one product ---------------- */
  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  function route() {
    var h = location.hash || '', m = /^#\/p\/([a-z0-9-]+)(?:\/(docs)(?:\/([a-z0-9-]+))?)?$/.exec(h);
    var view = m ? 'product' : /^#\/?products$/.test(h) ? 'products' : 'home';
    var changed = root.dataset.view !== view || (m && page.dataset.slug !== m[1]);
    root.dataset.view = view;
    ['home', 'products', 'product'].forEach(function (v) { root.classList.toggle('v-' + v, v === view); });
    if (m) { page.dataset.slug = m[1]; renderProduct(m[1], m[2], m[3]); } else { page.innerHTML = ''; page.dataset.slug = ''; freeUrls(); }
    if (changed) window.scrollTo(0, 0);
    document.title = (m && bySlug(m[1]) ? (bySlug(m[1]).full || bySlug(m[1]).name) + ' · ' : '') + 'Sandbox Products';
  }
  window.addEventListener('hashchange', route);
  route();
  $('#see').addEventListener('click', function (e) {
    e.preventDefault();
    if (reduce) { go('#/products'); return; }
    var r = this.getBoundingClientRect(), b = document.createElement('span');
    b.className = 'burst'; b.style.left = (r.left + r.width / 2) + 'px'; b.style.top = (r.top + r.height / 2) + 'px';
    document.body.appendChild(b); setTimeout(function () { b.remove(); }, 850);
    setTimeout(function () { go('#/products'); }, 260); /* swap the page while the flash covers it */
  });
  $('.brand').addEventListener('click', function (e) { e.preventDefault(); history.pushState(null, '', location.pathname + location.search); route(); });
  window.addEventListener('popstate', route);

  /* ---------------- the floating shapes: drag, throw, and knock into each other ---------------- */
  (function () {
    var hero = $('.hero'), items = [], frame = 0;
    function put(s) { s.el.style.translate = s.x.toFixed(1) + 'px ' + s.y.toFixed(1) + 'px'; }
    function shown() { return items.filter(function (s) { return s.el.offsetParent !== null || getComputedStyle(s.el).display !== 'none'; }); }
    function measure(s) {
      var w = s.el.offsetWidth, r = s.el.getBoundingClientRect(), h = hero.getBoundingClientRect();
      s.cx = r.left + r.width / 2 - h.left; s.cy = r.top + r.height / 2 - h.top;
      s.r = s.el.classList.contains('cross') ? w * 0.45 : w / 2;
      s.W = h.width; s.H = h.height;
    }
    function walls(s) {
      if (s.cx - s.r < 0) { var a = s.r - s.cx; s.x += a; s.cx += a; s.vx = Math.abs(s.vx) * 0.75; }
      if (s.cx + s.r > s.W) { var b = s.cx + s.r - s.W; s.x -= b; s.cx -= b; s.vx = -Math.abs(s.vx) * 0.75; }
      if (s.cy - s.r < 0) { var c = s.r - s.cy; s.y += c; s.cy += c; s.vy = Math.abs(s.vy) * 0.75; }
      if (s.cy + s.r > s.H) { var d = s.cy + s.r - s.H; s.y -= d; s.cy -= d; s.vy = -Math.abs(s.vy) * 0.75; }
    }
    function wake(s) { if (!s.awake) { s.awake = true; if (!s.el.classList.contains('cross')) s.el.style.animation = 'none'; } }
    function collide(a, b) {
      var dx = b.cx - a.cx, dy = b.cy - a.cy, d = Math.sqrt(dx * dx + dy * dy), min = a.r + b.r;
      if (d >= min) return false;
      if (d < 0.01) { dx = 1; dy = 0; d = 1; }
      var nx = dx / d, ny = dy / d, over = min - d;
      var ia = a.held ? 0 : 1 / (a.r * a.r), ib = b.held ? 0 : 1 / (b.r * b.r), sum = ia + ib; /* heavier = bigger; a held shape cannot be pushed */
      if (!sum) return false;
      wake(a); wake(b);
      var pa = over * ia / sum, pb = over * ib / sum;
      a.x -= nx * pa; a.cx -= nx * pa; a.y -= ny * pa; a.cy -= ny * pa;
      b.x += nx * pb; b.cx += nx * pb; b.y += ny * pb; b.cy += ny * pb;
      var rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
      if (rv < 0) { var j = -1.85 * rv / sum; a.vx -= j * ia * nx; a.vy -= j * ia * ny; b.vx += j * ib * nx; b.vy += j * ib * ny; }
      return true;
    }
    var cap = function (v) { return Math.max(-30, Math.min(30, v)); };
    function step() {
      frame = 0;
      if (root.dataset.view !== 'home') return;
      var on = shown(), busy = false;
      on.forEach(function (s) {
        if (!s.held) { s.vx = cap(s.vx); s.vy = cap(s.vy); s.x += s.vx; s.y += s.vy; s.vx *= 0.96; s.vy *= 0.96; put(s); }
        measure(s);
      });
      for (var i = 0; i < on.length; i++) for (var k = i + 1; k < on.length; k++) if (collide(on[i], on[k])) busy = true;
      on.forEach(function (s) {
        if (!s.held) walls(s); put(s);
        if (s.held) { busy = true; s.vx *= 0.7; s.vy *= 0.7; } else if (Math.abs(s.vx) > 0.15 || Math.abs(s.vy) > 0.15) busy = true;
      });
      if (busy) run();
    }
    function run() { if (!frame) frame = requestAnimationFrame(step); }
    $$('.shapes i').forEach(function (el) {
      var s = { el: el, x: 0, y: 0, vx: 0, vy: 0, held: false, awake: false };
      items.push(s);
      el.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        try { el.setPointerCapture(e.pointerId); } catch (x) { /* pointer already gone */ }
        el.classList.remove('homing'); wake(s);
        s.held = true; s.vx = s.vy = 0; s.px = e.clientX; s.py = e.clientY; el.classList.add('held'); run();
      });
      el.addEventListener('pointermove', function (e) {
        if (!s.held) return;
        var dx = e.clientX - s.px, dy = e.clientY - s.py;
        s.px = e.clientX; s.py = e.clientY; s.x += dx; s.y += dy; s.vx = cap(dx); s.vy = cap(dy); put(s); measure(s); walls(s); s.vx = cap(dx); s.vy = cap(dy); put(s);
        var on = shown(); on.forEach(measure); on.forEach(function (o) { if (o !== s && collide(s, o)) put(o); });
        run();
      });
      function drop() { if (!s.held) return; s.held = false; el.classList.remove('held'); if (reduce) s.vx = s.vy = 0; run(); }
      el.addEventListener('pointerup', drop);
      el.addEventListener('pointercancel', drop);
      el.addEventListener('dblclick', function () { s.x = s.y = s.vx = s.vy = 0; s.awake = false; el.style.animation = ''; el.classList.add('homing'); put(s); });
    });
    var width = window.innerWidth;
    window.addEventListener('resize', function () {
      if (window.innerWidth === width) return; /* phones resize the height while scrolling */
      width = window.innerWidth; items.forEach(function (s) { s.x = s.y = s.vx = s.vy = 0; s.awake = false; s.el.style.animation = ''; put(s); });
    });
  })();

  /* ---------------- loading screen: the brand intro, on every load. A click or tap skips it. ---------------- */
  var loader = document.getElementById('loader');
  var DURATION = 2950, tick = 0, hold = 0, backup = 0, closed = false;
  function finish() {
    if (closed) return;
    closed = true;
    cancelAnimationFrame(tick); clearTimeout(hold); clearTimeout(backup);
    root.classList.add('leaving', 'ready'); /* the doors slide apart */
    setTimeout(function () { root.classList.remove('boot', 'leaving'); }, 1050);
  }
  function play() {
    var pct = document.getElementById('ld-pct'), start = null;
    function step(now) {
      if (start === null) start = now;
      var t = Math.min((now - start) / DURATION, 1), v = Math.round((1 - Math.pow(1 - t, 3)) * 100);
      pct.textContent = ('00' + v).slice(-3);
      if (t < 1) tick = requestAnimationFrame(step); else hold = setTimeout(finish, 240);
    }
    tick = requestAnimationFrame(step);
    backup = setTimeout(finish, DURATION + 2500); /* in case animation frames are paused */
    loader.addEventListener('click', finish);
  }
  if (root.classList.contains('boot')) play(); else root.classList.add('ready');
})();
