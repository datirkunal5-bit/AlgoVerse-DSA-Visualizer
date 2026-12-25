export const QUICK_SORT_PSEUDOCODE = [
  'function quickSort(arr, low, high):',
  '  if low >= high: return',
  '  pivot = arr[high], i = low - 1',
  '  for j = low to high - 1:',
  '    if arr[j] <= pivot:',
  '      i++; swap(arr[i], arr[j])',
  '  swap(arr[i + 1], arr[high])',
  '  recurse left & right partitions',
]

export function generateQuickSortSteps(input) {
  const arr = [...input]
  const n = arr.length
  const steps = []
  const sortedSet = new Set()
  let comparisons = 0
  let swaps = 0

  steps.push({
    array: [...arr],
    comparing: [],
    swapping: [],
    pivot: [],
    sorted: [],
    range: [0, n - 1],
    comparisons,
    swaps,
    activeLine: 1,
    note: 'Ready to run Quick Sort (Lomuto partition scheme).',
  })

  function partition(low, high) {
    const pivotVal = arr[high]
    let i = low - 1

    steps.push({
      array: [...arr],
      comparing: [],
      swapping: [],
      pivot: [high],
      sorted: [...sortedSet],
      range: [low, high],
      comparisons,
      swaps,
      activeLine: 3,
      note: `Choose pivot arr[${high}] = ${pivotVal} for [${low}..${high}].`,
    })

    for (let j = low; j < high; j += 1) {
      comparisons += 1
      steps.push({
        array: [...arr],
        comparing: [j],
        swapping: [],
        pivot: [high],
        sorted: [...sortedSet],
        range: [low, high],
        comparisons,
        swaps,
        activeLine: 5,
        note: `Compare arr[${j}] (${arr[j]}) with pivot (${pivotVal}).`,
      })

      if (arr[j] <= pivotVal) {
        i += 1
        if (i !== j) {
          ;[arr[i], arr[j]] = [arr[j], arr[i]]
          swaps += 1
          steps.push({
            array: [...arr],
            comparing: [],
            swapping: [i, j],
            pivot: [high],
            sorted: [...sortedSet],
            range: [low, high],
            comparisons,
            swaps,
            activeLine: 6,
            note: `Move ${arr[i]} left of partition boundary (swap ${i} and ${j}).`,
          })
        }
      }
    }

    const pivotFinal = i + 1
    if (pivotFinal !== high) {
      ;[arr[pivotFinal], arr[high]] = [arr[high], arr[pivotFinal]]
      swaps += 1
    }
    sortedSet.add(pivotFinal)

    steps.push({
      array: [...arr],
      comparing: [],
      swapping: pivotFinal !== high ? [pivotFinal, high] : [],
      pivot: [pivotFinal],
      sorted: [...sortedSet],
      range: [low, high],
      comparisons,
      swaps,
      activeLine: 7,
      note: `Pivot ${pivotVal} is now locked at its final sorted index ${pivotFinal}.`,
    })

    return pivotFinal
  }

  function quickSort(low, high) {
    if (low > high) return
    if (low === high) {
      sortedSet.add(low)
      return
    }
    const p = partition(low, high)
    steps.push({
      array: [...arr],
      comparing: [],
      swapping: [],
      pivot: [p],
      sorted: [...sortedSet],
      range: null,
      comparisons,
      swaps,
      activeLine: 8,
      note: `Recurse on partitions left of ${p} and right of ${p}.`,
    })
    quickSort(low, p - 1)
    quickSort(p + 1, high)
  }

  quickSort(0, n - 1)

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
    note: 'Quick Sort complete! All elements are sorted.',
  })

  return steps
}
