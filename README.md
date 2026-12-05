# The World in One Day — Friday 4 December 2026

[![bounty](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/nrmnsdr95/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/nrmnsdr95/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

## Editorial Summary

A `1024×1024` world-news front page synthesizing **33 verified developments dated Friday 4 December 2026 (UTC)** across all six continents, armed conflict, labour & financial markets, central banking, unrest, courts, governance, science, climate, and space.

### Page Architecture
- **Masthead, 6-Box KPI Strip & Verified UTC Timeline**: Midnight-navy banner naming the day (`Friday 4 December 2026`), six crisp headline metrics (`13`, `−6,000`, `−5.01%`, `62`, `23`, `6.00%`), and a charcoal `TIMELINE UTC` ribbon restricted to verified intraday milestones.
- **Three Hero Leads (1–3)**: Illustrated hero cards ranking **Kyiv's day of mourning & fresh night strikes** (`CONFIRMED`), **US −6,000 Nov payrolls & global AI-tech equity selloff** (`CONFIRMED`), and **US F-16 crash off Oman & drone-boat pilot rescue** (`REPORTED`, strictly attributed pending investigation).
- **Ten Wider Secondary Cards (4–13, 5×2 Grid)**: Papua unrest toll (`62`, `OFFICIAL`), Tunisia shipwreck (`23`, `CONFIRMED`), India RBI 50 bps rate hike (`6.00%`, `OFFICIAL`), Iran Hormuz mine allegations (`CLAIM`), Italy 24-hour general strike (`CONFIRMED`), Sarov nuclear lab blast (`OFFICIAL`), John Bolton sentencing (`CONFIRMED`), Yoon Suk-yeol appeal ruling (`OFFICIAL`), Philippine VP Sara Duterte impeachment testimony (`CONFIRMED`), and Sydney's `41°C+` heatwave (`CONFIRMED`).
- **Cartography (Pins 1–13) & 20-Item Global Dispatch Digest (14–33)**: Uncluttered sage/navy/crimson vector world map plotting pins `1–13`, paired with a high-contrast 2-column dispatch panel spanning the Americas, Africa, Europe, Middle East, Asia, Oceania, and Space (`14–33`), an explicit non-4-Dec `DATE CHECK` bar, and an epistemic badge legend.

## Reproducibility

1. **Asset Generation (`render.mjs`)**: Renders self-contained local HTML/CSS/SVG in `broadsheet.html` with zero external fonts or network calls via headless Chrome at exact `1024×1024` viewport into lossless `entry.png`.
2. **Runtime Entrypoint (`main.ts`)**: Node 22 standard-library-only entrypoint (`node:fs`, `node:path`, `node:url`) that deterministically copies `./entry.png` into `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output/entry.png`) and validates format, `<= 1,048,576` bytes, `<= 1024×1024` dimensions, and trailer chunk integrity.
