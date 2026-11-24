# Demo

> Draft 1, Nov 23. Every output below is real, captured from a release build of commit `3fa604d` (see `captures/README.md`). Output is trimmed only where noted. TLC's speed figures are removed because they vary by machine.
> The assignment prefers a screenshot walkthrough over a live demo link, which would eventually go dead. On the site, each block is styled as a terminal window with a one-line caption.

## Intro

MidGARD is a command-line tool, so its "screens" are terminal runs. These four walkthroughs show the main uses, each on a specification from the project repository.

## 1. Generate a test suite from a specification

One command takes a TLA+ specification all the way to a test suite. `MinuteClock` is a small example clock specification from the repository.

```text
$ midgard specs/MinuteClock.tla --seed 42
midgard: Generate
seed: 42
running TLC on specs/MinuteClock.tla with specs/MinuteClock.cfg
TLC: 204 states generated, 72 distinct states found, 0 states left on queue.
state graph: midgard-out/MinuteClock.dot
loaded 72 states, 132 transitions
reduced to 72 states, 132 transitions
coverage: 72 states and 132 transitions to cover
generated 2 tests, covering 72 of 72 states and 132 of 132 transitions
tests: midgard-out/MinuteClock.tests.json
run summary: midgard-out/MinuteClock.stats.json
checkpoint: midgard-out/MinuteClock.checkpoint.json
```
*Caption:* TLC explores the model, MidGARD loads and reduces the graph, and two tests cover all 72 states and 132 transitions. *(One "checkpoint before generating" line removed.)*

Each test is a starting state followed by the TLA+ actions to take and the state each one should reach:

```json
{
  "id": 1,
  "start": { "state": -4716912138842672965, "variables": { "h": "9" } },
  "steps": [
    { "action": "MNext", "state": -7473578304149852789, "variables": { "h": "9" } },
    { "action": "MNext", "state": -932399149238727973,  "variables": { "h": "9" } },
    …
  ]
}
```
*Caption:* An excerpt of `MinuteClock.tests.json`. Tests can also be exported as CSV with `--format csv`.

## 2. Shrink the graph with domain rules

Engineers can tell MidGARD which differences don't matter. Here, `--modulo h=2` says that only whether the hour is even or odd matters:

```text
$ midgard specs/MinuteClock.tla --modulo h=2 --seed 42
…
loaded 72 states, 132 transitions
reduced to 12 states, 22 transitions
coverage: 12 states and 22 transitions to cover
generated 2 tests, covering 12 of 12 states and 22 of 22 transitions
```
*Caption:* The graph shrinks from 72 states to 12 before any tests are generated.

The rule has to hold for the model's behavior, not just its labels. `--modulo h=5` changes nothing, because a 12-hour clock doesn't divide evenly by 5:

```text
$ midgard specs/MinuteClock.tla --modulo h=5 --seed 42
…
loaded 72 states, 132 transitions
reduced to 72 states, 132 transitions
```
*Caption:* Reduction only merges states that genuinely behave the same.

## 3. At scale

A deliberately tiny configuration of a larger design model still produces a graph no engineer could read by hand:

```text
$ midgard docs/design2tla/DesignFix.tla --cfg docs/design2tla/DesignFixTiny.cfg --seed 42
…
TLC: 9,788 states generated, 1,688 distinct states found, 0 states left on queue.
loaded 1688 states, 9787 transitions
reduced to 1688 states, 8857 transitions
coverage: 1688 states and 8856 transitions to cover
generated 1152 tests, covering 1688 of 1688 states and 8856 of 8856 transitions
```
*Caption:* 1,152 tests cover every state and every transition. The whole run took 3.3 seconds, and test generation itself took a quarter of a second.

## 4. Repeat and extend a suite

**Same seed, same suite.** Running the first walkthrough again with `--seed 42` writes a byte-identical `MinuteClock.tests.json`, so a suite can always be regenerated from its seed. Every run also records its settings in a run summary:

```json
{
  "spec": "specs/MinuteClock.tla",
  "seed": 42,
  "tlc_version": "2026.10.06.014338 (rev: 94d0c50)",
  "state_graph":   { "states": 72, "transitions": 132 },
  "reduced_graph": { "states": 72, "transitions": 132 },
  "coverage": { "tests": 2, "states": { "covered": 72, "total": 72 }, "transitions": { "covered": 132, "total": 132 } }
}
```
*Caption:* An excerpt of `MinuteClock.stats.json`.

**Extend an existing suite** without changing the tests a team already runs:

```text
$ midgard specs/MinuteClock.tla --extend old.tests.json --tests 2
midgard: Extend
seed: 2422689530678557653
…
extended 2 existing tests with 2 new tests, covering 72 of 72 states and 132 of 132 transitions
```
*Caption:* With no `--seed`, MidGARD picks one and prints it, so this run can be repeated too.

## Optional: try it in the page

Inspired by translucenttb.dev's live preview: a small panel where a visitor picks a `--modulo` rule (none, `h=2`, `h=5`) and sees the real before and after numbers from these captures. It's pre-computed and needs no server, so it can't go dead. **Decide when building.**

## Pipeline visualizer (recorded replay)

The team's visualizer (`src/viz`, built by Skyler) draws the pipeline live in a browser: graph source, reduction, decomposition, the coverage walk, then the finished suite. It runs from a local Rust server (`127.0.0.1`), so it **can't be hosted as-is** on the static archive site.

It can be **recorded and replayed**, though. The page (`viewer.html`) receives one JSON message for the whole scene, then one per change. We capture that stream once while the visualizer runs, save it next to a copy of the page, and swap the live connection for a small player that reads the file. Visitors see the real visualizer animate in their own browser, with no server and nothing that can go dead. The MidGARD repository doesn't change.

- Controls that need the server (sliders, "Load a file", uploads) are hidden in the replay. Play, pause and step stay.
- Candidates: `viz_heuristics --sample MidGARD` (coverage building test by test) and `viz_pipeline` (the full five-page tour).
- **Owner: Skyler.** Skyler handles the visualizer on the Demo tab (screenshots and/or the recorded replay).
