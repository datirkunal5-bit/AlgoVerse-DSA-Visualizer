import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { GitHubIcon } from '../components/GitHubIcon'
import { ModuleIcon } from '../components/ModuleIcon'
import { SortingPreview } from '../components/SortingPreview'
import {
  COMPLEXITY_SNAPSHOT,
  FEATURE_MODULES,
  GITHUB_REPO_URL,
  HOW_IT_WORKS_STEPS,
  ROADMAP_PHASES,
} from '../data/content'

const MotionDiv = motion.div

const ACCENT_STYLES = {
  sky: 'bg-sky-50 text-sky-600 border-sky-200/80 dark:bg-sky-500/10 dark:text-sky-400 dark:border-sky-500/20',
  indigo:
    'bg-indigo-50 text-indigo-600 border-indigo-200/80 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/20',
  emerald:
    'bg-emerald-50 text-emerald-600 border-emerald-200/80 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20',
  amber:
    'bg-amber-50 text-amber-600 border-amber-200/80 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20',
  rose: 'bg-rose-50 text-rose-600 border-rose-200/80 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20',
  violet:
    'bg-violet-50 text-violet-600 border-violet-200/80 dark:bg-violet-500/10 dark:text-violet-400 dark:border-violet-500/20',
}

const STATS = [
  { value: '6', label: 'Sorting Algorithms' },
  { value: '2', label: 'Search Algorithms' },
  { value: '5', label: 'Core Data Structures' },
  { value: '3', label: 'Graph Traversals' },
]

