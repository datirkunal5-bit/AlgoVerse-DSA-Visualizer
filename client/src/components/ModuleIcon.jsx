import {
  BarChart3,
  BookOpen,
  CheckSquare,
  Code2,
  GitBranch,
  LayoutDashboard,
  Network,
  Play,
  Search,
  TrendingUp,
} from 'lucide-react'

const ICON_MAP = {
  BarChart3,
  Search,
  Network,
  GitBranch,
  BookOpen,
  CheckSquare,
  LayoutDashboard,
  Play,
  Code2,
  TrendingUp,
}

export function ModuleIcon({ name, className = 'h-5 w-5' }) {
  const Icon = ICON_MAP[name] ?? BarChart3
  return <Icon className={className} aria-hidden="true" />
}
