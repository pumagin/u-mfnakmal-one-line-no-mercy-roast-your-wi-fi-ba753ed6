[![Roast Wi-Fi](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6.svg)](https://make.fun/competitions/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![Rank](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/pumagin/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/rank.svg)](https://make.fun/competitions/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![Reward](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/pumagin/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/reward.svg)](https://make.fun/competitions/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)

# Roast Wi-Fi

One line, no mercy: a brutal roast of my own Wi-Fi network for the
[One Line, No Mercy: Roast Your Wi-Fi](https://make.fun/competitions/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
competition on make.fun ($2 prize pool).

## The entry

> My Wi-Fi shows full bars, then dies the second the job interview starts — it's not a network, it's a coward in a router costume that only works when nobody needs it.

One line, 165 characters, clean and repeatable at dinner.

## How it works

`main.ts` (Node 22+, no dependencies) writes that single line to
`entry.txt` inside the output directory:

- `MAKEFUN_OUTPUT_DIR` unset → `<repo>/out`
- absolute → used as-is
- relative → resolved against the repo root

It only creates the directory and writes the file — it never deletes the
output directory, because the grader mounts it as a volume.

Run it:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

---

Referral code: `z9221bm1`