export function HomePage() {
  const completedCount = ROADMAP_PHASES.filter((p) => p.status === 'done').length
  const progressPct = Math.round((completedCount / ROADMAP_PHASES.length) * 100)

  return (
    <div>
      {/* Hero section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-slate-950">
        <div className="bg-dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[720px] -translate-x-1/2 rounded-full bg-sky-400/15 blur-3xl dark:bg-sky-500/10" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <MotionDiv
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="lg:col-span-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300">
                <Sparkles className="h-3.5 w-3.5" />
                Interactive DSA Visualizer &amp; Learning Platform
              </span>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] dark:text-white">
                See algorithms think,{' '}
                <span className="bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-500 bg-clip-text text-transparent">
                  one step at a time.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                AlgoVerse helps you master sorting, searching, data structures, and graph algorithms
                through live frame-by-frame animations, clean Java &amp; JavaScript examples, and
                focused LeetCode practice tracking.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/sorting"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  Explore Visualizers
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href="#roadmap"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  View Roadmap
                </a>

                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                  Source
                </a>
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200/80 pt-8 sm:grid-cols-4 dark:border-slate-800/80">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-mono text-2xl font-bold text-slate-900 dark:text-white">
                      {stat.value}
                    </dt>
                    <dd className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </MotionDiv>

            <MotionDiv
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
              className="lg:col-span-6"
            >
              <SortingPreview />
            </MotionDiv>
          </div>
        </div>
      </section>

      {/* Feature modules */}
      <section id="modules" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
            Platform Modules
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Everything you need to build real DSA intuition
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Each visualizer keeps algorithm logic strictly decoupled from the UI so every animation
            step maps cleanly to the code you write in interviews.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_MODULES.map((module, index) => (
            <MotionDiv
              key={module.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
            >
              <Link
                to={module.to}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-slate-700"
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${ACCENT_STYLES[module.accent]}`}
                  >
                    <ModuleIcon name={module.icon} className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {module.phase}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                  {module.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {module.summary}
                </p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {module.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition-colors group-hover:text-sky-500 dark:text-sky-400">
                  {module.phase === 'Live' ? 'Open visualizer' : 'Preview module'}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            </MotionDiv>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
              Workflow
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              How AlgoVerse helps you learn faster
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950">
                    <ModuleIcon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-3xl font-bold text-slate-200 dark:text-slate-800">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complexity quick reference */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              Quick Reference
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Time &amp; space complexity at a glance
            </h2>
          </div>
          <Link
            to="/lessons"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-500 dark:text-sky-400"
          >
            Explore full lessons
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold tracking-wider text-slate-500 uppercase dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                <th className="px-5 py-3.5">Algorithm</th>
                <th className="px-5 py-3.5">Best</th>
                <th className="px-5 py-3.5">Average</th>
                <th className="px-5 py-3.5">Worst</th>
                <th className="px-5 py-3.5">Space</th>
                <th className="px-5 py-3.5">Stable</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
              {COMPLEXITY_SNAPSHOT.map((row) => (
                <tr
                  key={row.name}
                  className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                >
                  <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-white">
                    {row.name}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-emerald-700 dark:text-emerald-400">
                    {row.best}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-sky-700 dark:text-sky-400">
                    {row.average}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-amber-700 dark:text-amber-400">
                    {row.worst}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-slate-600 dark:text-slate-300">
                    {row.space}
                  </td>
                  <td className="px-5 py-3.5 text-xs">
                    {row.stable === true && (
                      <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                        Yes
                      </span>
                    )}
                    {row.stable === false && (
                      <span className="rounded-md bg-rose-50 px-2 py-0.5 font-medium text-rose-700 dark:bg-rose-500/10 dark:text-rose-400">
                        No
                      </span>
                    )}
                    {row.stable === null && (
                      <span className="font-mono text-slate-400">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Roadmap */}
      <section
        id="roadmap"
        className="border-t border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-slate-900/40"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
                Build Roadmap
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Transparent phase-by-phase progress
              </h2>
            </div>

            <div className="w-full max-w-xs">
              <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                <span>
                  {completedCount} of {ROADMAP_PHASES.length} phases complete
                </span>
                <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                  {progressPct}%
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          <ol className="mt-10 grid gap-3 sm:grid-cols-2">
            {ROADMAP_PHASES.map((item) => (
              <li
                key={item.phase}
                className={[
                  'flex items-center justify-between gap-4 rounded-xl border px-4 py-3.5 transition-colors',
                  item.status === 'done'
                    ? 'border-emerald-200/80 bg-emerald-50/50 dark:border-emerald-500/25 dark:bg-emerald-500/5'
                    : item.status === 'next'
                      ? 'border-sky-200 bg-sky-50/60 dark:border-sky-500/30 dark:bg-sky-500/10'
                      : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/50',
                ].join(' ')}
              >
                <div className="flex min-w-0 items-center gap-3">
                  {item.status === 'done' && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  )}
                  {item.status === 'next' && (
                    <Clock className="h-5 w-5 shrink-0 text-sky-600 dark:text-sky-400" />
                  )}
                  {item.status === 'planned' && (
                    <Circle className="h-5 w-5 shrink-0 text-slate-400 dark:text-slate-600" />
                  )}
                  <div className="min-w-0">
                    <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Phase {item.phase}
                    </span>
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </p>
                  </div>
                </div>

                <span
                  className={[
                    'shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                    item.status === 'done'
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                      : item.status === 'next'
                        ? 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300'
                        : 'bg-slate-200/70 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
                  ].join(' ')}
                >
                  {item.status === 'done' ? 'Done' : item.status === 'next' ? 'Up Next' : 'Planned'}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-14 text-center sm:px-12 dark:border dark:border-slate-800 dark:bg-slate-900/90">
          <div className="pointer-events-none absolute -top-20 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-sky-500/20 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready for Phase 5: Data Structures &amp; Graphs?
            </h2>
            <p className="mt-4 text-base text-slate-300">
              Sorting (6 algorithms) and Searching (Linear &amp; Binary) are now live with live
              telemetry, custom inputs, and head-to-head comparison.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/searching"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
              >
                Open Searching Visualizer
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-slate-800"
              >
                <Github className="h-4 w-4" />
                Star on GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
