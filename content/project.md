# Project

> Draft 1, Nov 23. Sources: Design Review 3 slides 3–7, Requirements Document v3, Technology Feasibility, SDD implementation plan, Oct 21 client agenda.
> Lines marked **[confirm]** need a teammate's check before publishing.

## The problem

Sandisk builds the flash storage inside SSDs, phones and data centers, and its firmware implements protocols such as NVMe and PCIe. A subtle protocol bug can mean corrupted data or a slipped launch, multiplied across every drive that ships. Our sponsors in Sandisk's Tools & Infrastructure group lead an effort to bring formal methods deeper into that engineering work.

Sandisk engineers already verify protocol designs formally:

1. **Write a TLA+ specification** that describes how the protocol is allowed to behave.
2. **Model-check it with TLC**, which explores every reachable state and checks every property.
3. **Export the state graph**: a DOT file where every state is a node and every transition is an edge.
4. **Write regression tests by hand**: engineers read the graph and pick tests themselves.

Steps 1–3 are mature and automated. **Step 4 is the bottleneck.** The graph is complete but unusable: one deliberately tiny test configuration of a design model already produces 1,688 states and 9,787 transitions, and real NVMe and PCIe models grow far larger. Picking tests from it by hand is:

- **Too big to read.** No engineer can trace thousands of transitions.
- **Missing a path to tests.** Nothing turned "TLC produced this graph" into a regression suite.
- **Inconsistent.** Hand-picked tests depend on who picks them.
- **Slow and expert-bound.** Scarce formal-methods expertise is spent again every release.

## Our solution

**MidGARD (Model-Initiated di-Graph Analysis for Regression Deployment) replaces the manual step.** It is a Rust command-line tool that takes a TLA+ specification, runs TLC, and turns the state graph into an ordered suite of regression tests that covers every state and every transition, exported as JSON or CSV.

| What it does | Which problem it fixes |
|---|---|
| **Shrinks the graph.** Merges states that behave the same, using rules engineers set for differences that don't matter, and can split big graphs into pieces | Too big to read |
| **Generates the tests.** A heuristic-guided walk builds each test where coverage is weakest | No path from graph to tests |
| **Covers in phases.** Every state, then every transition, then loops, then deeper paths | Inconsistent coverage |
| **Runs from one command.** The same seed gives the same suite, and long runs can stop and resume | Slow, expert-bound work |

**Outcome.** All eight modules are built and integrated. On that 1,688-state model, MidGARD generates **1,152 tests that together cover every state and all 8,856 transitions, in about three seconds**. The final build passes **1,114 automated tests** with **92.4% line coverage** of its production code, and rerunning with the same seed produces a byte-identical suite.

*Measured November 23, 2026 on commit `3fa604d`; see `content/captures/README.md`.*

**What it means for Sandisk.** Regression test plans now come from the specification engineers already maintain, not from memory. Every run covers the model the same way regardless of who runs it, and any suite can be reproduced from its seed. **[confirm: one sentence on how Sandisk plans to use MidGARD]**

## Original proposal

The initial concept for this project was provided by our sponsor, in the form of a [Capstone project proposal](assets/docs/Project%20Proposal.pdf). This page describes MidGARD as it was actually designed and built with Sandisk over two semesters.

## High-level requirements

From the [Requirements Document v3](assets/docs/) (September 30, 2026), reviewed with the client:

| ID | Requirement |
|---|---|
| FR-1 | Turn a TLA+ specification into an annotated state graph by running TLC |
| FR-2 | Reduce the graph with engineer-defined domain rules and bisimulation |
| FR-3 | Generate tests guided by heuristics, in coverage phases |
| FR-4 | Let engineers control each run: seed, test count, configuration, stopping |
| FR-5 | Split large graphs into pieces, then reassemble their tests |
| FR-6 | Save checkpoints so long runs can resume |

**Constraints:** written in Rust; TLC with OpenJDK 11 or newer; DOT as the interchange format; JSON or CSV output; a 64-bit Linux reference machine with 8 cores and 32 GB of memory.

*Source: DR3 slide 7, which summarizes Requirements v3. [confirm the wording against the document itself]*

## Development process

MidGARD was built over two semesters with weekly meetings with our Sandisk sponsors throughout.

- **Spring 2026 (CS476C): understanding the problem.** We studied TLA+, TLC and graph algorithms, assessed the technology options, built a tech-demo prototype, and wrote the first requirements with the client.
- **Fall 2026 (CS486C): building it.** We finalized the requirements (v3) and froze the interfaces between modules on September 30, then built the eight modules in parallel, each owned by one team member. Code was written test-first and merged through reviewed pull requests. The first pass of every module was integrated for an alpha demo to the client on October 21, and the second pass landed by the November 13 feature freeze, followed by system and scale testing, documentation and acceptance.

The [Timeline](timeline.html) tab lists every milestone with the document it produced.

## Related tools **[confirm before publishing]**

- **TLC on its own** checks a specification and can export or randomly simulate its behaviors, but it doesn't choose a small, ordered set of tests that together cover the model.
- **Model-based testing tools** such as GraphWalker and Microsoft's Spec Explorer generate tests from a model, but that model is written specifically for testing. MidGARD starts from the TLA+ specification Sandisk's engineers already maintain for verification.
- **Modelator** (Informal Systems) also generates tests from TLA+ models, targeting specific scenarios an engineer describes. MidGARD instead aims at full state and transition coverage, and produces an ordered suite.
