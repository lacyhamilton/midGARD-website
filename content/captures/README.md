# Real MidGARD runs (captured November 23, 2026)

Captured for the Demo and Project tabs from a release build of the MidGARD repository.

- **Commit:** `3fa604d` (Nov 20, 2026, "Merge pull request #43 … readme-banner")
- **Toolchain:** Rust/Cargo 1.94.1, OpenJDK 17.0.20.1, TLC 2026.10.06 (`tla2tools.jar`), Ubuntu 24.04 under WSL
- **Tests:** `cargo test --release` → **1,114 passed, 0 failed, 18 ignored** (`test-results.txt`)
- **Coverage:** `cargo llvm-cov --release` → **92.4%** of lines in `src/` (20,961 lines, 1,597 missed); 92.2% including tests, benchmarks and examples. The 8 `heuristics_demo` tests can't find their demo program under the coverage tool's separate build folder, so coverage ran with `--ignore-run-fail`. They pass in the normal test run.
- **Reproducibility:** two runs with `--seed 42` produced byte-identical `MinuteClock.tests.json` files.

| File | Command |
|---|---|
| `run-quickstart.txt` | `midgard specs/MinuteClock.tla --seed 42` |
| `run-modulo-h2.txt` | `midgard specs/MinuteClock.tla --modulo h=2 --seed 42` |
| `run-modulo-h5.txt` | `midgard specs/MinuteClock.tla --modulo h=5 --seed 42` |
| `run-extend.txt` | `midgard specs/MinuteClock.tla --extend old.tests.json --tests 2` |
| `run-midgard-spec.txt` | `midgard specs/MidGARD.tla --seed 42` |
| `run-designfix.txt` | `midgard docs/design2tla/DesignFix.tla --cfg docs/design2tla/DesignFixTiny.cfg --seed 42` (3.6 s wall clock, about 170 MB peak memory) |
| `help.txt` | `midgard --help` |
| `MinuteClock.stats.json`, `MinuteClock.tests.json` | Output files from the quick-start run |

TLC's states-per-minute rates vary from machine to machine.
