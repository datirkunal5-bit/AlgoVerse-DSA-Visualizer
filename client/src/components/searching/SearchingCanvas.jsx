import { motion } from 'framer-motion'

const MotionDiv = motion.div

function getCellStyles(idx, frame, isBinary) {
  if (frame.foundIndex === idx) {
    return 'border-emerald-500 bg-emerald-500 text-white shadow-md shadow-emerald-500/30 dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950'
  }
  if (frame.current === idx) {
    return 'border-amber-500 bg-amber-100 text-amber-950 ring-2 ring-amber-400/50 dark:border-amber-400 dark:bg-amber-500/25 dark:text-amber-100'
  }
  if (isBinary && frame.mid === idx) {
    return 'border-violet-500 bg-violet-100 text-violet-950 ring-2 ring-violet-400/50 dark:border-violet-400 dark:bg-violet-500/25 dark:text-violet-100'
  }
  if (frame.eliminated.includes(idx)) {
    return 'border-slate-200/70 bg-slate-100/70 text-slate-400 line-through opacity-55 dark:border-slate-800/70 dark:bg-slate-900/50 dark:text-slate-600'
  }
  if (isBinary && frame.low !== null && frame.high !== null && idx >= frame.low && idx <= frame.high) {
    return 'border-sky-300 bg-sky-50/70 text-slate-900 dark:border-sky-500/40 dark:bg-sky-500/10 dark:text-slate-100'
  }
  return 'border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
}

function getPointerBadges(idx, frame, isBinary) {
  const badges = []
  if (isBinary) {
    if (frame.low === idx) {
      badges.push({ label: 'L', className: 'bg-sky-500 text-white dark:bg-sky-400 dark:text-slate-950' })
    }
    if (frame.mid === idx) {
      badges.push({
        label: 'M',
        className: 'bg-violet-500 text-white dark:bg-violet-400 dark:text-slate-950',
      })
    }
    if (frame.high === idx) {
      badges.push({
        label: 'H',
        className: 'bg-indigo-500 text-white dark:bg-indigo-400 dark:text-slate-950',
      })
    }
  } else if (frame.current === idx) {
    badges.push({
      label: 'i',
      className:
        frame.foundIndex === idx
          ? 'bg-emerald-600 text-white dark:bg-emerald-400 dark:text-slate-950'
          : 'bg-amber-500 text-white dark:bg-amber-400 dark:text-slate-950',
    })
  }
  return badges
}

export function SearchingCanvas({ frame, algorithmId, onSelectTarget }) {
  const isBinary = algorithmId === 'binary'
  const { array, target, foundIndex, done } = frame

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-950/70">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-medium text-slate-500 dark:text-slate-400">
          Click any cell to set it as the search target
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 font-mono font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
          Target:
          <span className="text-sky-600 dark:text-sky-400">{target}</span>
        </span>
      </div>

      {/* Array cells */}
      <div
        className="flex flex-wrap justify-center gap-2.5 py-4 sm:gap-3"
        role="group"
        aria-label={`Array of ${array.length} values searching for ${target}`}
      >
        {array.map((value, idx) => {
          const isTargetValue = value === target
          const pointers = getPointerBadges(idx, frame, isBinary)
          const cellStyle = getCellStyles(idx, frame, isBinary)

          return (
            <div key={`${idx}-${value}`} className="flex flex-col items-center">
              {/* Top pointer slot */}
              <div className="mb-1.5 flex h-5 items-center justify-center gap-0.5">
                {pointers.map((badge) => (
                  <MotionDiv
                    key={badge.label}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] leading-none font-bold ${badge.className}`}
                  >
                    {badge.label}
                  </MotionDiv>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onSelectTarget?.(value)}
                title={`Set target to ${value} (index ${idx})`}
                className={[
                  'relative flex h-12 w-12 items-center justify-center rounded-xl border-2 font-mono text-sm font-bold tabular-nums transition-all duration-200 hover:-translate-y-0.5 sm:h-14 sm:w-14 sm:text-base',
                  cellStyle,
                  isTargetValue && foundIndex !== idx && !done
                    ? 'outline-2 outline-offset-2 outline-dashed outline-sky-400/70'
                    : '',
                ].join(' ')}
              >
                {value}
              </button>

              <span className="mt-1.5 font-mono text-[10px] font-medium text-slate-500 tabular-nums dark:text-slate-400">
                {idx}
              </span>
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-3.5 text-xs dark:border-slate-800/80">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-slate-600 dark:text-slate-400">
          {isBinary ? (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-sky-500 dark:bg-sky-400" />
                Active Bounds (L..H)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-violet-500 dark:bg-violet-400" />
                Mid (M)
              </span>
            </>
          ) : (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-amber-500 dark:bg-amber-400" />
              Checking (i)
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500 dark:bg-emerald-400" />
            Found
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-slate-300 dark:bg-slate-700" />
            Discarded
          </span>
        </div>

        {isBinary && frame.low !== null && frame.high !== null && !done && (
          <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700">
            Bounds [{frame.low}..{frame.high}]
          </span>
        )}
      </div>
    </div>
  )
}
