import { motion } from 'framer-motion'
import {
  Keyboard,
  Pause,
  Play,
  RotateCcw,
  Search,
  Shuffle,
  SlidersHorizontal,
  StepBack,
  StepForward,
  Target,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { getSearchingAlgorithm, SEARCHING_ALGORITHMS } from '../algorithms/searching'
import { generateBinarySearchSteps } from '../algorithms/searching/binarySearch'
import { generateLinearSearchSteps } from '../algorithms/searching/linearSearch'
import {
  generateSearchArray,
  parseCustomSearchArray,
  parseTargetValue,
  pickMissingTarget,
} from '../algorithms/searching/presets'
import { SearchingCanvas } from '../components/searching/SearchingCanvas'
import { AlgorithmInspector } from '../components/sorting/AlgorithmInspector'

const MotionDiv = motion.div

const SPEED_OPTIONS = [
  { label: '0.25×', delayMs: 1100 },
  { label: '0.5×', delayMs: 750 },
  { label: '1×', delayMs: 450 },
  { label: '2×', delayMs: 220 },
  { label: '4×', delayMs: 90 },
]

function isArraySorted(arr) {
  for (let i = 1; i < arr.length; i += 1) {
    if (arr[i] < arr[i - 1]) return false
  }
  return true
}

export function SearchingVisualizerPage() {
  const [algorithmId, setAlgorithmId] = useState('binary')
  const [arraySize, setArraySize] = useState(14)
  const [sortedMode, setSortedMode] = useState(true)
  const [baseArray, setBaseArray] = useState(() => generateSearchArray(14, true))
  const [target, setTarget] = useState(() => baseArray[Math.min(9, baseArray.length - 1)])
  const [targetInput, setTargetInput] = useState(() =>
    String(baseArray[Math.min(9, baseArray.length - 1)]),
  )
  const [targetError, setTargetError] = useState(null)

  const [stepIndex, setStepIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speedIndex, setSpeedIndex] = useState(2)

  const [showCustomInput, setShowCustomInput] = useState(false)
  const [customInput, setCustomInput] = useState('6, 12, 19, 27, 34, 41, 55, 63, 72, 88')
  const [customError, setCustomError] = useState(null)

  const algorithm = useMemo(() => getSearchingAlgorithm(algorithmId), [algorithmId])
  const steps = useMemo(
    () => algorithm.generateSteps(baseArray, target),
    [algorithm, baseArray, target],
  )
  const maxStep = Math.max(0, steps.length - 1)
  const safeStepIndex = Math.min(stepIndex, maxStep)
  const currentFrame = steps[safeStepIndex]
  const isFinished = safeStepIndex >= maxStep
  const speed = SPEED_OPTIONS[speedIndex]

  const comparisonSummary = useMemo(() => {
    const linearSteps = generateLinearSearchSteps(baseArray, target)
    const sortedArray = isArraySorted(baseArray) ? baseArray : [...baseArray].sort((a, b) => a - b)
    const binarySteps = generateBinarySearchSteps(sortedArray, target)
    return {
      linear: linearSteps.at(-1)?.comparisons ?? 0,
      binary: binarySteps.at(-1)?.comparisons ?? 0,
      arrayWasSorted: isArraySorted(baseArray),
    }
  }, [baseArray, target])

  useEffect(() => {
    if (!isPlaying || isFinished) return undefined
    const timer = window.setTimeout(() => {
      setStepIndex((prev) => {
        const next = Math.min(prev + 1, maxStep)
        if (next >= maxStep) setIsPlaying(false)
        return next
      })
    }, speed.delayMs)
    return () => window.clearTimeout(timer)
  }, [isPlaying, isFinished, safeStepIndex, maxStep, speed.delayMs])

  const handleTogglePlay = useCallback(() => {
    if (isFinished) {
      setStepIndex(0)
      setIsPlaying(true)
      return
    }
    setIsPlaying((prev) => !prev)
  }, [isFinished])

  const handleStepForward = useCallback(() => {
    setIsPlaying(false)
    setStepIndex((prev) => Math.min(prev + 1, maxStep))
  }, [maxStep])

  const handleStepBack = useCallback(() => {
    setIsPlaying(false)
    setStepIndex((prev) => Math.max(prev - 1, 0))
  }, [])

  const handleReset = useCallback(() => {
    setIsPlaying(false)
    setStepIndex(0)
  }, [])

  useEffect(() => {
    function handleKeyDown(event) {
      const tag = event.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return

      if (event.code === 'Space') {
        event.preventDefault()
        handleTogglePlay()
      } else if (event.code === 'ArrowRight') {
        event.preventDefault()
        handleStepForward()
      } else if (event.code === 'ArrowLeft') {
        event.preventDefault()
        handleStepBack()
      } else if (event.key.toLowerCase() === 'r') {
        handleReset()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleTogglePlay, handleStepForward, handleStepBack, handleReset])

  function applyTarget(nextTarget) {
    setTarget(nextTarget)
    setTargetInput(String(nextTarget))
    setTargetError(null)
    setIsPlaying(false)
    setStepIndex(0)
  }

  function handleSelectAlgorithm(id) {
    setIsPlaying(false)
    setStepIndex(0)
    setAlgorithmId(id)
    if (id === 'binary' && !isArraySorted(baseArray)) {
      setSortedMode(true)
      setBaseArray((prev) => [...prev].sort((a, b) => a - b))
    }
  }

  function handleRegenerate(nextSize = arraySize, nextSorted = sortedMode) {
    const fresh = generateSearchArray(nextSize, algorithmId === 'binary' ? true : nextSorted)
    const picked = fresh[Math.floor(Math.random() * fresh.length)]
    setIsPlaying(false)
    setStepIndex(0)
    setBaseArray(fresh)
    setTarget(picked)
    setTargetInput(String(picked))
    setTargetError(null)
  }

  function handleToggleSorted() {
    if (algorithmId === 'binary') return
    const nextSorted = !sortedMode
    setSortedMode(nextSorted)
    handleRegenerate(arraySize, nextSorted)
  }

  function handleSizeChange(event) {
    const nextSize = Number(event.target.value)
    setArraySize(nextSize)
    handleRegenerate(nextSize, sortedMode)
  }

  function handleTargetSubmit(event) {
    event.preventDefault()
    const { value, error } = parseTargetValue(targetInput)
    if (error) {
      setTargetError(error)
      return
    }
    applyTarget(value)
  }

  function handlePickPresent() {
    const picked = baseArray[Math.floor(Math.random() * baseArray.length)]
    applyTarget(picked)
  }

  function handlePickMissing() {
    applyTarget(pickMissingTarget(baseArray))
  }

  function handleApplyCustomArray(event) {
    event.preventDefault()
    const { values, error } = parseCustomSearchArray(customInput)
    if (error) {
      setCustomError(error)
      return
    }
    const nextArr = algorithmId === 'binary' ? [...values].sort((a, b) => a - b) : values
    setCustomError(null)
    setIsPlaying(false)
    setStepIndex(0)
    setArraySize(nextArr.length)
    setSortedMode(isArraySorted(nextArr))
    setBaseArray(nextArr)
    if (!nextArr.includes(target)) {
      const fallback = nextArr[Math.floor(nextArr.length / 2)]
      setTarget(fallback)
      setTargetInput(String(fallback))
    }
    setShowCustomInput(false)
  }

  const resultLabel = !currentFrame.done
    ? 'Searching'
    : currentFrame.foundIndex !== null
      ? `Found @ ${currentFrame.foundIndex}`
      : 'Not Found'

  const resultColor = !currentFrame.done
    ? 'text-slate-700 dark:text-slate-200'
    : currentFrame.foundIndex !== null
      ? 'text-emerald-600 dark:text-emerald-400'
      : 'text-rose-600 dark:text-rose-400'

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
            Phase 4 · Interactive Lab
          </p>
          <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Searching Visualizer
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
            {algorithm.description}
          </p>
        </div>

        <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-500 lg:flex dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
          <Keyboard className="h-4 w-4 text-slate-400" />
          <span>
            <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              Space
            </kbd>{' '}
            play ·{' '}
            <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              ← →
            </kbd>{' '}
            step ·{' '}
            <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              R
            </kbd>{' '}
            reset
          </span>
        </div>
      </div>

      {/* Algorithm selector pills */}
      <div
        className="mt-7 flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Choose searching algorithm"
      >
        {SEARCHING_ALGORITHMS.map((algo) => {
          const isSelected = algo.id === algorithmId
          return (
            <button
              key={algo.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectAlgorithm(algo.id)}
              className={[
                'relative rounded-xl px-4 py-2 text-sm font-semibold transition-colors',
                isSelected
                  ? 'text-white dark:text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:bg-slate-800',
              ].join(' ')}
            >
              {isSelected && (
                <MotionDiv
                  layoutId="searching-algo-pill"
                  className="absolute inset-0 rounded-xl bg-slate-900 shadow-sm dark:bg-sky-500"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative z-10">{algo.name}</span>
            </button>
          )
        })}

        <span className="ml-auto hidden rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 sm:inline-flex dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
          {algorithmId === 'binary'
            ? 'Sorted array enforced for Binary Search'
            : sortedMode
              ? 'Sorted array'
              : 'Unsorted array'}
        </span>
      </div>

      {/* Main grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          {/* Telemetry strip */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Comparisons
              </p>
              <p className="mt-0.5 font-mono text-xl font-bold text-amber-600 tabular-nums dark:text-amber-400">
                {currentFrame.comparisons}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Status</p>
              <p className={`mt-0.5 font-mono text-lg font-bold sm:text-xl ${resultColor}`}>
                {resultLabel}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Frame</p>
              <p className="mt-0.5 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-white">
                {safeStepIndex}
                <span className="text-sm font-medium text-slate-400">/{maxStep}</span>
              </p>
            </div>
          </div>

          {/* Canvas */}
          <SearchingCanvas
            frame={currentFrame}
            algorithmId={algorithmId}
            onSelectTarget={applyTarget}
          />

          {/* Step narration */}
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 font-mono text-xs text-slate-700 shadow-sm sm:text-sm dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200">
            <span className="mr-2 font-semibold text-indigo-600 dark:text-indigo-400">Step:</span>
            {currentFrame.note}
          </div>

          {/* Target & playback controls */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900/80">
            {/* Target row */}
            <form
              onSubmit={handleTargetSubmit}
              className="mb-4 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4 dark:border-slate-800"
            >
              <label
                htmlFor="search-target"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                <Target className="h-4 w-4 text-sky-500" />
                Target:
              </label>
              <input
                id="search-target"
                type="text"
                inputMode="numeric"
                value={targetInput}
                onChange={(event) => {
                  setTargetInput(event.target.value)
                  if (targetError) setTargetError(null)
                }}
                className="w-24 rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm font-semibold text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400"
              >
                <Search className="h-3.5 w-3.5" />
                Set Target
              </button>
              <button
                type="button"
                onClick={handlePickPresent}
                className="rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Random Present
              </button>
              <button
                type="button"
                onClick={handlePickMissing}
                className="rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Missing Value
              </button>
              {targetError && (
                <p className="w-full text-xs font-medium text-rose-600 dark:text-rose-400">
                  {targetError}
                </p>
              )}
            </form>

            {/* Scrubber */}
            <div className="mb-4">
              <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <label htmlFor="search-scrubber" className="font-medium">
                  Timeline scrubber
                </label>
                <span className="font-mono tabular-nums">
                  {maxStep > 0 ? Math.round((safeStepIndex / maxStep) * 100) : 0}%
                </span>
              </div>
              <input
                id="search-scrubber"
                type="range"
                min={0}
                max={maxStep}
                value={safeStepIndex}
                onChange={(event) => {
                  setIsPlaying(false)
                  setStepIndex(Number(event.target.value))
                }}
                className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-sky-500 dark:bg-slate-800"
              />
            </div>

            {/* Playback buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-4 w-4" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" />
                      {isFinished ? 'Replay' : 'Play'}
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleStepBack}
                  disabled={safeStepIndex === 0}
                  aria-label="Step back"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <StepBack className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleStepForward}
                  disabled={isFinished}
                  aria-label="Step forward"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <StepForward className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleRegenerate(arraySize, sortedMode)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  New Array
                </button>
                <button
                  type="button"
                  onClick={() => setShowCustomInput((open) => !open)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Custom
                </button>
              </div>
            </div>

            {/* Sliders & sorted mode */}
            <div className="mt-5 grid gap-5 border-t border-slate-200 pt-4 sm:grid-cols-3 dark:border-slate-800">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="search-size"
                    className="font-semibold text-slate-600 dark:text-slate-300"
                  >
                    Array size
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
                    {arraySize}
                  </span>
                </div>
                <input
                  id="search-size"
                  type="range"
                  min={5}
                  max={24}
                  value={arraySize}
                  onChange={handleSizeChange}
                  className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-sky-500 dark:bg-slate-800"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="search-speed"
                    className="font-semibold text-slate-600 dark:text-slate-300"
                  >
                    Speed
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
                    {speed.label}
                  </span>
                </div>
                <input
                  id="search-speed"
                  type="range"
                  min={0}
                  max={SPEED_OPTIONS.length - 1}
                  step={1}
                  value={speedIndex}
                  onChange={(event) => setSpeedIndex(Number(event.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-sky-500 dark:bg-slate-800"
                />
              </div>

              <div className="flex flex-col justify-between">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Array order
                </span>
                <button
                  type="button"
                  onClick={handleToggleSorted}
                  disabled={algorithmId === 'binary'}
                  className="mt-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-left text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {algorithmId === 'binary'
                    ? 'Sorted (required)'
                    : sortedMode
                      ? 'Sorted (click to shuffle)'
                      : 'Unsorted (click to sort)'}
                </button>
              </div>
            </div>

            {showCustomInput && (
              <form
                onSubmit={handleApplyCustomArray}
                className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800"
              >
                <label
                  htmlFor="custom-search-array"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Custom values (integers -999 to 999, max 24 items)
                </label>
                <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                  <input
                    id="custom-search-array"
                    type="text"
                    value={customInput}
                    onChange={(event) => {
                      setCustomInput(event.target.value)
                      if (customError) setCustomError(null)
                    }}
                    className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400"
                  >
                    Apply Array
                  </button>
                </div>
                {customError && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                    {customError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Right sidebar */}
        <div className="lg:col-span-4">
          <AlgorithmInspector algorithm={algorithm} activeLine={currentFrame.activeLine} />
        </div>
      </div>

      {/* Head-to-head comparison card */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              Linear vs Binary comparison
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Total comparisons required to search for{' '}
              <span className="font-mono font-semibold text-slate-900 dark:text-white">
                {target}
              </span>{' '}
              across {baseArray.length} elements
              {!comparisonSummary.arrayWasSorted ? ' (Binary Search evaluated on sorted copy)' : ''}
              .
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {SEARCHING_ALGORITHMS.map((algo) => {
            const count = algo.id === 'linear' ? comparisonSummary.linear : comparisonSummary.binary
            const maxRef = Math.max(comparisonSummary.linear, comparisonSummary.binary, 1)
            const widthPct = Math.max(8, Math.round((count / maxRef) * 100))
            const isSelected = algo.id === algorithmId
            return (
              <button
                key={algo.id}
                type="button"
                onClick={() => handleSelectAlgorithm(algo.id)}
                className={[
                  'rounded-xl border p-4 text-left transition-colors',
                  isSelected
                    ? 'border-sky-400 bg-sky-50/70 dark:border-sky-500/50 dark:bg-sky-500/10'
                    : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100/80 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:bg-slate-800/40',
                ].join(' ')}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {algo.name}
                  </span>
                  <span className="font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-white">
                    {count} <span className="text-xs font-medium text-slate-500">checks</span>
                  </span>
                </div>
                <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      algo.id === 'binary' ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
                <p className="mt-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  Worst case: {algo.time.worst} · Space: {algo.space}
                </p>
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
