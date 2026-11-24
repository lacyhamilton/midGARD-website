/* Generated from tools/timeline/timeline-data.json by tools/timeline/build_timeline_data.py. Do not edit by hand. */
window.MIDGARD_TIMELINE = {
 "range": {
  "start": "2026-01-12",
  "end": "2026-12-12"
 },
 "phases": [
  {
   "id": "spring",
   "label": "Spring 2026 · CS476C",
   "start": "2026-01-12",
   "end": "2026-05-08",
   "approx": true,
   "summary": "Understand the problem: TLA+ and TLC, feasibility, a tech-demo prototype, the first requirements."
  },
  {
   "id": "summer",
   "label": "Summer",
   "start": "2026-05-09",
   "end": "2026-08-23",
   "approx": true,
   "summary": "Project paused between semesters."
  },
  {
   "id": "fall",
   "label": "Fall 2026 · CS486C",
   "start": "2026-08-24",
   "end": "2026-12-11",
   "approx": true,
   "summary": "Build it: final requirements and design, eight modules built in parallel, testing, delivery."
  }
 ],
 "milestones": [
  {
   "date": "2026-02-02",
   "approx": true,
   "type": "document",
   "title": "Project proposal",
   "doc": "assets/docs/project-proposal.pdf",
   "text": "Sandisk's original concept for the project."
  },
  {
   "date": "2026-02-06",
   "type": "code",
   "title": "Repository created",
   "text": "The first commit to the project's code history: introductory TLA+ files."
  },
  {
   "date": "2026-02-17",
   "type": "document",
   "title": "Team Inventory",
   "doc": "assets/docs/team-inventory.pdf",
   "text": "Who we are: each member's background and skills."
  },
  {
   "date": "2026-02-27",
   "approx": true,
   "type": "document",
   "title": "Team Standards",
   "doc": "assets/docs/team-standards.pdf",
   "text": "How we agreed to work together."
  },
  {
   "date": "2026-04-02",
   "type": "document",
   "title": "Technology Feasibility",
   "doc": "assets/docs/technology-feasibility.pdf",
   "text": "The technical challenges and the tools we chose for each."
  },
  {
   "date": "2026-04-19",
   "type": "code",
   "title": "Prototype",
   "text": "A small prototype that proved we could read the state-graph files TLC writes (April 19 – May 2)."
  },
  {
   "date": "2026-04-30",
   "type": "document",
   "title": "Requirements v2",
   "text": "Spring requirements baseline, later replaced by v3."
  },
  {
   "date": "2026-05-01",
   "type": "review",
   "title": "Design Review 1",
   "doc": "assets/docs/design-review-1.pdf",
   "text": "Our first formal design review (CS476C): the problem, and our plan to solve it."
  },
  {
   "date": "2026-08-24",
   "type": "course",
   "title": "Fall semester begins",
   "text": "CS486C, week 1."
  },
  {
   "date": "2026-09-18",
   "type": "document",
   "title": "Design document draft",
   "text": "First full draft of the Software Design Document."
  },
  {
   "date": "2026-09-30",
   "type": "document",
   "title": "Requirements v3 · interfaces frozen",
   "doc": "assets/docs/requirements-document-v3.pdf",
   "text": "Final requirements, agreed with Sandisk. The hand-offs between the eight modules were fixed, so all of them could be built at the same time."
  },
  {
   "date": "2026-10-01",
   "type": "document",
   "title": "Software Design Document",
   "doc": "assets/docs/software-design-document.pdf",
   "text": "Version 2, final: the blueprint of MidGARD's eight modules and exactly how they connect."
  },
  {
   "date": "2026-10-16",
   "type": "review",
   "title": "Design Review 2",
   "doc": "assets/docs/design-review-2.pdf",
   "text": "Our mid-semester progress report on the architecture and the first working modules, presented as videos."
  },
  {
   "date": "2026-10-21",
   "type": "client",
   "title": "First demo to Sandisk",
   "text": "The first half of the pipeline ran end to end for our sponsors, from a specification to a simplified graph, with live demos of the simplification and the coverage scoring."
  },
  {
   "date": "2026-11-05",
   "type": "document",
   "title": "Software Test Plan",
   "doc": "assets/docs/software-test-plan.pdf",
   "text": "Version 1, final: how we test MidGARD itself, from single modules up to complete runs."
  },
  {
   "date": "2026-11-13",
   "type": "review",
   "title": "Design Review 3 · poster · feature freeze",
   "doc": "assets/docs/design-review-3.pdf",
   "text": "Our last design review: what we built and how we tested it. After this point, no new features, only fixes and polish."
  },
  {
   "date": "2026-11-13",
   "type": "document",
   "title": "Engineering FEST poster",
   "doc": "assets/docs/engineering-fest-poster.pdf",
   "text": "The poster we presented at Engineering FEST on November 20."
  },
  {
   "date": "2026-11-20",
   "type": "course",
   "title": "Engineering FEST",
   "text": "NAU's engineering showcase, where Capstone teams present their projects."
  },
  {
   "date": "2026-11-27",
   "type": "course",
   "title": "Team website",
   "text": "This site."
  },
  {
   "date": "2026-12-04",
   "type": "client",
   "title": "Acceptance demo and presentation",
   "text": "We demonstrate the finished MidGARD to Sandisk."
  },
  {
   "date": "2026-12-07",
   "type": "document",
   "title": "Final report and user manual",
   "text": "The final report, and the user manual signed off by Sandisk."
  }
 ],
 "kinds": {
  "build": "Build + unit tests",
  "integrate": "Integration",
  "refine": "Refinement / hardening"
 },
 "lanes": [
  {
   "module": 1,
   "name": "CLI & Orchestrator",
   "bars": [
    [
     "build",
     "2026-10-01",
     "2026-10-10"
    ],
    [
     "integrate",
     "2026-10-12",
     "2026-10-17"
    ],
    [
     "refine",
     "2026-10-26",
     "2026-11-06",
     "Extend / resume"
    ],
    [
     "integrate",
     "2026-11-09",
     "2026-11-13"
    ]
   ]
  },
  {
   "module": 2,
   "name": "TLC Adapter",
   "bars": [
    [
     "build",
     "2026-09-30",
     "2026-10-05"
    ],
    [
     "integrate",
     "2026-10-06",
     "2026-10-10"
    ],
    [
     "refine",
     "2026-10-26",
     "2026-11-06",
     "Error handling"
    ]
   ]
  },
  {
   "module": 3,
   "name": "Graph Ingestion & Core Model",
   "bars": [
    [
     "build",
     "2026-09-30",
     "2026-10-07"
    ],
    [
     "integrate",
     "2026-10-09",
     "2026-10-12"
    ],
    [
     "refine",
     "2026-10-26",
     "2026-11-13",
     "Scale / memory"
    ]
   ]
  },
  {
   "module": 4,
   "name": "Reduction",
   "bars": [
    [
     "build",
     "2026-09-30",
     "2026-10-10"
    ],
    [
     "integrate",
     "2026-10-12",
     "2026-10-17"
    ],
    [
     "refine",
     "2026-10-26",
     "2026-11-06",
     "Domain rules"
    ],
    [
     "integrate",
     "2026-11-09",
     "2026-11-13"
    ]
   ]
  },
  {
   "module": 5,
   "name": "Decomposition",
   "bars": [
    [
     "build",
     "2026-10-09",
     "2026-10-18",
     "SCC"
    ],
    [
     "integrate",
     "2026-10-26",
     "2026-10-29"
    ],
    [
     "build",
     "2026-11-02",
     "2026-11-07",
     "Partition"
    ],
    [
     "integrate",
     "2026-11-09",
     "2026-11-13"
    ]
   ]
  },
  {
   "module": 6,
   "name": "Coverage & Heuristics",
   "bars": [
    [
     "build",
     "2026-09-30",
     "2026-10-11"
    ],
    [
     "integrate",
     "2026-10-12",
     "2026-10-17"
    ],
    [
     "refine",
     "2026-10-26",
     "2026-11-13",
     "Heuristic tuning"
    ]
   ]
  },
  {
   "module": 7,
   "name": "Test Generation",
   "bars": [
    [
     "build",
     "2026-10-04",
     "2026-10-11"
    ],
    [
     "integrate",
     "2026-10-12",
     "2026-10-17"
    ],
    [
     "refine",
     "2026-10-26",
     "2026-11-06",
     "Loops"
    ],
    [
     "integrate",
     "2026-11-09",
     "2026-11-13"
    ]
   ]
  },
  {
   "module": 8,
   "name": "Persistence & Export",
   "bars": [
    [
     "build",
     "2026-10-06",
     "2026-10-11",
     "Export"
    ],
    [
     "integrate",
     "2026-10-12",
     "2026-10-17"
    ],
    [
     "refine",
     "2026-10-26",
     "2026-11-06",
     "Checkpoint"
    ],
    [
     "integrate",
     "2026-11-09",
     "2026-11-13"
    ]
   ]
  },
  {
   "module": null,
   "name": "System testing",
   "bars": [
    [
     "build",
     "2026-10-26",
     "2026-11-06",
     "Test plan"
    ],
    [
     "refine",
     "2026-11-09",
     "2026-11-21",
     "System & scale tests"
    ]
   ]
  },
  {
   "module": null,
   "name": "Docs, manual & acceptance",
   "bars": [
    [
     "build",
     "2026-11-16",
     "2026-12-05"
    ]
   ]
  },
  {
   "module": null,
   "name": "Tools & docs",
   "bars": [],
   "tools": true
  }
 ],
 "merges": [
  {
   "date": "2026-04-19",
   "pr": 2,
   "module": null,
   "title": "Initializing prototype branch"
  },
  {
   "date": "2026-05-01",
   "pr": 3,
   "module": 3,
   "title": "Updated parser to support strict digraphs and DOT files containing subgraphs"
  },
  {
   "date": "2026-05-01",
   "pr": 4,
   "module": 3,
   "title": "Parses and stores TLC-provided starting nodes, fixed CLI short name conflict"
  },
  {
   "date": "2026-05-02",
   "pr": 5,
   "module": null,
   "title": "Merge updated prototype into master prototype branch"
  },
  {
   "date": "2026-09-23",
   "pr": 6,
   "module": 3,
   "title": "Added in-progress work defining data types related to Graphs and Fields"
  },
  {
   "date": "2026-10-06",
   "pr": 7,
   "module": 1,
   "title": "Added basic CLI for Module 1 (CLI & Orchestrator)"
  },
  {
   "date": "2026-10-07",
   "pr": 8,
   "module": 4,
   "title": "Start reduction engine with strong bisimulation core"
  },
  {
   "date": "2026-10-14",
   "pr": 9,
   "module": 6,
   "title": "Add graph index and heuristics field (Module 6 core)"
  },
  {
   "date": "2026-10-20",
   "pr": 10,
   "module": 4,
   "title": "Add branching bisimulation to reduction engine"
  },
  {
   "date": "2026-10-20",
   "pr": 11,
   "module": 2,
   "title": "Add the TLC adapter (Module 2) and run it from the CLI"
  },
  {
   "date": "2026-10-21",
   "pr": 12,
   "module": 1,
   "title": "Run graph ingestion and reduction after the TLC stage, with --modulo"
  },
  {
   "date": "2026-10-21",
   "pr": 13,
   "module": 3,
   "title": "Fix TLC DOT parsing for record arrows in state labels"
  },
  {
   "date": "2026-10-21",
   "pr": 14,
   "module": 5,
   "title": "Add SCC decomposition, HeuristicState and composite partitioned graphs (Modules 5–6)"
  },
  {
   "date": "2026-10-21",
   "pr": 16,
   "module": null,
   "title": "Add an interactive demo of the heuristics and test generation"
  },
  {
   "date": "2026-10-22",
   "pr": 17,
   "module": 8,
   "title": "Write a run summary to midgard-out after reduction (Module 8)"
  },
  {
   "date": "2026-10-23",
   "pr": 18,
   "module": 7,
   "title": "Implement alpha test generation pipeline"
  },
  {
   "date": "2026-10-23",
   "pr": 19,
   "module": 6,
   "title": "Add reversible visibility filtering for coverage phases"
  },
  {
   "date": "2026-10-23",
   "pr": 20,
   "module": 1,
   "title": "Run the generate pipeline end to end: tests, export and coverage summary"
  },
  {
   "date": "2026-10-28",
   "pr": 21,
   "module": null,
   "title": "Add Generate Module"
  },
  {
   "date": "2026-10-28",
   "pr": 22,
   "module": 5,
   "title": "Add a viz module, decomposition assembly and seam-aware heuristics"
  },
  {
   "date": "2026-10-29",
   "pr": 23,
   "module": 4,
   "title": "Refactor reduction to use shared StateGraph directly"
  },
  {
   "date": "2026-10-30",
   "pr": 24,
   "module": 7,
   "title": "Improve coverage-driven generation stopping"
  },
  {
   "date": "2026-11-01",
   "pr": 25,
   "module": 6,
   "title": "Add loop and general coverage phases, tie-breaking, assembly merging and midgard-bench"
  },
  {
   "date": "2026-11-03",
   "pr": 26,
   "module": 5,
   "title": "Louvain secondary partitioning, generator playground, and a decomposition/generate/viz/heuristics cleanup pass"
  },
  {
   "date": "2026-11-04",
   "pr": 27,
   "module": 1,
   "title": "Add CSV export, a config file and coverage targets to the CLI"
  },
  {
   "date": "2026-11-06",
   "pr": 28,
   "module": 7,
   "title": "Implement test suite extension"
  },
  {
   "date": "2026-11-08",
   "pr": 30,
   "module": null,
   "title": "Add a navigable multi-phase viz pipeline demo, with decomposition, reduction, and solve/assemble views"
  },
  {
   "date": "2026-11-11",
   "pr": 31,
   "module": null,
   "title": "Add generator realism features, coverage walk improvements, and decomposition/centrality performance work"
  },
  {
   "date": "2026-11-11",
   "pr": 32,
   "module": 1,
   "title": "Check the --extend suite before TLC, and tidy docs and cargo quick"
  },
  {
   "date": "2026-11-11",
   "pr": 33,
   "module": 2,
   "title": "Log TLC's output, sum up failures, check Java and show progress (Module 2)"
  },
  {
   "date": "2026-11-11",
   "pr": 34,
   "module": 1,
   "title": "Add --clean, branching bisimulation flags and a --max-tests warning (Module 1)"
  },
  {
   "date": "2026-11-12",
   "pr": 35,
   "module": 8,
   "title": "Checkpoint every run, resume with --resume, and stop safely on Ctrl-C"
  },
  {
   "date": "2026-11-15",
   "pr": 36,
   "module": 7,
   "title": "Integrate reduced test deabstraction"
  },
  {
   "date": "2026-11-15",
   "pr": 37,
   "module": 5,
   "title": "Cut decomposed-pipeline memory and merge time; add rounds merge, work counters and bench progress"
  },
  {
   "date": "2026-11-15",
   "pr": 38,
   "module": 8,
   "title": "Keep an extended suite's tests through --resume, and print the extend summary again (Modules 1 and 8)"
  },
  {
   "date": "2026-11-15",
   "pr": 41,
   "module": 1,
   "title": "Make Ctrl-C during TLC stop the run instead of reporting a TLC failure"
  },
  {
   "date": "2026-11-18",
   "pr": 42,
   "module": 8,
   "title": "Add CSV suite import for extension"
  },
  {
   "date": "2026-11-20",
   "pr": 43,
   "module": null,
   "title": "Polish the README: banner, badges, clearer sections and a usage reference"
  }
 ]
};
