# Timeline data

The Timeline page (`timeline.html`) reads `js/timeline-data.js` for its code-merge strips (`js/timeline-scroll.js`) and the detailed build schedule (`js/build-schedule.js`). That file is generated from `timeline-data.json` here. From the site's root folder:

```
python tools/timeline/build_timeline_data.py tools/timeline/timeline-data.json . js/timeline-data.js
```

- **Milestones:** dates come from document covers, the two Gantt charts and the CS486 course schedule. Where only a due week was known, we used that week's Friday.
- **Planned bars:** read off the Software Design Document's implementation plan Gantt chart (September 30, 2026), accurate to about 2 days.
- **Activity:** for each week, how many pull requests were merged and which modules they touched. Individual pull requests aren't listed, because they're in Sandisk's private repository.
- **Milestone cards:** written directly in the page's HTML, so every date and document link works without JavaScript. The script marks a milestone's document as "to be added" if its PDF isn't in `assets/docs/`.
