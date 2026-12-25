export const SELECTION_SORT_PSEUDOCODE = [
  'for i = 0 to n - 2:',
  '  minIdx = i',
  '  for j = i + 1 to n - 1:',
  '    if arr[j] < arr[minIdx]:',
  '      minIdx = j',
  '  if minIdx != i:',
  '    swap(arr[i], arr[minIdx])',
]

export function generateSelectionSortSteps(input) {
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
    note: 'Ready to run Selection Sort.',
  })

  for (let i = 0; i < n - 1; i += 1) {
    let minIdx = i
    steps.push({
      array: [...arr],
      comparing: [],
      swapping: [],
      pivot: [minIdx],
      sorted: [...sorted],
      range: [i, n - 1],
      comparisons,
      swaps,
      activeLine: 2,
      note: `Start pass ${i + 1}: assume minimum is arr[${minIdx}] (${arr[minIdx]}).`,
    })

    for (let j = i + 1; j < n; j += 1) {
      comparisons += 1
      steps.push({
        array: [...arr],
        comparing: [j],
        swapping: [],
        pivot: [minIdx],
        sorted: [...sorted],
        range: [i, n - 1],
        comparisons,
        swaps,
        activeLine: 4,
        note: `Compare candidate arr[${j}] (${arr[j]}) with min arr[${minIdx}] (${arr[minIdx]}).`,
      })

      if (arr[j] < arr[minIdx]) {
        minIdx = j
        steps.push({
          array: [...arr],
          comparing: [],
          swapping: [],
          pivot: [minIdx],
          sorted: [...sorted],
          range: [i, n - 1],
          comparisons,
          swaps,
          activeLine: 5,
          note: `New minimum found at index ${minIdx} (${arr[minIdx]}).`,
        })
      }
    }

    if (minIdx !== i) {
      ;[arr[i], arr[minIdx]] = [arr[minIdx], arr[i]]
      swaps += 1
      steps.push({
        array: [...arr],
        comparing: [],
        swapping: [i, minIdx],
        pivot: [],
        sorted: [...sorted],
        range: [i, n - 1],
        comparisons,
        swaps,
        activeLine: 7,
        note: `Swap minimum ${arr[i]} into sorted position ${i}.`,
      })
    }

    sorted.push(i)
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
    note: 'Selection Sort complete! All elements are sorted.',
  })

  return steps
}
