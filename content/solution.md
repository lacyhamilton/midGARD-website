# Solution

## Overview
A Rust command-line tool: one controller (the CLI) running a pipeline of eight modules.

## Architecture
The eight-module pipeline and the coverage feedback loop (Module 6 ↔ Module 7). Needs a diagram.
- Sources: SDD v2 Final; DR3 slide 8; README "How it works"

## Modules
One short paragraph per module: what it does and what it builds on. Owners are listed on the Team tab, not here.
- Sources: SDD v2 Final; DR3 slide 9; Oct 21 client agenda

## Key design decisions
Settings from flags or a TOML file; exit code = module number + 1; --modulo rules; Louvain over Girvan–Newman (20 ms vs 9 s); checkpoint and resume; run to full coverage.
- Sources: DR3 slide 10

## Technologies
For each: why it was chosen and the role it plays. Rust and Cargo, the crates in use, TLA+ and TLC, OpenJDK, Graphviz DOT, Git and GitHub, VS Code and its extensions, testing and coverage tools.
- Sources: Technology Feasibility; README prerequisites; `Cargo.toml` in the repo

## Testing and quality
Test-first development, test counts, line coverage, reproducibility. Link the Software Test Plan.
- Sources: DR3 slide 9; Software Test Plan v1 Final
- Needed: final test count and coverage
