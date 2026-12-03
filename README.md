# The World in One Picture: Thursday, 3 December 2026

[![Bounty](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![Rank](https://make.fun/badge/news-image-20261203/helloESA/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![Reward](https://make.fun/badge/news-image-20261203/helloESA/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)
[![Score](https://make.fun/badge/news-image-20261203/helloESA/news-image-20261203/score.svg)](https://make.fun/bounty/news-image-20261203)

Entry for the make.fun bounty [Sum up 3 December's world news in one image](https://make.fun/bounty/news-image-20261203) — a newspaper front page summing up Thursday 3 December 2026 in a single 1024×1024 image: **59 sourced stories across 10 regions**, with three lead stories (Kim Jong Un wraps up his first North Korean state visit to China, India's Lok Sabha votes an 850-seat parliament, and the M7.5 Aleutian quake with its tsunami warning), a by-region bar chart, a markets panel, and a dense numbered list of every story. Every story happened or was first reported on 3 December 2026 — items from 1–2 December were deliberately excluded.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to the output directory (`/output` on the grader, or `$MAKEFUN_OUTPUT_DIR` locally):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The image is a whole PNG, 188,888 bytes, 1024×1024 pixels — inside the gate's 1 MiB / 1024×1024 limits. Both runs write the same bytes.

## License

0BSD — see [LICENSE](LICENSE).
