/*
 * MidGARD hero mini-demo: replays a real MidGARD run on the MinuteClock spec.
 *   1. TLC's 72 states appear, arranged like a clock face.
 *   2. --modulo h=2 folds them into 12 states (odd vs. even hours).
 *   3. The 2 generated tests walk the reduced graph until every state and transition is covered.
 * The markup's default is the finished picture, so the page works without JavaScript.
 * Plays once on load; visitors who prefer reduced motion get a Play button instead.
 * Self-contained: no libraries, no network requests.
 */
(function () {
  "use strict";

  var fig = document.getElementById("hero-demo");
  if (!fig) return;
  var data = JSON.parse(document.getElementById("hero-demo-data").textContent);
  var svg = fig.querySelector("svg");
  var out = document.getElementById("hero-demo-out");
  var btn = fig.querySelector(".demo-replay");
  var n72 = [].slice.call(svg.querySelectorAll(".n72"));
  var e72 = [].slice.call(svg.querySelectorAll(".e72"));
  var hours = [].slice.call(svg.querySelectorAll(".hour"));
  var g12 = svg.querySelector(".g12");
  var hi = [].slice.call(svg.querySelectorAll(".hi12"));
  var n12 = [].slice.call(svg.querySelectorAll(".n12"));
  var cursor = svg.querySelector(".cursor");
  var FINAL = out.textContent;
  var run = 0;

  var start72 = n72.map(function (c) { return [+c.getAttribute("cx"), +c.getAttribute("cy")]; });
  var target72 = n72.map(function (c) { return [+c.dataset.tx, +c.dataset.ty]; });

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function ease(t) { return 1 - Math.pow(1 - t, 3); }
  function tween(ms, step) {
    return new Promise(function (done) {
      var t0 = performance.now();
      (function frame(now) {
        var t = Math.min(1, (now - t0) / ms);
        step(t);
        if (t < 1) requestAnimationFrame(frame); else done();
      })(t0);
    });
  }
  function fade(els, to, ms) {
    els.forEach(function (el) {
      el.style.transition = "opacity " + ms + "ms cubic-bezier(.2,.7,.2,1)";
      el.style.opacity = to;
    });
  }
  function say(text) { out.textContent = text; }

  function reset() {
    fig.classList.add("js");
    fig.classList.remove("done");
    n72.forEach(function (c, i) {
      c.setAttribute("cx", start72[i][0]); c.setAttribute("cy", start72[i][1]);
      c.style.transition = "none"; c.style.opacity = 0;
    });
    e72.concat(hours).forEach(function (el) { el.style.transition = "none"; el.style.opacity = 0; });
    g12.style.transition = "none"; g12.style.opacity = 0;
    hi.forEach(function (p) { p.classList.remove("on"); });
    n12.forEach(function (c) { c.classList.remove("on"); });
    cursor.style.opacity = 0;
    btn.hidden = true;
  }

  function finish() {
    fig.classList.add("done");
    g12.style.opacity = 1;
    hi.forEach(function (p) { p.classList.add("on"); });
    n12.forEach(function (c) { c.classList.add("on"); });
    cursor.style.opacity = 0;
    say(FINAL);
    btn.textContent = "Replay";
    btn.hidden = false;
  }

  async function walk(path, ms) {
    var len = path.getTotalLength();
    await tween(ms, function (t) {
      var p = path.getPointAtLength(len * t);
      cursor.setAttribute("cx", p.x); cursor.setAttribute("cy", p.y);
    });
  }

  async function play() {
    var id = ++run;
    var alive = function () { return id === run; };
    reset();
    void svg.getBoundingClientRect();

    // 1. TLC's state graph appears
    say("running TLC on specs/MinuteClock.tla …");
    n72.forEach(function (c, i) {
      setTimeout(function () { if (alive()) fade([c], 1, 260); }, i * 11);
    });
    await wait(420); if (!alive()) return;
    fade(e72.concat(hours), 1, 500);
    await wait(700); if (!alive()) return;
    say("loaded 72 states, 132 transitions");
    await wait(900); if (!alive()) return;

    // 2. --modulo h=2 folds the clock into 12 states
    fade(e72.concat(hours), 0, 300);
    await wait(250); if (!alive()) return;
    await tween(1200, function (t) {
      n72.forEach(function (c, i) {
        var h = +c.dataset.h, k = ease(Math.max(0, Math.min(1, (t * 1.25) - h * 0.018)));
        c.setAttribute("cx", start72[i][0] + (target72[i][0] - start72[i][0]) * k);
        c.setAttribute("cy", start72[i][1] + (target72[i][1] - start72[i][1]) * k);
      });
    });
    if (!alive()) return;
    fade([g12], 1, 350);
    fade(n72, 0, 350);
    say("reduced to 12 states, 22 transitions");
    await wait(900); if (!alive()) return;

    // 3. the generated tests walk the reduced graph
    var seenS = {}, seenT = {}, s = 0, tcount = 0;
    for (var r = 0; r < data.routes.length; r++) {
      var route = data.routes[r];
      cursor.classList.toggle("t2", r === 1);
      var startNode = n12[route.start];
      cursor.setAttribute("cx", startNode.getAttribute("cx"));
      cursor.setAttribute("cy", startNode.getAttribute("cy"));
      fade([cursor], 1, 150);
      if (!seenS[route.start]) { seenS[route.start] = 1; s++; startNode.classList.add("on"); }
      say("test " + (r + 1) + ": " + s + " of " + data.states + " states, " + tcount + " of " + data.transitions + " transitions");
      await wait(220); if (!alive()) return;
      for (var k = 0; k < route.steps.length; k++) {
        var e = route.steps[k][0], to = route.steps[k][1];
        await walk(hi[e], 110); if (!alive()) return;
        hi[e].classList.add("on");
        if (!seenT[e]) { seenT[e] = 1; tcount++; }
        if (!seenS[to]) { seenS[to] = 1; s++; n12[to].classList.add("on"); }
        say("test " + (r + 1) + ": " + s + " of " + data.states + " states, " + tcount + " of " + data.transitions + " transitions");
      }
      fade([cursor], 0, 200);
      await wait(350); if (!alive()) return;
    }
    finish();
  }

  btn.addEventListener("click", play);

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    btn.textContent = "Play the demo";
    btn.hidden = false;
    return;
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (en) { return en.isIntersecting; })) { io.disconnect(); play(); }
    }, { threshold: 0.35 });
    io.observe(fig);
  } else {
    play();
  }
})();
