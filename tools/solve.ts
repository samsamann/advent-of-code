import { fail, parseTarget } from './args.ts'
import { readInput } from './input.ts'
import { loadSolution } from './solution.ts'

const target = parseTarget()
if (target.part !== undefined && target.part !== 1 && target.part !== 2) {
  fail(`Invalid part: ${target.part} (expected 1 or 2)`)
}
const { dir, parts } = await loadSolution(target)
const input = readInput(dir)

console.log(`🎄 ${target.year} puzzle ${target.puzzle}\n`)
parts.forEach((part, i) => {
  if (target.part !== undefined && target.part !== i + 1) return
  const start = performance.now()
  const result = part(input)
  console.log(`Part ${i + 1}: ${result}  (${(performance.now() - start).toFixed(2)} ms)`)
})
