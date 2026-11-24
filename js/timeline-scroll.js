/*
 * MidGARD Timeline tab: scroll-driven milestone timeline.
 * - The progress bar's marker follows whichever milestone you're reading (or pointing at).
 * - The red line down the middle fills in as you scroll.
 * - Cards fade up once as they arrive; fall cards show the code merged in that window.
 * Every date and document link is in the page's HTML, so it all works without JavaScript.
 * Self-contained: no libraries, no network requests.
 */
(function () {
  "use strict";

  var list = document.getElementById("milestones");
  var gauge = document.getElementById("gauge");
  if (!list || !gauge) return;
  var D = window.MIDGARD_TIMELINE || { merges: [] };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function day(s) { var p = s.split("-"); return Date.UTC(+p[0], +p[1] - 1, +p[2]) / 864e5; }
  function short(s) { var p = s.split("-"); return MONTHS[+p[1] - 1] + " " + (+p[2]); }

  // The year, with the summer squeezed: spring 0–32%, summer 32–38%, fall 38–100%.
  var Y0 = day("2026-01-12"), SUM = day("2026-05-09"), FALL = day("2026-08-24"), DEL = day("2026-11-13"), Y1 = day("2026-12-12");
  function x(d) {
    var v;
    if (d < SUM) v = (d - Y0) / (SUM - Y0) * 32;
    else if (d < FALL) v = 32 + (d - SUM) / (FALL - SUM) * 6;
    else v = 38 + (d - FALL) / (Y1 - FALL) * 62;
    return Math.max(0, Math.min(100, v));
  }

  // ---------- progress bar ----------
  var segs = { spring: [Y0, SUM], summer: [SUM, FALL], build: [FALL, DEL], deliver: [DEL, Y1] };
  Object.keys(segs).forEach(function (k) {
    var s = gauge.querySelector(".g-" + k);
    s.style.left = x(segs[k][0]) + "%";
    s.style.width = (x(segs[k][1]) - x(segs[k][0])) + "%";
  });
  var now = new Date();
  var TODAY = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5;
  var fill = document.createElement("span");
  fill.className = "g-fill";
  fill.style.width = (TODAY >= Y1 ? 100 : x(TODAY)) + "%";
  gauge.appendChild(fill);
  var marker = document.createElement("span");
  marker.className = "g-marker";
  var tip = document.createElement("span");
  tip.className = "g-tip";
  gauge.appendChild(marker);
  gauge.appendChild(tip);

  var cards = [].slice.call(list.querySelectorAll(".ms"));
  var active = null;

  function point(card) {
    if (!card) return;
    var pos = x(day(card.dataset.date));
    marker.style.left = pos + "%";
    tip.style.left = pos + "%";
    tip.textContent = card.querySelector(".ms-date").textContent.replace(" · to come", "") + " · " + card.querySelector(".ms-title").textContent;
    tip.classList.toggle("edge-r", pos > 78);
    tip.classList.toggle("edge-l", pos < 14);
    [].forEach.call(gauge.querySelectorAll(".g-seg"), function (s) {
      s.classList.toggle("on", s.classList.contains("g-" + card.dataset.phase));
    });
  }
  function activate(card) {
    if (card === active) return;
    if (active) active.classList.remove("active");
    active = card;
    if (card) card.classList.add("active");
    point(card);
  }

  // ---------- code merged in each card's window ----------
  cards.forEach(function (card) {
    if (!card.dataset.from) return;
    var a = day(card.dataset.from), b = day(card.dataset.to);
    var ms = D.merges.filter(function (m) { var d = day(m.date); return d >= a && d <= b; });
    if (!ms.length) return;
    var strip = document.createElement("div");
    strip.className = "ms-code";
    var label = document.createElement("p");
    label.innerHTML = "<b>" + ms.length + " pull request" + (ms.length === 1 ? "" : "s") + "</b> merged " + short(card.dataset.from) + " – " + short(card.dataset.to);
    var dots = document.createElement("span");
    dots.className = "dots";
    ms.forEach(function (m) {
      var i = document.createElement("i");
      i.title = "#" + m.pr + " · " + short(m.date) + ": " + m.title;
      dots.appendChild(i);
    });
    strip.appendChild(label);
    strip.appendChild(dots);
    card.appendChild(strip);
  });

  // ---------- line fill + active card, on scroll ----------
  var line = document.createElement("span");
  line.className = "tl2-fill";
  list.insertBefore(line, list.firstChild);
  var ticking = false;
  function update() {
    ticking = false;
    var vh = window.innerHeight, focusY = vh * 0.45;
    var r = list.getBoundingClientRect();
    line.style.height = Math.max(0, Math.min(r.height, focusY - r.top)) + "px";
    var current = cards[0];
    for (var i = 0; i < cards.length; i++) {
      if (cards[i].getBoundingClientRect().top < focusY) current = cards[i];
    }
    if (!hovering) activate(current);
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  // ---------- pointing at a card moves the marker to its date ----------
  var hovering = null;
  cards.forEach(function (card) {
    function enter() { hovering = card; point(card); }
    function leave() { if (hovering === card) { hovering = null; point(active); } }
    card.addEventListener("mouseenter", enter);
    card.addEventListener("mouseleave", leave);
    card.addEventListener("focusin", enter);
    card.addEventListener("focusout", leave);
  });

  // ---------- cards fade up once as they arrive ----------
  document.documentElement.classList.add("js-tl");
  if (!reduce && "IntersectionObserver" in window) {
    list.classList.add("reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.2, rootMargin: "0px 0px -8% 0px" });
    cards.concat([].slice.call(list.querySelectorAll(".ms-phase"))).forEach(function (c) { io.observe(c); });
  }

  update();
})();
