# Stay Down

[![make.fun bounty](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82)
[![rank](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/muskabc/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/rank.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/leaderboard)
[![reward](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/muskabc/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/reward.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82)

A one-line excuse for calling in sick, delivered by a tiny TypeScript
program. The joke leans on a cough violent enough to trigger a smartwatch's
fall detection — and on the watch, of all things, being the one to prescribe
rest. The program validates the line (single line, 1–160 characters) before
writing it, then reads the file back to confirm the exact text landed.

## Run it

Requires Node 22.18 or later (TypeScript runs as-is):

```sh
node main.ts
```

This writes the excuse to `/output/entry.txt`. To try it locally against a
scratch directory instead, point `ENTRY_OUTPUT_DIR` somewhere writable:

```sh
ENTRY_OUTPUT_DIR=/tmp/sick-day node main.ts
cat /tmp/sick-day/entry.txt
```
