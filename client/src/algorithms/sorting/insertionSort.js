export const INSERTION_SORT_PSEUDOCODE = [
  'for i = 1 to n - 1:',
  '  key = arr[i]',
  '  j = i - 1',
  '  while j >= 0 and arr[j] > key:',
  '    arr[j + 1] = arr[j]',
  '    j = j - 1',
  '  arr[j + 1] = key',
]

export function generateInsertionSortSteps(input) {
  const arr = [...input]
  const n = arr.length
  const steps = []
  let comparisons = 0
  let swaps = 0

  steps.push({
    array: [...arr],
    comparing: [],
    swapping: [],
    pivot: [],
    sorted: n > 0 ? [0] : [],
    range: null,
    comparisons,
    swaps,
    activeLine: 1,
    note: 'Ready to run Insertion Sort. Index 0 starts as the sorted prefix.',
  })

  for (let i = 1; i < n; i += 1) {
    const key = arr[i]
    let j = i - 1
    const prefix = Array.from({ length: i }, (_, idx) => idx)

    steps.push({
      array: [...arr],
      comparing: [],
      swapping: [],
      pivot: [i],
      sorted: prefix,
      range: [0, i],
      comparisons,
      swaps,
      activeLine: 2,
      note: `Select key arr[${i}] = ${key} to insert into sorted prefix.`,
    })

    while (j >= 0) {
      comparisons += 1
      steps.push({
        array: [...arr],
        comparing: [j],
        swapping: [],
        pivot: [j + 1],
        sorted: Array.from({ length: i }, (_, idx) => idx).filter((idx) => idx !== j),
        range: [0, i],
        comparisons,
        swaps,
        activeLine: 4,
        note: `Compare arr[${j}] (${arr[j]}) with key (${key}).`,
      })

      if (arr[j] > key) {
        arr[j + 1] = arr[j]
        swaps += 1
        steps.push({
          array: [...arr],
          comparing: [],
          swapping: [j, j + 1],
          pivot: [],
          sorted: Array.from({ length: i }, (_, idx) => idx).filter(
            (idx) => idx !== j && idx !== j + 1,
          ),
          range: [0, i],
          comparisons,
          swaps,
          activeLine: 5,
          note: `Shift ${arr[j]} right to index ${j + 1}.`,
        })
        j -= 1
      } else {
        break
      }
    }

    arr[j + 1] = key
    swaps += 1
    steps.push({
      array: [...arr],
      comparing: [],
      swapping: [],
      pivot: [j + 1],
      sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
      range: [0, i],
      comparisons,
      swaps,
      activeLine: 7,
      note: `Insert key ${key} at index ${j + 1}.`,
    })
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
    note: 'Insertion Sort complete! All elements are sorted.',
  })

  return steps
}
