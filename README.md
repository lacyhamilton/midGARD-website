# MidGARD project website

The archival website for **MidGARD** (Model-Initiated di-Graph Analysis for Regression Deployment), Team Odin's Northern Arizona University Computer Science Capstone project, 2026, sponsored by Sandisk.

MidGARD is a command-line tool that reads a TLA+ specification, has the TLC model checker map every state it allows, simplifies that map, and writes an ordered regression test suite that covers every state and transition. This site explains the project to a reader who has never heard of it.

## Viewing the site

Open `index.html` in any web browser. There is no build step, server or internet connection needed: every page, font, image, script and document is in this folder, and every link is relative.

| Page | File | What it covers |
|---|---|---|
| Home | `index.html` | Summary, animated demo of a real run, team, sponsor, mentor, overview video |
| Project | `project.html` | Key terms, the problem, what MidGARD does, requirements, how we worked |
| Solution | `solution.html` | Architecture, the eight modules, design decisions, technologies, testing |
| Demo | `demo.html` | Four real runs, with every line of output explained |
| Timeline | `timeline.html` | The year's milestones with every document, and the detailed build schedule |
| Team | `team.html` | Headshots, roles, what each member built, bios and contact links |
| Documents | `documents.html` | Every delivered document, with a sentence on what each one is for |

## Folder layout

```
index.html … documents.html   the seven pages
css/site.css                  the one stylesheet
js/                           hero demo (Home) and timeline scripts (Timeline)
assets/docs/                  every project document, as PDFs
assets/fonts/                 Space Grotesk and IBM Plex Sans, with their licenses
assets/img/                   team logo, headshots, video cover
assets/video/                 the overview video
tools/                        scripts that generate data used by the pages
```

`tools/` isn't linked from the site. It's kept so the Timeline and the Home page demo can be updated later, and it doesn't need to be uploaded.

## Rules the site follows

These come from the Capstone archive requirements, since the site is kept on the university's server indefinitely:

- **Self-contained:** no frameworks, CDNs or font services. Nothing loads from another website, so nothing breaks if another website changes.
- **Relative links only,** so the folder works wherever it's copied.
- **Works without JavaScript.** Scripts only add motion and interactivity. Every date, number and link is in the HTML.
- **Respects reduced motion.** Visitors whose system asks for less motion get still pictures.
- **File names** are lowercase with hyphens, with no spaces.
- **Spelling:** Sandisk (the PDFs keep their original "SanDisk" covers), MidGARD, TLA+, TLC, Engineering FEST.

## Updating

- **Timeline data:** the merge strips and build schedule read `js/timeline-data.js`, which is generated. Edit `tools/timeline/timeline-data.json`, then run
  `python tools/timeline/build_timeline_data.py tools/timeline/timeline-data.json . js/timeline-data.js`
- **Home page demo:** see `tools/hero-demo/README.md`.
- **Adding a document:** put the PDF in `assets/docs/` with a lowercase, hyphenated name, then link it from its milestone card in `timeline.html` and add a row for it in `documents.html`.

## Credits

Built by Team Odin: Lacy Hamilton, Andrew Gajewski, Skyler Guard and Myles Hill. Faculty mentor: Jeevana Swaroop Kalapala. Fonts are used under the SIL Open Font License (see `assets/fonts/`).
