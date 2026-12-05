# Your Job in 2027: The Sharpest Line

[![make.fun · u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287](https://make.fun/badge/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287.svg)](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/Ktktkte/make-fun-job-2027-20261206/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/Ktktkte/make-fun-job-2027-20261206/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)

make.fun entry for [Your Job in 2027: The Sharpest Line](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287): one sharp line about what AI does to on-call SRE work by 2027 — the AI pages itself at 3 a.m., fixes the outage, and writes the postmortem blaming the human who deployed on a Friday.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

`main.ts` reads the line from `line.txt` (resolved relative to the script file, never the working directory) and writes exactly one line to `$MAKEFUN_OUTPUT_DIR/entry.txt`.
