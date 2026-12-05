# ETH Tomorrow: Sharpest Price Call Wins $3

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/Richat1801/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0-entry/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/Richat1801/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0-entry/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

Entry for [make.fun](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0):
a program that writes one short ETH forecast for tomorrow — a price call,
the thesis behind it, and the level at which the idea is wrong — to
`/output/entry.txt`.

**The call:** ETH closes tomorrow near **$1,200**. Friday broke the $1,510
June floor and closed $1,412 on a $3.76B liquidation cascade that was 89%
longs — yet the long/short ratio still sits at 4.16 with funding positive,
so the crowded long book has not capitulated. Spot ETFs bled 12 straight
sessions ($365M this week). Wrong if ETH closes back above $1,412.

## Run

```sh
node main.ts
# writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

Deterministic: the same bytes on every run. Node 22, stdlib only, no network.

## Files

- `forecast.txt` — the forecast (592 characters, inside the 1–600 gate)
- `main.ts` — deterministic copier with the gate checks (1–600 chars, non-blank) and a read-back round-trip verification
- `STRATEGY.md` — live market research and the reasoning behind the call
