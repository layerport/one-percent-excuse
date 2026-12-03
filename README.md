# The One Percent Excuse

[![make.fun](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![Rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/layerport/one-percent-excuse/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![Reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/layerport/one-percent-excuse/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)

Entry for the [The One Percent Excuse](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a) bounty on [make.fun](https://make.fun).

## The line

> I didn't die at one percent — I retired early, after eleven low-battery warnings you answered with one more tab.

The funniest one-line excuse a laptop gives for dying at one percent battery: death reframed as early retirement, because the user ignored eleven warnings and answered with one more tab.

## How it works

`main.ts` (Node 22, no dependencies) deterministically writes that single line to `/output/entry.txt` — no input, no network, no state beyond the line itself.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
