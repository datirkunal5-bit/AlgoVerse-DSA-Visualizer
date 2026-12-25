import { motion } from 'framer-motion'
import {
  Keyboard,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  StepBack,
  StepForward,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { getSortingAlgorithm, SORTING_ALGORITHMS } from '../algorithms/sorting'
import { ARRAY_PRESETS, generateArray, parseCustomArray } from '../algorithms/sorting/presets'
import { AlgorithmInspector } from '../components/sorting/AlgorithmInspector'
import { SortingCanvas } from '../components/sorting/SortingCanvas'

const MotionDiv = motion.div

const SPEED_OPTIONS = [
  { label: '0.25×', delayMs: 650 },
  { label: '0.5×', delayMs: 360 },
  { label: '1×', delayMs: 180 },
  { label: '2×', delayMs: 75 },
  { label: '4×', delayMs: 28 },
]

export function SortingVisualizerPage() {
  const [algorithmId, setAlgorithmId] = useState('bubble')
  const [arraySize, setArraySize] = useState(16)
  const [preset, setPreset] = useState('random')
  const [baseArray, setBaseArray] = useState(() => generateArray(16, 'random'))
  const [stepIndex, setStepIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speedIndex, setSpeedIndex] = useState(2)

  const [showCustomInput, setShowCustomInput] = useState(false)
  const [customInput, setCustomInput] = useState('42, 18, 75, 29, 91, 12, 64, 37, 53, 84')
  const [customError, setCustomError] = useState(null)

  const algorithm = useMemo(() => getSortingAlgorithm(algorithmId), [algorithmId])
  const steps = useMemo(() => algorithm.generateSteps(baseArray), [algorithm, baseArray])
  const maxStep = Math.max(0, steps.length - 1)
  const safeStepIndex = Math.min(stepIndex, maxStep)
  const currentFrame = steps[safeStepIndex]
  const isFinished = safeStepIndex >= maxStep
  const speed = SPEED_OPTIONS[speedIndex]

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

  const handleRegenerate = useCallback(
    (nextSize = arraySize, nextPreset = preset) => {
      setIsPlaying(false)
      setStepIndex(0)
      setBaseArray(generateArray(nextSize, nextPreset))
    },
    [arraySize, preset],
  )

  // Keyboard shortcuts when user is not typing inside an input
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

  function handleSelectAlgorithm(id) {
    setIsPlaying(false)
    setStepIndex(0)
    setAlgorithmId(id)
  }

  function handlePresetChange(nextPreset) {
    setPreset(nextPreset)
    handleRegenerate(arraySize, nextPreset)
  }

  function handleSizeChange(event) {
    const nextSize = Number(event.target.value)
    setArraySize(nextSize)
    handleRegenerate(nextSize, preset)
  }

  function handleApplyCustomArray(event) {
    event.preventDefault()
    const { values, error } = parseCustomArray(customInput)
    if (error) {
      setCustomError(error)
      return
    }
    setCustomError(null)
    setIsPlaying(false)
    setStepIndex(0)
    setArraySize(values.length)
    setBaseArray(values)
    setShowCustomInput(false)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
            Phase 3 · Interactive Lab
          </p>
          <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Sorting Visualizer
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
        className="mt-7 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Choose sorting algorithm"
      >
        {SORTING_ALGORITHMS.map((algo) => {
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
                  layoutId="sorting-algo-pill"
                  className="absolute inset-0 rounded-xl bg-slate-900 shadow-sm dark:bg-sky-500"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative z-10">{algo.name}</span>
            </button>
          )
        })}
      </div>

      {/* Main grid: Stage + Inspector */}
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
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {algorithm.swapLabel}
              </p>
              <p className="mt-0.5 font-mono text-xl font-bold text-rose-600 tabular-nums dark:text-rose-400">
                {currentFrame.swaps}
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
          <SortingCanvas frame={currentFrame} />

          {/* Current step narration */}
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 font-mono text-xs text-slate-700 shadow-sm sm:text-sm dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200">
            <span className="mr-2 font-semibold text-sky-600 dark:text-sky-400">Step:</span>
            {currentFrame.note}
          </div>

          {/* Playback controls card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900/80">
            {/* Scrubber */}
            <div className="mb-4">
              <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <label htmlFor="step-scrubber" className="font-medium">
                  Timeline scrubber
                </label>
                <span className="font-mono tabular-nums">
                  {maxStep > 0 ? Math.round((safeStepIndex / maxStep) * 100) : 0}%
                </span>
              </div>
              <input
                id="step-scrubber"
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

            {/* Buttons row */}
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
                  onClick={() => handleRegenerate(arraySize, preset)}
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

            {/* Secondary sliders & presets */}
            <div className="mt-5 grid gap-5 border-t border-slate-200 pt-4 sm:grid-cols-3 dark:border-slate-800">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="array-size"
                    className="font-semibold text-slate-600 dark:text-slate-300"
                  >
                    Array size
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
                    {arraySize}
                  </span>
                </div>
                <input
                  id="array-size"
                  type="range"
                  min={6}
                  max={40}
                  value={arraySize}
                  onChange={handleSizeChange}
                  className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-sky-500 dark:bg-slate-800"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="speed-slider"
                    className="font-semibold text-slate-600 dark:text-slate-300"
                  >
                    Speed
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
                    {speed.label}
                  </span>
                </div>
                <input
                  id="speed-slider"
                  type="range"
                  min={0}
                  max={SPEED_OPTIONS.length - 1}
                  step={1}
                  value={speedIndex}
                  onChange={(event) => setSpeedIndex(Number(event.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-sky-500 dark:bg-slate-800"
                />
              </div>

              <div>
                <label
                  htmlFor="preset-select"
                  className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  Distribution
                </label>
                <select
                  id="preset-select"
                  value={preset}
                  onChange={(event) => handlePresetChange(event.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  {ARRAY_PRESETS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Custom array input */}
            {showCustomInput && (
              <form
                onSubmit={handleApplyCustomArray}
                className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800"
              >
                <label
                  htmlFor="custom-array"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Custom values (integers 1–100, separated by commas or spaces)
                </label>
                <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                  <input
                    id="custom-array"
                    type="text"
                    value={customInput}
                    onChange={(event) => {
                      setCustomInput(event.target.value)
                      if (customError) setCustomError(null)
                    }}
                    placeholder="e.g. 50, 12, 88, 34, 71, 25"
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

        {/* Right sidebar: Pseudocode / Code / Complexity */}
        <div className="lg:col-span-4">
          <AlgorithmInspector algorithm={algorithm} activeLine={currentFrame.activeLine} />
        </div>
      </div>

      {/* Algorithm comparison table */}
      <section className="mt-12">
        <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
          Compare all 6 sorting algorithms
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Click any row to switch the visualizer and inspect the algorithm directly.
        </p>

        <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold tracking-wider text-slate-500 uppercase dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                <th className="px-5 py-3">Algorithm</th>
                <th className="px-5 py-3">Best</th>
                <th className="px-5 py-3">Average</th>
                <th className="px-5 py-3">Worst</th>
                <th className="px-5 py-3">Space</th>
                <th className="px-5 py-3">Stable</th>
                <th className="px-5 py-3">In-Place</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
              {SORTING_ALGORITHMS.map((algo) => {
                const active = algo.id === algorithmId
                return (
                  <tr
                    key={algo.id}
                    onClick={() => handleSelectAlgorithm(algo.id)}
                    className={[
                      'cursor-pointer transition-colors',
                      active
                        ? 'bg-sky-50/80 dark:bg-sky-500/10'
                        : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40',
                    ].join(' ')}
                  >
                    <td className="px-5 py-3 font-semibold text-slate-900 dark:text-white">
                      {algo.name}
                    </td>
                    <td className="px-5 py-3 font-mono text-xs text-emerald-700 dark:text-emerald-400">
                      {algo.time.best}
                    </td>
                    <td className="px-5 py-3 font-mono text-xs text-sky-700 dark:text-sky-400">
                      {algo.time.average}
                    </td>
                    <td className="px-5 py-3 font-mono text-xs text-amber-700 dark:text-amber-400">
                      {algo.time.worst}
                    </td>
                    <td className="px-5 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">
                      {algo.space}
                    </td>
                    <td className="px-5 py-3 text-xs font-medium">
                      {algo.stable ? (
                        <span className="text-emerald-700 dark:text-emerald-400">Yes</span>
                      ) : (
                        <span className="text-rose-700 dark:text-rose-400">No</span>
                      )}
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-600 dark:text-slate-300">
                      {algo.inPlace ? 'Yes' : 'No'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
