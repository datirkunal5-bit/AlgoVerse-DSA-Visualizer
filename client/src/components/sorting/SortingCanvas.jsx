function getBarClass(index, frame, hasRange) {
  if (frame.swapping.includes(index)) {
    return 'bg-rose-500 shadow-sm shadow-rose-500/30 dark:bg-rose-400'
  }
  if (frame.comparing.includes(index)) {
    return 'bg-amber-500 shadow-sm shadow-amber-500/30 dark:bg-amber-400'
  }
  if (frame.pivot.includes(index)) {
    return 'bg-violet-500 shadow-sm shadow-violet-500/30 dark:bg-violet-400'
  }
  if (frame.sorted.includes(index)) {
    return 'bg-emerald-500 dark:bg-emerald-400'
  }
  if (hasRange && frame.range && (index < frame.range[0] || index > frame.range[1])) {
    return 'bg-slate-300/75 dark:bg-slate-700/75'
  }
  return 'bg-sky-500 dark:bg-sky-400'
}

export function SortingCanvas({ frame }) {
  const { array, range } = frame
  const maxVal = Math.max(...array, 1)
  const showLabels = array.length <= 24
  const showIndices = array.length <= 20
  const hasRange = Boolean(range && range.length === 2 && (range[0] > 0 || range[1] < array.length - 1))
  const gapClass = array.length > 28 ? 'gap-[3px]' : array.length > 18 ? 'gap-1.5' : 'gap-2'

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-950/70">
      <div
        className={`flex h-64 items-end sm:h-80 ${gapClass}`}
        role="img"
        aria-label={`Array values: ${array.join(', ')}`}
      >
        {array.map((value, idx) => {
          const heightPct = Math.max(6, (value / maxVal) * 100)
          const barClass = getBarClass(idx, frame, hasRange)
          const inRange = !range || (idx >= range[0] && idx <= range[1])

          return (
            <div key={idx} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end">
              {showLabels && (
                <span className="mb-1 hidden font-mono text-[10px] font-medium text-slate-600 tabular-nums sm:block dark:text-slate-300">
                  {value}
                </span>
              )}
              <div
                style={{ height: `${heightPct}%` }}
                className={`w-full rounded-t-md transition-[height,background-color] duration-150 ease-out ${barClass}`}
                title={`Index ${idx}: ${value}`}
              />
              {showIndices && (
                <span
                  className={`mt-1.5 font-mono text-[10px] tabular-nums ${
                    inRange
                      ? 'text-slate-500 dark:text-slate-400'
                      : 'text-slate-300 dark:text-slate-600'
                  }`}
                >
                  {idx}
                </span>
              )}
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-3.5 text-xs dark:border-slate-800/80">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-sky-500 dark:bg-sky-400" />
            Default
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-amber-500 dark:bg-amber-400" />
            Comparing
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-rose-500 dark:bg-rose-400" />
            Swap / Write
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-violet-500 dark:bg-violet-400" />
            Pivot / Key
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500 dark:bg-emerald-400" />
            Sorted
          </span>
        </div>

        {range && (
          <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700">
            Range [{range[0]}..{range[1]}]
          </span>
        )}
      </div>
    </div>
  )
}
