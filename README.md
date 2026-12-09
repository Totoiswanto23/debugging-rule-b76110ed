# The One-Sentence Debugging Rule

[![make.fun · u-makoyo-del-the-one-sentence-debugging-rule-b76110ed](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/Totoiswanto23/debugging-rule-b76110ed/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/Totoiswanto23/debugging-rule-b76110ed/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

Entry for the make.fun bounty **"The One-Sentence Debugging Rule"** — one sentence that captures a debugging rule worth remembering.

> When the API says success but nothing changed, verify the side effect, not the status code — the lie lives in the handshake.

The trap it targets is *silent success*: an API can return a success status while nothing actually changed. The rule: don't trust the handshake — check the side effect (the record, the file, the state) to prove the work really happened.

## Run

```sh
node main.ts
```

This writes the entry to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` if set), with no trailing newline. The program validates the entry first: 1–200 characters, a single line, no leading/trailing whitespace.
