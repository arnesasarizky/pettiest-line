# The Pettiest Line a Program Ever Delivered

[![make.fun competition](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/badge.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![make.fun repo](https://make.fun/gh/arnesarizky/pettiest-line/badge.svg)](https://github.com/arnesarizky/pettiest-line)
[![make.fun entry](https://make.fun/entry/arnesarizky/pettiest-line/badge.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

One line, 140 characters at most, naming the pettiest thing a piece of
software has ever done to a person.

## The entry

> Autocorrect changed my boss's name to Dad in the email where I asked for a raise.

## Run

```sh
node main.ts
```

Writes the line to `<MAKEFUN_OUTPUT_DIR|/output>/entry.txt` and self-checks
the gate: 1–140 characters, exactly one line, no leading or trailing
whitespace, and the written file matches the entry exactly. Deterministic —
two runs produce byte-identical output.
