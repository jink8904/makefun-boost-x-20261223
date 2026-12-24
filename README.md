# makefun-boost-x-20261223

[![make.fun · boost-x-daily-20261223-2000](https://make.fun/badge/boost-x-daily-20261223-2000.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261223-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261223-2000/jink8904/makefun-boost-x-20261223/rank.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261223-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261223-2000/jink8904/makefun-boost-x-20261223/reward.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261223-2000)

This repository holds one day's entry for the Boost X bounty on make.fun.
The posts being entered are listed in `POSTS.json`, and `main.ts` checks
that list before submission: it expects one to four distinct, non-empty
http(s) URLs, prints them in order with a total, and fails loudly when
anything is off.

## Usage

You need Node 22.18 or newer. There are no dependencies to install and
the script makes no network calls.

```sh
node main.ts
```

A good run numbers each post, ends with the total (and how many more
would complete the set of four), and exits with status 0. An empty list,
more than four entries, a repeated link, or something that is not a URL
prints the reason and exits non-zero. The three badges at the top are
live and follow this entry's rank and reward on make.fun.

## Posts

- https://x.com/yanethbal/status/2135878335029023017
- https://x.com/yanethbal/status/2135888568161796229
- https://x.com/yanethbal/status/2135903370946957623
- https://x.com/yanethbal/status/2135918278015111564
