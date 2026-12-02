const waypoints = [
  'r',
  'o',
  'y',
  'g',
  'b',
  'v'
]

export function part1(input: string): number | string {
  const instructions = input.split('');

  let distance = 0
  let waypointPos = 0
  for (let pos = 0; pos < instructions.length; pos++) {
    const instruction = instructions[pos];
    if (!instruction) {
      break
    }

    const sub = waypoints.slice(waypointPos + 1);
    const currentPos = sub.indexOf(instruction)
    if (currentPos == -1) {
      const oldWaypoints = waypointPos
      waypointPos = waypoints.indexOf(instruction)
      distance += waypoints.length - oldWaypoints + waypointPos
    } else {
      waypointPos = waypointPos + currentPos + 1
      distance += currentPos + 1
    }
  }

  return distance
}

export function part2(input: string): number | string {
  return 0
}
