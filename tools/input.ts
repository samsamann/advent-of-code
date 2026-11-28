import * as fs from 'node:fs'
import * as path from 'node:path'

export function readInput(dir: string): string {
  const flag = process.argv.find((arg) => arg === '--example' || arg.startsWith('--example='))
  const suffix = flag?.includes('=') ? flag.split('=')[1] : ''
  const name = flag ? `example${suffix}.txt` : 'input.txt'
  const file = path.join(dir, name)

  if (!fs.existsSync(file)) {
    console.error(`✖ ${path.relative(process.cwd(), file)} not found`)
    process.exit(1)
  }

  const content = fs.readFileSync(file, 'utf-8').replace(/\r?\n$/, '')
  if (content.length === 0) {
    console.warn(`⚠ ${name} is empty`)
  }
  return content
}
