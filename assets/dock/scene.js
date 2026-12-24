// The Superdock scene. `new Scene(host, opts).draw(state)` paints one moment of a
// Mac desktop from plain values, so the page drives it with the pointer and the
// videos drive it with a clock. Sizes and the wave are the app's own
// (DockLayout.swift and MagnificationWave.swift, tile size 52).
(function () {
  "use strict";
  var BASE = (document.currentScript && document.currentScript.src || "").replace(/[^/]*$/, "");
  var T = 52, SLOT = 56, HIGH = 72, SEP = 25, END = 7, LIFT = 5, REACH = T * 3;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var mix = function (a, b, t) { return a + (b - a) * t; };
  var px = function (v) { return Math.round(v * 100) / 100 + "px"; };

  // ---- the drawn world ------------------------------------------------------
  // The wallpaper is a picture next to this script, so pages at any depth find it.
  var ROOT = (document.currentScript && document.currentScript.src || "").replace(/dock\/scene\.js.*$/, "") || "assets/";
  function wallpaper() { return '<img class="wall" alt="" src="' + ROOT + 'paper/wallpaper.jpg">'; }
  function chrome(tint, face, tab, url, body) {
    return '<div class="w-top" style="background:' + tint + '"><div class="w-tabs"><div class="w-lights"><u></u><u></u><u></u></div><div class="w-tab">' + tab + '</div></div><div class="w-url">\u2039 &nbsp;\u203a <span>' + url + '</span><img alt="" src="' + BASE + face + '"></div></div>' + body;
  }
  var row = function (a, b, c) { return "<s><b>" + a + "</b><q>" + b + "</q><i>" + c + "</i></s>"; };
  var WIN = {
    work: { app: "work", title: "Spring launch board", who: "Work", html: function () { return chrome("#f3b7a6", "p-work.webp", "Spring launch board", "board.example.com/spring-launch", '<div class="w-body"><h4>Spring launch</h4><p>Eleven days to go</p><div class="kan"><div><em>To do</em><s>Write the launch email</s><s>Book the photographer</s><s>Price page, final check</s></div><div><em>Doing</em><s>Product photos</s><s>Landing page copy</s></div><div><em>Done</em><s>Name the plans</s><s>Pick a date</s><s>Brief the team</s></div></div></div>'); } },
    inbox: { app: "work", title: "Inbox (3)", who: "Work", html: function () { return chrome("#f3b7a6", "p-work.webp", "Inbox (3)", "mail.example.com", '<div class="w-body"><h4>Inbox</h4><p>3 unread</p><div class="rows">' + row("Priya Nair", "Photos are ready, link inside", "9:41") + row("Tom Becker", "Can we move Thursday to 3?", "9:12") + row("Billing", "Your December invoice", "8:50") + row("Ana Duarte", "Launch email, second draft", "Tue") + row("Tom Becker", "Numbers for the board", "Tue") + row("Office", "Holiday hours", "Mon") + "</div></div>"); } },
    home: { app: "home", title: "Four days in Lisbon", who: "Home", html: function () { return chrome("#f6df8e", "p-home.webp", "Four days in Lisbon", "trips.example.com/lisbon", '<div class="w-body"><h4>Four days in Lisbon</h4><p>May 14 to 17, two people</p><div class="trip"><svg viewBox="0 0 330 236" preserveAspectRatio="xMidYMid slice"><rect width="330" height="236" fill="#9fd4ee"/><circle cx="262" cy="52" r="24" fill="#fff3c4"/><path d="M0 150q90-34 170-10t160-22v118H0z" fill="#3f8fb4"/><g fill="#fbf1df"><path d="M20 118h54v118H20zM80 92h48v144H80zM134 128h60v108h-60zM200 104h46v132h-46zM252 134h60v102h-60z"/></g><g fill="#e2703f"><path d="M14 118l33-24 33 24zM74 92l30-26 30 26zM128 128l36-22 36 22zM194 104l29-24 29 24zM246 134l36-20 36 20z"/></g><g fill="#5a86a8"><path d="M32 136h11v16H32zM52 136h11v16H52zM32 168h11v16H32zM52 168h11v16H52zM92 112h10v18H92zM108 112h10v18h-10zM92 148h10v18H92zM108 148h10v18h-10zM148 148h12v16h-12zM170 148h12v16h-12zM212 124h9v18h-9zM228 124h9v18h-9zM266 154h12v16h-12zM288 154h12v16h-12z"/></g><path d="M0 214h330v22H0z" fill="#c9b79a"/></svg><ul><li><b>Thursday</b>Land at 11, tram 28 up the hill</li><li><b>Friday</b>Tiles, custard tarts, the river</li><li><b>Saturday</b>Train to Sintra</li><li><b>Sunday</b>Late breakfast, fly home</li></ul></div></div>'); } },
    client: { app: "client", title: "Juniper Garden Studio", who: "Client", html: function () { return chrome("#a4dcd6", "p-client.webp", "Juniper Garden Studio", "juniper.example.com", '<div class="jun"><h4>Gardens that look after themselves</h4><p>Planting plans for small city yards.</p><svg viewBox="0 0 260 300"><g fill="none" stroke="#7fd1a8" stroke-width="7" stroke-linecap="round"><path d="M150 300C150 200 140 120 176 30"/><path d="M96 300c10-70 6-120-30-170"/><path d="M206 300c-4-60 8-110 44-140"/></g><g fill="#4fae86"><path d="M176 30c-46 4-60 40-52 74 34-10 54-36 52-74zM172 90c44-10 66 16 66 50-36 4-62-14-66-50zM154 150c-46-14-72 8-78 42 38 10 68-6 78-42zM66 130c-34-8-54 8-60 34 30 8 52-6 60-34zM250 160c-30 0-46 18-44 44 26-2 42-18 44-44z"/></g><circle cx="176" cy="30" r="15" fill="#ffb59c"/><circle cx="66" cy="130" r="12" fill="#ffd98a"/></svg></div>'); } },
    notes: { app: "notes", title: "Groceries", who: "", html: function () { return '<div style="display:flex;height:100%"><div style="width:190px;background:#f1f0ee;padding:14px"><div class="w-lights"><u></u><u></u><u></u></div><div style="margin-top:22px;background:#ffd85e;border-radius:8px;padding:9px 11px"><b>Groceries</b><br><span style="color:#6b5a1b">9:20 lemons, rice</span></div><div style="padding:11px"><b>Gift ideas</b><br><span style="color:#8e8e93">Mon a good lamp</span></div><div style="padding:11px"><b>Wi-Fi at the cabin</b><br><span style="color:#8e8e93">Sun ask Sam</span></div></div><div style="padding:46px 34px;font-size:16px;line-height:1.8"><b style="font-size:24px">Groceries</b><br>Lemons<br>Rice, the long one<br>Oat milk<br>Something for Friday</div></div>'; } }
  };
  var DOC = function (bg, inner) { return '<svg viewBox="0 0 48 62"><path d="M3 0h30l12 12v47a3 3 0 01-3 3H3a3 3 0 01-3-3V3a3 3 0 013-3z" fill="' + bg + '"/><path d="M33 0l12 12H36a3 3 0 01-3-3z" fill="#000" opacity=".12"/>' + inner + "</svg>"; };
  var lines = '<path d="M8 22h29M8 29h29M8 36h29M8 43h18" stroke="#b8bcc8" stroke-width="2.4"/>';
  var FILES = [
    ["Boarding pass.pdf", DOC("#fff", '<path d="M8 20h29v11H8z" fill="#4f7be0"/><path d="M8 38h29M8 45h20" stroke="#b8bcc8" stroke-width="2.4"/>')],
    ["Invoice 118.pdf", DOC("#fff", lines)],
    ["Garden plan.png", DOC("#dff3ea", '<circle cx="15" cy="30" r="8" fill="#4fae86"/><circle cx="29" cy="40" r="10" fill="#7fd1a8"/><circle cx="31" cy="24" r="5" fill="#ffb59c"/>')],
    ["Lease.docx", DOC("#fff", lines)],
    ["Product photo.jpg", DOC("#f7d9cf", '<circle cx="24" cy="34" r="12" fill="#e2703f"/><path d="M12 48h24" stroke="#a14a24" stroke-width="3"/>')],
    ["Budget.xlsx", DOC("#fff", '<path d="M8 20h29v28H8zM8 27h29M8 34h29M8 41h29M18 20v28M28 20v28" fill="none" stroke="#5aa77c" stroke-width="2"/>')],
    ["Recipe.pdf", DOC("#fff8e4", lines)],
    ["Sketch.png", DOC("#e6e4fb", '<path d="M8 44c8-22 12 4 18-10s8-8 11-12" fill="none" stroke="#5d5bb4" stroke-width="3" stroke-linecap="round"/>')]
  ];
  var NAME = { finder: "Finder", safari: "Safari", messages: "Messages", mail: "Mail", calendar: "Calendar", photos: "Photos", notes: "Notes", music: "Music", chrome: "Google Chrome", work: "Work", home: "Home", client: "Client", slack: "Slack", vscode: "Visual Studio Code", settings: "System Settings", downloads: "Downloads", trash: "Trash" };
  var FACES = ["work", "home", "client"];
  var FULL = ["finder", "messages", "mail", "calendar", "photos", "notes", "work", "home", "client", "slack", "vscode", "settings", "|", "downloads", "trash"];
  var SMALL = ["finder", "messages", "calendar", "work", "home", "client", "notes", "|", "downloads", "trash"];

  // ---- the wave -------------------------------------------------------------
  var bell = function (t) { t = Math.abs(t); return t >= 1 ? 0 : 0.5 * (1 + Math.cos(Math.PI * t)); };
  var HALF = Math.PI * (1.07 / 2) / 3, GAIN = 2 / (1 + Math.sin(HALF) / HALF);
  function growth(d, amp, peak) {
    d = clamp(d, -REACH, REACH);
    return amp * (peak - 1) * GAIN * 0.5 * (d + REACH / Math.PI * Math.sin(Math.PI * d / REACH));
  }

  function Scene(host, opts) {
    opts = opts || {};
    this.W = opts.width || 1280; this.H = opts.height || 800;
    this.tiles = opts.compact ? SMALL : FULL;
    this.id = "w" + Math.random().toString(36).slice(2, 7);
    var el = this.el = document.createElement("div");
    el.className = "sd"; el.style.width = px(this.W); el.style.height = px(this.H);
    var self = this, html = '<div class="cam">' + wallpaper(this.id) +
      (opts.bar === false ? "" : '<div class="bar"><b>Chrome</b>' + (opts.compact ? "" : "<span>File</span><span>Edit</span><span>View</span><span>Window</span>") + "<i></i><span>Tue May 5&nbsp; 9:41</span></div>");
    Object.keys(WIN).forEach(function (k) { html += '<div class="win" data-w="' + k + '" style="display:none">' + WIN[k].html() + "</div>"; });
    html += '<div class="dock"><div class="glass"></div>';
    this.tiles.forEach(function (t, i) {
      if (t === "|") { html += '<div class="sep" data-i="' + i + '"></div>'; return; }
      var face = FACES.indexOf(t) >= 0;
      html += '<div class="tile" data-i="' + i + '" data-t="' + t + '"><img alt="" draggable="false" src="' + BASE + (face ? "chrome" : t) + '.webp">' + (face ? '<div class="face"><img alt="" src="' + BASE + "p-" + t + '.webp"></div>' : "") + "</div>" + '<div class="dot" data-d="' + i + '"></div>';
    });
    html += '</div><div class="over"></div><svg class="cursor" viewBox="0 0 26 38" style="display:none"><path d="M2 2v27l6.4-6 4 9.6 4.8-2-4-9.4H22z" fill="#111" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/></svg></div>';
    el.innerHTML = html; host.appendChild(el);
    this.cam = el.querySelector(".cam"); this.over = el.querySelector(".over"); this.glass = el.querySelector(".glass"); this.cursor = el.querySelector(".cursor");
    this.tileEls = {}; this.dotEls = {}; this.sepEls = {}; this.winEls = {};
    el.querySelectorAll("[data-t]").forEach(function (n) { self.tileEls[n.dataset.i] = n; });
    el.querySelectorAll("[data-d]").forEach(function (n) { self.dotEls[n.dataset.d] = n; });
    el.querySelectorAll(".sep").forEach(function (n) { self.sepEls[n.dataset.i] = n; });
    el.querySelectorAll("[data-w]").forEach(function (n) { self.winEls[n.dataset.w] = n; });
    this.overHTML = ""; this.words = "";
    this.sayEl = document.createElement("div"); el.appendChild(this.sayEl);
  }

  // Resting and magnified places for every tile. split 0 = Apple's one Chrome icon, 1 = one per profile.
  Scene.prototype.layout = function (s) {
    var self = this, split = s.split === undefined ? 1 : s.split, w = this.tiles.map(function (t) {
      if (t === "|") return SEP;
      return SLOT * (t === "home" || t === "client" ? split : 1) * (s.width && s.width[t] !== undefined ? s.width[t] : 1);
    });
    var total = w.reduce(function (a, b) { return a + b; }, 0), left = (this.W - total) / 2, amp = s.amp || 0, peak = s.peak || 1.7;
    var p = clamp(s.mx === undefined ? this.W / 2 : s.mx, left, left + total), x = left, out = [];
    var at = function (v) { return v + growth(v - p, amp, peak); };
    w.forEach(function (wi, i) {
      var a = at(x), b = at(x + wi), c = x + wi / 2;
      out.push({ t: self.tiles[i], i: i, rest: c, restW: wi, x: a, w: b - a, cx: (a + b) / 2, scale: 1 + amp * (peak - 1) * bell((c - p) / REACH) });
      x += wi;
    });
    out.left = at(left) - END; out.right = at(left + total) + END;
    out.top = this.H - LIFT - HIGH;
    return out;
  };

  Scene.prototype.hit = function (x, y, s) {
    if (y < this.H - LIFT - HIGH - 4) return null;
    return this.layout(s).filter(function (l) { return l.t !== "|" && l.w > 8 && x >= l.x && x < l.x + l.w; })[0] || null;
  };

  function thumb(k) { return '<div class="thumb"><div class="win" style="transform:scale(.3226)">' + WIN[k].html() + "</div></div>"; }
  function card(k, x, y, o) {
    o = o || {};
    return '<div class="card' + (o.on ? " on" : "") + '" data-card="' + k + '" style="left:' + px(x) + ";top:" + px(y) + ";opacity:" + (o.o === undefined ? 1 : o.o) + ";transform:scale(" + (o.k || 1) + ')">' + thumb(k) + '<div class="cap">' + WIN[k].title + "<small>" + (WIN[k].who || "Notes") + "</small></div>" +
      (o.x ? '<button tabindex="-1" class="x' + (o.x === "hot" ? " hot" : "") + '" data-x="' + k + '" aria-label="Close ' + WIN[k].title + '" style="transform:scale(' + (o.x === "hot" ? 1 : 0.78) + ')"></button>' : "") + "</div>";
  }

  Scene.prototype.previewBox = function (s) {
    var v = s.preview, l = this.layout(s).filter(function (q) { return q.t === v.t; })[0];
    if (!l) return null;
    var n = v.cards.length, gone = v.gone || 0, w = 20 + n * 216 + (n - 1) * 8 - gone * 224, c = v.cx === undefined ? l.cx : v.cx;
    var x = clamp(c - w / 2, 8, this.W - 8 - w), y = this.H - LIFT - HIGH - 8 - 197 - (v.lift !== undefined ? v.lift : (s.amp || 0) * T * ((s.peak || 1.7) - 1));
    return { x: v.x === undefined ? x : v.x, y: y, w: w, h: 197 };
  };

  Scene.prototype.draw = function (s) {
    var self = this, L = this.layout(s), bottom = this.H - LIFT, split = s.split === undefined ? 1 : s.split;
    var g = this.glass.style; g.left = px(L.left); g.width = px(L.right - L.left); g.top = px(bottom - HIGH); g.height = px(HIGH);
    L.forEach(function (l) {
      if (l.t === "|") { var z = self.sepEls[l.i].style; z.left = px(l.cx); z.top = px(bottom - HIGH + 9); z.height = "54px"; return; }
      var n = self.tileEls[l.i], face = n.querySelector(".face"), size = T * l.scale, op = 1, hop = (s.hop && s.hop[l.t]) || 0, w = s.width && s.width[l.t];
      if (l.t === "home" || l.t === "client") { op = clamp(split * 1.6 - 0.2, 0, 1); size *= mix(0.5, 1, split); }
      if (w !== undefined) { op *= clamp(w * 1.5 - 0.3, 0, 1); size *= mix(0.4, 1, w); }
      if (face) { var f = l.t === "work" ? split : 1; face.style.transform = "scale(" + clamp(f, 0.001, 1.2) + ")"; face.style.opacity = f < 0.03 ? 0 : 1; }
      n.style.transform = "translate(" + px(l.cx - size / 2) + "," + px(bottom - 10 - size - hop) + ") scale(" + size / 104 + ")";
      n.style.opacity = op; n.style.filter = s.dark === l.t ? "brightness(.62)" : "";
      var lit = s.lit ? s.lit.indexOf(l.t) >= 0 || (split < 0.5 && l.t === "work" && s.lit.some(function (q) { return FACES.indexOf(q) >= 0; })) : false, d = self.dotEls[l.i].style;
      d.left = px(l.cx - 2); d.top = px(bottom - 8); d.opacity = lit ? op : 0;
    });
    Object.keys(this.winEls).forEach(function (k) {
      var n = self.winEls[k], v = s.wins && s.wins[k];
      if (!v || v.o === 0) { n.style.display = "none"; return; }
      n.style.display = ""; n.style.left = px(v.x); n.style.top = px(v.y); n.style.zIndex = v.z || 1; n.style.opacity = v.o === undefined ? 1 : v.o;
      n.style.transform = "scale(" + (v.k || 1) + ")"; n.style.filter = v.dim ? "brightness(" + (1 - v.dim) + ")" : "";
    });
    var h = "";
    if (s.preview && s.preview.o > 0) {
      var v = s.preview, b = this.previewBox(s);
      if (b) {
        h += '<div class="panel" data-panel="1" style="left:' + px(b.x) + ";top:" + px(b.y) + ";width:" + px(b.w) + ";height:" + px(b.h) + ";opacity:" + v.o + '">';
        var cx = 10;
        v.cards.forEach(function (k) {
          var closing = v.closing === k ? v.gone || 0 : 0;
          h += card(k, cx, 10, { on: v.over === k, x: v.over === k ? (v.x_ === "hot" ? "hot" : "far") : 0, o: closing ? clamp(1 - closing * 2, 0, 1) : 1, k: 1 - closing * 0.1 });
          cx += 224 * (1 - closing);
        });
        h += "</div>";
      }
    }
    if (s.label && !(s.preview && s.preview.o > 0)) {
      var l = L.filter(function (q) { return q.t === s.label; })[0];
      if (l) h += '<div class="label" style="left:' + px(l.cx) + ";top:" + px(bottom - HIGH - 34 - T * (l.scale - 1)) + ';transform:translateX(-50%)">' + (s.label === "work" && split < 0.5 ? "Google Chrome" : NAME[s.label]) + "</div>";
    }
    if (s.switcher && s.switcher.o > 0) {
      var q = s.switcher, per = this.W < 900 ? 2 : Math.min(q.cards.length, 4), rows = Math.ceil(q.cards.length / per), w2 = 24 + per * 224 - 8, h2 = 24 + rows * 185 - 8;
      h += '<div class="panel" style="left:' + px((this.W - w2) / 2) + ";top:" + px((this.H - h2) / 2 - 30) + ";width:" + px(w2) + ";height:" + px(h2) + ";opacity:" + q.o + ';border-radius:28px">';
      q.cards.forEach(function (k, i) {
        h += card(k, 12 + (i % per) * 224, 12 + Math.floor(i / per) * 185, {});
        if (i === q.sel) h += '<div style="position:absolute;left:' + px(12 + (i % per) * 224) + ";top:" + px(12 + Math.floor(i / per) * 185) + ';width:216px;height:177px;border-radius:14px;box-shadow:0 0 0 3px #1677f2"></div>';
      });
      h += "</div>";
    }
    if (s.stack && s.stack.o > 0) {
      var dl = L.filter(function (q) { return q.t === "downloads"; })[0], sw = 460, sh = 268, sx = clamp(dl.cx - sw / 2, 8, this.W - sw - 8), k2 = mix(0.86, 1, s.stack.o);
      h += '<div class="panel" style="left:' + px(sx) + ";top:" + px(bottom - HIGH - 10 - sh - (s.amp || 0) * 36) + ";width:" + sw + "px;height:" + sh + "px;opacity:" + clamp(s.stack.o * 1.4, 0, 1) + ";transform:scale(" + k2 + ");transform-origin:" + px(dl.cx - sx) + ' 100%"><div style="text-align:center;font-weight:600;padding-top:12px">Downloads</div>';
      FILES.forEach(function (f, i) { h += '<div class="file" style="left:' + (16 + (i % 4) * 108) + "px;top:" + (44 + Math.floor(i / 4) * 110) + "px" + (s.stack.sel === i ? ";background:rgba(30,110,240,.16);border-radius:10px" : "") + '">' + f[1] + "<span>" + f[0] + "</span></div>"; });
      h += "</div>";
    }
    if (s.keys && s.keys.o > 0) h += '<div class="keys" style="left:' + px(this.W / 2) + ";top:" + px(s.keys.y || 590) + ";opacity:" + s.keys.o + ';transform:translateX(-50%)"><kbd class="' + (s.keys.opt ? "d" : "") + '">\u2325<small>option</small></kbd><kbd class="' + (s.keys.tab ? "d" : "") + '">\u21e5<small>tab</small></kbd></div>';
    var words = ""; if (s.say && s.say.o > 0) words = '<div class="say" style="top:' + px(s.say.y || 90) + ";font-size:" + px(s.say.size || 54) + ";opacity:" + s.say.o + ";transform:translateY(" + px((1 - s.say.o) * 14) + ')">' + s.say.text + "</div>";
    if (words !== this.words) { this.words = words; this.sayEl.innerHTML = words; }
    if (h !== this.overHTML) { this.over.innerHTML = h; this.overHTML = h; this.over.style.cssText = "position:absolute;inset:0;z-index:60;pointer-events:none"; this.over.querySelectorAll(".panel").forEach(function (n) { n.style.pointerEvents = "auto"; }); }
    if (s.cursor) { this.cursor.style.display = ""; this.cursor.style.transform = "translate(" + px(s.cursor.x - 2) + "," + px(s.cursor.y - 2) + ") scale(" + (s.cursor.d ? 0.88 : 1) + ")"; } else this.cursor.style.display = "none";
    var c = s.cam || { x: this.W / 2, y: this.H / 2, z: 1 }, hw = this.W / 2 / c.z, hh = this.H / 2 / c.z;
    c = { x: clamp(c.x, hw, this.W - hw), y: clamp(c.y, hh, this.H - hh), z: c.z };
    this.cam.style.transform = "translate(" + px(this.W / 2 - c.x * c.z) + "," + px(this.H / 2 - c.y * c.z) + ") scale(" + c.z + ")";
  };
  Scene.prototype.fit = function (width) { this.el.style.transform = "scale(" + width / this.W + ")"; };
  window.SuperdockScene = Scene;
  window.SuperdockWindows = WIN;
})();
