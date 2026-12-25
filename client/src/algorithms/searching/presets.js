export function generateSearchArray(size = 14, sorted = true) {
  const safeSize = Math.max(4, Math.min(24, Math.round(size)))
  const pool = new Set()

  while (pool.size < safeSize) {
    pool.add(Math.floor(Math.random() * 94) + 5)
  }

  const arr = [...pool]
  if (sorted) {
    arr.sort((a, b) => a - b)
  }
  return arr
}

export function pickMissingTarget(arr) {
  const set = new Set(arr)
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const candidate = Math.floor(Math.random() * 94) + 5
    if (!set.has(candidate)) return candidate
  }
  return Math.max(...arr, 0) + 5
}

export function parseCustomSearchArray(rawInput) {
  const trimmed = rawInput.trim()
  if (!trimmed) {
    return { error: 'Enter at least 2 integers separated by commas or spaces.' }
  }

  const tokens = trimmed.split(/[\s,]+/).filter(Boolean)
  if (tokens.length < 2) {
    return { error: 'Enter at least 2 numbers to visualize searching.' }
  }
  if (tokens.length > 24) {
    return { error: 'Please enter 24 numbers or fewer for clear cell display.' }
  }

  const values = []
  for (const token of tokens) {
    if (!/^-?\d+$/.test(token)) {
      return { error: `"${token}" is not a valid integer.` }
    }
    const num = Number(token)
    if (num < -999 || num > 999) {
      return { error: 'Keep all values between -999 and 999.' }
    }
    values.push(num)
  }

  return { values, error: null }
}

export function parseTargetValue(rawValue) {
  const trimmed = String(rawValue).trim()
  if (!/^-?\d+$/.test(trimmed)) {
    return { error: 'Enter a valid integer target.' }
  }
  const num = Number(trimmed)
  if (num < -999 || num > 999) {
    return { error: 'Target must be between -999 and 999.' }
  }
  return { value: num, error: null }
}
