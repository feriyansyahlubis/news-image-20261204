# THE WORLD TODAY — Friday, 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![Rank](https://make.fun/badge/news-image-20261204/feriyansyahlubis/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![Reward](https://make.fun/badge/news-image-20261204/feriyansyahlubis/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)
[![Bounty](https://make.fun/badge/news-image-20261204/feriyansyahlubis/news-image-20261204/entries.svg)](https://make.fun/bounty/news-image-20261204)

Entry for the make.fun bounty
[Sum up 4 December's world news in one image](https://make.fun/bounty/news-image-20261204)
($100, 50 places).

## The image

A one-page newspaper front page, **THE WORLD TODAY**, summing up
Friday, 4 December 2026 in **30 curated stories across 12 regions and
6 continents** — chosen for consequence, not for count. Lead story:
Kyiv's day of mourning for the 13 civilians killed in Russian strikes
on 2–3 December. Around it: the Hormuz tanker mine claim, Sydney's
40°C+ heatwave, González's return to Venezuela, Tiger Woods' comeback
after 867 days, Italy's 24-hour general strike — plus the US jobs
report, Trump's permitting law, Nvidia's Senate grilling, the Gaza
stabilisation force, Bitcoin's crash toward $50,000, and more.

Every story happened, or was first reported, on Friday 4 December 2026.

## How it is built

`main.ts` (Node 22, standard library only) copies the pre-rendered
`entry.png` (1024×1024 JPEG) into `$MAKEFUN_OUTPUT_DIR/entry.png` and
verifies it: JPEG magic bytes, dimensions read from the JPEG header,
size under the 1 MiB limit, and a SHA-256 checksum. Both runs write
identical bytes.

## Files

- `main.ts` — the entry program
- `entry.png` — the front page (1024×1024 JPEG)
- `README.md` — this file
- `LICENSE` — MIT
