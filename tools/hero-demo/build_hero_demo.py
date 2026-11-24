"""Build the hero mini-demo SVG from a real MidGARD run on MinuteClock.

Inputs (from demo-capture.sh): MinuteClock.dot (TLC's 72-state graph) and tests-h2.json
(the 2-test suite from `--modulo h=2 --seed 42`). Output: an HTML fragment (figure) whose
default markup is the demo's final state, so the page works without JavaScript.
"""
import json, math, re, sys

dot_path, tests_path, out_path = sys.argv[1:4]
dot = open(dot_path, encoding="utf-8").read()

# ---- parse the real graph -------------------------------------------------
nodes = {int(i): int(h) for i, h in re.findall(r'^(-?\d+) \[label="h = (\d+)"', dot, re.M)}
edges = [(int(a), int(b), act) for a, b, act in re.findall(r'^(-?\d+) -> (-?\d+) \[label="(\w+)"', dot, re.M)]
assert len(nodes) == 72 and len(edges) == 132, (len(nodes), len(edges))

# minute of each state: follow the MNext chain inside each hour (no MNext in-edge = minute 0)
mnext = {a: b for a, b, act in edges if act == "MNext" and a != b}
has_in = set(mnext.values())
minute = {}
for n in nodes:
    if n not in has_in:
        m, cur = 0, n
        while True:
            minute[cur] = m
            if cur not in mnext:
                break
            cur, m = mnext[cur], m + 1
assert len(minute) == 72 and set(minute.values()) == set(range(6))
hm = {n: (nodes[n], minute[n]) for n in nodes}
assert len(set(hm.values())) == 72

# --modulo h=2 classes, in the order the reduced cycle visits them: odd hours m0..m5, then even
def cls(n):
    h, m = hm[n]
    return (0 if h % 2 else 1) * 6 + m

red_edges = sorted({(cls(a), cls(b)) for a, b, _ in edges})
assert len(red_edges) == 22, len(red_edges)
eidx = {e: i for i, e in enumerate(red_edges)}

# ---- the real tests ---------------------------------------------------------
tests = json.load(open(tests_path, encoding="utf-8"))["tests"]
routes = []
covered_s, covered_t = set(), set()
for t in tests:
    cur = t["start"]["state"]
    start = cls(cur)
    steps = []
    covered_s.add(start)
    for st in t["steps"]:
        nxt = st["state"]
        e = (cls(cur), cls(nxt))
        steps.append([eidx[e], e[1]])
        covered_s.add(e[1]); covered_t.add(e)
        cur = nxt
    routes.append({"start": start, "steps": steps})
assert len(covered_s) == 12 and len(covered_t) == 22, (len(covered_s), len(covered_t))

# ---- geometry -------------------------------------------------------------
W, H, CX, CY = 460, 440, 230, 212
R72, R12, r72, r12 = 172, 116, 3.4, 9.5
def pt(theta_deg, R):
    t = math.radians(theta_deg)
    return CX + R * math.sin(t), CY - R * math.cos(t)
def ang72(h, m):
    return (h % 12) * 30 + (m - 2.5) * 4.6
def ang12(i):
    return i * 30 + 15
f = lambda v: f"{v:.1f}"

def arc(t1, t2, R, trim_px):
    d = math.degrees(trim_px / R)
    x1, y1 = pt(t1 + d, R); x2, y2 = pt(t2 - d, R)
    if t2 < t1: t2 += 360
    return f"M{f(x1)},{f(y1)} A{R},{R} 0 0 1 {f(x2)},{f(y2)}"

def loop(theta, R, r, L, w):
    t = math.radians(theta)
    ux, uy = math.sin(t), -math.cos(t)
    vx, vy = math.cos(t), math.sin(t)
    cx, cy = pt(theta, R)
    sx, sy = cx + ux * r * .85 + vx * r * .5, cy + uy * r * .85 + vy * r * .5
    ex, ey = cx + ux * r * .85 - vx * r * .5, cy + uy * r * .85 - vy * r * .5
    c1x, c1y = cx + ux * (r + L) + vx * w, cy + uy * (r + L) + vy * w
    c2x, c2y = cx + ux * (r + L) - vx * w, cy + uy * (r + L) - vy * w
    return f"M{f(sx)},{f(sy)} C{f(c1x)},{f(c1y)} {f(c2x)},{f(c2y)} {f(ex)},{f(ey)}"

out = []
out.append(f'<svg class="demo-svg" viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg" role="img" '
           'aria-labelledby="demo-title demo-desc">')
