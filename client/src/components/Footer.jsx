import { Link } from 'react-router-dom'
import { GITHUB_REPO_URL, LEARNING_LINKS, VISUALIZER_LINKS } from '../data/content'
import { BrandLogo } from './BrandLogo'
import { GitHubIcon } from './GitHubIcon'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800/80 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link to="/" className="inline-flex">
              <BrandLogo />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              An interactive Data Structures &amp; Algorithms lab built for visual learning, code
              fluency, and interview practice.
            </p>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-slate-700 transition-colors hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub Repository
            </a>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-white">
              Visualizers
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {VISUALIZER_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-white">
              Learning
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {LEARNING_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-white">
              Build Status
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Currently on <span className="font-semibold text-emerald-600 dark:text-emerald-400">Phase 3</span> of 10:
              interactive sorting visualizer with 6 algorithms and live pseudocode.
            </p>
            <Link
              to="/#roadmap"
              className="mt-3 inline-block text-sm font-medium text-sky-600 transition-colors hover:text-sky-500 dark:text-sky-400"
            >
              View full roadmap →
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800/80 dark:text-slate-400">
          <p>© {new Date().getFullYear()} AlgoVerse. Built with React, Vite, Tailwind CSS &amp; Framer Motion.</p>
          <p className="font-mono">Phase 3 · v0.3.0</p>
        </div>
      </div>
    </footer>
  )
}
