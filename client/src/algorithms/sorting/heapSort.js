export const HEAP_SORT_PSEUDOCODE = [
  'for i = floor(n/2) - 1 down to 0:',
  '  heapify(arr, n, i)  // build max heap',
  'for end = n - 1 down to 1:',
  '  swap(arr[0], arr[end])',
  '  heapify(arr, end, 0)',
  '// sift down larger child while',
  '// parent < child in heap range',
]

export function generateHeapSortSteps(input) {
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
    range: [0, n - 1],
    comparisons,
    swaps,
    activeLine: 1,
    note: 'Ready to run Heap Sort (build max-heap, then extract max).',
  })

  function heapify(heapSize, root) {
    let largest = root
    const left = 2 * root + 1
    const right = 2 * root + 2

    if (left < heapSize) {
      comparisons += 1
      steps.push({
        array: [...arr],
        comparing: [left, largest],
        swapping: [],
        pivot: [root],
        sorted: [...sorted],
        range: [0, heapSize - 1],
        comparisons,
        swaps,
        activeLine: 6,
        note: `Compare left child arr[${left}] (${arr[left]}) with arr[${largest}] (${arr[largest]}).`,
      })
      if (arr[left] > arr[largest]) largest = left
    }

    if (right < heapSize) {
      comparisons += 1
      steps.push({
        array: [...arr],
        comparing: [right, largest],
        swapping: [],
        pivot: [root],
        sorted: [...sorted],
        range: [0, heapSize - 1],
        comparisons,
        swaps,
        activeLine: 6,
        note: `Compare right child arr[${right}] (${arr[right]}) with arr[${largest}] (${arr[largest]}).`,
      })
      if (arr[right] > arr[largest]) largest = right
    }

    if (largest !== root) {
      ;[arr[root], arr[largest]] = [arr[largest], arr[root]]
      swaps += 1
      steps.push({
        array: [...arr],
        comparing: [],
        swapping: [root, largest],
        pivot: [],
        sorted: [...sorted],
        range: [0, heapSize - 1],
        comparisons,
        swaps,
        activeLine: 7,
        note: `Sift down: swap parent ${arr[largest]} with larger child ${arr[root]}.`,
      })
      heapify(heapSize, largest)
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i -= 1) {
    steps.push({
      array: [...arr],
      comparing: [],
      swapping: [],
      pivot: [i],
      sorted: [...sorted],
      range: [0, n - 1],
      comparisons,
      swaps,
      activeLine: 2,
      note: `Build max-heap: heapify subtree rooted at index ${i}.`,
    })
    heapify(n, i)
  }

  for (let end = n - 1; end > 0; end -= 1) {
    ;[arr[0], arr[end]] = [arr[end], arr[0]]
    swaps += 1
    sorted.push(end)

    steps.push({
      array: [...arr],
      comparing: [],
      swapping: [0, end],
      pivot: [],
      sorted: [...sorted],
      range: [0, end - 1],
      comparisons,
      swaps,
      activeLine: 4,
      note: `Extract max ${arr[end]} to sorted position ${end}.`,
    })

    steps.push({
      array: [...arr],
      comparing: [],
      swapping: [],
      pivot: [0],
      sorted: [...sorted],
      range: [0, end - 1],
      comparisons,
      swaps,
      activeLine: 5,
      note: `Restore max-heap property across range [0..${end - 1}].`,
    })
    heapify(end, 0)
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
    note: 'Heap Sort complete! All elements are sorted.',
  })

  return steps
}
