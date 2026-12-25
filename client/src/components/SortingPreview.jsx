import { motion } from 'framer-motion'
import { Pause, Play, Shuffle, StepForward } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import {
  buildBubbleSortSteps,
  DEFAULT_PREVIEW_ARRAY,
  generateShuffledArray,
} from '../algorithms/previewSort'

const MotionDiv = motion.div
const STEP_INTERVAL_MS = 260

function getBarColor(index, frame) {
  if (frame.swapping.includes(index)) return 'bg-rose-500 dark:bg-rose-400'
  if (frame.comparing.includes(index)) return 'bg-amber-500 dark:bg-amber-400'
  if (frame.sorted.includes(index)) return 'bg-emerald-500 dark:bg-emerald-400'
  return 'bg-sky-500/85 dark:bg-sky-400/85'
}

export function SortingPreview() {
  const [seedArray, setSeedArray] = useState(DEFAULT_PREVIEW_ARRAY)
  const [stepIndex, setStepIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  const steps = useMemo(() => buildBubbleSortSteps(seedArray), [seedArray])
  const frame = steps[Math.min(stepIndex, steps.length - 1)]
  const isFinished = stepIndex >= steps.length - 1

  useEffect(() => {
    if (!isPlaying || isFinished) return undefined
    const timer = window.setTimeout(() => {
      setStepIndex((prev) => Math.min(prev + 1, steps.length - 1))
    }, STEP_INTERVAL_MS)
    return () => window.clearTimeout(timer)
  }, [isPlaying, isFinished, stepIndex, steps.length])

  function handlePlayPause() {
    if (isFinished) {
      setStepIndex(0)
      setIsPlaying(true)
      return
    }
    setIsPlaying((prev) => !prev)
  }

  function handleStep() {
    setIsPlaying(false)
    setStepIndex((prev) => Math.min(prev + 1, steps.length - 1))
  }

  function handleShuffle() {
    setSeedArray(generateShuffledArray(10))
    setStepIndex(0)
    setIsPlaying(true)
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-black/50">
      {/* Window header */}
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
            bubble-sort.preview
          </span>
        </div>
        <span className="rounded-md bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-medium text-sky-700 dark:bg-sky-500/10 dark:text-sky-300">
          O(n²) · O(1)
        </span>
      </div>

      {/* Bars stage */}
      <div className="px-5 pt-6 pb-4">
        <div
          className="flex h-52 items-end justify-between gap-2"
          role="img"
          aria-label={`Bubble sort preview with values ${frame.array.join(', ')}`}
        >
          {frame.array.map((value, idx) => {
            const active = frame.comparing.includes(idx) || frame.swapping.includes(idx)
            return (
              <div key={idx} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                <MotionDiv
                  animate={{
                    height: `${Math.max(value, 14)}%`,
                    scaleX: active ? 1.04 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className={`w-full rounded-t-md transition-colors duration-150 ${getBarColor(idx, frame)}`}
                />
                <span className="font-mono text-[10px] font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  {value}
                </span>
              </div>
            )
          })}
        </div>

        {/* Status note */}
        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
          <span className="truncate">{frame.note}</span>
          <span className="shrink-0 text-[11px] text-slate-400 tabular-nums">
            {stepIndex}/{steps.length - 1}
          </span>
        </div>

        {/* Legend & counters */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              Compare
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-500" />
              Swap
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Sorted
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px] text-slate-600 tabular-nums dark:text-slate-300">
            <span>cmp: {frame.comparisons}</span>
            <span>swp: {frame.swaps}</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/40">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePlayPause}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            {isPlaying && !isFinished ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                {isFinished ? 'Replay' : 'Play'}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleStep}
            disabled={isFinished}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <StepForward className="h-3.5 w-3.5" />
            Step
          </button>
        </div>

        <button
          type="button"
          onClick={handleShuffle}
          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <Shuffle className="h-3.5 w-3.5" />
          Shuffle
        </button>
      </div>
    </div>
  )
}
