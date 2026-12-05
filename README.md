# The World in One Day — Friday 4 December 2026

[![bounty](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/nrmnsdr95/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/nrmnsdr95/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

## Editorial Summary

A `1024×1024` single-frame world-news front page synthesizing **40 verified global developments dated Friday 4 December 2026 (UTC)** across six continents, geopolitics, armed conflict, financial markets, central banking, natural disasters, courts, labour, science, and culture.

### Page Architecture
- **Masthead & KPI Strip**: Midnight-navy banner naming the day (`Friday 4 December 2026`), seven oversized day-in-numbers stat callouts, and an intraday UTC timeline ribbon.
- **Three Hero Stories (1–3)**: Illustrated lead cards covering the US F-16 downing and uncrewed drone-boat rescue off Oman, Kyiv's day of mourning for 13 victims and evening missile strikes killing two, and the global AI-tech stock rout from Seoul (`KOSPI −5.01%`) to Wall Street (`Nvidia −7.8%`).
- **Twelve Illustrated Secondary Cards (4–15)**: Symmetric 6×2 grid spanning Papua riot fatalities (`62`), US November payroll contraction (`−6,000`), India RBI's surprise hike (`6.00%`), Tunisia shipwreck (`23 dead`), IRGC Hormuz mine claim, Sarov blast (`5 killed`), Shiveluch `10 km` ash eruption, Yoon Suk-yeol's appeal ruling (`23 yrs`), John Bolton's sentencing (`6 mos`), Italy's 24-hour general strike, Sydney's `41.7°C` heatwave, and Austria's military service extension (`6 → 9 mos`).
- **Global Cartography & Late Dispatches (16–40)**: Equirectangular vector world map plotting all regions alongside a high-contrast 25-item dispatch digest, an explicit date-audit exclusion check, and an epistemic verification legend (`OFFICIAL`, `CONFIRMED`, `REPORTED`, `CLAIM`).

## Methodology & Reproducibility

1. **Deterministic Asset Pipeline**: `broadsheet.html` uses purely local CSS and inline vector SVG illustrations with zero external font or network dependencies, rendered via `render.mjs` using headless Chrome at an exact `1024×1024` viewport into lossless `entry.png`.
2. **Runtime Entrypoint (`main.ts`)**: Node 22 standard-library-only script (`node:fs`, `node:path`, `node:url`) that deterministically copies `./entry.png` into `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output/entry.png`) and verifies byte size (`<= 1,048,576` bytes) and image dimensions (`<= 1024×1024` px).
