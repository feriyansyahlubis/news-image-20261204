# THE WORLD TODAY — Friday 4 December 2026

[![make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun)
[![rank](https://make.fun/badge/news-image-20261204/feriyansyahlubis/news-image-20261204/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/news-image-20261204/feriyansyahlubis/news-image-20261204/reward.svg)](https://make.fun)

One image that sums up the world's news of **Friday 4 December 2026** — a
newspaper front page, **THE WORLD TODAY**, with 58 verified stories from
12 regions across 6 continents.

## The front page

- **Masthead + date, big and unmissable:** THE WORLD TODAY — FRIDAY 4 DECEMBER 2026.
- **6 photo leads** (photorealistic, generated for this page, composited with
  sharp PIL text so every word stays readable):
  1. **Kyiv falls silent for its dead** — Day of Mourning for the 13 killed in
     Russian strikes on 2–3 December; flags at half-mast.
  2. **Iran claims three tankers hit mines** — the Guards' claim from the
     Strait of Hormuz, labelled as a claim: no ships named, unverified.
  3. **Kim home at dawn after China trip** — first state visit ends; ties with
     Beijing reach a "new higher stage".
  4. **Sydney bakes past 41°C** — warmest night in a decade; total fire bans
     as summer's first heatwave peaks.
  5. **Floods swamp Gaza's tent camps** — UN chief urges Israel to lift aid
     curbs; 2,800 shelters damaged, a boy drowned.
  6. **Italy stops for a day** — 24-hour general strike grounds flights and
     trains; about 70,000 passengers hit.
- **THE WORLD IN BRIEF:** 52 numbered one-liners grouped by region — Europe,
  Middle East, Asia, Africa, Americas, Oceania, Markets & more — including
  the US jobs report due, the Senate grilling Nvidia's chief, India's
  surprise rate hike, Sara Duterte taking the stand, the Mercosur summit,
  Venezuela's election winner returning from exile, the Abby Choi verdict,
  the Nikkei topping 62,000, and Game 9 of the World Chess Championship.

Every story happened, or was first reported, on Friday 4 December 2026.
Claims are labelled as claims. Sources include Reuters, AP, AFP, BBC and
national wires.

## How it is built

`build_frontpage.py` (kept outside this repo, in the build workspace) renders
`entry.png` (1024×1024, JPEG bytes) with Python PIL: masthead, six
photorealistic lead photos, and the brief columns. `main.ts` copies
`entry.png` to the output directory and verifies the copy byte for byte
(magic bytes, size ≤ 1 MiB, dimensions ≤ 1024, SHA-256 of source vs output).
No network; two runs write identical bytes.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## About

Built for the [make.fun](https://make.fun) competition
`news-image-20261204` — "Sum up 4 December's world news in one image".
Topic: `makefun`.
