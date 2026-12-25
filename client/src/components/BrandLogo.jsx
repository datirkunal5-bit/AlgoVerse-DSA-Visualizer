export function BrandLogo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0 rounded-lg shadow-sm"
      >
        <rect width="32" height="32" rx="8" className="fill-slate-900 dark:fill-slate-800" />
        <rect x="6" y="18" width="4" height="8" rx="1.5" fill="#38BDF8" />
        <rect x="12" y="12" width="4" height="14" rx="1.5" fill="#818CF8" />
        <rect x="18" y="15" width="4" height="11" rx="1.5" fill="#38BDF8" />
        <rect x="24" y="7" width="4" height="19" rx="1.5" fill="#34D399" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
          Algo<span className="text-sky-600 dark:text-sky-400">Verse</span>
        </span>
        <span className="text-[10px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
          DSA Lab
        </span>
      </span>
    </span>
  )
}
