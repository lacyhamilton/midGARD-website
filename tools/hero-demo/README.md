# Home page demo

The animated demo in the Home page header (`index.html` + `js/hero-demo.js`) replays a real MidGARD run.

- `MinuteClock.dot`: TLC's state graph for `specs/MinuteClock.tla` (72 states, 132 transitions)
- `tests-h2.json`, `run-h2.txt`: the test suite and console output from `midgard specs/MinuteClock.tla --modulo h=2 --seed 42` (12 states, 22 transitions, 2 tests)
- Captured November 23, 2026 from commit `3fa604d` of the MidGARD repository

`build_hero_demo.py` checks those numbers and writes the demo's SVG markup (the finished picture, so the page works without JavaScript). From this folder:

```
python build_hero_demo.py MinuteClock.dot tests-h2.json hero-demo.html.txt
```

Paste the output over the `<figure class="demo" id="hero-demo">…</figure>` block in `index.html`.
