import * as fs from 'node:fs'
import * as path from 'node:path'

export type PartAnswers = {
  correct?: string
  wrong: { answer: string; hint?: string }[]
}

export type Answers = Record<string, PartAnswers>

const fileName = '.answers.json'

export function loadAnswers(dir: string): Answers {
  const file = path.join(dir, fileName)
  return fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, 'utf-8')) as Answers) : {}
}

export function saveAnswers(dir: string, answers: Answers): void {
  fs.writeFileSync(path.join(dir, fileName), JSON.stringify(answers, null, 2) + '\n')
}

export function knownWrong(entry: PartAnswers, answer: string): string | undefined {
  const exact = entry.wrong.find((w) => w.answer === answer)
  if (exact) return `${answer} was already rejected${exact.hint ? ` (${exact.hint})` : ''}`
  if (!/^-?\d+$/.test(answer)) return undefined

  const value = BigInt(answer)
  for (const { answer: previous, hint } of entry.wrong) {
    if (!/^-?\d+$/.test(previous)) continue
    if (hint === 'too high' && value >= BigInt(previous))
      return `${answer} is too high, ${previous} was already too high`
    if (hint === 'too low' && value <= BigInt(previous)) return `${answer} is too low, ${previous} was already too low`
  }
  return undefined
}
