import * as fs from 'node:fs'
import * as path from 'node:path'
import { puzzleDir, ROOT } from './args.ts'

const LINE = /^- (?:\[)?Puzzle (\d+)(?:\]\([^)]*\))?: (.*)$/

export function setStars(year: number, puzzle: number, stars: number): void {
  const file = path.join(ROOT, String(year), 'README.md')
  const content = fs.existsSync(file) ? fs.readFileSync(file, 'utf-8') : `# 🎄 AoC ${year} 🎄\n\n## Progress\n`
  const lines = content.split('\n')

  const entries = new Map<number, number>()
  const indices: number[] = []
  lines.forEach((line, i) => {
    const match = line.match(LINE)
    if (match) {
      entries.set(Number(match[1]), [...match[2]!].filter((c) => c === '⭐').length)
      indices.push(i)
    }
  })
  entries.set(puzzle, Math.max(entries.get(puzzle) ?? 0, stars))

  const list = [...entries.entries()]
    .sort(([a], [b]) => a - b)
    .map(([n, count]) => {
      const folder = path.basename(puzzleDir({ year, puzzle: n }))
      const name = fs.existsSync(path.join(ROOT, String(year), folder)) ? `[Puzzle ${n}](./${folder})` : `Puzzle ${n}`
      return `- ${name}: ${count > 0 ? '⭐'.repeat(count) : 'x'}`
    })

  if (indices.length > 0) {
    lines.splice(indices[0]!, indices.at(-1)! - indices[0]! + 1, ...list)
  } else {
    while (lines.at(-1) === '') lines.pop()
    if (!lines.some((line) => line.trim() === '## Progress')) lines.push('', '## Progress')
    lines.push('', ...list)
  }

  fs.writeFileSync(file, lines.join('\n').replace(/\n*$/, '\n'))
}
