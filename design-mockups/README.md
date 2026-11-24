# MidGARD home page mockups

Four options for the redesigned home page. The team picks one, and the rest of the site is then built in that style.

| Option | Open in a browser | Screenshot | Look |
|---|---|---|---|
| **A** Technical paper | [mockup-a-paper.html](../mockup-a-paper.html) | [A-technical-paper.png](A-technical-paper.png) | Off-white, serif type, NAU blue; schematic state graph |
| **B** MidGARD (README) | [mockup-b-midgard.html](../mockup-b-midgard.html) | [B-midgard-readme.png](B-midgard-readme.png) | Near-black and gold, Odin valknut, constellation graph |
| **C** Design Review | [mockup-c-sandisk.html](../mockup-c-sandisk.html) | [C-sandisk-design-review.png](C-sandisk-design-review.png) | Red, black and white from the DR3 slides; Odin logo |
| **C2** Design Review + graph | [mockup-c2-sandisk-graph.html](../mockup-c2-sandisk-graph.html) | [C2-sandisk-with-graph.png](C2-sandisk-with-graph.png) | Same as C, with an animated demo of a real MidGARD run in the header (72 states → 12 → 2 tests) |

All four have the same content, so the choice is about style only.

## Inner pages built so far

- **Timeline (C2 style):** [mockup-c2-timeline.html](../mockup-c2-timeline.html) ([C2-timeline.png](C2-timeline.png)), reachable from C2's "Timeline" tab. It has a sticky progress bar that follows your scroll, 11 milestone cards along a line that fills in as you scroll (each card carries its document links), the detailed plan-vs-actual build schedule behind a "See the detailed build schedule" button, and a code card. Scripts: `js/timeline-scroll.js`, `js/build-schedule.js`; data source in `timeline-source/`.

## Site map (same for every option)

Each fact lives on one page. Home summarizes and links out.

| Tab | Holds |
|---|---|
| Home | Name and graphic, short summary with key numbers, overview video, team names and roles, sponsor, faculty mentor |
| Project | Problem and motivation, outcome, link to the original proposal, high-level requirements, development process |
| Solution | Architecture (8 modules), implementation, technologies and why each was chosen, design decisions |
| Demo | Walkthrough of key use cases (placeholder for now: `demo.html` is not built yet) |
| Timeline | Schedule and milestones with each deliverable linked, document archive, code zip if Sandisk approves |
| Team | Photos and group photo, roles, modules each person built, short bios |

## Notes

- Self-contained, as the assignment requires: no CDNs or web font services. Style C's fonts (Space Grotesk, IBM Plex Sans) are in `assets/fonts/` with their SIL Open Font License files.
- Each option has its own video cover in `assets/img/video/poster-*.png` with the correct project name. The old cover spelled it out wrong.
- The numbers (1,106 tests, 94.6% line coverage) are from Design Review 3, Fall 2026. Confirm them before the final turn-in.
- The sponsor mailing address is left out until Sandisk approves posting it.

## After the team picks one

1. Rename the chosen mockup to `index.html` and build the other tabs in its style.
2. Before archiving, delete the other mockups, their stylesheets and video covers, and this folder.
