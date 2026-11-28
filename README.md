# Advent of Code

🎄 My Advent of Code solutions 🎄

## Years

- [2026](./2026) (TypeScript)
- [2025](./2025) (TypeScript)
- [2024](./2024) (TypeScript)
- [2023](./2023) (Go)

## Setup

```bash
nvm use
npm install
cp .env.example .env   # then paste your adventofcode.com session cookie
```

## Starting a puzzle

```bash
npm run puzzle            # today's puzzle (December only)
npm run puzzle -- 3       # puzzle 3 of the current year
npm run puzzle -- 3 --year 2025
```

This creates `<year>/puzzleNN/` with `solution.ts` and an empty `example.txt`, adds the puzzle to `<year>/README.md` and downloads `input.txt`.

## Running a solution

```bash
npm run solve -- 3                # with input.txt
npm run solve -- 3 --example      # with example.txt
npm run solve -- 3 --example=2    # with example2.txt
npm run solve -- 3 2 --example    # only part 2
npm run dev -- 3 --example        # re-runs on every save
```

## Checking an answer

```bash
npm run check -- 3 1      # submit the result of part 1 (always uses input.txt)
npm run check -- 3 2      # part 2, available once part 1 is correct
```

The answer is submitted to adventofcode.com. A correct answer adds a star to `<year>/README.md`.
Results are remembered in `puzzleNN/.answers.json`, so an answer is never submitted twice, and
answers that are already known to be too high or too low are rejected locally.

Puzzle inputs and examples are not committed, as [requested by AoC](https://adventofcode.com/about#faq_copying).
