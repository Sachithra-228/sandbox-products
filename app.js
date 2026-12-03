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
  list.forEach(function (p) {
    flat.push(p);
    (p.items || []).forEach(function (s) { s.family = p; flat.push(s); });
  });
  var bySlug = function (s) { return flat.filter(function (p) { return p.slug === s; })[0]; };
  var DOCS = window.SANDBOX_DOCS || { docs: {} };
  var docsOf = function (slug) { return (DOCS.docs && DOCS.docs[slug]) || []; };
  var prod = function (p) { return safe(p.live && p.live.production); };
  var dev = function (p) { return safe(p.live && p.live.development); };
  var top_ = function (p) { return p.family || p; };

  /* ---------------- logos ---------------- */
  function logoHtml(p, cls) {
    var l = p.logo || { word: p.name };
    return '<span class="' + cls + (l.img ? '' : ' words') + (l.wide ? ' wide' : '') + '">' + (l.img ? '<img src="' + esc(l.img) + '" alt="" draggable="false">' : '')
      + '<span class="word"><b>' + esc(l.word || p.name) + '</b>' + (l.small ? '<small>' + esc(l.small) + '</small>' : '') + '</span></span>';
  }

  /* ---------------- the products: one full-screen slide each. The colour washes across, the giant word rolls
     out as the next rolls in, and the card swings out one side while the next swings in from the other. ---------------- */
  var wash = (function () {
    var INTERVAL = 5000, DURATION = 1100, EASE = 'cubic-bezier(.76,0,.24,1)';
    var host = $('#products'), words = $('#w-word'), cards = $('#w-card'), fill = $('#w-fill'), n = list.length;
    var index = 0, busy = false, active = false, timer = null, settle = 0, holds = {};
    var look = function (p) { return p.wash || { word: p.name, colour: '#121212', ink: '#ffd403', card: '#ffd403', cardInk: '#14130b' }; };
    var two = function (i) { return String(i).padStart(2, '0'); };
    function el(html) { var t = document.createElement('template'); t.innerHTML = html; return t.content.firstChild; }

    function wordEl(i, state, dir) {
      var w = look(list[i]);
      return el('<div class="w-w' + (state === 'out' ? ' wash-leave' : '') + '" data-slug="' + list[i].slug + '" style="color:' + esc(w.ink) + '">'
        + Array.from(w.word).map(function (ch, k) {
          var anim = state ? 'animation:wash-' + (state === 'out' ? 'down' : 'up') + ' ' + DURATION + 'ms ' + EASE + ' ' + (k * 45 + (state === 'out' ? 0 : 120)) + 'ms both' : '';
          return '<span style="--dir:' + dir + ';' + anim + '">' + (ch === ' ' ? '&nbsp;' : esc(ch)) + '</span>';
        }).join('') + '</div>');
    }
    function cardEl(i, state, dir) {
      var p = list[i], w = look(p), l = p.logo || {}, accent = (p.theme && p.theme.accent) || '#ffd403';
      var face = w.photo ? '<img class="w-photo" src="' + esc(w.photo) + '" alt="" draggable="false">'
        : '<small>' + esc(p.group || (p.items ? 'Product family' : 'Sandbox product')) + '</small>'
          + '<span class="w-mid">' + (l.img ? '<img class="w-logo' + (l.wide ? ' wide' : '') + '" src="' + esc(l.img) + '" alt="" draggable="false">' : '<i>' + svg(p.icon) + '</i>')
          + '<b>' + esc(l.word || p.name) + '</b>' + (l.small ? '<em>' + esc(l.small) + '</em>' : '') + '</span>'
          + '<span class="w-tags">' + (p.items ? p.items.map(function (s) { return '<u>' + esc(s.name) + '</u>'; }).join('') : '<u>' + (prod(p) ? 'Live' : 'Coming soon') + '</u>') + '</span>';
      var style = '--card:' + esc(w.card) + ';--cardInk:' + esc(w.cardInk) + ';--accent:' + esc(accent) + ';--dir:' + dir
        + (state ? ';animation:wash-card-' + state + ' ' + DURATION + 'ms ' + EASE + ' ' + (state === 'out' ? 0 : 60) + 'ms both' : '');
      return el('<a class="w-card' + (state === 'out' ? ' wash-leave' : '') + '" data-slug="' + p.slug + '" href="#/p/' + p.slug + '" draggable="false" style="' + style + '"'
        + (state === 'out' ? ' aria-hidden="true" tabindex="-1"' : ' aria-label="Open ' + esc(p.name) + '"') + '>' + face + '</a>');
    }
    function textEl(value, state, dir, delay) {
      var anim = state ? 'animation:wash-' + (state === 'out' ? 'down' : 'up') + ' 1s ' + EASE + ' ' + (delay + (state === 'out' ? 0 : 120)) + 'ms both' : '';
      return el('<div' + (state === 'out' ? ' class="wash-leave" aria-hidden="true"' : '') + '><span><span style="--dir:' + dir + ';' + anim + '">' + esc(value) + '</span></span></div>');
    }

    /* the word is as large as the screen allows, however long it is */
    function fit() {
      if (!active) return;
      var stage = words.parentNode, tall = window.matchMedia && matchMedia('(max-width:760px),(orientation:portrait)').matches ? 0.24 : 0.72; /* stacked: the word has its own row above the card */
      $$('.w-w', words).forEach(function (w) {
        w.style.fontSize = '100px';
        var wide = w.offsetWidth; if (!wide) return;
        w.style.fontSize = Math.floor(Math.min(100 * words.clientWidth * 0.97 / wide, stage.clientHeight * tall, 400)) + 'px';
      });
    }

    function draw(from, dir) {
      var p = list[index], w = look(p), moving = from !== null && !reduce;
      var state = function (s) { return moving ? s : ''; };
      $('#w-old').style.background = look(list[moving ? from : index]).colour;
      var layer = el('<div class="w-bg" style="background:' + esc(w.colour) + (moving ? ';animation:wash-from-' + (dir > 0 ? 'right' : 'left') + ' ' + DURATION + 'ms ' + EASE + ' both' : '') + '"></div>');
      $('#w-new').replaceChildren(layer);
      host.style.color = w.ink;
      host.style.setProperty('--wash', w.colour);
      function both(box, make) { box.replaceChildren.apply(box, (moving ? [make(from, 'out')] : []).concat([make(index, state('in'))])); }
      both(words, function (i, s) { return wordEl(i, s, dir); });
      both(cards, function (i, s) { return cardEl(i, s, dir); });
      both($('#w-title'), function (i, s) { return textEl(list[i].name, s, dir, 0); });
      both($('#w-cap'), function (i, s) { return textEl(list[i].line || 'Details coming soon.', s, dir, 90); });
      both($('#w-num'), function (i, s) { return textEl(two(i + 1), s, dir, 0); });
      $('#w-open').href = '#/p/' + p.slug;
      $('#w-total').textContent = two(n);
      if (from !== null) $('#w-live').textContent = 'Product ' + (index + 1) + ' of ' + n + ': ' + p.name;
      fit();
    }

    /* the countdown: the line fills from the left, then the next product comes. Anything in "holds" keeps it still. */
    var held = function () { return Object.keys(holds).some(function (k) { return holds[k]; }); };
    function stop() { if (timer) { timer.onfinish = null; timer.cancel(); timer = null; } }
    function countdown() {
      stop();
      if (!active || reduce || n < 2 || !fill.animate) return;
      timer = fill.animate({ transform: ['scaleX(0)', 'scaleX(1)'], transformOrigin: ['left', 'left'] }, { duration: INTERVAL, easing: 'linear', fill: 'forwards' });
      timer.onfinish = function () { turn(1); };
      if (held()) timer.pause();
    }
    function hold(key, on) { holds[key] = on; if (!timer) return; if (held()) timer.pause(); else timer.play(); }

    function turn(step) {
      if (!active || busy || opening || n < 2) return;
      var from = index, k = timer ? Math.min(1, Number(timer.currentTime || 0) / INTERVAL) : 0;
      stop();
      if (k > 0) fill.animate({ transform: ['scaleX(' + k + ')', 'scaleX(0)'], transformOrigin: ['right', 'right'] }, { duration: 600, easing: EASE });
      index = ((index + step) % n + n) % n;
      draw(from, step > 0 ? 1 : -1);
      if (reduce) return;
      busy = true;
      settle = setTimeout(function () { busy = false; $$('.wash-leave', host).forEach(function (x) { x.remove(); }); countdown(); }, DURATION + 450);
    }

    /* hovering the card, the word or the controls holds the slide */
    [cards.parentNode, words, $('.w-ctrl', host)].forEach(function (z, i) {
      var over = function (on) { return function (e) { if (e.pointerType === 'mouse') hold('over' + i, on); }; };
      z.addEventListener('pointerover', over(true));
      z.addEventListener('pointerout', over(false));
    });
    host.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) hold('focus', true); });
    host.addEventListener('focusout', function () { hold('focus', false); });

    $$('[data-step]', host).forEach(function (b) { b.addEventListener('click', function () { turn(Number(b.dataset.step)); }); });
    window.addEventListener('keydown', function (e) {
      if (!active || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight') turn(1);
      if (e.key === 'ArrowLeft') turn(-1);
    });

    /* swipes */
    var start = null, swiped = false;
    host.addEventListener('pointerdown', function (e) { swiped = false; hold('press', true); start = e.target.closest('button') ? null : { x: e.clientX, y: e.clientY }; });
    window.addEventListener('pointerup', function (e) {
      if (!active) return;
      hold('press', false);
      if (!start) return;
      var dx = e.clientX - start.x, dy = e.clientY - start.y; start = null;
      if (Math.abs(dx) > 10) swiped = true;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) turn(dx < 0 ? 1 : -1);
    });
    window.addEventListener('pointercancel', function () { start = null; hold('press', false); });

    /* the card, the word and the button open the product with its logo animation */
    host.addEventListener('click', function (e) {
      var hit = e.target.closest('.w-card, .w-open, .w-w');
      if (!hit) return;
      if (swiped && e.detail) { e.preventDefault(); swiped = false; return; } /* detail is 0 for a keyboard press */
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      if (opening) return;
      hold('opening', true);
      /* open what was pressed: during a change that can still be the slide on its way out */
      var pick = bySlug(hit.getAttribute('data-slug')) || list[index];
      openProduct(pick, hit.classList.contains('w-card') ? hit : $('.w-card:not(.wash-leave)', cards));
    });

    /* the card leans softly toward the pointer */
    var aim = { x: 0, y: 0 }, lean = { x: 0, y: 0 }, raf = 0, then = 0;
    function frame(now) {
      var k = 1 - Math.pow(0.93, Math.min(0.1, Math.max(0, now - then) / 1000) * 60); then = now;
      lean.x += (aim.x - lean.x) * k; lean.y += (aim.y - lean.y) * k;
      var done = Math.abs(aim.x - lean.x) + Math.abs(aim.y - lean.y) < 0.002;
      if (done) { lean.x = aim.x; lean.y = aim.y; }
      cards.style.transform = 'rotateX(' + (-lean.y * 8).toFixed(3) + 'deg) rotateY(' + (lean.x * 10).toFixed(3) + 'deg)';
      raf = done || !active ? 0 : requestAnimationFrame(frame);
    }
    function lookAt(x, y) { aim.x = x; aim.y = y; if (!raf && !reduce) { then = performance.now(); raf = requestAnimationFrame(frame); } }
    host.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var b = host.getBoundingClientRect();
      lookAt((e.clientX - b.left) / b.width * 2 - 1, (e.clientY - b.top) / b.height * 2 - 1);
    });
    host.addEventListener('pointerleave', function () { lookAt(0, 0); });

    window.addEventListener('resize', fit);
    if (document.fonts) { document.fonts.ready.then(fit); document.fonts.addEventListener('loadingdone', fit); }
    list.forEach(function (p) { if (p.logo && p.logo.img) new Image().src = p.logo.img; });

    return {
      /* called on every page change: the slider only runs while it is on screen */
      show: function (on) {
        if (on === active) return;
        active = on; busy = false; holds = {}; clearTimeout(settle); stop();
        if (on) { draw(null, 1); countdown(); }
      },
      restart: function () { if (active && !busy) countdown(); }
    };
  })();

  /* ---------------- the colours of the open product ---------------- */
  var VARS = { bg: '--bg', panel: '--panel', line: '--line', accent: '--y', accentDark: '--yd', on: '--on' };
  function paint(p) {
    var t = (p && top_(p).theme) || null;
    Object.keys(VARS).forEach(function (k) { if (t && t[k]) root.style.setProperty(VARS[k], t[k]); else root.style.removeProperty(VARS[k]); });
    var meta = $('meta[name="theme-color"]'); if (meta) meta.content = (t && t.bg) || '#0b0b0b';
  }

  /* ---------------- one product, with its own sidebar ---------------- */
  var page = $('#product');
  function envCard(label, sub, url, primary) {
    return '<a class="env' + (primary ? ' primary' : '') + '"' + ext(url) + '><span><small>' + sub + '</small><b>' + label + '</b><em>' + esc(host(url)) + '</em></span><i>' + svg('out') + '</i></a>';
  }
  function overview(p) {
    var envs = (prod(p) ? envCard('Live', 'Production', prod(p), true) : '') + (dev(p) ? envCard('Development', 'Where new work is tested', dev(p), false) : '');
    return '<h2>Open the product</h2>' + (envs ? '<div class="envs">' + envs + '</div>' : '<div class="empty-box"><b>Link coming soon</b><span>This product does not have an address here yet.</span></div>');
  }
  function members(f) {
    return '<h2>Inside ' + esc(f.name) + '</h2><div class="fam">' + f.items.map(function (s, i) {
      var n = docsOf(s.slug).length;
      return '<a class="member" style="--i:' + i + '" href="#/p/' + s.slug + '">' + icon(s.icon) + '<b>' + esc(s.name) + '</b>' + text(s.line) + '<span>' + (prod(s) ? (dev(s) ? 'Live · Development' : 'Live') : 'Coming soon') + (n ? ' · ' + n + ' document' + (n > 1 ? 's' : '') : '') + svg('arrow') + '</span></a>';
    }).join('') + '</div>';
  }
  function documents(p, docId) {
    var ds = docsOf(p.slug);
    if (!ds.length) return '<h2>Documents</h2><div class="empty-box"><b>No documents yet</b><span>Documents for ' + esc(p.full || p.name) + ' will appear here.</span></div>';
    return '<h2>Documents</h2><div class="doclist">' + ds.map(function (d) {
      return '<a class="docrow' + (d.id === docId ? ' on' : '') + '" href="#/p/' + p.slug + '/docs/' + d.id + '"><span class="ic">' + svg('doc') + '</span><span><b>' + esc(d.title) + '</b><small>' + esc(d.note) + '</small></span><i>' + svg('arrow') + '</i></a>';
    }).join('') + '</div><div id="viewer"></div>';
  }
  function sidebar(p, tab) {
    var fam = top_(p), isFamily = !!p.items, n = docsOf(p.slug).length;
    var h = '<aside class="side"><a class="back" href="#/products">' + svg('back') + ' All products</a><div class="side-id">' + logoHtml(fam, 'logo mini') + '</div>';
    if (fam.items) h += '<nav class="family"><a class="' + (isFamily ? 'on' : '') + '" href="#/p/' + fam.slug + '">' + svg('home') + '<span>All of ' + esc(fam.name) + '</span></a>'
      + fam.items.map(function (s) { return '<a class="' + (s === p ? 'on' : '') + '" href="#/p/' + s.slug + '">' + svg(s.icon) + '<span>' + esc(s.name) + '</span></a>'; }).join('') + '</nav>';
    if (!isFamily) h += (fam.items ? '<p class="side-h">' + esc(p.name) + '</p>' : '')
      + '<nav class="tabs"><a class="' + (tab === 'overview' ? 'on' : '') + '" href="#/p/' + p.slug + '">' + svg('home') + '<span>Overview</span></a><a class="' + (tab === 'docs' ? 'on' : '') + '" href="#/p/' + p.slug + '/docs">' + svg('doc') + '<span>Documents</span>' + (n ? '<em>' + n + '</em>' : '') + '</a></nav>'
      + '<div class="side-go">' + (prod(p) ? '<a class="btn-y"' + ext(prod(p)) + '>Live ' + svg('out') + '</a>' : '<span class="btn-off">Live link coming soon</span>') + (dev(p) ? '<a class="btn-line"' + ext(dev(p)) + '>Development ' + svg('out') + '</a>' : '') + '</div>';
    return h + '</aside>';
  }
  function headLogo(p) { return p.logo && p.logo.img ? logoHtml(p, 'logo head') : '<span class="logo head tile"><span class="ic">' + svg(p.icon) + '</span></span>'; }
  function renderProduct(slug, tab, docId) {
    var p = bySlug(slug); if (!p) { go('#/products'); return; }
    var t = tab === 'docs' && !p.items ? 'docs' : 'overview', n = docsOf(p.slug).length;
    var body = p.items ? members(p) : t === 'docs' ? documents(p, docId) : overview(p) + (n ? '<a class="more" href="#/p/' + p.slug + '/docs">' + n + ' document' + (n > 1 ? 's' : '') + ' to preview ' + svg('arrow') + '</a>' : '');
    page.innerHTML = '<div class="pv">' + sidebar(p, t) + '<div class="pmain"><header>' + headLogo(top_(p)) + '<div><p class="kick">' + esc(p.family ? p.family.name : p.group || 'Sandbox product') + '</p><h1>' + esc(p.full || p.name) + '</h1>' + text(p.line) + '</div></header>' + body + '</div></div>';
    if (t === 'docs' && docId) { var d = docsOf(p.slug).filter(function (x) { return x.id === docId; })[0]; if (d) openDoc(p, d); }
  }

  /* ---------------- documents, previewed inside the page ---------------- */
  async function openDoc(p, doc) {
    var v = $('#viewer'); if (!v) return;
    var pdf = doc.kind === 'pdf';
    v.innerHTML = '<div class="vbox"><div class="vbar"><b>' + esc(doc.title) + '</b><span><button type="button" data-v="full">' + svg('full') + ' Full screen</button><a href="' + esc(doc.file) + '" download="' + esc(doc.name) + '">' + svg('dl') + ' Download</a><a href="#/p/' + p.slug + '/docs">' + svg('x') + ' Close</a></span></div><div class="vbody"><div class="note"><span class="spin"></span></div></div></div>';
    var body = $('.vbody', v);
    $('[data-v="full"]', v).addEventListener('click', function () { var box = $('.vbox', v); if (box.requestFullscreen) box.requestFullscreen(); });
    v.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    function fail() { body.innerHTML = '<div class="note"><b>The document could not be loaded</b><span>Check your connection and try again.</span></div>'; }
    if (pdf && navigator.pdfViewerEnabled === false) { body.innerHTML = '<div class="note"><b>This browser cannot show a PDF inside the page</b><span>Download it to read it.</span><a class="btn-y" href="' + esc(doc.file) + '" download="' + esc(doc.name) + '">Download the PDF</a></div>'; return; }
    var f = document.createElement('iframe'); f.title = doc.title;
    try {
      if (pdf) { var head = await fetch(doc.file, { method: 'HEAD' }); if (!head.ok) throw new Error('missing'); f.src = doc.file + '#view=FitH'; }
      else { var res = await fetch(doc.file); if (!res.ok) throw new Error('missing'); f.setAttribute('sandbox', 'allow-scripts allow-modals allow-downloads'); f.srcdoc = await res.text(); /* no same-origin: the document cannot reach the portal */ }
    } catch (e) { if (v.isConnected) fail(); return; }
    if (!v.isConnected) return;
    body.innerHTML = ''; body.appendChild(f);
  }

  /* ---------------- opening a product from the slider: its colour grows out of the card, the logo is built
     up like a blueprint, then flies into its place at the top of the product page. A click skips it. ---------------- */
  var opening = null;
  function openProduct(p, card) {
    if (opening) return;
    var h = '#/p/' + p.slug;
    if (reduce || !document.body.animate) { go(h); return; }
    var t = p.theme || {}, l = p.logo || {}, name = l.word || p.name, sub = l.small || (p.items ? 'Product family' : p.group || 'Sandbox product');
    var r = card.getBoundingClientRect(), o = document.createElement('div'), timers = [], state = 'drawing', k = 0;
    var later = function (f, ms) { timers.push(setTimeout(f, ms)); };
    var step = Math.min(45, 420 / name.length);
    var letters = name.split(' ').map(function (word) {
      return '<span>' + Array.from(word).map(function (ch) { return '<i style="animation-delay:' + Math.round(760 + step * k++) + 'ms">' + esc(ch) + '</i>'; }).join('') + '</span>';
    }).join(' ');
    var line = function (x1, y1, x2, y2) { return '<line pathLength="1" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>'; };
    o.className = 'enter';
    o.setAttribute('role', 'status');
    o.setAttribute('aria-label', 'Opening ' + p.name);
    o.style.cssText = '--ebg:' + (t.bg || '#0b0b0b') + ';--ea:' + (t.accent || '#ffd403') + ';--eon:' + (t.on || '#0b0b0b')
      + ';--t:' + Math.max(0, r.top) + 'px;--r:' + Math.max(0, window.innerWidth - r.right) + 'px;--b:' + Math.max(0, window.innerHeight - r.bottom) + 'px;--l:' + Math.max(0, r.left) + 'px';
    o.innerHTML = '<div class="en-bg"></div><div class="en-stage"><div class="en-box">'
      + '<svg class="en-guides" viewBox="-200 -200 400 400" aria-hidden="true">' + line(-190, -78, 190, -78) + line(-190, 78, 190, 78) + line(-78, -190, -78, 190) + line(78, -190, 78, 190)
      + '<circle pathLength="1" r="110"/><circle pathLength="1" r="138"/></svg>'
      + '<div class="en-fly' + (l.wide ? ' wide' : '') + '">' + (l.img ? '<img class="en-img" src="' + esc(l.img) + '" alt=""><i class="en-scan"></i>' : '<span class="en-tile">' + svg(p.icon) + '</span>') + '</div></div>'
      + '<div class="en-name" aria-hidden="true">' + letters + '</div><p class="en-sub" aria-hidden="true">' + esc(sub) + '</p></div>';
    $$('.en-tile svg *', o).forEach(function (x) { x.setAttribute('pathLength', '1'); });
    document.body.appendChild(o);

    var hidden = null;
    function done() {
      if (!opening) return;
      opening = null;
      timers.forEach(clearTimeout);
      window.removeEventListener('hashchange', arrived);
      if (hidden) hidden.style.visibility = '';
      o.remove();
    }
    /* the product page is now underneath: fly the logo to the same logo in its header */
    function land() {
      state = 'landing';
      $$('.pmain,.side', page).forEach(function (x) { x.style.animation = 'none'; }); /* the page must hold still while we measure */
      var target = $('.logo.head img', page) || $('.logo.head .ic', page);
      if (!target) { done(); return; }
      hidden = target; target.style.visibility = 'hidden';
      var started = false;
      function fly() {
        if (started || !opening) return;
        started = true;
        var mover = $('.en-fly', o), a = mover.getBoundingClientRect(), b = target.getBoundingClientRect();
        var dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
        o.classList.add('landing');
        mover.animate([{ transform: 'none' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + (a.width ? b.width / a.width : 1) + ')' }], { duration: 640, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' });
        later(done, 680);
      }
      if (target.decode) { target.decode().then(fly, fly); later(fly, 300); } else fly();
    }
    function arrived() { if (location.hash !== h) done(); else if (state === 'going') land(); } /* any other page change drops the animation */
    window.addEventListener('hashchange', arrived);
    later(function () { state = 'going'; go(h); }, 1700);
    o.addEventListener('click', function () { var waiting = state === 'drawing'; done(); if (waiting) go(h); });
    opening = { done: done };
  }

  /* ---------------- views: landing, products, one product ---------------- */
  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  function route() {
    var h = location.hash || '', m = /^#\/p\/([a-z0-9-]+)(?:\/(docs)(?:\/([a-z0-9-]+))?)?$/.exec(h);
    var view = m ? 'product' : /^#\/?products$/.test(h) ? 'products' : 'home';
    var changed = root.dataset.view !== view || (m && page.dataset.slug !== m[1]);
    root.dataset.view = view;
    ['home', 'products', 'product'].forEach(function (v) { root.classList.toggle('v-' + v, v === view); });
    paint(m ? bySlug(m[1]) : null);
    if (m) { page.dataset.slug = m[1]; renderProduct(m[1], m[2], m[3]); } else { page.innerHTML = ''; page.dataset.slug = ''; }
    if (changed) window.scrollTo(0, 0);
    wash.show(view === 'products');
    document.title = (m && bySlug(m[1]) ? (bySlug(m[1]).full || bySlug(m[1]).name) + ' · ' : '') + 'Sandbox Products';
  }
  window.addEventListener('hashchange', route);
  route();
  function burst(el, color) {
    var r = el.getBoundingClientRect(), b = document.createElement('span');
    b.className = 'burst'; b.style.left = (r.left + r.width / 2) + 'px'; b.style.top = (r.top + r.height / 2) + 'px'; if (color) b.style.background = color;
    document.body.appendChild(b); setTimeout(function () { b.remove(); }, 850);
  }
  $('#see').addEventListener('click', function (e) {
    e.preventDefault();
    if (reduce) { go('#/products'); return; }
    burst(this);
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
    wash.restart();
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
