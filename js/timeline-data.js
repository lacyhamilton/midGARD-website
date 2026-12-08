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
   "date": "2026-02-20",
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
   "type": "course",
   "title": "Alpha demo",
   "text": "We showed our faculty mentor the first half of the pipeline running end to end, from a specification to a simplified graph, and walked Sandisk through it at our weekly meeting on October 21."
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
   "text": "Our last design review: what we built and how we tested it. After this point we mostly fixed and polished, rather than adding features."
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
   "type": "course",
   "title": "Acceptance demo and presentation",
   "text": "We demonstrated the finished MidGARD to our faculty mentor, Jeevana Swaroop Kalapala, and gave our final presentation: the whole year's story, from the problem to what Sandisk gets.",
   "doc": "assets/docs/final-presentation.pdf"
  },
  {
   "date": "2026-12-07",
   "type": "client",
   "title": "Product hand-off",
   "text": "We handed the finished MidGARD over to Sandisk, with the user manual and our final report.",
   "doc": "assets/docs/final-report.pdf"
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
 "activity": [
  {
   "week": "2026-04-13",
   "count": 1,
   "modules": [],
   "tools": true
  },
  {
   "week": "2026-04-27",
   "count": 3,
   "modules": [
    3
   ],
   "tools": true
  },
  {
   "week": "2026-09-21",
   "count": 1,
   "modules": [
    3
   ],
   "tools": false
  },
  {
   "week": "2026-10-05",
   "count": 2,
   "modules": [
    1,
    4
   ],
   "tools": false
  },
  {
   "week": "2026-10-12",
   "count": 1,
   "modules": [
    6
   ],
   "tools": false
  },
  {
   "week": "2026-10-19",
   "count": 10,
   "modules": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8
   ],
   "tools": true
  },
  {
   "week": "2026-10-26",
   "count": 5,
   "modules": [
    4,
    5,
    6,
    7
   ],
   "tools": true
  },
  {
   "week": "2026-11-02",
   "count": 4,
   "modules": [
    1,
    5,
    7
   ],
   "tools": true
  },
  {
   "week": "2026-11-09",
   "count": 9,
   "modules": [
    1,
    2,
    5,
    7,
    8
   ],
   "tools": true
  },
  {
   "week": "2026-11-16",
   "count": 2,
   "modules": [
    8
   ],
   "tools": true
  },
  {
   "week": "2026-11-30",
   "count": 5,
   "modules": [
    4,
    5,
    7
   ],
   "tools": true
  },
  {
   "week": "2026-12-07",
   "count": 4,
   "modules": [
    1,
    2,
    3,
    5,
    6,
    8
   ],
   "tools": true
  }
 ]
};
