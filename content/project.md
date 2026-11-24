# Project

> Draft 2, Nov 23. Rewritten for a reader new to the subject (see `STYLE.md`). Sources: Design Review 3 slides 3–7, Requirements Document v3, Technology Feasibility, Software Test Plan, the Oct 21 client agenda, and real runs in `captures/`.
> Lines marked **[confirm]** need a teammate's check before publishing.

MidGARD is a tool that writes regression tests for storage firmware automatically, starting from a precise description of how the firmware is supposed to behave. This page explains the problem it solves for Sandisk, what we built, the requirements we agreed on, and how we worked.

## A few terms first

You don't need a background in formal methods to follow this site. These are the words that come up most:

- **Firmware:** the software built into a device, like a solid-state drive, that controls how it stores data and talks to the computer.
- **Protocol:** the agreed rules a drive and a computer follow to talk to each other. NVMe and PCIe are two that Sandisk's drives use.
- **Specification (TLA+):** a precise written description of how a system is allowed to behave. It's a blueprint of behavior, not code that runs. TLA+ is the language Sandisk's engineers write these blueprints in.
- **Model checker (TLC):** a program that reads a specification and tries every situation it allows, checking that nothing goes wrong. TLC is the standard model checker for TLA+.
- **State and transition:** a *state* is one snapshot of the system at a moment in time; a *transition* is one step from one snapshot to the next.
- **State graph:** a map of every state (drawn as dots) and every transition between them (drawn as arrows).
- **Regression test:** a test that's run again after every change to make sure nothing that used to work has broken.
- **Coverage:** how much of the state graph a set of tests actually visits.

## The problem

### Why getting firmware right matters

Sandisk builds the flash storage inside SSDs, phones and data centers. The firmware in those drives has to follow protocols like NVMe and PCIe exactly. A subtle mistake, like two commands arriving in an unexpected order, can mean corrupted data or a delayed product launch, and the same mistake ships in every drive. That's why our sponsors in Sandisk's Tools & Infrastructure group are bringing *formal methods* deeper into the company's engineering. Formal methods means describing a design precisely enough that a computer can check it.

### How Sandisk checks a design today

Sandisk's engineers already use formal methods, in four steps:

1. **Write a specification.** An engineer describes, in TLA+, every way a protocol is allowed to behave.
2. **Check it with TLC.** The model checker explores every reachable state of that specification and confirms that none of them breaks a rule.
3. **Export the state graph.** TLC can write out everything it explored as a map: every state a dot, every transition an arrow.
4. **Write regression tests by hand.** Engineers study that map and choose which paths through it to turn into tests for the real firmware.

Steps 1–3 are automated and well understood. **Step 4 is the bottleneck,** and it's the step MidGARD replaces.

### Why step 4 is so hard

Think of the state graph as a map of a city, where every intersection is a state and every street is a transition. A good regression suite is a set of routes that, between them, drive down every street at least once. Planning those routes by hand works for a small town, but these maps are enormous. Even a deliberately tiny configuration of one of the design models in our project produces **1,688 states and 9,787 transitions**, and real NVMe and PCIe models are far larger.

Choosing tests from a map like that by hand causes four problems:

- **It's too big to read.** No one can trace thousands of transitions by eye.
- **There's no path from the map to the tests.** Nothing turned "TLC produced this graph" into a regression suite; that was left to people.
- **Coverage depends on who's doing it.** Two engineers pick two different sets of tests, and neither knows what they missed.
- **It's slow and needs scarce experts.** The few people who understand formal methods spend that time again with every release.

## Our solution

### What MidGARD does

MidGARD (**M**odel-**I**nitiated **d**i-**G**raph **A**nalysis for **R**egression **D**eployment) is a command-line program, a tool engineers run by typing one command. It takes over step 4 entirely:

1. **It checks the specification.** MidGARD runs TLC on the engineer's TLA+ specification and collects the state graph TLC produces.
2. **It simplifies the map.** Many states in a graph behave exactly alike. MidGARD merges them, so the map gets smaller without losing anything that matters. Engineers can also tell it which details to ignore. For example, in a clock model it might only matter whether the hour is even or odd, which shrinks a 72-state clock to 12 states. For very large maps, MidGARD can also split the map into pieces and handle each one separately.
3. **It plans the tests.** MidGARD builds tests one at a time, always steering the next test toward the part of the map that's been covered least. It works in phases: first make sure every state is visited, then every transition, then loops, then longer combinations.
4. **It orders and saves them.** The finished tests are written out in order as standard data files (JSON or CSV) that Sandisk's test tools can read. MidGARD also saves a summary of the run, with everything needed to reproduce it exactly, and a checkpoint so a long run can stop and pick up where it left off.

