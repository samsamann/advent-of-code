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
  let instructions = input.split('');
  let trackedWaypoint = 'r'

  let distance = 0
  let length = 6

  while (instructions.length > 0) {
    const count = instructions.filter((i) => i === trackedWaypoint).length;
    distance += length + (count > 1 ? (count - 1) * 6 : 0);
    instructions = instructions.filter((i) => i !== trackedWaypoint)

    const currentPos = waypoints.indexOf(trackedWaypoint)!
    length = 6
    for (let index = 1; index <= waypoints.length; index++) {
      const element = waypoints.at(currentPos - index)
      if (element && instructions.includes(element)) {
        trackedWaypoint = element
        length -= index
        break
      }
    }
  }
  return distance
}
