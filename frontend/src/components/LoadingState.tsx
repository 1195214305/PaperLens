import { motion } from 'framer-motion'

export default function LoadingState() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* 标题骨架 */}
      <div className="card p-6">
        <div className="h-6 bg-paper-200 dark:bg-ink-700 rounded animate-pulse w-3/4" />
        <div className="h-4 bg-paper-200 dark:bg-ink-700 rounded animate-pulse w-1/2 mt-3" />
        <div className="flex gap-2 mt-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-5 w-16 bg-paper-200 dark:bg-ink-700 rounded animate-pulse" />
          ))}
        </div>
      </div>

      {/* 内容骨架 */}
      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className={`card p-5 ${i === 1 ? 'md:col-span-2' : ''}`}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-5 h-5 bg-paper-200 dark:bg-ink-700 rounded animate-pulse" />
              <div className="h-4 w-20 bg-paper-200 dark:bg-ink-700 rounded animate-pulse" />
            </div>
            <div className="space-y-2">
              <div className="h-3 bg-paper-200 dark:bg-ink-700 rounded animate-pulse w-full" />
              <div className="h-3 bg-paper-200 dark:bg-ink-700 rounded animate-pulse w-5/6" />
              <div className="h-3 bg-paper-200 dark:bg-ink-700 rounded animate-pulse w-4/6" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* 加载提示 */}
      <div className="text-center py-4">
        <div className="inline-flex items-center gap-2 text-sm text-ink-500 dark:text-ink-400">
          <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="32" strokeLinecap="round" />
          </svg>
          <span>正在解析论文内容...</span>
        </div>
      </div>
    </div>
  )
}
