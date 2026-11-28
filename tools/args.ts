import * as path from 'node:path'

export const ROOT = path.resolve(import.meta.dirname, '..')

export type Target = {
  year: number
  puzzle: number
  part?: number
}

export function aocToday(): { year: number; month: number; day: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(new Date())
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value)
  return { year: get('year'), month: get('month'), day: get('day') }
}

export function parseTarget(argv: string[] = process.argv.slice(2)): Target {
  const today = aocToday()
  let year = today.year
  const numbers: number[] = []

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]!
    if (arg === '--year') {
      year = Number(argv[++i])
    } else if (arg.startsWith('--year=')) {
      year = Number(arg.slice('--year='.length))
    } else if (/^\d+$/.test(arg)) {
      numbers.push(Number(arg))
    }
  }

  let [puzzle, part] = numbers
  if (puzzle === undefined) {
    if (today.month !== 12) {
      fail('It is not December yet. Pass a puzzle number, e.g. `npm run puzzle -- 1`.')
    }
    puzzle = today.day
  }

  if (!Number.isInteger(year) || year < 2015) fail(`Invalid year: ${year}`)
  if (puzzle < 1 || puzzle > 25) fail(`Invalid puzzle number: ${puzzle} (expected 1-25)`)

  return part === undefined ? { year, puzzle } : { year, puzzle, part }
}

export function puzzleDir({ year, puzzle }: Target): string {
  return path.join(ROOT, String(year), `puzzle${String(puzzle).padStart(2, '0')}`)
}

export function yearFlag({ year }: Target): string {
  return year === aocToday().year ? '' : ` --year ${year}`
}

export function fail(message: string): never {
  console.error(`✖ ${message}`)
  process.exit(1)
}
