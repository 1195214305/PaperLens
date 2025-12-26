import { Link, useLocation } from 'react-router-dom'
import { Moon, Sun, FileText, Clock, Info, Settings } from 'lucide-react'
import { useStore } from '../store'

export default function Header() {
  const location = useLocation()
  const { isDarkMode, toggleDarkMode, setShowSettings, apiSettings } = useStore()

  const navItems = [
    { path: '/', label: '解读', icon: FileText },
    { path: '/history', label: '历史', icon: Clock },
    { path: '/about', label: '关于', icon: Info },
  ]

  const hasApiKey = !!apiSettings.apiKey

  return (
    <header className="sticky top-0 z-50 bg-paper-50/80 dark:bg-ink-900/80 backdrop-blur-sm border-b border-paper-200 dark:border-ink-700">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-ink-900 dark:bg-paper-100 rounded-subtle flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-paper-50 dark:text-ink-900" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="4" y="4" width="12" height="14" rx="1" />
                <circle cx="16" cy="10" r="3" />
                <path d="M18.5 12.5L21 15" strokeLinecap="round" />
              </svg>
            </div>
            <span className="font-semibold text-ink-900 dark:text-paper-100 tracking-tight">
              PaperLens
            </span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-1">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-subtle text-sm font-medium transition-colors
                  ${location.pathname === path
                    ? 'bg-paper-200 dark:bg-ink-700 text-ink-900 dark:text-paper-100'
                    : 'text-ink-600 dark:text-ink-400 hover:text-ink-900 dark:hover:text-paper-100 hover:bg-paper-100 dark:hover:bg-ink-800'
                  }`}
              >
                <Icon size={16} />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1">
            {/* Settings Button */}
            <button
              onClick={() => setShowSettings(true)}
              className={`relative p-2 rounded-subtle transition-colors
                ${hasApiKey
                  ? 'text-ink-600 dark:text-ink-400 hover:bg-paper-100 dark:hover:bg-ink-800'
                  : 'text-accent-warm hover:bg-accent-warm/10'
                }`}
              aria-label="API 设置"
            >
              <Settings size={20} />
              {!hasApiKey && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-accent-warm rounded-full" />
              )}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-subtle text-ink-600 dark:text-ink-400 hover:bg-paper-100 dark:hover:bg-ink-800 transition-colors"
              aria-label="切换主题"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
