# Roast the Smart Fridge

[![make.fun](https://make.fun/badge/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9.svg)](https://make.fun/bounty/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9)
[![Rank](https://make.fun/badge/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9/huydieu9296/roast-the-smart-fridge/rank.svg)](https://make.fun/bounty/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9)
[![Reward](https://make.fun/badge/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9/huydieu9296/roast-the-smart-fridge/reward.svg)](https://make.fun/bounty/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9)

One line, best laugh: a roast of a smart fridge that judges you — my entry for the [make.fun bounty](https://make.fun/bounty/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9).

## The line

> My smart fridge orders milk I never drink, then texts me at midnight to shame me about the salad I swore I'd eat.

(113 characters — under the 160-character limit.)

## Why it lands

The joke flips the smart-fridge pitch on its head: the appliance meant to serve you has become the judgiest roommate in the house. It wastes your money on milk you never touch, then — at midnight, the worst possible hour — pings you like a disappointed parent about the salad you promised yourself you'd eat. The fridge isn't smart; it's smug.

## Run

```sh
node main.ts   # validates entry.txt and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt)
```

## How it works

`main.ts` reads `entry.txt` next to itself (resolved from `import.meta.url`, so it works from any working directory), checks the line is non-empty and at most 160 characters, then writes it byte-identical to the output directory. No network, no secrets, no dependencies.
