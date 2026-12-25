import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTheme } from '../context/themeContext'
import { GITHUB_REPO_URL, LEARNING_LINKS, VISUALIZER_LINKS } from '../data/content'
import { BrandLogo } from './BrandLogo'
import { GitHubIcon } from './GitHubIcon'
import { ModuleIcon } from './ModuleIcon'

const MotionDiv = motion.div

function getNavLinkClasses(isActive) {
  return [
    'relative rounded-lg px-3 py-2 text-sm font-medium transition-colors',
    isActive
      ? 'text-slate-900 dark:text-white'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white',
  ].join(' ')
}

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { pathname } = useLocation()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const dropdownRef = useRef(null)

  const isVisualizerActive = VISUALIZER_LINKS.some((item) => pathname.startsWith(item.to))

  useEffect(() => {
    setDropdownOpen(false)
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    function handleOutsideClick(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false)
      }
    }
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setDropdownOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          aria-label="AlgoVerse home"
        >
          <BrandLogo />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          <NavLink to="/" end className={({ isActive }) => getNavLinkClasses(isActive)}>
            {({ isActive }) => (
              <>
                Home
                {isActive && (
                  <MotionDiv
                    layoutId="nav-active-underline"
                    className="absolute inset-x-3 -bottom-[17px] h-0.5 rounded-full bg-sky-500"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
              </>
            )}
          </NavLink>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((open) => !open)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className={[
                'relative inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isVisualizerActive || dropdownOpen
                  ? 'text-slate-900 dark:text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white',
              ].join(' ')}
            >
              Visualizers
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
              />
              {isVisualizerActive && (
                <MotionDiv
                  layoutId="nav-active-underline"
                  className="absolute inset-x-3 -bottom-[17px] h-0.5 rounded-full bg-sky-500"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <MotionDiv
                  role="menu"
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className="absolute left-0 mt-2 w-80 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40"
                >
                  {VISUALIZER_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800/80"
                    >
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-sky-600 transition-colors group-hover:border-sky-200 group-hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-400 dark:group-hover:border-sky-500/40 dark:group-hover:bg-sky-500/10">
                        <ModuleIcon name={item.icon} className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-slate-900 dark:text-white">
                            {item.label}
                          </span>
                          <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                            {item.phase}
                          </span>
                        </span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                          {item.description}
                        </span>
                      </span>
                    </Link>
                  ))}
                </MotionDiv>
              )}
            </AnimatePresence>
          </div>

          {LEARNING_LINKS.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => getNavLinkClasses(isActive)}>
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <MotionDiv
                      layoutId="nav-active-underline"
                      className="absolute inset-x-3 -bottom-[17px] h-0.5 rounded-full bg-sky-500"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="View source on GitHub"
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 sm:inline-flex dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            to="/sorting"
            className="hidden rounded-lg bg-slate-900 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 sm:inline-flex dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            Launch Lab
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 md:hidden dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <MotionDiv
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-t border-slate-200 bg-white md:hidden dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="space-y-4 px-4 py-5">
              <div>
                <p className="px-2 text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Visualizers
                </p>
                <div className="mt-2 grid gap-1">
                  {VISUALIZER_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex items-center justify-between rounded-lg px-2 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                    >
                      <span className="flex items-center gap-2.5">
                        <ModuleIcon name={item.icon} className="h-4 w-4 text-sky-500" />
                        {item.label}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">{item.phase}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <p className="px-2 text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Learning
                </p>
                <div className="mt-2 grid gap-1">
                  {LEARNING_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex items-center justify-between rounded-lg px-2 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                    >
                      <span className="flex items-center gap-2.5">
                        <ModuleIcon name={item.icon} className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                        {item.label}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">{item.phase}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
                <Link
                  to="/sorting"
                  className="flex-1 rounded-lg bg-slate-900 px-4 py-2.5 text-center text-sm font-semibold text-white dark:bg-sky-500 dark:text-slate-950"
                >
                  Launch Lab
                </Link>
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 dark:border-slate-800 dark:text-slate-200"
                  aria-label="GitHub repository"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </MotionDiv>
        )}
      </AnimatePresence>
    </header>
  )
}