out.append('<title id="demo-title">MidGARD on the MinuteClock specification</title>')
out.append('<desc id="demo-desc">A real run: TLC finds 72 states arranged like a clock face. With the rule '
           '--modulo h=2 only odd versus even hours matter, so MidGARD reduces the graph to 12 states and '
           '22 transitions. Two generated tests then cover all 12 states and all 22 transitions.</desc>')
out.append('<defs><marker id="dm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" '
           'orient="auto"><path d="M0,1 L9,5 L0,9z" class="dm"/></marker>'
           '<marker id="dmh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" '
           'orient="auto"><path d="M0,1 L9,5 L0,9z" class="dmh"/></marker></defs>')

# full 72-state graph (hidden in the final state)
out.append('<g class="g72">')
pos72 = {}
for n, (h, m) in hm.items():
    pos72[n] = pt(ang72(h, m), R72)
for a, b, act in edges:
    (ha, ma), (hb, mb) = hm[a], hm[b]
    if a == b:
        out.append(f'<path class="e72 l72" d="{loop(ang72(ha, ma), R72, r72, 11, 5)}"/>')
    else:
        out.append(f'<path class="e72" d="{arc(ang72(ha, ma), ang72(hb, mb), R72, r72 + .6)}"/>')
for n in sorted(nodes, key=lambda n: hm[n]):
    x, y = pos72[n]
    tx, ty = pt(ang12(cls(n)), R12)
    out.append(f'<circle class="n72" cx="{f(x)}" cy="{f(y)}" r="{r72}" data-tx="{f(tx)}" data-ty="{f(ty)}" '
               f'data-h="{hm[n][0]}"/>')
for h in range(1, 13):
    x, y = pt(h % 12 * 30, R72 + 26)
    out.append(f'<text class="hour" x="{f(x)}" y="{f(y + 4)}">{h}</text>')
out.append('</g>')

# reduced 12-state graph (the final state)
out.append('<g class="g12">')
for i, (a, b) in enumerate(red_edges):
    if a == b:
        d = loop(ang12(a), R12, r12, 20, 9)
    else:
        d = arc(ang12(a), ang12(b), R12, r12 + 2)
    out.append(f'<path class="e12" data-i="{i}" d="{d}" marker-end="url(#dm)"/>')
for i, (a, b) in enumerate(red_edges):
    d = loop(ang12(a), R12, r12, 20, 9) if a == b else arc(ang12(a), ang12(b), R12, r12 + 2)
    out.append(f'<path class="hi12 on" data-i="{i}" d="{d}" marker-end="url(#dmh)"/>')
for i in range(12):
    x, y = pt(ang12(i), R12)
    out.append(f'<circle class="n12 on" data-i="{i}" cx="{f(x)}" cy="{f(y)}" r="{r12}"/>')
    out.append(f'<text class="m12" x="{f(x)}" y="{f(y + 3.6)}">{i % 6}</text>')
out.append(f'<text class="half" x="{CX + 44}" y="{CY + 4}">odd hours</text>')
out.append(f'<text class="half" x="{CX - 44}" y="{CY + 4}">even hours</text>')
out.append('</g>')
out.append('<circle class="cursor" r="4.2" cx="-20" cy="-20"/>')
out.append('</svg>')

data = {"routes": routes, "states": 12, "transitions": 22}
html = f'''<figure class="demo" id="hero-demo" aria-label="Animated demo of a real MidGARD run">
    <div class="demo-stage">
        {"".join(out)}
    </div>
    <div class="demo-term" aria-hidden="true">
        <span class="cmd"><b>$</b> midgard specs/MinuteClock.tla --modulo h=2 --seed 42</span>
        <span class="out" id="hero-demo-out">generated 2 tests, covering 12 of 12 states and 22 of 22 transitions</span>
    </div>
    <figcaption>
        <span>Real run on the <code>MinuteClock</code> spec from the MidGARD repo: 72 states, reduced to 12, covered by 2 generated tests.</span>
        <button type="button" class="demo-replay" hidden>Replay</button>
    </figcaption>
    <script type="application/json" id="hero-demo-data">{json.dumps(data, separators=(",", ":"))}</script>
</figure>'''
open(out_path, "w", encoding="utf-8").write(html)
print(f"ok: 72 states, {len(edges)} edges -> 12 states, {len(red_edges)} edges; "
      f"tests {[len(r['steps']) for r in routes]}; covers {len(covered_s)} states, {len(covered_t)} transitions; "
      f"{len(html)//1024} KB")
