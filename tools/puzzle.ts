import * as fs from 'node:fs'
import * as path from 'node:path'
import { parseTarget, puzzleDir, ROOT, yearFlag, type Target } from './args.ts'
import { aocRequest, assertUnlocked, failResponse, puzzleUrl } from './aoc.ts'
import { setStars } from './progress.ts'

const target = parseTarget()
const dir = puzzleDir(target)
const rel = (file: string) => path.relative(ROOT, file)

scaffold(dir)
setStars(target.year, target.puzzle, 0)
await download(target, path.join(dir, 'input.txt'))

console.log(`\n📖 ${puzzleUrl(target.year, target.puzzle)}`)
console.log(`▶  npm run solve -- ${target.puzzle}${yearFlag(target)} --example`)
console.log(`▶  npm run dev -- ${target.puzzle}${yearFlag(target)}   (re-runs on save)`)
console.log(`▶  npm run check -- ${target.puzzle} 1${yearFlag(target)}`)

function scaffold(dir: string): void {
  fs.mkdirSync(dir, { recursive: true })

  const solution = path.join(dir, 'solution.ts')
  if (fs.existsSync(solution)) {
    console.log(`✔ ${rel(solution)} already exists`)
  } else {
    fs.copyFileSync(path.join(ROOT, 'tools/template/solution.ts'), solution)
    console.log(`✔ created ${rel(solution)}`)
  }

  const example = path.join(dir, 'example.txt')
  if (!fs.existsSync(example)) {
    fs.writeFileSync(example, '')
    console.log(`✔ created ${rel(example)} (paste the example from the puzzle text)`)
  }
}

async function download({ year, puzzle }: Target, file: string): Promise<void> {
  if (fs.existsSync(file)) {
    console.log(`✔ ${rel(file)} already downloaded`)
    return
  }

  assertUnlocked(year, puzzle)

  const response = await aocRequest(year, puzzle, '/input')
  const body = await response.text()
  if (!response.ok) failResponse('Download', response, body)

  fs.writeFileSync(file, body)
  console.log(`✔ downloaded ${rel(file)} (${body.split('\n').filter(Boolean).length} lines)`)
}
