type SetButton = {
  type: 'set'
  label: string
  val: number
}

type MultiplyButton = {
  type: 'multiply'
  label: string
  val: number
}

type DivideButton = {
  type: 'divide'
  label: string
  val: number
}
type ReplaceButton = {
  type: 'replace'
  label: string
  oldVal: number
  newVal: number
}

type OctButton = {
  type: 'oct'
  label: string
}

type BkspButton = {
  type: 'bksp'
  label: string
}


type Button = SetButton | MultiplyButton | DivideButton | ReplaceButton | OctButton | BkspButton

const regex = /\[(\d+|\*\d+|\/\d+|\d+->\d+|oct|bksp)\]/g

export function part1(input: string): number | string {
  const buttons = parseInput(input)

  const sum = new Set<number>();
  for (let count = 1; count <= 3; count++) {
    for (let c = 0; c < buttons.length ** count; c++) {
      let currentVal = 0
      const pressedButtons: string[] = []
      for (let pos = count - 1; pos >= 0; pos--) {
        const t = Math.floor(c / (buttons.length ** pos)) % buttons.length
        console.log(`c: ${c} pos: ${pos} = t: ${t}`)
        const currentButton = buttons.at(t)!
        currentVal = pressButton(currentVal, currentButton)
        pressedButtons.push(`[${currentButton.type}: ${currentButton.label}]`)
      }
      sum.add(currentVal)
      console.log(`val ${currentVal} -> ${pressedButtons.join(' | ')}`)
      console.log('-----------------------')
    }
  }
  return sum.values().reduce((p, c) => p + c)
}

const MAX_VAL = 9999

export function part2(input: string): number | string {
  const buttons = parseInput(input)

  const sum = new Set<number>();

  
  for (let index = 0; index < buttons.length; index++) {
    next([...buttons], 0, buttons[0]!, sum)
  }
  return sum.values().reduce((p, c) => p + c)
}

function next(buttons: Button[], currentVal: number, currentButton: Button, numbers: Set<number>) {
  const newVal = pressButton(currentVal, currentButton)
  if (newVal === 0 || newVal > MAX_VAL || numbers.has(newVal)) {
    return
  }
  numbers.add(newVal)

  for (let index = 0; index < buttons.length; index++) {
    next(buttons, newVal, buttons[index]!, numbers)
  } 
}


function parseInput(input: string): Button[] {
  return [...input.matchAll(regex)].map((r) => mapStringToButton(r[1] ?? ''))
}

function mapStringToButton(input: string): Button {
  if (input === 'bksp') {
       return { type: 'bksp', label: input }
    } else if (input === 'oct') {
      return { type: 'oct', label: input }
    } else if (input.includes('->')) {
      return { type: 'replace', label: input, oldVal: Number.parseInt(input.substring(0, input.indexOf('-'))), newVal: Number.parseInt(input.substring(input.indexOf('>') + 1))}
    } else if (input.includes('*')) {
      return { type: 'multiply', label: input, val: Number.parseInt(input.substring(1))  }
    } else if (input.includes('/')) {
      return { type: 'divide', label: input, val: Number.parseInt(input.substring(1)) }
    } else if (input.match(/^\d+$/)) {
      return { type: 'set', label: input, val: Number.parseInt(input) }
    } else {
      throw new Error('could not parse button: ' + input)
    }
}

function pressButton(currentVal: number, button: Button): number {
  switch (button.type) {
    case 'set':
      return currentVal * 10 + button.val
    case "multiply":
      return currentVal * button.val
    case "divide":
      return Math.floor(currentVal / button.val)
    case "replace":
      return Number.parseInt(currentVal.toString().replaceAll(button.oldVal.toString(), button.newVal.toString()))
    case "oct":
      return Number.parseInt(currentVal.toString(8))
    case "bksp":
      return Math.floor(currentVal / 10)
    default:
      return currentVal
  }
}