Every run takes a **seed**, a starting number that makes MidGARD's choices repeatable. Run it again with the same seed and the same specification, and you get exactly the same tests, which matters when a test suite has to be trusted and audited.

### What we delivered

All eight parts of MidGARD (we call them modules, and the [Solution](solution.html) tab explains each one) are built and working together. Measured on the final code:

- On that 1,688-state design model, MidGARD generates **1,152 tests that together visit every state and all 8,856 transitions, in about three seconds.**
- MidGARD itself is checked by **1,114 automated tests**, and those tests exercise **92.4%** of its code.
- Running it twice with the same seed produces **byte-for-byte identical** test suites.

The [Demo](demo.html) tab shows real runs step by step.

### What it means for Sandisk

Regression tests can now come straight from the specifications Sandisk's engineers already maintain, instead of from someone's judgment of what's important. Every run covers the model the same way, whoever runs it, and any suite can be regenerated from its seed. The formal-methods experts' time goes into writing better specifications rather than hand-picking tests. **[confirm: one sentence from the sponsor or team on how Sandisk plans to use MidGARD]**

## Where the idea came from

The initial concept for this project was provided by our sponsor, in the form of a [Capstone project proposal](assets/docs/Project%20Proposal.pdf). What we built grew out of a year of working with Sandisk. In the spring we planned a simpler, single pipeline. Through the fall it became the eight-module design described here, adding the ability to simplify maps using engineers' own rules, the phased approach to coverage, checkpoints for long runs, and the ability to add tests to an existing suite without disturbing it.

## Requirements

We agreed on these requirements with Sandisk in the Requirements Document (version 3, September 30, 2026). Each one in plain terms:

| | Requirement | What it means |
|---|---|---|
| FR-1 | Specification to state graph | MidGARD must take a TLA+ specification, run TLC on it, and capture the full state graph with its details intact |
| FR-2 | Simplify the graph | It must shrink the graph by merging states that behave the same, including by rules an engineer provides |
| FR-3 | Generate tests in coverage phases | It must build tests guided by what's still uncovered, phase by phase |
| FR-4 | Let engineers control a run | Engineers must be able to set the seed, the number of tests, a settings file, and when to stop |
| FR-5 | Handle very large graphs | It must be able to split a big graph into pieces and join the resulting tests back together |
| FR-6 | Survive long runs | It must save checkpoints, so a run that's stopped can resume instead of starting over |

Sandisk also set some ground rules: MidGARD is written in the Rust programming language, it uses TLC running on Java (OpenJDK 11 or newer), it reads TLC's graphs in the standard DOT file format, it writes tests as JSON or CSV, and it targets a 64-bit Linux computer with 8 processor cores and 32 GB of memory. The [Solution](solution.html) tab explains why each of these choices made sense.

*Source: DR3 slide 7, which summarizes Requirements v3. [confirm the wording against the document]*

## How we worked

MidGARD was built over two semesters, with a meeting with our Sandisk sponsors every week.

**Spring 2026: understanding the problem.** We started by learning TLA+ and its model checker, along with the graph algorithms we'd need. We compared possible tools in a Technology Feasibility study, built a small prototype to prove we could read TLC's state graphs, and wrote the first version of the requirements with Sandisk.

**Fall 2026: building it.** At the end of September we finalized the requirements and agreed on exactly how the eight modules would talk to each other. Fixing those connections first let all four of us build our modules at the same time without waiting on each other. We wrote the tests for each feature before the feature itself, and every change was merged through a pull request: a request to add new code to the shared project, where the rest of the team can see and discuss it. On October 21 we demonstrated the first half of the pipeline to Sandisk, running from a specification all the way to a simplified graph. Test generation joined it two days later, and the finished features landed by the November 13 feature freeze. **[confirm: did a teammate review every pull request? If so, say so]** The [Timeline](timeline.html) tab shows every milestone.

## Related tools **[confirm before publishing]**

Other tools sit near MidGARD, but none does the same job:

- **TLC on its own** checks a specification and can export or randomly sample its behaviors. It doesn't choose a small, ordered set of tests that covers everything.
- **Model-based testing tools** such as GraphWalker and Microsoft's Spec Explorer generate tests from a model, but the model has to be written specially for testing. MidGARD starts from the specification Sandisk's engineers already maintain to check their designs.
- **Modelator** (Informal Systems) also generates tests from TLA+ models, but it targets specific scenarios an engineer describes. MidGARD aims to cover every state and transition, and hands back an ordered suite.
