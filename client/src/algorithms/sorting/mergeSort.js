export const MERGE_SORT_PSEUDOCODE = [
  'function mergeSort(arr, left, right):',
  '  if left >= right: return',
  '  mid = floor((left + right) / 2)',
  '  mergeSort(arr, left, mid)',
  '  mergeSort(arr, mid + 1, right)',
  '  merge(arr, left, mid, right)',
  '  // copy smallest head element back',
]

export function generateMergeSortSteps(input) {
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
    sorted: [],
    range: [0, n - 1],
    comparisons,
    swaps,
    activeLine: 1,
    note: 'Ready to run Merge Sort (divide and conquer).',
  })

  function merge(left, mid, right) {
    const leftArr = arr.slice(left, mid + 1)
    const rightArr = arr.slice(mid + 1, right + 1)
    let i = 0
    let j = 0
    let k = left

    steps.push({
      array: [...arr],
      comparing: [],
      swapping: [],
      pivot: [mid],
      sorted: [],
      range: [left, right],
      comparisons,
      swaps,
      activeLine: 6,
      note: `Merge subarrays [${left}..${mid}] and [${mid + 1}..${right}].`,
    })

    while (i < leftArr.length && j < rightArr.length) {
      comparisons += 1
      steps.push({
        array: [...arr],
        comparing: [left + i, mid + 1 + j],
        swapping: [],
        pivot: [k],
        sorted: [],
        range: [left, right],
        comparisons,
        swaps,
        activeLine: 7,
        note: `Compare ${leftArr[i]} (left) and ${rightArr[j]} (right).`,
      })

      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i]
        swaps += 1
        steps.push({
          array: [...arr],
          comparing: [],
          swapping: [k],
          pivot: [],
          sorted: [],
          range: [left, right],
          comparisons,
          swaps,
          activeLine: 7,
          note: `Write ${leftArr[i]} to index ${k}.`,
        })
        i += 1
      } else {
        arr[k] = rightArr[j]
        swaps += 1
        steps.push({
          array: [...arr],
          comparing: [],
          swapping: [k],
          pivot: [],
          sorted: [],
          range: [left, right],
          comparisons,
          swaps,
          activeLine: 7,
          note: `Write ${rightArr[j]} to index ${k}.`,
        })
        j += 1
      }
      k += 1
    }

    while (i < leftArr.length) {
      arr[k] = leftArr[i]
      swaps += 1
      steps.push({
        array: [...arr],
        comparing: [],
        swapping: [k],
        pivot: [],
        sorted: [],
        range: [left, right],
        comparisons,
        swaps,
        activeLine: 7,
        note: `Copy remaining left value ${leftArr[i]} to index ${k}.`,
      })
      i += 1
      k += 1
    }

    while (j < rightArr.length) {
      arr[k] = rightArr[j]
      swaps += 1
      steps.push({
        array: [...arr],
        comparing: [],
        swapping: [k],
        pivot: [],
        sorted: [],
        range: [left, right],
        comparisons,
        swaps,
        activeLine: 7,
        note: `Copy remaining right value ${rightArr[j]} to index ${k}.`,
      })
      j += 1
      k += 1
    }
  }

  function mergeSort(left, right) {
    if (left >= right) return
    const mid = Math.floor((left + right) / 2)
    steps.push({
      array: [...arr],
      comparing: [],
      swapping: [],
      pivot: [mid],
      sorted: [],
      range: [left, right],
      comparisons,
      swaps,
      activeLine: 3,
      note: `Split [${left}..${right}] at midpoint ${mid}.`,
    })
    mergeSort(left, mid)
    mergeSort(mid + 1, right)
    merge(left, mid, right)
  }

  mergeSort(0, n - 1)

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
    note: 'Merge Sort complete! All elements are sorted.',
  })

  return steps
}
