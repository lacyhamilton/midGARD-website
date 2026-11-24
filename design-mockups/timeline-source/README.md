# Interactive timeline source

The Timeline tab (`mockup-c2-timeline.html`) reads `js/timeline-data.js` for its code-merge strips (`js/timeline-scroll.js`) and the detailed build schedule (`js/build-schedule.js`). That file is, which is generated from `timeline-data.json` here:

```
python build_timeline_data.py timeline-data.json <site folder> <site folder>/js/timeline-data.js
```

- **Milestones:** dates come from document covers and the two Gantt charts; Engineering FEST was confirmed for Nov 20, 2026.
- **Planned bars:** read off the SDD implementation plan Gantt chart (Sep 30, 2026), accurate to about 2 days.
- **Merges:** all 38 merged pull requests in the MidGARD repository, with their merge dates (UTC) and titles.
- **Milestone cards:** written directly in the page's HTML, so every date and document link works without JavaScript. When a missing PDF (DR1–3, Requirements v3, SDD, Test Plan, poster) is added to `assets/docs/`, turn its dashed "to be added" chip into a link.

This copy has plain-language milestone wording, including "First demo to Sandisk" instead of "Alpha demo". It is newer than `content/timeline-data.json` on the `content/audit` branch, so use this one when the branches are merged.
