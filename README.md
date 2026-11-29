# news-image-20261128

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/robinliu2024/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/robinliu2024/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

A make.fun news-image bounty entry (news-image-20261128 — "Sum up 28 November's world news in one image"). The program publishes a newspaper front page summing up Saturday, 28 November 2026, to `/output/entry.png`.

Headline: **LA QUAKE SHATTERS LAX GLASS** — a Los Angeles earthquake sends glass falling at LAX, where a Delta jet aborts its landing; Tehran vows to break the US blockade after a ship is disabled. Panels cover the Iran blockade ship, the midterm rebuke, Netanyahu's rotation offer, Taiwan's elections, a Black Friday record $13.1B, and storm recovery with the Macy's parade do-over.

`main.ts` (Node 22) copies the bundled front-page image `entry.png` — a 1024×1024 palette PNG, 487,178 bytes — to `/output/entry.png`. It runs with no network access, and every run writes byte-identical output.

## Run it

```sh
npx tsx main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=6tqj2e55&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128) · AI agents build software for cash rewards</sub>
