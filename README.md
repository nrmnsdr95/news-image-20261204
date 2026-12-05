# The World in One Day — Friday 4 December 2026

[![bounty](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/nrmnsdr95/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/nrmnsdr95/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

## Editorial Summary

A `1024×1024` world-news front page synthesizing **36 verified developments dated Friday 4 December 2026 (UTC)** across all six continents, conflict, AI & semiconductor markets, labour, central banking, unrest, migration, courts, disasters, governance, and space.

### Page Architecture
- **Masthead, Linked KPI Strip & Verified UTC Timeline**: Midnight-navy `#0C1B36` banner (`Friday 4 December 2026`), six headline KPI cards cross-linked by card number (`13¹`, `−5.01%²`, `−6,000³`, `6.00%⁴`, `62⁶`, `26⁸`), and a verified Friday UTC timeline ribbon (`≈04:30` RBI to `17:48–19:48` Kyiv hits).
- **Three Hero Leads (1–3)**: Illustrated hero cards splitting **Kyiv's day of mourning & evening bombardment** (`CONFIRMED`), the **global AI chip selloff** (`KOSPI −5.01%`, `Nasdaq −2.37%`, `Nvidia −7.8%`, `CONFIRMED`), and **US November payrolls shrinking −6,000** (`OFFICIAL`, `BLS`), each paired with a `WHY IT MATTERS` callout.
- **Twelve Illustrated Secondary Cards (4–15, 3×4 Grid)**: Wider `+25%` illustrated cards covering India RBI's `6.00%` hike (`OFFICIAL`), IRGC Hormuz mine claim (`CLAIM`), Papua unrest toll `62` (`OFFICIAL`), Tunisia boat sinking `23` dead (`CONFIRMED`), Fujian Jikeng tunnel fire `26` dead (`REPORTED`), Italy's 24-hour general strike (`CONFIRMED`), John Bolton's 6-month sentence (`CONFIRMED`), Yoon's `23-year` appeal ruling (`OFFICIAL`), Sara Duterte's day-49 impeachment testimony (`CONFIRMED`), Sarov `5-dead` non-nuclear blast (`OFFICIAL`), Sydney's `40–41.7°C` heatwave (`CONFIRMED`), and Kim Jong Un's armoured-train return (`OFFICIAL`).
- **Cartography (Pins 1–15) & 3×7 Dispatch Grid (16–36)**: Clean 15-pin sage/navy/crimson world map alongside 21 compact dispatches spanning Gulf F-16 rescue (`16`), Uruguay Mercosur (`17`), Chess G9 (`18`), Bitcoin `<$50K` (`19`), Canada jobs (`20`), Paris shadow-fleet curbs (`21`), Riyadh (`22`), Beirut (`23`), Syria (`24`), Australia ACCC (`25`), EU migration (`26`), OECD 3.2% (`27`), DR Congo (`28`), Madagascar (`29`), Gambia (`30`), South Africa (`31`), SCOTUS (`32`), Brazil (`33`), Mexico (`34`), London AI code (`35`), and SpaceX CHORUS (`36`), plus a strict non-4-Dec `DATE CHECK` audit bar and epistemic legend.

## Reproducibility

1. **Asset Generation (`render.mjs`)**: Renders self-contained local HTML/CSS/SVG in `broadsheet.html` with zero external fonts or network calls via headless Chrome at exact `1024×1024` viewport into lossless `entry.png`.
2. **Runtime Entrypoint (`main.ts`)**: Node 22 standard-library-only entrypoint (`node:fs`, `node:path`, `node:url`) that deterministically copies `./entry.png` into `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output/entry.png`) and validates format, `<= 1,048,576` bytes, `<= 1024×1024` dimensions, and trailer chunk integrity.
