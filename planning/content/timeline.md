# Timeline

> Draft 2, Nov 23. Rewritten for a reader new to the subject (see `STYLE.md`). The data lives in `timeline-data.json` (milestones, the fall plan from the Gantt chart, and all 38 merged pull requests). This page and the interactive timeline both read from it, so dates stay consistent.
> Sources: SDD implementation plan and fall schedule Gantt charts (Sep 30), document cover dates, the repository's merge history, the Oct 21 client agenda. Dates marked ~ are read off a chart or still need confirming.

This page traces MidGARD from Sandisk's first proposal to the finished tool: what happened when, what we planned compared with what actually happened, and every document we produced along the way.

## Where the project stands

All eight parts of MidGARD are built, connected and working together. The final code passes 1,114 automated tests, and one command takes a TLA+ specification all the way to a complete, ordered test suite. What's left is delivery: an acceptance demo and presentation for Sandisk in early December, and the final report and user manual a week later. **[update after acceptance]**

## How the year unfolded

**Spring 2026 (CS476C): understanding the problem.** Our Sandisk sponsors proposed the project at the start of the year, and the four of us formed Team Odin in February. The project's code repository began on February 6 with introductory TLA+ files, as we learned the language and its model checker. We wrote down how we'd work together, presented our understanding of the problem and our plan at Design Review 1 (a formal progress presentation to faculty and the sponsor), and on April 2 finished a Technology Feasibility study comparing the tools we could use. In late April we built a small prototype to prove the first link in the chain: reading the state-graph files TLC writes. The semester ended with the first agreed list of requirements (version 2, April 30).

**Summer: paused** between semesters.

**Fall 2026 (CS486C): building it.** On September 30 we finalized the requirements with Sandisk (version 3) and froze the *interfaces*, the exact way each of the eight modules hands its work to the next. Agreeing on those hand-offs first meant all four of us could build our modules at the same time, without waiting on each other. The design document was finished the next day.

The plan called for a first version of every module by week 9 of the semester. In practice the core came together October 20–23: on October 21 we showed Sandisk the first half of the pipeline running end to end, from a specification to a simplified graph, and test generation joined it two days later. A second round of work added loops, checkpoints, extending existing suites and CSV export, mostly before the November 13 *feature freeze* (the point after which we only fixed and polished, rather than adding features). Design Review 3 followed, then Engineering FEST on November 20, NAU's showcase where Capstone teams present their projects.

## Milestones

| Date | Milestone | What it was | Deliverable |
|---|---|---|---|
| ~Feb 2, 2026 | Project proposal | Sandisk's original description of the problem and the tool they hoped for | [Project Proposal](assets/docs/Project%20Proposal.pdf) |
| Feb 6 | Repository created | The start of the project's code history | — |
| Feb 17 | Team formed | Who we are and what each of us brings | [Team Inventory](assets/docs/Team%20Inventory.pdf) |
| ~Feb 27 | Team standards | How we agreed to communicate, meet and make decisions | [Team Standards](assets/docs/Team%20Standards.pdf) |
| ~Mar 2026 | Design Review 1 **[confirm date]** | Our first formal presentation of the problem and plan | DR1 slides **(add)** |
| Apr 2 | Technology feasibility | The technical challenges ahead, and the tools we chose for each | [Technology Feasibility](assets/docs/Technology%20Feasibility.pdf) |
| Apr 19 – May 2 | Prototype | Proved we could read TLC's state graphs | — |
| Apr 30 | Requirements v2 | The first agreed list of what MidGARD must do | (replaced by v3) |
| Aug 24 | Fall semester begins | — | — |
| Sep 30 | Requirements v3; interfaces frozen | Final requirements, and the hand-offs between modules fixed so all eight could be built at once | Requirements Document v3 **(add)** |
| Oct 1 | Design complete | The full blueprint of the eight modules | Software Design Document v2 **(add)** |
| ~Oct 14 | Design Review 2 | Mid-semester progress on the architecture and code, presented as videos | DR2 slides **(add)** |
| Oct 21 | First demo to Sandisk | The first half of the pipeline running end to end | — |
| Nov 5 | Test plan | How we test MidGARD itself | Software Test Plan v1 **(add)** |
| ~Nov 13 | Design Review 3; feature freeze | What we built and how well it works; no new features after this | DR3 slides, poster **(add)** |
| Nov 20 | Engineering FEST | NAU's Capstone showcase | — |
| Nov 27 | Team website | This site | — |
| ~Dec 4 | Acceptance demo and presentation | Showing Sandisk the finished tool | **(to come)** |
| ~Dec 8 | Final report and user manual | The complete write-up, and the guide for engineers using MidGARD | **(to come)** |

