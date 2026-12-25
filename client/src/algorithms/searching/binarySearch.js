export const BINARY_SEARCH_PSEUDOCODE = [
  'function binarySearch(arr, target):',
  '  low = 0, high = n - 1',
  '  while low <= high:',
  '    mid = floor((low + high) / 2)',
  '    if arr[mid] == target: return mid',
  '    if arr[mid] < target: low = mid + 1',
  '    else: high = mid - 1',
  '  return -1  // not found',
]

export function generateBinarySearchSteps(input, target) {
  const arr = [...input]
  const steps = []
  const eliminated = new Set()
  let low = 0
  let high = arr.length - 1
  let comparisons = 0

  steps.push({
    array: arr,
    target,
    current: null,
    low,
    mid: null,
    high,
    eliminated: [],
    checked: [],
    foundIndex: null,
    done: false,
    comparisons,
    activeLine: 2,
    note: `Ready to search for ${target} across sorted bounds [${low}..${high}].`,
  })

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)

    steps.push({
      array: arr,
      target,
      current: null,
      low,
      mid,
      high,
      eliminated: [...eliminated],
      checked: [],
      foundIndex: null,
      done: false,
      comparisons,
      activeLine: 4,
      note: `Compute mid = floor((${low} + ${high}) / 2) = ${mid} (value ${arr[mid]}).`,
    })

    comparisons += 1
    if (arr[mid] === target) {
      steps.push({
        array: arr,
        target,
        current: mid,
        low,
        mid,
        high,
        eliminated: [...eliminated],
        checked: [],
        foundIndex: mid,
        done: true,
        comparisons,
        activeLine: 5,
        note: `Found ${target} at index ${mid} in just ${comparisons} comparison${comparisons === 1 ? '' : 's'}!`,
      })
      return steps
    }

    if (arr[mid] < target) {
      for (let i = low; i <= mid; i += 1) eliminated.add(i)
      const nextLow = mid + 1
      steps.push({
        array: arr,
        target,
        current: mid,
        low: nextLow <= high ? nextLow : low,
        mid,
        high,
        eliminated: [...eliminated],
        checked: [],
        foundIndex: null,
        done: false,
        comparisons,
        activeLine: 6,
        note: `${arr[mid]} < ${target} — discard left half [${low}..${mid}], set low = ${nextLow}.`,
      })
      low = nextLow
    } else {
      for (let i = mid; i <= high; i += 1) eliminated.add(i)
      const nextHigh = mid - 1
      steps.push({
        array: arr,
        target,
        current: mid,
        low,
        mid,
        high: nextHigh >= low ? nextHigh : high,
        eliminated: [...eliminated],
        checked: [],
        foundIndex: null,
        done: false,
        comparisons,
        activeLine: 7,
        note: `${arr[mid]} > ${target} — discard right half [${mid}..${high}], set high = ${nextHigh}.`,
      })
      high = nextHigh
    }
  }

  steps.push({
    array: arr,
    target,
    current: null,
    low: null,
    mid: null,
    high: null,
    eliminated: arr.map((_, idx) => idx),
    checked: [],
    foundIndex: null,
    done: true,
    comparisons,
    activeLine: 8,
    note: `Search bounds crossed (low > high). Target ${target} is not in the array.`,
  })

  return steps
}
