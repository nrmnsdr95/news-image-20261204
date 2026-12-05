# The World in One Day — Friday 4 December 2026

[![bounty](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/nrmnsdr95/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/nrmnsdr95/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

## Editorial Summary

A `1024×1024` world-news front page synthesizing **33 verified developments dated Friday 4 December 2026 (UTC)** across all six continents, armed conflict, labour & financial markets, migration, central banking, unrest, courts, governance, science, climate, and space.

### Page Architecture
- **Masthead, 6-Box KPI Strip & Verified UTC Timeline**: Midnight-navy banner naming the day (`Friday 4 December 2026`), six bold headline metrics (`13`, `−6,000`, `−5.01%`, `62`, `23`, `6.00%`), and a charcoal `TIMELINE UTC` ribbon restricted to verified intraday milestones.
- **Three Hero Leads (1–3) with `WHY IT MATTERS` Callouts**: Illustrated hero cards ranking **Kyiv's day of mourning & 19:48 UTC central strikes** (`CONFIRMED`), **US −6,000 Nov payrolls & global AI-tech equity plunge** (`CONFIRMED`), and **Tunisia's migrant boat sinking off Mahdia & Chebba leaving at least 23 dead** (`CONFIRMED`).
- **Ten Wider Secondary Cards (4–13, 5×2 Grid)**: Papua unrest toll (`62`, `OFFICIAL`), US F-16 crash off Oman & drone-boat pilot rescue (`OFFICIAL`, `USAF · CENTCOM`), India RBI 50 bps rate hike (`6.00%`, `OFFICIAL`), Iran Hormuz mine allegations (`CLAIM`), Italy 24-hour general strike (`CONFIRMED`), Sarov gunpowder blast (`5 dead, no leak`, `OFFICIAL`), John Bolton sentencing (`CONFIRMED`), Seoul court cutting Yoon's sentence to `23 years` (`OFFICIAL`), Philippine VP Sara Duterte impeachment testimony (`CONFIRMED`), and Sydney's `41°C+` heatwave (`CONFIRMED`).
- **Cartography (Pins 1–13) & 20-Item Global Dispatch Digest (14–33)**: Uncluttered sage/navy/crimson vector world map plotting pins `1–13` without background text clutter, paired with a high-contrast 2-column dispatch panel spanning the Americas, Africa (`S. Africa`, `DR Congo`, `Gambia`), Europe, Middle East (`Israel`, `Riyadh`, `Beirut`), Asia, Oceania, and Space (`14–33`), an explicit non-4-Dec `DATE CHECK` bar excluding non-4-Dec items (such as the `1 Dec` Kobe ruling), and an epistemic verification legend.

## Reproducibility

1. **Asset Generation (`render.mjs`)**: Renders self-contained local HTML/CSS/SVG in `broadsheet.html` with zero external fonts or network calls via headless Chrome at exact `1024×1024` viewport into lossless `entry.png`.
2. **Runtime Entrypoint (`main.ts`)**: Node 22 standard-library-only entrypoint (`node:fs`, `node:path`, `node:url`) that deterministically copies `./entry.png` into `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output/entry.png`) and validates format, `<= 1,048,576` bytes, `<= 1024×1024` dimensions, and trailer chunk integrity.