## Documents

Every major document from the project, newest first, with what each one is.

- **Final report and user manual** *(to come, December 2026).* The complete account of the project, and the guide Sandisk's engineers will use to run MidGARD.
- **Acceptance demo and presentation** *(to come, December 2026).* Our final demonstration of MidGARD to Sandisk.
- **Design Review 3 slides** *(November 2026).* Our last formal design review: what we built, how we tested it, the numbers, and the decisions we made while building.
- **Poster** *(November 2026).* The one-page summary of MidGARD we presented at Engineering FEST.
- **Software Test Plan** *(version 1, final; November 5, 2026).* How we test MidGARD itself: unit tests for each module, integration tests across the whole pipeline, and usability testing with engineers in mind.
- **Design Review 2 slides** *(October 2026).* Our mid-fall progress report on the architecture and the first working modules.
- **Software Design Document** *(version 2, final; October 1, 2026).* The blueprint of MidGARD: its eight modules, what each one does, and exactly how they connect.
- **Requirements Document** *(version 3; September 30, 2026).* Everything MidGARD must do, agreed with Sandisk. It's the checklist the finished product is measured against.
- **Technology Feasibility** *(April 2, 2026).* The technical challenges we expected, the alternatives we compared for each, and the tools we chose.
- **Design Review 1 slides** *(spring 2026).* Our first formal design review: Sandisk's process, the problem, and our plan.
- **Team Standards** *(February 2026).* The rules we agreed on for communication, meetings, coding and decisions.
- **Team Inventory** *(February 17, 2026).* An introduction to each team member's background and skills.
- **Project Proposal** *(from Sandisk).* The sponsor's original concept for the project.
- **Overview video.** A short introduction to MidGARD, also on the home page.

*For the build: give the PDFs file names without spaces, and link each item above.*

## Code

The MidGARD source code belongs to Sandisk and is kept in Sandisk's private repository. A zip of the final code will be added here if Sandisk approves publishing it.

---

## Interactive timeline (spec for the build)

The assignment says visitors should be able to "clearly trace the progress of your project... including major milestones and links to the deliverables". The interactive timeline does that, and shows **plan versus reality**.

**Layout (desktop)**
- One horizontal axis, January–December 2026. The summer gap is compressed to a narrow labeled band so the two semesters get the space.
- **Milestones row:** a diamond per milestone, colored by type (document, review, client, course, code). Hollow diamonds for dates still to come.
- **Fall detail, the module lanes:** one row per module (1–8), plus System testing and Docs. Each row shows the **planned** bars from the Gantt chart as outlines (build, integration, refinement) and the **actual** merged pull requests as dots on the same row. Plan and reality sit side by side.
- A "you are here" line at the current date. After the final delivery, it becomes "Project complete".

**Interaction**
- Hover, focus or tap a diamond or dot → a small card: date, title, one line of context, and a link to the PDF for documents.
- Filter chips: **All · Documents & reviews · Code · Plan vs. actual**. "Plan vs. actual" fades everything except the module lanes.
- Clicking a module name (e.g. "4 Reduction") highlights its planned bars and its merges together.
- Keyboard: every marker is a button, and the arrow keys move between them. The card is announced to screen readers.

**Motion (from the design notes)**
- Bars grow in and dots pop in once as the timeline scrolls into view, using the site's easing curve. Visitors who prefer reduced motion get it static.

**Phone**
- The same data as a vertical list grouped by month, with module merges collapsed under each month ("9 merges this week").

**Without JavaScript**
- The milestones table above is the page's default content; the interactive chart is drawn over it when JavaScript runs.

**Self-contained:** one small script and the JSON data, no chart library or CDN.
