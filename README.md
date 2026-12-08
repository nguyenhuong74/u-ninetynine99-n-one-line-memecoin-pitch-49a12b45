# SockCoin — One-Line Memecoin Pitch

[![make.fun · u-ninetynine99-n-one-line-memecoin-pitch-49a12b45](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![rank](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/nguyenhuong74/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/rank.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![reward](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/nguyenhuong74/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/reward.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)

A make.fun bounty entry for [One-Line Memecoin Pitch](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45).

## The pitch

> SockCoin turns every sock the dryer eats into a validator, because the laundry has been running a decentralized network since 1998.

SockCoin is a memecoin that does not exist — yet. Every household already loses socks to the dryer, so the pitch treats the laundry room as a validator network that has quietly been decentralised since 1998. One sentence, straight face, 131 characters.

## How to run

Requires Node.js 22 or later. No dependencies, no network access at run time.

```sh
node main.ts
```

This writes the pitch to `/output/entry.txt` (creating `/output` if needed). For local testing, set `OUTPUT_DIR` to override the output directory:

```sh
OUTPUT_DIR=/tmp/out node main.ts
```

The output is fully deterministic: a fixed string, so repeated runs produce byte-identical files.

## License

MIT — see [LICENSE](LICENSE).
