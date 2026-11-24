# Home

> Draft 1, Nov 23. Written last, so it summarizes the finished tabs (see `STYLE.md` for the voice). Home orients a first-time visitor and links out; every detail lives on its own tab.
> Layout follows the chosen mockup (leaning C2: dark header with the animated demo, credits card, "In brief", video).

## Header

**Label:** Northern Arizona University · Computer Science Capstone · 2026

# MidGARD

**Turning formal models into regression tests**

*Model-Initiated di-Graph Analysis for Regression Deployment*

A tool, built for Sandisk, that reads a precise description of how storage firmware should behave and automatically writes the tests that check it.

**Buttons:** Read about the project (→ Project) · Watch the overview video (→ video below)

**Caption under the animated demo:** Watch MidGARD at work on a small example: a clock with 72 possible states. Told that only even versus odd hours matter, it shrinks the map to 12 states, then plans 2 tests that together visit every one. Every number shown comes from a real run.

## Credits card

- **Team Odin:** Lacy Hamilton, Team Lead · Andrew Gajewski, Software Engineer · Skyler Guard, System Architect · Myles Hill, Release Manager. *Meet the team →*
- **Sponsor:** Sandisk, Tools & Infrastructure. Chris Ortiz, Senior Technologist · Rex Jackson, Vice President. *sandisk.com ↗*
- **Faculty mentor:** Jeevana Swaroop Kalapala, Northern Arizona University

## In brief

**Heading:** MidGARD replaces a slow, manual step

Sandisk's engineers describe how their storage firmware should behave using TLA+, a language precise enough for a computer to check. A tool called TLC then explores every situation that description allows and maps them all out: every possible state of the system, and every step between them. The map is complete, but it's far too large for anyone to read. Even a small model has thousands of steps. Choosing *regression tests* from it (tests that are re-run after every change to catch anything that breaks) was still done by hand.

MidGARD automates that step. It simplifies the map, plans a set of tests that together visit every state and every step, and saves them in order, ready for Sandisk's test tools. Run it again with the same settings, and you get exactly the same tests.

**Three numbers from the finished tool:**
- **1,152 tests in 3.3 seconds** cover all 1,688 states of a larger design model.
- **1,114 automated tests** check MidGARD itself.
- **92.4%** of MidGARD's code is exercised by those tests. **[confirm vs. DR3's 94.6%]**

*Read the full project description →*

## Explore the site

- **Project:** the problem Sandisk faced, what MidGARD does about it, and the requirements we agreed on. Start here if you're new to the subject; it begins with a short list of key terms.
- **Solution:** how MidGARD works inside, why we made each design decision, and the technologies we chose.
- **Demo:** real runs of MidGARD, step by step, with every line explained.
- **Timeline:** the whole year, from Sandisk's proposal to delivery, with every document we produced.
- **Team:** who we are and which parts of MidGARD each of us built.

## Overview video

**Heading:** The project in a few minutes

A short video introducing the problem, our approach and what MidGARD produces. *(Uses the new cover with the correct project name.)*
