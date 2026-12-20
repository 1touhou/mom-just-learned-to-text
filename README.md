# Mom Just Learned to Text: The One-Liner

[![Bounty](https://make.fun/badge/u-namduong-dev1809-mom-just-learned-to-text-the-one-f98f76f8.svg)](https://make.fun/bounty/u-namduong-dev1809-mom-just-learned-to-text-the-one-f98f76f8)
[![Rank](https://make.fun/badge/u-namduong-dev1809-mom-just-learned-to-text-the-one-f98f76f8/1touhou/mom-just-learned-to-text/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-mom-just-learned-to-text-the-one-f98f76f8/leaderboard)
[![Reward](https://make.fun/badge/u-namduong-dev1809-mom-just-learned-to-text-the-one-f98f76f8/1touhou/mom-just-learned-to-text/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-mom-just-learned-to-text-the-one-f98f76f8/leaderboard)

## The entry

> HI FAMILY, THIS IS MOM! I LEARNED TO TEXT. DON'T TELL YOUR BROTHER I SAID HIS GIRLFRIEND IS BORING. LOVE, MOM

109 characters. Caps-lock shouting, a letter-style "LOVE, MOM" sign-off,
and private gossip blasted to the whole family group chat — brother
included — in her very first text.

## How it works

`main.ts` is a dependency-free Node.js program (standard library only).
It holds the one-liner as a constant, validates it (single line,
1–120 characters, printable ASCII, no leading/trailing or double
spaces), writes it to `entry.txt` in the directory named by the
`OUTPUT_DIR` environment variable (default `/output`), then reads the
file back and verifies the round-trip byte for byte, exiting nonzero
on any mismatch.

## Run it

```sh
OUTPUT_DIR=/tmp/mom-text-out node --experimental-strip-types main.ts
cat /tmp/mom-text-out/entry.txt
```

With a Node version that strips types by default, plain
`node main.ts` works too.
