"""Turn tools/timeline/timeline-data.json into js/timeline-data.js for the site.

A .js file (not fetched JSON) so the page also works when opened straight from disk.
Document links are kept only for PDFs that exist in the site today; the rest show as
"to be added" until the files are copied in.
"""
import json, os, sys

src, site, out = sys.argv[1:4]
d = json.load(open(src, encoding="utf-8"))

for m in d["milestones"]:
    doc = m.get("doc")
    if doc and not os.path.exists(os.path.join(site, doc)):
        m["doc_pending"] = True
        del m["doc"]

lanes = d["plan"]["lanes"]
lanes.append({"module": None, "name": "Tools & docs", "bars": [], "tools": True})

data = {
    "range": d["range"],
    "phases": d["phases"],
    "milestones": d["milestones"],
    "kinds": d["plan"]["kinds"],
    "lanes": lanes,
    "merges": [{"date": a, "pr": b, "module": c, "title": t} for a, b, c, t in d["merges"]],
}
js = ("/* Generated from tools/timeline/timeline-data.json by tools/timeline/build_timeline_data.py. Do not edit by hand. */\n"
      "window.MIDGARD_TIMELINE = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")
open(out, "w", encoding="utf-8", newline="\n").write(js)
pending = [m["title"] for m in data["milestones"] if m.get("doc_pending")]
print(f"{len(data['milestones'])} milestones, {len(lanes)} lanes, {len(data['merges'])} merges; "
      f"docs to add: {pending}")
