# Design notes for the build

**Direction:** build in style **C or C2** (red, black and white from the Design Review slides) unless the team picks otherwise. Take the *feel* from [translucenttb.dev](https://translucenttb.dev/), but none of its content or code.

## What gives translucenttb.dev its feel (inspected November 23, 2026)

| Technique | What it does there | How we'd use it |
|---|---|---|
| One easing curve everywhere | `cubic-bezier(.2, .7, .2, 1)`: fast start, soft landing | Use the same curve for every transition so motion feels consistent |
| Short, quiet hovers | Buttons and cards change in 150–200 ms; cards lift 2px; the "→" on a card slides 3px; buttons press down 1px when clicked | Same on our cards, buttons and "Full project description →" links |
| Fade-up on scroll | Sections fade in and rise 14px over 0.6 s as they enter the screen. Content is fully visible if JavaScript is off | Same, applied once per section, not to every paragraph |
| Charts that draw themselves | Bars grow and timeline dots pop in when scrolled into view | The state graph's route draws itself node by node; Timeline dots pop in |
| Flowing dashed lines | Diagram connectors animate a slow dash | A subtle "flow" along the pipeline arrows (TLA+ spec → TLC → MidGARD → test suite) |
| Translucent header | Blurred, see-through bars (`backdrop-filter: blur(18–28px)`) | A sticky header that blurs the dark hero behind it as you scroll |
| Real screenshots with captions | A gallery of actual captures, each with a one-line caption | The Demo tab: real terminal captures from our final run, each captioned |
| Small, honest interactivity | A "live preview" where you change settings and see the result | Optional Demo extra: pick a `--modulo` rule and see the real before/after numbers (pre-computed, no server) |
| Respects reduced motion | Every animation is wrapped in `prefers-reduced-motion: no-preference` | Same; required for accessibility |

## Guardrails (from the assignment)

- No flashing and no looping attention-grabbers. Motion only on entry, hover and press.
- Everything self-contained: a few lines of plain JavaScript in a local file, no libraries or CDNs.
- The site must work fully with JavaScript off. Motion is an enhancement, never a requirement.

## Demos (recommended plan)

| Where | What | Data | When |
|---|---|---|---|
| **Home: hero mini-demo** (like translucenttb.dev's live preview) | "MidGARD in miniature", drawn in the hero's state graph: a 72-state graph collapses to 12 with `--modulo h=2`, then 2 tests trace their routes while a counter fills to "12 of 12 states · 22 of 22 transitions". Plays once, has a Replay button, and shows the end state for reduced-motion visitors | Real: MinuteClock runs in `captures/` | **With the page build, before Friday** |
| **Demo tab: terminal walkthroughs** | Four captioned runs (generate, reduce, at scale, repeat and extend) | Real: `captures/` | **Before Friday** (drafted) |
| **Demo tab: visualizer** | Screenshots and/or the recorded replay | **Owned by Skyler** | Skyler decides |
