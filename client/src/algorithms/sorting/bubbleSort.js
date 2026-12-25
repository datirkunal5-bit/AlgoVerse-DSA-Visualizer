export const BUBBLE_SORT_PSEUDOCODE = [
  'for i = 0 to n - 2:',
  '  swapped = false',
  '  for j = 0 to n - 2 - i:',
  '    if arr[j] > arr[j + 1]:',
  '      swap(arr[j], arr[j + 1])',
  '      swapped = true',
  '  if not swapped: break',
]

export function generateBubbleSortSteps(input) {
  const arr = [...input]
  const n = arr.length
  const steps = []
  const sorted = []
  let comparisons = 0
  let swaps = 0

  steps.push({
    array: [...arr],
    comparing: [],
    swapping: [],
    pivot: [],
    sorted: [],
    range: null,
    comparisons,
    swaps,
    activeLine: 1,
    note: 'Ready to run Bubble Sort.',
  })

  for (let i = 0; i < n - 1; i += 1) {
    let swapped = false
    for (let j = 0; j < n - 1 - i; j += 1) {
      comparisons += 1
      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        swapping: [],
        pivot: [],
        sorted: [...sorted],
        range: [0, n - 1 - i],
        comparisons,
        swaps,
        activeLine: 4,
        note: `Compare arr[${j}] (${arr[j]}) and arr[${j + 1}] (${arr[j + 1]}).`,
      })

      if (arr[j] > arr[j + 1]) {
        ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
        swaps += 1
        swapped = true
        steps.push({
          array: [...arr],
          comparing: [],
          swapping: [j, j + 1],
          pivot: [],
          sorted: [...sorted],
          range: [0, n - 1 - i],
          comparisons,
          swaps,
          activeLine: 5,
          note: `Swap ${arr[j + 1]} and ${arr[j]} so the larger moves right.`,
        })
      }
    }

    sorted.push(n - 1 - i)
    if (!swapped) {
      steps.push({
        array: [...arr],
        comparing: [],
        swapping: [],
        pivot: [],
        sorted: arr.map((_, idx) => idx),
        range: null,
        comparisons,
        swaps,
        activeLine: 7,
        note: 'No swaps in this pass — array is already sorted! Early exit.',
      })
      return steps
    }
  }

  steps.push({
    array: [...arr],
    comparing: [],
    swapping: [],
    pivot: [],
    sorted: arr.map((_, idx) => idx),
    range: null,
    comparisons,
    swaps,
    activeLine: 1,
    note: 'Bubble Sort complete! All elements are sorted.',
  })

  return steps
}
