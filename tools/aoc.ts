import * as path from 'node:path'
import { fail, ROOT } from './args.ts'

const BASE_URL = 'https://adventofcode.com'
const USER_AGENT = 'github.com/samsamann/advent-of-code'

export function puzzleUrl(year: number, puzzle: number): string {
  return `${BASE_URL}/${year}/day/${puzzle}`
}

export function assertUnlocked(year: number, puzzle: number): void {
  const unlock = new Date(Date.UTC(year, 11, puzzle, 5))
  if (Date.now() < unlock.getTime()) {
    fail(`Puzzle ${puzzle} is not unlocked yet. It unlocks on ${unlock.toLocaleString('de-CH')}.`)
  }
}

function session(): string {
  try {
    process.loadEnvFile(path.join(ROOT, '.env'))
  } catch {}
  const value = process.env.AOC_SESSION?.trim()
  if (!value) {
    fail('AOC_SESSION is not set. Copy .env.example to .env and paste your session cookie.')
  }
  return value
}

export async function aocRequest(
  year: number,
  puzzle: number,
  suffix: '' | '/input' | '/answer',
  form?: Record<string, string>,
): Promise<Response> {
  const headers: Record<string, string> = { Cookie: `session=${session()}`, 'User-Agent': USER_AGENT }
  if (!form) {
    return fetch(`${puzzleUrl(year, puzzle)}${suffix}`, { headers })
  }
  headers['Content-Type'] = 'application/x-www-form-urlencoded'
  return fetch(`${puzzleUrl(year, puzzle)}${suffix}`, {
    method: 'POST',
    headers,
    body: new URLSearchParams(form).toString(),
  })
}

export function failResponse(action: string, response: Response, body: string): never {
  const reason =
    response.status === 404
      ? 'no puzzle with this number'
      : response.status === 400 || response.status === 500
        ? 'session cookie invalid or expired, update AOC_SESSION in .env'
        : `HTTP ${response.status}`
  const detail = body.trimStart().startsWith('<') ? '' : `\n  ${body.split('\n')[0]}`
  fail(`${action} failed: ${reason}${detail}`)
}

export function articleText(html: string): string {
  const article = html.match(/<article[^>]*>([\s\S]*?)<\/article>/)?.[1] ?? ''
  return article
    .replace(/<[^>]+>/g, '')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()
}

export function solvedAnswers(html: string): string[] {
  return [...html.matchAll(/Your puzzle answer was <code>([^<]*)<\/code>/g)].map((m) => m[1]!)
}
