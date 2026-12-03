export function part1(input: string): number | string {
  const rows = input.split('\n')

  const map: string[][] = [];
  for (let y = 0; y < rows.length; y++) {
    const row = rows[y]
    if (!row) {
      continue
    }
    map.push([])
    const cols = row.split('');
    for (let x = 0; x < cols.length; x++) {
      const col = cols[x];
      if (!col) {
        continue
      }
      map.at(y)?.push(col)
    }
  }


  let countSquares = 0
  for (let y = 0; y < map.length; y++) {
    const row = map.at(y)!
    for (let x = 0; x < row.length; x++) {
      const tree = row[x];
      if (tree !== '#') {
        continue
      }


      for (let distance = 1; distance + x < row.length; distance++) {
        const isTree = row.at(distance + x)
        if (isTree && isTree === '#') {
          const nextYTree = map.at(y + distance)?.at(x + distance)
          if (nextYTree && nextYTree === '#') {
            const nextYBackX = map.at(y + distance)?.at(x)
            if (nextYBackX && nextYBackX === '#') {
              countSquares++
            }
          }
        } 
      }
    }
  }

  return countSquares
}

export function part2(input: string): number | string {
  return 0
}
