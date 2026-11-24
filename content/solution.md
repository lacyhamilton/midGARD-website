# Solution

> Draft 2, Nov 23. Rewritten for a reader new to the subject (see `STYLE.md`). Sources: the MidGARD repository README (commit `3fa604d`), Software Design Document v2 Final, Design Review 3 slides 8–10, Technology Feasibility, Software Test Plan v1 Final, real runs in `captures/`.
> Lines marked **[confirm]** need a teammate's check. Module owners are on the Team tab, not here, so nothing is listed twice.

This page explains how MidGARD works on the inside: the big picture, each of its eight parts, the most important decisions we made while building it, the technologies we chose and why, and how we tested it. If any term is unfamiliar, the [Project](project.html) tab has a short list of key terms.

## The big picture

MidGARD is a **command-line tool**: a program an engineer runs by typing a single command, rather than an app with windows and buttons. We chose that form on purpose. It matches how the tools around it already work (TLC itself is a command-line tool), and a command can be run automatically by build and test systems, with no person clicking through screens.

Inside, MidGARD works like an assembly line with a foreman. The foreman (the command-line module) reads the engineer's instructions and hands the work down the line, one station at a time. Each station does one job and passes its result to the next:

1. Check the specification and collect its state graph.
2. Load that graph into memory.
3. Simplify it.
4. Optionally split it into pieces, if it's very large.
5. Generate tests, with a coverage tracker guiding every step.
6. Save the tests and a summary of the run.

The whole line ships as **one program**. The only other thing an engineer needs installed is Java, because the TLC model checker, which MidGARD uses for the first step, runs on Java.

Building MidGARD as separate modules, each with one job and a clearly defined hand-off to the next, let our four team members build different stations at the same time. It also means Sandisk can later improve one station, say with a better way to choose tests, without touching the others.

*For the site: a diagram of the line, redrawn in the chosen style from DR3 slide 8.*

## The eight modules

**1. CLI & Orchestrator: the foreman.** This module reads the engineer's command, plus an optional settings file, and runs every other module in the right order. It can start a new test suite, add tests to an existing one, or resume a run that was stopped. If anything goes wrong, it reports exactly which step failed (see "Every failure names its step" below). If an engineer presses Ctrl-C to stop a run, it waits for any file being saved to finish, so nothing is left half-written.

**2. TLC Integration Adapter: the bridge to the model checker.** This module runs TLC on the engineer's specification and collects the state graph TLC writes out. It also saves TLC's full log, and if the specification has a mistake, it shows TLC's first error in plain view and points to the log for the details. This is the "model-initiated" in MidGARD's name: everything downstream starts from the specification.

**3. Graph Ingestion & Core Model: the shared map.** TLC writes its state graph as a text file. This module reads that file and builds the in-memory map every other module works from: each state, the values of its variables, which states the system can start in, and the action behind each transition. It's built so the other modules can instantly ask questions like "where can I go from here?" or "how could I have arrived here?"

**4. Reduction Engine: shrinking the map without losing anything.** Many states in a graph are interchangeable: everything you can do from one, you can also do from the other, with the same results. This module finds those states and merges them. The technical name for this is *bisimulation*. Engineers can also tell MidGARD which details don't matter for testing. In our clock example, saying "only whether the hour is even or odd matters" shrinks 72 states to 12. A second, stronger mode can treat certain steps as behind-the-scenes and merge across them, which takes the same clock to 24 states without any rules about hours.

**5. Decomposition Engine: splitting very large maps.** Some maps are too big to plan tests for all at once. This module cuts a large map into pieces. First it separates regions you can loop around in. Then it finds clusters of states that are tightly connected to each other, using a method called Louvain community detection. It plans tests for each piece and stitches them back together. Today this runs in our benchmarks and demos, but not yet from the main command. **[confirm this is still true at final]**

**6. Coverage & Heuristic Engine: the scorekeeper.** This module keeps track of which states and transitions the tests so far have covered, and gives every possible next step a score: how much new ground would it reach? Runs work in phases, each building on the one before. First every state is covered, then every transition, then loops (going around a cycle more than once), then longer sequences of steps, until new tests stop finding anything new.

