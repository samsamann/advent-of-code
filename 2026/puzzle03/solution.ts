import { group } from "console";

export function part1(input: string): number | string {
  const map = createGrid(input)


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
  const grid = createGrid(input);

  let countSquares = 0
  for (let y = 0; y < grid.length; y++) {
    const row = grid.at(y)!;
    
    for (let x = 0; x < row.length; x++) {
      const cell = row[x];
      if (cell !== '#') {
        continue
      }
      
      for (let k = 0; y + k < row.length; k++) {
        const nextRow = grid[y + k]
        for (let i = 1; x + i < grid.length; i++) {
          const nextCell = nextRow?.[x + i]
          if (nextCell && nextCell === '#' && x + i - k >= 0) {
            const nextYTree = grid.at(y + k + i)?.at(x + i - k)
            if (nextYTree && nextYTree === '#' && x - k >= 0) {
              const nextYBackX = grid.at(y + i)?.at(x - k)
              if (nextYBackX && nextYBackX === '#') {
                countSquares++
              }
          }
        }
        }
      }
    }
  }

  return countSquares
}


function createGrid(input: string): string[][] {
  const rows = input.split('\n')

  const gird: string[][] = [];
  for (let y = 0; y < rows.length; y++) {
    const row = rows[y]
    if (!row) {
      continue
    }
    gird.push([])
    const cols = row.split('');
    for (let x = 0; x < cols.length; x++) {
      const col = cols[x];
      if (!col) {
        continue
      }
      gird.at(y)?.push(col)
    }
  }
  return gird
}
