type CountResult = [number, number]

export function part1(input: string): number | string {
  const rows = input.split(/\n/)
  const groupResultMap = new Map<String, CountResult>()

  for (let index = 0; index < rows.length; index++) {
    const row = rows[index]?.trim() ?? ''
    if (row === '') {
      continue
    }
    const element = Number.parseInt(row)
    if (groupResultMap.has(row)) {
      const countResult = groupResultMap.get(row)
      if (countResult) {
        countResult[1]++
      }
    } else {
      groupResultMap.set(row, [element, 1])
    }
  }

  const groupResults = groupResultMap.values().toArray()
  groupResults.sort((a, b) => b[1] - a[1])



  return groupResults[0]![0] * groupResults[1]![0] * groupResults[2]![0]
}

export function part2(input: string): number | string {
  const rows = input.split(/\n/)
  const groupResultMap = new Map<String, CountResult>()

  for (let index = 0; index < rows.length; index++) {
    const row = rows[index]?.trim() ?? ''
    if (row === '') {
      continue
    }
    const element = Number.parseInt(row)
    if (groupResultMap.has(row)) {
      const countResult = groupResultMap.get(row)
      if (countResult) {
        countResult[1]++
      }
    } else {
      groupResultMap.set(row, [element, 1])
    }
  }

  const groupResults = groupResultMap.values().toArray()
  groupResults.sort((a, b) => a[1] - b[1])

  return groupResults[0]![0] * groupResults[1]![0] * groupResults[2]![0]
}