**7. Test Generation & Assembly: the route planner.** Using the scorekeeper's scores, this module walks the map to build each test, always heading toward the least-covered areas. It can build a new suite, or add tests to an existing one without changing the tests a team already runs. When the map was simplified first, it translates the finished tests back into TLC's original, detailed states, so they describe the real system.

**8. Persistence & Export: saving the results.** This module writes the tests as JSON or CSV, two standard data formats that almost any tool can read. It also writes a run summary recording everything needed to reproduce the run exactly, and a checkpoint, a snapshot of progress that lets a stopped run resume. It reads suites back in when an engineer wants to extend one.

### Tools we built along the way

Alongside MidGARD itself we built three tools for ourselves:

- **midgard-bench** runs MidGARD over many graphs and settings and measures time, memory and the quality of the tests, so we could check that a change made things better everywhere, not just on one example.
- **A synthetic graph generator** creates realistic test graphs of any size, so we could test MidGARD at scale without waiting for real specifications.
- **A pipeline visualizer** draws each stage in a web browser as it runs (see the [Demo](demo.html) tab).

## Key design decisions

These are the choices that shaped MidGARD most, and why we made them.

**Settings can live in a file.** Everything an engineer can type on the command line can also go in a settings file (a TOML file, a simple, readable format). When both say something, the command line wins. Long, detailed runs are easy to repeat and share this way, without retyping a long command.

**Every failure names its step.** When a program finishes, it reports a number called an *exit code*, and scripts read it to decide what to do next. MidGARD's exit code is the number of the module that failed, plus one. If TLC rejects the specification, the run ends with code 3; if writing the results fails, code 9. Whoever is reading a failed run's report, a person or a script, knows exactly where to look.

**Engineers decide what doesn't matter.** Only the engineer knows which details of a model are irrelevant to testing, so MidGARD lets them say so with simple rules, like "only whether the hour is even or odd matters". MidGARD doesn't guess, so it never quietly throws away something important.

**Stronger simplification only when asked.** The stronger merging mode can shrink a map much further, but it changes what the tests show: behind-the-scenes steps disappear from them. So it's off unless an engineer turns it on, and by default the map is only simplified in ways that keep every step.

**A faster way to split big maps.** For finding clusters in large maps we first used a well-known method called Girvan–Newman, then switched to Louvain. In our measurements Louvain took about **20 milliseconds instead of 9 seconds**, and still produced pieces MidGARD could use.

**Every run can be resumed.** Every run saves a checkpoint as it goes. A run on a huge model that gets interrupted, by a crash, a closed laptop or Ctrl-C, can pick up where it left off instead of starting over.

**A run is either complete, or it says so.** By default MidGARD keeps going until everything is covered. An engineer can cap the number of tests, but then MidGARD warns that coverage may be incomplete, so a capped run can never be mistaken for a complete one.

**Keep the whole map, even for huge models.** For specifications too large to map in full, we use TLC's own features (called VIEW and ALIAS) to hide details before mapping, rather than switching to TLC's random-sampling mode or to a different model checker, Apalache. Sampling would mean MidGARD could no longer promise full coverage, and Apalache doesn't produce the graph files MidGARD reads.

**Our own map instead of a library.** In the spring we planned to use petgraph, a popular Rust library for graphs. The final MidGARD uses its own graph structure, built for the questions the other modules ask, and doesn't depend on any graph library. **[confirm the reason with Andrew]**

## Technologies

**Rust and Cargo.** Rust is a programming language known for being both fast and *memory-safe*: it catches whole classes of bugs, like reading memory that's already been freed, before the program ever runs. We compared it with Python, which is easier to learn but much slower on large datasets, and chose Rust because MidGARD has to handle graphs with thousands to millions of states quickly and reliably. Rust was also one of Sandisk's requirements. All of MidGARD is written in Rust. Cargo, Rust's built-in build tool, compiles it into a single program, runs all our tests and benchmarks, and installs the `midgard` command.

