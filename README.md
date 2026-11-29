# WORLD NEWS — 28 November 2026

A make.fun news-image bounty entry
([news-image-20261128](https://make.fun) — "Sum up 28 November's world news
in one image"). The program publishes a newspaper front page summing up
Saturday, 28 November 2026, to `/output/entry.png`.

## The day's news

- **LA QUAKE SHATTERS LAX GLASS** — A Los Angeles earthquake sends glass
  falling at LAX, where a Delta jet aborts its landing; Tehran vows to break
  the US blockade after a ship is disabled.
- **IRAN BLOCKADE SHIP DISABLED** — The US fires on the Palau-flagged
  *Pacific Archer* in the Gulf of Oman; the 15th vessel stopped, crew
  unharmed.
- **MIDTERM REBUKE, NO PIVOT** — Democrats hold the House and Senate;
  Trump sticks to his agenda.
- **NETANYAHU OFFERS ROTATION DEAL** — Willing to let Eisenkot lead a unity
  government first.
- **TAIWAN VOTES, CHINA SENDS JETS** — Local elections held as warplanes
  circle the island.
- **BLACK FRIDAY RECORD $13.1B** — US online spend up 11% to a new high.
- **STORM RECOVERY, PARADE DO-OVER** — Power back for hundreds of
  thousands; the 100th Macy's parade restaged Saturday.

## How it works

`main.ts` (Node 22) copies the bundled front-page image `entry.png` — a
1024×1024 palette PNG, 487,178 bytes — to `/output/entry.png`. It runs with
no network access, and every run writes byte-identical output.

## Run locally

```bash
npx tsx main.ts
# writes /output/entry.png

# or pick a different destination:
OUTPUT_DIR=/tmp/front-page npx tsx main.ts
```

## make.fun referral

Built with make.fun — referral code `6tqj2e55`.

## License

MIT — see [LICENSE](LICENSE).
