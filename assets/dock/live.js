// The working dock in the first screen of the home page. It keeps a few numbers
// (where the pointer is, how far the split has gone, which window is in front)
// and asks scene.js to paint them, only while something is moving.
(function () {
  "use strict";
  var hero = document.getElementById("desk"), host = document.getElementById("stage");
  if (!hero || !host || !window.SuperdockScene) return;
  var text = document.getElementById("desk-text"), note = document.getElementById("desk-note"), modes = hero.querySelectorAll("[data-mode]");
  var motion = matchMedia("(prefers-reduced-motion: reduce)"), still = motion.matches;
  if (motion.addEventListener) motion.addEventListener("change", function () { still = motion.matches; });
  var CARDS = { work: ["work", "inbox"], home: ["home"], client: ["client"], notes: ["notes"] };
  var SAY = {
    start: "Click a Chrome icon.", apple: "Now click Chrome.", wrong: "That opened Home. You can't pick.",
    work: "That's Work.", home: "That's Home.", client: "That's your client."
  };
  var sc, W, H, K, winK, z = 10, closed = {}, order = { inbox: 1, client: 2, work: 3, home: 4, notes: 5 }, raised = {}, hops = {};
  var mode = "super", split = 1, vSplit = 0, amp = 0, mx = 0, my = 0, inside = false, touch = false;
  var hover = null, hoverAt = 0, away = 0, pv = null, stack = 0, stackOpen = false, spread = 0, spreadOpen = false, sw = null, touched = false;
  var running = false, last = 0, compact = null;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var say = function (k) { if (note.textContent !== SAY[k]) note.textContent = SAY[k]; };

  function size() {
    var w = hero.clientWidth, h = hero.clientHeight;
    K = w < 700 ? clamp(w / 600, 0.5, 1) : clamp(Math.min(w / 1240, h / 800), 0.8, 1.3);
    var nw = Math.round(w / K), nh = Math.round(h / K);
    var small = w < 700;
    if (!sc || nw !== W || nh !== H || small !== compact) {
      W = nw; H = nh; compact = small; host.textContent = "";
      sc = new window.SuperdockScene(host, { width: W, height: H, compact: small, bar: false });
    }
    sc.el.style.transform = "scale(" + K + ")";
    var top = (text.getBoundingClientRect().bottom - hero.getBoundingClientRect().top) / K + 20;
    winK = clamp((H - 168 - top) / 400, 0.4, w < 700 ? 0.84 : 0.95);
    go();
  }

  function windows(now) {
    var out = {}, spots = W < 720 ? { inbox: [-30, -20], client: [-20, 0], work: [-54, -40], home: [54, -16], notes: [10, -30] } : { inbox: [-190, -10], client: [0, 18], work: [-215, -34], home: [215, -14], notes: [-14, -44] };
    var grid = W < 720 ? { work: [-150, -380], home: [150, -380], client: [-150, -190], notes: [150, -190], inbox: [0, 0] } : { work: [-300, -210], home: [0, -210], client: [300, -210], inbox: [-150, 0], notes: [150, 0] };
    var gk = W < 720 ? 0.42 : Math.min(0.42, winK), open = Object.keys(order).filter(function (k) { return !closed[k]; });
    open.forEach(function (k) {
      var pop = raised[k] ? 1 - 0.035 * Math.pow(1 - clamp((now - raised[k]) / 260, 0, 1), 3) : 1, s = spread, e = s * s * (3 - 2 * s);
      var x = spots[k][0] + (grid[k][0] - spots[k][0]) * e, y = spots[k][1] + (grid[k][1] - 90 - spots[k][1]) * e;
      out[k] = { x: W / 2 + x - 310, y: H - 124 + y - 400, k: (winK + (gk - winK) * e) * pop, z: order[k] };
    });
    return out;
  }
  function front(k) { closed[k] = false; order[k] = ++z; if (!still) raised[k] = performance.now(); }
  function foremost(t) { var o = CARDS[t].filter(function (k) { return !closed[k]; }).sort(function (a, b) { return order[b] - order[a]; }); return o[0] || CARDS[t][0]; }
  function lit() { var l = ["finder"]; ["work", "home", "client", "notes"].forEach(function (k) { if (!closed[k] || (k === "work" && !closed.inbox)) l.push(k); }); return l; }

  function state(now) {
    var s = { wins: windows(now), lit: lit(), split: split, mx: mx, amp: amp, peak: 1.35, hop: {} };
    Object.keys(hops).forEach(function (t) {
      var u = (now - hops[t]) / 1000; if (u > 1.5) { delete hops[t]; return; }
      s.hop[t] = still ? 0 : Math.abs(Math.sin(u / 0.5 * Math.PI)) * 26 * (1 - u / 1.7);
    });
    if (pv) s.preview = pv; else if (hover && !stackOpen && !sw) s.label = hover;
    if (stack > 0.01) s.stack = { o: stack, sel: -1 };
    if (sw) s.switcher = { o: 1, sel: sw.sel, cards: sw.cards };
    return s;
  }

  function frame(now) {
    var dt = Math.min(0.034, (now - last) / 1000 || 0.016); last = now;
    var goal = mode === "super" ? 1 : 0, busy = false;
    if (still) { split = goal; } else {
      vSplit += (170 * (goal - split) - 19 * vSplit) * dt; split += vSplit * dt;
      if (Math.abs(goal - split) < 0.001 && Math.abs(vSplit) < 0.01) { split = goal; vSplit = 0; } else busy = true;
    }
    var ease = function (v, to, rate) { if (still || Math.abs(to - v) < 0.004) return to; busy = true; return v + (to - v) * (1 - Math.exp(-rate * dt)); };
    var inDock = inside && !touch && my > H - 5 - 72 - (amp > 0.2 ? 20 : 0), row = inDock ? sc.layout({ split: split, mx: mx, amp: amp, peak: 1.35 }) : null;
    var on = inDock && mx >= row.left && mx <= row.right;
    amp = ease(amp, on && !still ? 1 : 0, 16);
    stack = ease(stack, stackOpen ? 1 : 0, 18); spread = ease(spread, spreadOpen ? 1 : 0, 11);
    var hit = on ? sc.hit(mx, my, { split: split, mx: mx, amp: amp, peak: 1.35 }) : null, t = hit && hit.t;
    if (t !== hover) { hover = t; hoverAt = now; }

    // Previews: wait 0.3 s on an icon, stay while the pointer is on the icon, the panel or between them.
    var able = t && CARDS[t] && !(mode === "apple"), cards = able ? CARDS[t].filter(function (k) { return !closed[k]; }) : [];
    if (able && cards.length && !stackOpen && !spreadOpen && !sw) {
      if (pv && pv.t === t) { away = 0; pv.cx = hit.cx; }
      else if (pv || now - hoverAt > 300) { pv = { t: t, o: pv ? pv.o : 0.01, cards: cards, lift: 18, cx: hit.cx, over: null, x_: "far" }; away = 0; }
      else if (hoverAt !== Infinity) busy = true;
    }
    if (pv) {
      var b = sc.previewBox({ split: split, mx: mx, amp: amp, peak: 1.35, preview: pv }), inPanel = inside && b && mx > b.x - 12 && mx < b.x + b.w + 12 && my > b.y - 12 && my < H - 60;
      if (!(able && pv.t === t) && !inPanel) { away = away || now; busy = true; if (now - away > 180) pv.leave = true; } else { away = 0; pv.leave = false; }
      pv.o = ease(pv.o, pv.leave ? 0 : 1, 26);
      if (pv.closing) {
        pv.gone = ease(pv.gone || 0, 1, 15);
        if (pv.gone >= 1) { var shut = pv.closing; closed[shut] = true; pv.cards = pv.cards.filter(function (k) { return k !== shut; }); pv.closing = null; pv.gone = 0; if (!pv.cards.length) pv = null; }
      } else if (b && inPanel) {
        var i = Math.floor((mx - b.x - 6) / 224), c = pv.cards[i], cx = b.x + 10 + i * 224;
        pv.over = c && my > b.y + 4 && my < b.y + 193 ? c : null;
        pv.x_ = pv.over && mx < cx + 36 && my < b.y + 46 ? "hot" : "far";
      } else pv.over = null;
      if (pv && pv.leave && pv.o < 0.02) pv = null;
    }
    if (Object.keys(hops).length) busy = true;
    Object.keys(raised).forEach(function (k) { if (now - raised[k] < 300) busy = true; else delete raised[k]; });
    hero.classList.toggle("covered", !!sw || spreadOpen);
    sc.draw(state(now));
    if (busy) requestAnimationFrame(frame); else running = false;
  }
  function go() { if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } }

  function set(m, byHand) {
    mode = m; pv = null; stackOpen = false; if (byHand) touched = true;
    modes.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.mode === m)); });
    if (m === "apple") { closed = {}; front("inbox"); front("client"); front("work"); front("home"); if (W >= 720) front("notes"); else front("work"); raised = {}; }
    say(m === "apple" ? "apple" : "start"); go();
  }

  function press(e) {
    var r = host.getBoundingClientRect(), x = (e.clientX - r.left) / K, y = (e.clientY - r.top) / K;
    mx = x; my = y; touched = true;
    if (pv && pv.over && !pv.closing) {
      var k = pv.over;
      if (pv.x_ === "hot") { pv.closing = k; pv.gone = 0; pv.over = null; }
      else { front(k); if (SAY[pv.t]) say(pv.t); pv = null; hoverAt = Infinity; }
      go(); return;
    }
    var s = { split: split, mx: x, amp: amp, peak: 1.35 }, L = sc.layout(s), t = sc.hit(x, y, s);
    if (stackOpen && !(t && t.t === "downloads")) { stackOpen = false; go(); return; }
    if (t) {
      t = t.t; pv = null; hoverAt = Infinity; spreadOpen = false;
      if (mode === "apple" && t === "work") { front("home"); say("wrong"); }
      else if (CARDS[t]) { front(foremost(t)); if (SAY[t]) say(t); }
      else if (t === "downloads") stackOpen = !stackOpen;
      else if (t !== "trash" && t !== "finder" && !still) hops[t] = performance.now();
      go(); return;
    }
    if (mode === "super" && y > H - 77 && x > L.right) { spreadOpen = !spreadOpen; go(); return; }
    var w = windows(performance.now()), top = null;
    Object.keys(w).forEach(function (k) { var v = w[k], ww = 620 * v.k, hh = 400 * v.k, l = v.x + 310 - ww / 2, tp = v.y + 400 - hh; if (x > l && x < l + ww && y > tp && y < tp + hh && (!top || v.z > w[top].z)) top = k; });
    if (top) front(top); spreadOpen = false; go();
  }

  hero.addEventListener("pointermove", function (e) {
    var r = host.getBoundingClientRect(); touch = e.pointerType === "touch"; inside = !touch;
    mx = (e.clientX - r.left) / K; my = (e.clientY - r.top) / K;
    if (hoverAt === Infinity) { var h = sc.hit(mx, my, { split: split, mx: mx, amp: amp, peak: 1.35 }); if (!h || h.t !== hover) hoverAt = performance.now(); }
    go();
  });
  hero.addEventListener("pointerleave", function () { inside = false; if (sw) sw = null; go(); });
  host.addEventListener("click", press);
  modes.forEach(function (b) { b.addEventListener("click", function () { set(b.dataset.mode, true); }); });

  // Option-Tab, only while the pointer is over the desktop, so it never takes the keys from the page.
  addEventListener("keydown", function (e) {
    if (!inside || mode !== "super" || !e.altKey || e.key !== "Tab") return;
    e.preventDefault(); touched = true;
    if (!sw) { var c = Object.keys(order).filter(function (k) { return !closed[k]; }).sort(function (a, b) { return order[b] - order[a]; }); if (c.length < 2) return; sw = { cards: c.slice(0, 4), sel: 1 }; pv = null; stackOpen = false; spreadOpen = false; }
    else sw.sel = (sw.sel + (e.shiftKey ? sw.cards.length - 1 : 1)) % sw.cards.length;
    go();
  });
  addEventListener("keyup", function (e) { if (sw && e.key === "Alt") { front(sw.cards[sw.sel]); sw = null; go(); } });
  function calm() { sw = null; stackOpen = false; spreadOpen = false; pv = null; inside = false; go(); }
  addEventListener("keydown", function (e) { if (e.key === "Escape" && (sw || stackOpen || spreadOpen || pv)) calm(); });
  addEventListener("blur", calm);
  document.addEventListener("visibilitychange", function () { if (document.hidden) calm(); });
  addEventListener("resize", size);

  // The bar is clear over the desktop and turns to glass once the page scrolls past it.
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { document.body.classList.toggle("atop", e[0].isIntersecting); }, { rootMargin: "-54px 0px 0px 0px" }).observe(hero);

  // Open on Apple's single Chrome icon, then split it, so the first thing seen is the difference.
  if (!still) { mode = "apple"; split = 0; }
  size(); set(mode);
  if (!still) setTimeout(function () { if (!touched) set("super"); }, 2300);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);
})();
