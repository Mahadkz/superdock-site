// The Dock under the paper animals. Icons grow under the pointer, drawn only while something moves.
(function () {
  "use strict";
  var d = document.querySelector(".bar"); if (!d) return;
  var names = ["finder", "messages", "mail", "calendar", "photos", "notes", "chrome:work", "chrome:home", "chrome:client", "slack", "settings", "|", "downloads", "trash"], lit = /finder|chrome/;
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches, S = 60, P = 1.5, amp = 0, want = 0, x = 0, raf = 0, total = 0;
  var list = names.map(function (n) {
    var el = document.createElement("i"), p = n.split(":"); d.appendChild(el);
    if (n === "|") { el.className = "gap"; return { el: el, w: 0.3 }; }
    el.className = "ic"; el.innerHTML = '<img src="assets/dock/' + p[0] + '.webp" alt="">' + (p[1] ? '<img class="face" src="assets/dock/p-' + p[1] + '.webp" alt="">' : "") + (lit.test(n) ? "<u></u>" : "");
    return { el: el, w: 1.1, ic: 1 };
  });
  function draw() {
    S = parseFloat(getComputedStyle(d).getPropertyValue("--s")) || 60; total = list.reduce(function (a, i) { return a + i.w * S; }, 0);
    var r = d.getBoundingClientRect(), c = r.left + r.width / 2 - total / 2;
    list.forEach(function (i) {
      var w = i.w * S, at = c + w / 2, u = Math.min(1, Math.abs(x - at) / (S * 2.6)), k = i.ic ? 1 + (P - 1) * amp * (Math.cos(u * Math.PI) + 1) / 2 : 1; c += w;
      i.el.style.width = (i.ic ? S * k + 0.1 * S : w) + "px"; i.el.style.setProperty("--k", k);
    });
    amp += (want - amp) * 0.22;
    if (Math.abs(want - amp) > 0.003) raf = requestAnimationFrame(draw); else { amp = want; raf = 0; }
  }
  function go() { if (!raf) raf = requestAnimationFrame(draw); }
  if (!still) {
    d.addEventListener("pointermove", function (e) { if (e.pointerType === "touch") return; x = e.clientX; want = 1; go(); });
    d.addEventListener("pointerleave", function () { want = 0; go(); });
  }
  addEventListener("resize", go); draw();
})();
