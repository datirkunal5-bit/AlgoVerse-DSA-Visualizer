/**
 * Generates deterministic Bubble Sort animation frames for the landing page preview.
 * Kept pure and separate from React UI components.
 */
export const DEFAULT_PREVIEW_ARRAY = [42, 78, 25, 92, 54, 18, 66, 35, 84, 49]

export function generateShuffledArray(size = 10) {
  const pool = [18, 24, 31, 38, 45, 52, 59, 66, 73, 80, 87, 94]
  const chosen = pool.slice(0, size)
  for (let i = chosen.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[chosen[i], chosen[j]] = [chosen[j], chosen[i]]
  }
  return chosen
}

export function buildBubbleSortSteps(initialValues) {
  const arr = [...initialValues]
  const steps = []
  const sorted = []
  let comparisons = 0
  let swaps = 0

  steps.push({
    array: [...arr],
    comparing: [],
    swapping: [],
    sorted: [],
    comparisons,
    swaps,
    note: 'Ready — press Play or Step to run Bubble Sort',
  })

  for (let i = 0; i < arr.length - 1; i += 1) {
    let swappedInPass = false
    for (let j = 0; j < arr.length - 1 - i; j += 1) {
      comparisons += 1
      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        swapping: [],
        sorted: [...sorted],
        comparisons,
        swaps,
        note: `Compare index ${j} (${arr[j]}) and ${j + 1} (${arr[j + 1]})`,
      })

      if (arr[j] > arr[j + 1]) {
        ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
        swaps += 1
        swappedInPass = true
        steps.push({
          array: [...arr],
          comparing: [],
          swapping: [j, j + 1],
          sorted: [...sorted],
          comparisons,
          swaps,
          note: `Swap ${arr[j + 1]} and ${arr[j]}`,
        })
      }
    }

    sorted.push(arr.length - 1 - i)
    if (!swappedInPass) {
      for (let k = arr.length - 2 - i; k >= 0; k -= 1) {
        sorted.push(k)
      }
      break
    }
  }

  if (sorted.length < arr.length && !sorted.includes(0)) {
    sorted.push(0)
  }

  steps.push({
    array: [...arr],
    comparing: [],
    swapping: [],
    sorted: arr.map((_, idx) => idx),
    comparisons,
    swaps,
    note: 'Sorted! All elements are in ascending order.',
  })

  return steps
}
