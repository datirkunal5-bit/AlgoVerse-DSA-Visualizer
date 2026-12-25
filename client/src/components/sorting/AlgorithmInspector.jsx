import { Check, Copy } from 'lucide-react'
import { useState } from 'react'

const TABS = [
  { id: 'pseudocode', label: 'Pseudocode' },
  { id: 'js', label: 'JavaScript' },
  { id: 'java', label: 'Java' },
]

export function AlgorithmInspector({ algorithm, activeLine }) {
  const [activeTab, setActiveTab] = useState('pseudocode')
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    const text =
      activeTab === 'pseudocode'
        ? algorithm.pseudocode.join('\n')
        : activeTab === 'js'
          ? algorithm.jsCode
          : algorithm.javaCode

    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    })
  }

  return (
    <aside className="flex h-full flex-col gap-5">
      {/* Code / Pseudocode panel */}
      <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-3 py-2.5 dark:border-slate-800">
          <div className="flex items-center gap-1" role="tablist" aria-label="Code view">
            {TABS.map((tab) => {
              const selected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={[
                    'rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors',
                    selected
                      ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white',
                  ].join(' ')}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            aria-label="Copy code"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy
              </>
            )}
          </button>
        </div>

        <div className="flex-1 overflow-x-auto p-3 font-mono text-xs leading-6">
          {activeTab === 'pseudocode' ? (
            <ol className="space-y-0.5">
              {algorithm.pseudocode.map((line, idx) => {
                const lineNo = idx + 1
                const isActive = activeLine === lineNo
                return (
                  <li
                    key={lineNo}
                    className={[
                      'flex rounded-md px-2 py-0.5 transition-colors duration-150',
                      isActive
                        ? 'bg-sky-100/90 font-semibold text-sky-900 ring-1 ring-sky-300/60 dark:bg-sky-500/20 dark:text-sky-200 dark:ring-sky-500/40'
                        : 'text-slate-700 dark:text-slate-300',
                    ].join(' ')}
                  >
                    <span className="mr-3 w-4 shrink-0 select-none text-right text-slate-400 dark:text-slate-500">
                      {lineNo}
                    </span>
                    <span className="whitespace-pre">{line}</span>
                  </li>
                )
              })}
            </ol>
          ) : (
            <pre className="p-1 text-slate-700 dark:text-slate-200">
              <code>{activeTab === 'js' ? algorithm.jsCode : algorithm.javaCode}</code>
            </pre>
          )}
        </div>
      </div>

      {/* Complexity card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
        <h2 className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          Complexity Analysis
        </h2>

        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Best Time</dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              {algorithm.time.best}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Average Time
            </dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-sky-700 dark:text-sky-400">
              {algorithm.time.average}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Worst Time
            </dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-amber-700 dark:text-amber-400">
              {algorithm.time.worst}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Space</dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-slate-800 dark:text-slate-200">
              {algorithm.space}
            </dd>
          </div>
        </dl>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          {typeof algorithm.stable === 'boolean' && (
            <span
              className={[
                'rounded-full px-2.5 py-1 font-semibold',
                algorithm.stable
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
                  : 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300',
              ].join(' ')}
            >
              {algorithm.stable ? 'Stable' : 'Unstable'}
            </span>
          )}
          <span className="rounded-full bg-slate-100 px-2.5 py-1 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {algorithm.inPlace ? 'In-Place' : 'Extra Memory'}
          </span>
          {algorithm.requirement && (
            <span className="rounded-full bg-sky-50 px-2.5 py-1 font-semibold text-sky-700 dark:bg-sky-500/10 dark:text-sky-300">
              {algorithm.requirement}
            </span>
          )}
        </div>
      </div>
    </aside>
  )
}
