# How the site is written

**Reader:** a curious, smart person who has never heard of TLA+: an employer skimming portfolios, a future Capstone student, a faculty member outside formal methods, a Sandisk manager in another group. They should finish each page understanding *what* we built, *why* each choice was made, and *how* we know it works.

**Not:** a fellow formal-methods engineer. They can open the PDFs for the deep detail.

## Rules

1. **Explain every technical term the first time it appears**, in plain words, in the same sentence or the next one. Example: "TLC, a *model checker*: a program that tries every possible situation a design allows and checks that nothing goes wrong."
2. **Every choice gets its reason.** Not "We used Rust", but "We used Rust because… and here's the role it plays."
3. **Full explanations, not fragments.** Short paragraphs of whole sentences. Tables are fine for reference (dates, a list of documents) but never replace an explanation.
4. **Use everyday comparisons when they help** (a map of every street, a route that drives down each one), then give the real term once.
5. **Concrete numbers from real runs**, not adjectives. "1,152 tests cover all 1,688 states in 3.3 seconds", not "fast and thorough".
6. **Not geeky.** Command names, flags and file names appear only where a reader can see them in use (mostly the Demo tab), and each one is explained when it does.
7. **"We" for the team, present tense for what MidGARD does**, past tense for what happened during the project.
8. **Sandisk** (lowercase *d*), **MidGARD** (capital G-A-R-D), **TLA+**, **TLC**.

## Words to explain wherever they first appear on a page

| Term | Plain explanation |
|---|---|
| Firmware | The software built into a device, like a storage drive, that controls how it works |
| Protocol (NVMe, PCIe) | The agreed rules a drive and a computer use to talk to each other |
| TLA+ / specification | A precise written description of how a system is allowed to behave; a blueprint of behavior, not code that runs |
| Model checker / TLC | A program that explores every situation a specification allows and checks that nothing goes wrong |
| State | One snapshot of the system at a moment in time |
| Transition | One step from one snapshot to the next |
| State graph | A map of every snapshot (dots) and every step between them (arrows) |
| Regression test | A test that's re-run after every change to make sure nothing that used to work has broken |
| Test suite / coverage | A set of tests / how much of the map those tests visit |
| Reduction | Merging snapshots that behave exactly the same, so the map gets smaller without losing anything that matters |
| Seed | A starting number that makes MidGARD's "random" choices repeatable |
