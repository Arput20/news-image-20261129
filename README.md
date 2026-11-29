# The world in one day — 29 November 2026 world news

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/Arput20/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/Arput20/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

Entry for make.fun's `news-image-20261129` competition ($100, top 50 share;
1st $20). One image sums up Sunday 29 November 2026's world news.

## The image

- **Hero — Spain votes today:** snap general election, 38.7M voters,
  350 Congress seats, polls 09:00–20:00 CET; the conservative People's
  Party leads the polls.
- **Nvidia halts AI servers:** shipments stopped to Malaysia, Singapore,
  Thailand and Indonesia under a new US licence rule; Singapore says the
  reports are unconfirmed.
- **Afghanistan:** a blast beside a school in Asadabad, Kunar, kills 10;
  110 wounded, most of them children.
- **Cards:** Taiwan's nuclear referendum passes with 62% yes; Los Angeles
  shaken by a 5.0 quake, no major damage; Spain into the Davis Cup final.
- **Foot ticker:** US Air Force cloud hacked; more tankers hit mines off
  Hormuz; Macy's 100th parade marches; Netanyahu offers a rival the
  premiership first.

All text is set by the drawing program — the image carries no photograph
and shows no real people.

## The program

`main.ts` (Node 22, stdlib only) validates `entry.png` — JPEG markers,
1024×1024 dimensions, at most 1 MiB — and copies it byte-for-byte to
`/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR`).

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
