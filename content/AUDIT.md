# MidGARD website content audit

Status as of November 23, 2026. The source of truth is the Capstone "project website" assignment. The site map is the one agreed for the redesign: **Home, Project, Solution, Demo, Timeline, Team** (see `design-mockups/README.md` on the `design/home-mockups` branch).

Each tab gets a plain-text draft in this folder (`home.md`, `project.md`, and so on). Once the team picks a design, the drafts go into that template. Delete this folder before the site is archived.

Key: ✅ done · ⚠️ exists but outdated or incomplete · ❌ missing

## Deadlines (from the SDD implementation plan Gantt chart)

| Milestone | Week | Approx. date |
|---|---|---|
| **Team website** | 14 | **Friday, Nov 27, 2026.** Majority done by then; small updates after are fine |
| Acceptance demo and presentation | 15 | Nov 30 – Dec 6 |
| Final report and user manual | 16 | Dec 7 onward |
| Final archive version | after Capstone week | TBD |

## 1. Assignment requirements by tab

| Requirement | Tab | Status | Draft from | Needs from the team |
|---|---|---|---|---|
| Project name and graphics | Home | ✅ in all mockups | — | — |
| Team members | Home | ✅ in all mockups | — | — |
| Sponsor name and address | Home | ✅ **Decided: names and titles only.** No address or sponsor emails until Sandisk approves | — | — |
| Link to sponsor's home page | Home | ✅ in mockups (sandisk.com) | — | — |
| Technical advisor (faculty mentor) | Home | ✅ spelling matches every document cover | — | — |
| Team page: roles, team picture, Team Inventory material | Team | ⚠️ **Bios drafted** in `team.md` from the Team Inventory. **Decided:** headshots only (no group photo); contact is NAU email plus LinkedIn | DR3 slides 2 and 9, Team Inventory | Each member reviews their bio |
| Project description: problem, motivation, solution, outcome, value to sponsor, graphics | Project | ⚠️ future tense ("is designing"); no outcome | DR3 slides 3–6, Requirements v3 intro, SDD intro | One sentence on how Sandisk will use MidGARD |
| Link to the original proposal | Project | ❌ broken link on the current site | `assets/docs/Project Proposal.pdf` | — |
| High-level requirements and development process | Project | ⚠️ still describes the spring plan (e.g. "likely petgraph", "n-test mode") | Requirements v3 (FR-1 to FR-6), DR3 slide 7 | — |
| Solution overview, architecture, implementation | Solution | ⚠️ 4-stage description that predates the 8-module design | SDD v2 Final, repo README, DR3 slides 8–10, Oct 21 client agenda | — |
| Screenshot walkthrough of key use cases | Demo | ❌ none | README quick start and workflows; the reduction demo script in the Oct 21 client agenda (real commands and outputs) | Real terminal captures from a final run; screenshots of the browser pipeline visualizer |
| Technologies: why each was chosen and its role, including dev tools | Solution | ⚠️ thin; no Git/GitHub, crates or testing tools | Technology Feasibility, README prerequisites, `Cargo.toml` in the repo | — |
| Schedule: progress, milestones, deliverable links, status reports | Timeline | ❌ only a 3-row table | Gantt charts, Oct 21 client agenda, DR decks | Spring milestone dates; whether to post sponsor status reports |
| Codebase archive (zip) and documentation | Timeline | ⏸ **Decided: no zip for now** (no Sandisk approval yet). Say the code is held by Sandisk; add the zip later if approved | Private repo (the README lists a GPL-3.0 license) | — |
| Document archive with one-line descriptions | Timeline | ⚠️ 5 documents, 1 out of date | See section 2 | Final documents as they're finished |
| Related or competing products | Project | ❌ | Technology Feasibility (alternatives considered), Requirements v3 | — |

## 2. Document archive

| Deliverable | Final version | On site? | Action |
|---|---|---|---|
| Project Proposal (Sandisk) | site copy | ✅ | Keep; fix the link from the Project tab |
| Team Inventory | Feb 2026 | ✅ | Keep |
| Team Standards | Feb 2026 | ✅ | Keep |
| Technology Feasibility | Apr 2, 2026 | ✅ same version as Downloads | Keep |
| Design Review 1 slides (CS476C) | `Design Review Presentation.pdf` (3 MB) | ❌ | Add |
| Requirements Document | **v3, Sep 30, 2026** (Downloads) | ⚠️ site has **v2, Apr 30** | Replace with v3. The v3 client signature line is blank; confirm Sandisk accepted it |
| Software Design Document | v2 Final, Oct 1, 2026 | ❌ | Add (1.6 MB) |
| Design Review 2 slides | `MidGARD — Design Review 2.pdf` (7.7 MB) | ❌ | Add; consider compressing |
| Software Test Plan | v1 Final, Nov 5, 2026 | ❌ | Add (PDF in Downloads: `Copy of MidGARD_Software_Test_Plan.pdf`) |
| Design Review 3 slides | `MidGARD — Design Review 3.pdf` (5.4 MB) | ❌ | Add |
| Overview mini-video | on site | ✅ | Keep (new covers with the correct name are on the design branch) |
| Poster | draft only | ❌ | Add the final version |
| Acceptance demo and presentation | upcoming | ❌ | Add when done |
| Final report and user manual | upcoming | ❌ | Add when done |

