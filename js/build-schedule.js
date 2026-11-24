/*
 * MidGARD Timeline tab: the detailed build schedule (inside the collapsed "See the detailed
 * build schedule" section). For each module, the fall plan from our schedule (outlined bars)
 * sits next to the days its work was actually merged (dots). Select anything for details.
 * Data: window.MIDGARD_TIMELINE from js/timeline-data.js. Self-contained: no libraries.
 */
(function () {
  "use strict";

  var root = document.getElementById("timeline");
  var box = document.getElementById("schedule");
  var D = window.MIDGARD_TIMELINE;
  if (!root || !D) return;

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function day(s) { var p = s.split("-"); return Date.UTC(+p[0], +p[1] - 1, +p[2]) / 864e5; }
  function short(s) { var p = s.split("-"); return MONTHS[+p[1] - 1] + " " + (+p[2]); }
  function long(s) { return short(s) + ", " + s.slice(0, 4); }
  var now = new Date();
  var TODAY = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5;
  var F0 = day("2026-09-21"), F1 = day("2026-12-12") + 1;
  function xf(d) { return (d - F0) / (F1 - F0) * 100; }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function mergesFor(lane) {
    return D.merges.filter(function (m) {
      if (day(m.date) < F0) return false;
      if (lane.tools) return m.module == null;
      return lane.module != null && m.module === lane.module;
    });
  }

  var scroller = el("div", "tl-scroll");
  var chart = el("div", "tl-chart");
  scroller.appendChild(chart);
  var grid = el("div", "tl-grid");

  // weeks
  var weeks = el("div", "tl-weeks");
  for (var w = F0; w < F1; w += 7) {
    var ln = el("span", "tl-week");
    ln.style.left = xf(w) + "%";
    ln.appendChild(el("span", "tl-week-label", short(new Date(w * 864e5).toISOString().slice(0, 10))));
    weeks.appendChild(ln);
  }
  grid.appendChild(weeks);

  // module rows
  var rows = [];
  D.lanes.forEach(function (lane, li) {
    var row = el("div", "tl-row");
    var name = el("button", "tl-lane-name", (lane.module ? lane.module + " · " : "") + lane.name);
    name.type = "button";
    name.addEventListener("click", function () { focusLane(li); });
    row.appendChild(name);
    var track = el("div", "tl-track");
    lane.bars.forEach(function (bar) {
      var a = day(bar[1]), b = day(bar[2]) + 1;
      var btn = el("button", "tl-bar k-" + bar[0]);
      btn.type = "button";
      btn.style.left = xf(a) + "%";
      btn.style.width = (xf(b) - xf(a)) + "%";
      if (bar[3]) btn.appendChild(el("span", "tl-bar-label", bar[3]));
      var t = "Planned " + (D.kinds[bar[0]] || bar[0]).toLowerCase() + (bar[3] ? " (" + bar[3] + ")" : "") + ", " + short(bar[1]) + " – " + short(bar[2]);
      btn.dataset.tip = t;
      btn.setAttribute("aria-label", t + ". " + lane.name);
      btn.addEventListener("click", function () {
        panel("Planned", short(bar[1]) + " – " + long(bar[2]), (D.kinds[bar[0]] || bar[0]) + (bar[3] ? ": " + bar[3] : ""),
          (lane.module ? "Module " + lane.module + ": " : "") + lane.name + ". From our September 30 schedule. The dots on the same row are the days this module's work was actually merged.");
      });
      track.appendChild(btn);
    });
    var seen = {};
    mergesFor(lane).forEach(function (m) {
      seen[m.date] = (seen[m.date] || 0) + 1;
      var dot = el("button", "tl-dot");
      dot.type = "button";
      dot.style.left = (xf(day(m.date) + 0.5) + (seen[m.date] - 1) * 0.6) + "%";
      var t = short(m.date) + ": pull request #" + m.pr + " merged";
      dot.dataset.tip = t;
      dot.setAttribute("aria-label", t + ". " + m.title);
      dot.addEventListener("click", function () {
        panel("Code merged", long(m.date) + " · pull request #" + m.pr, m.title,
          (lane.tools ? "Tooling, demos or documentation." : "Module " + lane.module + ": " + lane.name + ".") + " The code itself is in Sandisk's private repository.");
      });
      track.appendChild(dot);
    });
    row.appendChild(track);
    rows.push(row);
    grid.appendChild(row);
  });

  if (TODAY >= F0 && TODAY < F1) {
    var tf = el("span", "tl-today");
    tf.style.left = xf(TODAY + 0.5) + "%";
    tf.appendChild(el("span", "tl-today-label", "Today"));
    weeks.appendChild(tf);
  }
  chart.appendChild(grid);

  var legend = el("div", "tl-legend");
  legend.setAttribute("aria-hidden", "true");
  [["lg-bar k-build", "Planned: build"], ["lg-bar k-integrate", "Planned: integration"], ["lg-bar k-refine", "Planned: refinement"], ["lg-dot", "Actually merged"]].forEach(function (l) {
    var it = el("span", "lg-item");
    it.appendChild(el("span", "lg-swatch " + l[0]));
    it.appendChild(document.createTextNode(l[1]));
    legend.appendChild(it);
  });
  var detail = el("div", "tl-detail");
  detail.setAttribute("aria-live", "polite");
  var tipEl = el("div", "tl-tip");
  tipEl.setAttribute("aria-hidden", "true");
  root.appendChild(scroller);
  root.appendChild(legend);
  root.appendChild(detail);
  root.appendChild(tipEl);

  function panel(kind, when, title, body, extra) {
    detail.innerHTML = "";
    var head = el("p", "tl-d-head");
    if (kind) head.appendChild(el("span", "tl-d-kind", kind));
    if (when) head.appendChild(el("span", "tl-d-when", when));
    detail.appendChild(head);
    detail.appendChild(el("h3", "tl-d-title", title));
    if (body) detail.appendChild(el("p", "tl-d-body", body));
    if (extra) detail.appendChild(extra);
  }
  function showDefault() {
    panel("", "", "Select a bar, a dot or a module's name",
      "Outlined bars are what our September 30 schedule planned for each module. Dots are the days that module's work was actually merged into the project.");
  }
  function focusLane(li) {
    var lane = D.lanes[li];
    var already = root.classList.contains("lane-focus") && rows[li].classList.contains("is-focus");
    rows.forEach(function (r) { r.classList.remove("is-focus"); });
    if (already) { root.classList.remove("lane-focus"); showDefault(); return; }
    root.classList.add("lane-focus");
    rows[li].classList.add("is-focus");
    var ms = mergesFor(lane), ul = el("ul", "tl-d-list");
    ms.forEach(function (m) { ul.appendChild(el("li", null, short(m.date) + ": #" + m.pr + " " + m.title)); });
    var plan = lane.bars.map(function (b) { return (D.kinds[b[0]] || b[0]).toLowerCase() + (b[3] ? " (" + b[3] + ")" : "") + " " + short(b[1]) + "–" + short(b[2]); }).join("; ");
    panel(lane.module ? "Module " + lane.module : "Other work", "", lane.name,
      (plan ? "Planned: " + plan + ". " : "") + ms.length + " pull request" + (ms.length === 1 ? "" : "s") + " merged this fall" + (ms.length ? ":" : "."), ms.length ? ul : null);
  }
  showDefault();

  // tooltips
  function showTip(e) {
    var t = e.currentTarget;
    tipEl.textContent = t.dataset.tip;
    var r = t.getBoundingClientRect(), base = root.getBoundingClientRect();
    tipEl.style.left = (r.left + r.width / 2 - base.left) + "px";
    tipEl.style.top = (r.top - base.top) + "px";
    tipEl.classList.add("on");
  }
  function hideTip() { tipEl.classList.remove("on"); }
  [].forEach.call(chart.querySelectorAll("button[data-tip]"), function (b) {
    b.addEventListener("pointerenter", showTip);
    b.addEventListener("focus", showTip);
    b.addEventListener("pointerleave", hideTip);
    b.addEventListener("blur", hideTip);
  });

  // grow in once, the first time the section is opened
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (box && !reduce) {
    root.classList.add("pre");
    box.addEventListener("toggle", function once() {
      if (!box.open) return;
      box.removeEventListener("toggle", once);
      [].forEach.call(chart.querySelectorAll(".tl-bar, .tl-dot"), function (n) {
        n.style.transitionDelay = Math.min(700, (parseFloat(n.style.left) || 0) * 7) + "ms";
      });
      requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.remove("pre"); }); });
    });
  }
})();
