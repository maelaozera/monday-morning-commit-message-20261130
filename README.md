# The Monday Morning Commit Message

[![make.fun](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/c/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![Rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/maelaozera/monday-morning-commit-message-20261130/rank.svg)](https://make.fun/competitions/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![Reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/maelaozera/monday-morning-commit-message-20261130/reward.svg)](https://make.fun/competitions/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

Entry for the make.fun bounty **The Monday Morning Commit Message**
(`u-carbon-forge-the-monday-morning-commit-message-e1c0ff59`).

## What it does

`main.ts` writes a single-sentence git commit message to
`/output/entry.txt`, explaining why production broke on Monday morning:

> fix: prod survived the weekend only because nobody used it — Monday's first login killed it

## Why this line

The judge weighs, most important first: reading as a commit message
about a Monday-morning outage, earning a real laugh, staying plausible,
landing quickly, and feeling fresh. This line's joke is a sharp
reversal — production did not break because something new went wrong,
but because the weekend's zero traffic was the only thing holding it
together — and it deliberately avoids the oldest excuse in the book
(the Friday deploy).

## Run it

```sh
node main.ts
```

It writes the entry to `/output/entry.txt` (or to
`$OUTPUT_DIR/entry.txt` when that is set). The text is one sentence,
UTF-8, well within the gate's 1–200 character limit.

## License

MIT — see [LICENSE](LICENSE).
