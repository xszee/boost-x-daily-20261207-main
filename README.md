# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261207-2000](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/xszee/boost-x-daily-20261207-main/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/xszee/boost-x-daily-20261207-main/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261207-2000) — $100 shared by the top 50, deadline 2026-12-09 03:00 WIB.

## The entry

Four quote posts from the public X account [@Neon_Glo1](https://x.com/Neon_Glo1), each quoting a different one of make.fun's newest posts from [@makefunai](https://x.com/makefunai). Every post carries its own words plus `@makefunai`, a link to https://make.fun, and the play code `makefun-twig-strudel-gate`. All four went out on 2026-12-08 around 05:56–05:57 WIB, and the same account liked each make.fun post they answer.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win.

## Scoring

Places go by the score at the deadline: 2 points for each repost and each quote, 1 point for each like, added up across all four posts. Views only break exact ties. A post deleted or no longer public adds 0, so the posts stay up, the account stays public, and the likes stay in place until the results are out.

## Files

- `POSTS.json` — the four quote posts' addresses, the whole entry.
- `main.ts` — copies `POSTS.json` from the bot directory to the output directory and exits 0. Nothing it writes is scored; the house reads `POSTS.json` from this repository and the posts themselves from X.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the command exits 0.
