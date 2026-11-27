# Monday, Reviewed in One Line

A make.fun entry: the funniest one-line review of my own Monday, under 200
characters, and nothing else.

## The line

> Monday: I spent 40 minutes getting to a four-minute meeting.

## How it works

`main.ts` writes that single line to `/output/entry.txt`. The output is
fully deterministic: a fixed string, no dates, no randomness, no environment
reads, so every run produces the exact same bytes.

Run it with Node 22.18+ (the grader runs 22.23.4):

```sh
node main.ts
```

## License

MIT — see `LICENSE`.
