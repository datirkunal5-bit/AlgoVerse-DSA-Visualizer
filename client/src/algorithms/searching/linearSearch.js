export const LINEAR_SEARCH_PSEUDOCODE = [
  'function linearSearch(arr, target):',
  '  for i = 0 to n - 1:',
  '    if arr[i] == target:',
  '      return i  // found',
  '  return -1     // not found',
]

export function generateLinearSearchSteps(input, target) {
  const arr = [...input]
  const steps = []
  const checked = []
  let comparisons = 0

  steps.push({
    array: arr,
    target,
    current: null,
    low: null,
    mid: null,
    high: null,
    eliminated: [],
    checked: [],
    foundIndex: null,
    done: false,
    comparisons,
    activeLine: 1,
    note: `Ready to scan sequentially for target ${target}.`,
  })

  for (let i = 0; i < arr.length; i += 1) {
    comparisons += 1
    steps.push({
      array: arr,
      target,
      current: i,
      low: null,
      mid: null,
      high: null,
      eliminated: [...checked],
      checked: [...checked],
      foundIndex: null,
      done: false,
      comparisons,
      activeLine: 3,
      note: `Check index ${i}: is ${arr[i]} == ${target}?`,
    })

    if (arr[i] === target) {
      steps.push({
        array: arr,
        target,
        current: i,
        low: null,
        mid: null,
        high: null,
        eliminated: [...checked],
        checked: [...checked],
        foundIndex: i,
        done: true,
        comparisons,
        activeLine: 4,
        note: `Found ${target} at index ${i} after ${comparisons} comparison${comparisons === 1 ? '' : 's'}!`,
      })
      return steps
    }

    checked.push(i)
  }

  steps.push({
    array: arr,
    target,
    current: null,
    low: null,
    mid: null,
    high: null,
    eliminated: [...checked],
    checked: [...checked],
    foundIndex: null,
    done: true,
    comparisons,
    activeLine: 5,
    note: `Target ${target} not found after checking all ${arr.length} elements.`,
  })

  return steps
}
