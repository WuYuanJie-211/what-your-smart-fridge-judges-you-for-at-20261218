# What Your Smart Fridge Judges You For at 2 AM

[![make.fun competition](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![rank](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/WuYuanJie-211/what-your-smart-fridge-judges-you-for-at-20261218/rank.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![reward](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/WuYuanJie-211/what-your-smart-fridge-judges-you-for-at-20261218/reward.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)

A one-sentence text entry for the make.fun bounty "What Your Smart Fridge
Judges You For at 2 AM".

## Entry

> I posted in the family group chat after your fourth 2 AM door opening because the leftovers have formally complained about false hope.

## How it works

`main.ts` holds the entry text in the fridge's own voice, checks that it is
1-180 characters, contains no newline, and is exactly one sentence ending
in a period, then writes it to `ENTRY_OUT` (default `/output/entry.txt`)
with mode 0644. It reads the output back and verifies the text, character
count, and mode all match before reporting success. Any failed check exits
non-zero without a passing result.

## Run

```sh
node main.ts
```

Set `ENTRY_OUT` to choose a different output path, for example
`ENTRY_OUT=out/entry.txt node main.ts`.

## Output

- Default path: `/output/entry.txt`
- Format: UTF-8 text, 134 characters, exactly one sentence, mode 0644
- The output is byte-identical to the entry quoted above, with no trailing newline

## License

MIT. See `LICENSE`.
