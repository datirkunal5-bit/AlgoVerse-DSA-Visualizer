export const ARRAY_PRESETS = [
  { id: 'random', label: 'Random' },
  { id: 'nearly-sorted', label: 'Nearly Sorted' },
  { id: 'reversed', label: 'Reversed' },
  { id: 'few-unique', label: 'Few Unique' },
]

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function generateArray(size = 18, preset = 'random') {
  const safeSize = Math.max(4, Math.min(40, Math.round(size)))

  if (preset === 'reversed') {
    return Array.from({ length: safeSize }, (_, idx) =>
      Math.round(96 - (idx * 84) / Math.max(1, safeSize - 1)),
    )
  }

  if (preset === 'nearly-sorted') {
    const arr = Array.from({ length: safeSize }, (_, idx) =>
      Math.round(12 + (idx * 84) / Math.max(1, safeSize - 1)),
    )
    const swapCount = Math.max(1, Math.floor(safeSize / 5))
    for (let s = 0; s < swapCount; s += 1) {
      const i = randomInt(0, safeSize - 2)
      const j = Math.min(safeSize - 1, i + randomInt(1, 2))
      ;[arr[i], arr[j]] = [arr[j], arr[i]]
    }
    return arr
  }

  if (preset === 'few-unique') {
    const buckets = [20, 38, 56, 74, 92]
    return Array.from({ length: safeSize }, () => buckets[randomInt(0, buckets.length - 1)])
  }

  return Array.from({ length: safeSize }, () => randomInt(10, 98))
}

export function parseCustomArray(rawInput) {
  const trimmed = rawInput.trim()
  if (!trimmed) {
    return { error: 'Enter at least 2 numbers separated by commas or spaces.' }
  }

  const tokens = trimmed.split(/[\s,]+/).filter(Boolean)
  if (tokens.length < 2) {
    return { error: 'Enter at least 2 numbers to visualize sorting.' }
  }
  if (tokens.length > 40) {
    return { error: 'Please enter 40 numbers or fewer for clear visualization.' }
  }

  const values = []
  for (const token of tokens) {
    if (!/^-?\d+$/.test(token)) {
      return { error: `"${token}" is not a valid integer.` }
    }
    const num = Number(token)
    if (num < 1 || num > 100) {
      return { error: 'Keep all values between 1 and 100.' }
    }
    values.push(num)
  }

  return { values, error: null }
}