**Not for the archive:** `Design Review 2.pdf` and `Design Review 3.pdf` in Downloads are the course's assignment instructions, not team work. Cue cards, weekly sync notes and internal meeting agendas stay private. The assignment says to keep internal material in the repository.

## 3. Facts to verify before publishing

- [x] **Andrew's title:** Software Engineer (confirmed).
- [x] **Skyler's email** `ajs2577@nau.edu`: confirmed correct.
- [x] **Final numbers measured** (Nov 23, commit `3fa604d`): **1,114 tests passing**, 0 failed (DR3 said 1,106); **92.4% line coverage** of `src/`. ⚠️ DR3 said **94.6%**. The difference is probably code added since Nov 13 or a different method. **[confirm which method the team used for DR3]**. Details are in `captures/README.md`.
- [x] **README quick-start output confirmed** against a real run: 72 states and 132 transitions → 2 tests covering everything.
- [ ] ⚠️ **"About 1,700 states and 11,500 transitions"** (DR3, and the text of all three mockups) doesn't match the measured DesignFix Tiny run: **1,688 states and 9,787 transitions**. Use the measured numbers when the pages are built.
- [x] **At-scale result:** DesignFix Tiny gives **1,152 tests covering all 1,688 states and 8,856 transitions in 3.3 s**. A good headline number.
- [ ] **Decomposition (Module 5)** runs in benchmarks and demos but not in the CLI (README, Oct 21 agenda). Is that still true at final?
- [ ] **Name capitalization:** "Model-**I**nitiated" (README, site) or "Model-**i**nitiated" (DR3)? Pick one.
- [ ] **Sandisk spelling:** site text uses "Sandisk". The PDF covers say "SanDisk"; leave the PDFs as they are.
- [ ] **Design Review 1 date** (spring, CS476C): not in any document found. Needed for the Timeline.
- [x] **Engineering FEST:** Friday, Nov 20, 2026 (the Gantt chart called it SICCS FEST).
- [ ] **Why the team built its own `StateGraph`** instead of petgraph, which the spring feasibility study planned. Ask Andrew (Solution, key decisions).
- [x] Mentor's name: "Jeevana Swaroop Kalapala" matches on every document cover.
- [x] Sponsor titles: Chris Ortiz, Senior Technologist; Rex Jackson, VP, Tools & Infrastructure (DR3 and current site agree).

## 4. Needed from the team

- [x] ~~Sandisk approvals~~: decided to post names and titles only, with no address, sponsor emails or code zip for now
- [x] ~~Group photo~~: not needed; headshots only
- [ ] Each member reviews their bio in `team.md` (in progress: Lacy is collecting reviews)
- [x] LinkedIn URLs for all four members are in `team.md`
- [x] Final-run terminal captures: in `captures/`, from a release build of commit `3fa604d`
- [x] Final test count and coverage: 1,114 tests passing, 92.4% line coverage (see the coverage note in section 3)
- [x] ~~Website due date~~: Friday, Nov 27, 2026
- [ ] Final poster, acceptance presentation, final report and user manual as they're finished

## 5. Drafting status

All six tabs are drafted in the plain-language voice in `STYLE.md` (full explanations for a reader new to the subject; every choice explained).

1. ✅ `project.md`: key terms, the problem, what MidGARD does, requirements explained, how we worked, related tools
2. ✅ `solution.md`: the big picture, the eight modules, design decisions (what and why), technologies (a paragraph each, as the assignment requires), testing
3. ✅ `timeline.md`: the year in plain language, milestones with "what it was", every document described, and the **interactive timeline spec** (data in `timeline-data.json`)
4. ✅ `team.md`: bios from the Team Inventory, waiting on each member's review
5. ✅ `demo.md`: four real runs, each with "what you're looking at" and a line-by-line explanation. The visualizer section is Skyler's
6. ✅ `home.md`: header, credits, "In brief", a guide to the tabs, video

**Next:** the team answers the [confirm] items; then, once a design is picked, the drafts go into the chosen template.
