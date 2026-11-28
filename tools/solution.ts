import * as fs from 'node:fs'
import * as path from 'node:path'
import { pathToFileURL } from 'node:url'
import { fail, puzzleDir, ROOT, yearFlag, type Target } from './args.ts'

export type Part = (input: string) => unknown

export async function loadSolution(target: Target): Promise<{ dir: string; parts: [Part, Part] }> {
  const dir = puzzleDir(target)
  const file = path.join(dir, 'solution.ts')
  if (!fs.existsSync(file)) {
    fail(`${path.relative(ROOT, file)} not found. Run \`npm run puzzle -- ${target.puzzle}${yearFlag(target)}\` first.`)
  }
  const module = (await import(pathToFileURL(file).href)) as { part1?: Part; part2?: Part }
  if (typeof module.part1 !== 'function' || typeof module.part2 !== 'function') {
    fail(`${path.relative(ROOT, file)} must export part1 and part2.`)
  }
  return { dir, parts: [module.part1, module.part2] }
}
