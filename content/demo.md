# Demo

> Draft 2, Nov 23. Rewritten for a reader new to the subject (see `STYLE.md`). Every output below is real, captured from a release build of the final code (commit `3fa604d`, see `captures/README.md`). Output is trimmed only where noted. TLC's speed figures are removed because they vary from computer to computer.
> The assignment prefers a screenshot walkthrough over a live demo link, which would eventually go dead. On the site, each block is styled as a terminal window with its explanation beside it.

MidGARD is a command-line tool, so its "screens" are the text it prints in a terminal, the window where engineers type commands. This page walks through four real runs. Each one starts with what you're looking at, then shows exactly what MidGARD printed, then explains what it means.

In every example below, a line starting with `$` is the command that was typed. Everything after it is MidGARD's reply.

## 1. From a specification to a finished test suite

**What you're looking at:** the most common use of MidGARD. We give it a specification and get back a complete set of tests. The specification here is `MinuteClock`, a small example from the MidGARD project. It describes a clock with hours 1–12 and, for this example, six "minutes" per hour, so it has 12 × 6 = **72 states**. The clock can tick forward a minute, roll over to the next hour, or stay as it is, which gives **132 transitions** in all.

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
*(One progress line, "checkpoint before generating", removed for space.)*

**Reading it line by line:**
- `--seed 42` gives MidGARD a starting number for its choices, so this exact run can be repeated later.
- `running TLC…` and `TLC: … 72 distinct states found`: MidGARD hands the specification to TLC, the model checker, which explores it and finds all 72 states.
- `state graph: …MinuteClock.dot`: TLC's map of those states is saved as a file.
- `loaded 72 states, 132 transitions`: MidGARD reads the map into memory.
- `reduced to 72 states, 132 transitions`: MidGARD looked for states it could merge. Every state of this clock behaves differently, so nothing merged, which is the correct answer here. (Example 2 shows what happens when we say some details don't matter.)
- `generated 2 tests, covering 72 of 72 states and 132 of 132 transitions`: **two tests are enough to visit every state and every transition.** That's the whole point: a complete regression suite, planned automatically.
- The last three lines name the files MidGARD wrote: the tests, a summary of the run, and a checkpoint for resuming.

**What a test looks like.** Each test is a starting state followed by a list of steps: the action to take, and the state the system should be in afterwards. Here's the beginning of the first test. The long numbers are TLC's IDs for each state. `h` is the hour, the only variable this specification shows, and `MNext` is its "tick a minute forward" action.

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
*(An excerpt of the file `MinuteClock.tests.json`. MidGARD can write the same tests as a CSV spreadsheet instead.)*

## 2. Shrinking the map by saying what doesn't matter

**What you're looking at:** an engineer telling MidGARD that some detail is irrelevant for testing, and MidGARD using that to shrink the map before planning tests. Suppose only whether the hour is *even or odd* matters. The rule `--modulo h=2` says exactly that: compare hours by their remainder when divided by 2.

```text
$ midgard specs/MinuteClock.tla --modulo h=2 --seed 42
…
loaded 72 states, 132 transitions
reduced to 12 states, 22 transitions
coverage: 12 states and 22 transitions to cover
generated 2 tests, covering 12 of 12 states and 22 of 22 transitions
```

**What it means:** the map shrinks from **72 states to 12**: every even hour now looks the same, and so does every odd hour, at each of the six minutes (2 × 6 = 12). Two tests still cover the whole smaller map. On a real model with millions of states, this kind of rule can make the difference between a map MidGARD can't handle and one it covers in seconds.

**MidGARD won't merge states unless they really behave the same.** Here's the same clock with a rule that doesn't fit it, `--modulo h=5`:

```text
$ midgard specs/MinuteClock.tla --modulo h=5 --seed 42
…
loaded 72 states, 132 transitions
reduced to 72 states, 132 transitions
```

Nothing shrinks. A 12-hour clock doesn't divide evenly into groups of 5. When the clock rolls from 12 back to 1, the pattern breaks, so hours that look alike under this rule don't actually behave alike. MidGARD checks behavior, not just appearances, so it refuses to merge them. That's what makes its simplifications safe.

## 3. A larger model

**What you're looking at:** MidGARD on a much bigger graph: a deliberately small configuration of `DesignFix`, a design model included in the MidGARD project. The point of this run is scale.

```text
$ midgard docs/design2tla/DesignFix.tla --cfg docs/design2tla/DesignFixTiny.cfg --seed 42
…
TLC: 9,788 states generated, 1,688 distinct states found, 0 states left on queue.
loaded 1688 states, 9787 transitions
reduced to 1688 states, 8857 transitions
coverage: 1688 states and 8856 transitions to cover
generated 1152 tests, covering 1688 of 1688 states and 8856 of 8856 transitions
```

**What it means:** TLC finds **1,688 states and 9,787 transitions**, already far too many to plan tests from by eye. MidGARD removes 930 transitions that TLC had recorded twice, then generates **1,152 tests that visit every state and every transition**. The entire run, including TLC, took **3.3 seconds** on an ordinary computer; planning the tests themselves took about a quarter of a second. The tests come out in order, each one built to reach what the tests before it missed.

## 4. Repeating and extending a suite

**What you're looking at:** two features that make MidGARD's output trustworthy over time.

**Same seed, same tests.** Running example 1 again with the same seed, 42, produced a test file that is **byte-for-byte identical** to the first. Every run also saves a summary of exactly how it was made, so anyone can reproduce a suite later:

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
*(An excerpt of the file `MinuteClock.stats.json`.)*

**Adding to a suite without disturbing it.** Teams often already run a set of tests and want more, without their existing tests changing. `--extend` keeps the old tests exactly as they are and adds new ones:

```text
$ midgard specs/MinuteClock.tla --extend old.tests.json --tests 2
midgard: Extend
seed: 2422689530678557653
…
extended 2 existing tests with 2 new tests, covering 72 of 72 states and 132 of 132 transitions
```

**What it means:** the two existing tests are kept, and two new ones are added. This run didn't specify a seed, so MidGARD picked one and printed it (the long number on the second line), which means even this run can be repeated exactly.

## Pipeline visualizer

**Owner: Skyler.** The team's visualizer (`src/viz`, built by Skyler) draws each stage of MidGARD in a web browser as it works: the original graph, the simplified graph, the pieces, the tests being planned, and the finished suite. Skyler will add it here, as screenshots and/or a recorded replay.

*Technical note for the build:* the visualizer runs from a small local server, so it can't be hosted as-is on the archived site. Its page receives one message for the whole scene, then one per change, so a session can be **recorded once and replayed** in the browser with no server. Controls that need the server (sliders, file loading) would be hidden in the replay; play, pause and step would stay.
