import { fail, parseTarget, yearFlag } from './args.ts'
import { aocRequest, articleText, assertUnlocked, failResponse, puzzleUrl, solvedAnswers } from './aoc.ts'
import { knownWrong, loadAnswers, saveAnswers, type Answers } from './answers.ts'
import { readInput } from './input.ts'
import { setStars } from './progress.ts'
import { loadSolution } from './solution.ts'

const target = parseTarget()
const { year, puzzle, part } = target
if (part !== 1 && part !== 2) {
  fail('Usage: npm run check -- <puzzle> <part>   (part is 1 or 2)')
}
if (process.argv.some((arg) => arg.startsWith('--example'))) {
  fail('check always uses input.txt, remove --example.')
}

const { dir, parts } = await loadSolution(target)
const answer = String(parts[part - 1]!(readInput(dir)) ?? '').trim()
console.log(`🎄 ${year} puzzle ${puzzle}, part ${part}: ${answer}\n`)

if (answer === '' || answer === '0' || answer === 'undefined' || answer === 'null') {
  fail(`Part ${part} returns "${answer}", nothing to check.`)
}

const answers = loadAnswers(dir)
const entry = (answers[part] ??= { wrong: [] })

if (entry.correct !== undefined) {
  report(entry.correct === answer, `already solved with ${entry.correct}`)
}

const wrong = knownWrong(entry, answer)
if (wrong) fail(`${wrong}, not submitting again.`)

assertUnlocked(year, puzzle)

const response = await aocRequest(year, puzzle, '/answer', { level: String(part), answer })
const html = await response.text()
if (!response.ok) failResponse('Submitting', response, html)
const message = articleText(html)

if (message.includes("That's the right answer")) {
  entry.correct = answer
  save(answers)
  setStars(year, puzzle, part)
  console.log(`⭐ That's the right answer!`)
  console.log(`\n📝 ${commitSubject()}`)
  if (part === 1) {
    console.log(`\n📖 Part 2 is unlocked: ${puzzleUrl(year, puzzle)}#part2`)
    console.log(`▶  npm run check -- ${puzzle} 2${yearFlag(target)}`)
  }
} else if (message.includes("That's not the right answer")) {
  const hint = message.match(/too (high|low)/)?.[0]
  entry.wrong.push(hint ? { answer, hint } : { answer })
  save(answers)
  fail(message.replace(/\[Return to Day \d+\]/, '').trim())
} else if (message.includes('You gave an answer too recently')) {
  fail(message.replace(/\[Return to Day \d+\]/, '').trim())
} else if (message.includes("You don't seem to be solving the right level")) {
  await resolveFromPuzzlePage()
} else {
  fail(`Unexpected response from AoC:\n  ${message || html.slice(0, 200)}`)
}

async function resolveFromPuzzlePage(): Promise<void> {
  const response = await aocRequest(year, puzzle, '')
  const html = await response.text()
  if (!response.ok) failResponse('Loading the puzzle page', response, html)

  const solved = solvedAnswers(html)
  solved.forEach((value, i) => {
    answers[i + 1] = { wrong: [], ...answers[i + 1], correct: value }
  })
  save(answers)
  if (solved.length > 0) setStars(year, puzzle, solved.length)

  const correct = solved[part! - 1]
  if (correct === undefined) {
    fail(
      `Part ${part! - 1} is not solved yet. Check it first: npm run check -- ${puzzle} ${part! - 1}${yearFlag(target)}`,
    )
  }
  report(correct === answer, `already solved with ${correct}`)
}

function commitSubject(): string {
  const emojis = ['🎄', '🎅🏻', '🤶🏻', '🧑🏻‍🎄', '⛄', '❄️', '🎁', '🦌', '🔔', '🌟', '🍪', '🕯️']
  const emoji = emojis[Math.floor(Math.random() * emojis.length)]
  return `resolve ${year} puzzle ${puzzle} part ${part} ${emoji}`
}

function report(ok: boolean, info: string): never {
  if (ok) {
    console.log(`⭐ Correct (${info}).`)
    process.exit(0)
  }
  fail(`Wrong, ${info}.`)
}

function save(answers: Answers): void {
  saveAnswers(dir, answers)
}
