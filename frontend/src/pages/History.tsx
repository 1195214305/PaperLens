import { motion } from 'framer-motion'
import { Clock, Trash2, FileText } from 'lucide-react'
import { useStore } from '../store'

export default function History() {
  const { history, clearHistory, setCurrentPaper } = useStore()

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(date))
  }

  if (history.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 mx-auto rounded-full bg-paper-200 dark:bg-ink-700 flex items-center justify-center mb-4">
          <Clock size={32} className="text-ink-400" />
        </div>
        <h2 className="text-lg font-medium text-ink-900 dark:text-paper-100">
          暂无历史记录
        </h2>
        <p className="text-ink-500 dark:text-ink-400 mt-2">
          解读过的论文会显示在这里
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-serif font-semibold text-ink-900 dark:text-paper-100">
          历史记录
        </h1>
        <button
          onClick={clearHistory}
          className="flex items-center gap-1.5 text-sm text-ink-500 hover:text-red-600 dark:hover:text-red-400 transition-colors"
        >
          <Trash2 size={14} />
          清空
        </button>
      </div>

      <div className="space-y-3">
        {history.map((paper, index) => (
          <motion.div
            key={paper.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => setCurrentPaper(paper)}
            className="card p-4 cursor-pointer hover:shadow-paper-hover transition-shadow"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-subtle bg-paper-100 dark:bg-ink-700 flex items-center justify-center flex-shrink-0">
                <FileText size={20} className="text-accent-warm" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-ink-900 dark:text-paper-100 truncate">
                  {paper.title}
                </h3>
                <p className="text-sm text-ink-500 dark:text-ink-400 mt-1 line-clamp-2">
                  {paper.abstract.slice(0, 150)}...
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-ink-400">
                    {formatDate(paper.createdAt)}
                  </span>
                  {paper.keywords.slice(0, 3).map((keyword, i) => (
                    <span key={i} className="tag text-xs">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