**TLA+.** TLA+ is the language MidGARD's input is written in. We didn't choose it so much as build around it: it's what Sandisk's engineers already use to describe their protocols. Our feasibility study also looked at PlusCal, a friendlier-looking language for writing algorithms, but PlusCal is translated into TLA+ anyway, so working with TLA+ directly was simpler and matched Sandisk's workflow. Every MidGARD run starts from a TLA+ specification and its configuration file.

**TLC, running on OpenJDK.** TLC is the standard model checker for TLA+: it explores every state a specification allows and checks it against the specification's rules. We chose it over Apalache, a newer TLA+ checker, because TLC is more widely used, better documented, and can write out the state graph MidGARD needs. Apalache can't write those graphs, doesn't support all of TLA+, and its developers still describe it as experimental. TLC runs on Java, so MidGARD uses OpenJDK, a free, open-source version of Java, version 11 or newer. Using OpenJDK rather than Oracle's Java avoids Oracle's licensing restrictions. MidGARD starts TLC as a separate background program for each run, then takes over from the graph it writes.

**DOT and Graphviz.** DOT is a standard plain-text format for describing graphs: lines like "state A → state B". TLC writes its state graphs in DOT, which made it the natural hand-off format between TLC and MidGARD. Graphviz is the free toolkit that draws DOT files as pictures. We chose it over Cytoscape, a heavier visualization tool, because it's lightweight and easy to run automatically. During development we used a Graphviz preview inside our code editor to look at real state graphs and check what MidGARD was doing to them.

**A short list of Rust libraries.** Rust libraries are called *crates*. MidGARD uses only six, each for one well-understood job, which keeps the program small and easy for Sandisk to maintain. **clap** turns the typed command into settings and writes the built-in help text. **serde**, **serde_json** and **csv** save and load tests, run summaries and checkpoints. **toml** reads settings files. **ctrlc** makes stopping with Ctrl-C safe. All six are widely used across the Rust world.

**Testing and measuring tools.** We wrote MidGARD's tests with Rust's built-in testing support, which needs no extra libraries, and ran them all with one Cargo command. To see how much of the code those tests actually exercise, we used **cargo-llvm-cov**, which measures *line coverage*: the share of lines of code that run during the tests. To measure speed, memory use and test quality across many graphs at once, we built our own benchmark tool, **midgard-bench** (see above).

**Git and GitHub.** Git tracks every change to the code, and GitHub, where Sandisk hosts the project's repository, is where we shared it. Each feature was built on its own branch and merged through a pull request: a request to add the change to the shared code, where the rest of the team can see and discuss it. Over the year we merged 38 of them, and the dates line up with our milestones on the [Timeline](timeline.html) tab. GitHub's issue tracker recorded the bugs we found along the way.

**Visual Studio Code.** We all used the same code editor, VS Code, with three extensions: rust-analyzer, which checks Rust code as you type; the TLA+ extension, for writing and checking specifications; and Graphviz Interactive Preview, for viewing state graphs. One shared setup, which our requirements also called for, meant anyone on the team could open anyone else's work and see the same thing.

## How we tested it

MidGARD is itself a tool for generating tests, which raises the stakes: as our Software Test Plan puts it, a defect in MidGARD "can quietly weaken every regression suite Sandisk builds from its output." So we tested it in three layers:

- **Unit tests** check each module's pieces on their own. We wrote these before writing each feature.
- **Integration tests** check that the modules work together, including complete runs from a TLA+ specification through TLC to a finished test suite.
- **Usability testing** checks that the commands, the messages MidGARD prints, and the user manual make sense to the engineers who'll use them.

**The results, measured on the final code (November 23, 2026):**

- **1,114 automated tests pass.** Another 18 full end-to-end tests need Java and TLC installed, so they run as a separate step.
- **92.4% of MidGARD's code** runs during those tests (line coverage, measured with cargo-llvm-cov). **[confirm: Design Review 3 reported 94.6%]**
- **Same seed, same tests:** two runs with the same seed produced byte-for-byte identical suites.
- **At scale:** on a design model with 1,688 states, MidGARD produced 1,152 tests covering every state and transition in 3.3 seconds.

The full plan is in the Software Test Plan (version 1, final, November 5, 2026) on the [Timeline](timeline.html) tab.
