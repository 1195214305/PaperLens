import { motion } from 'framer-motion'
import { BookOpen, Lightbulb, Target, AlertTriangle, Tag, Users, FileText } from 'lucide-react'
import type { PaperAnalysis } from '../store'

interface AnalysisResultProps {
  analysis: PaperAnalysis
}

export default function AnalysisResult({ analysis }: AnalysisResultProps) {
  const sections = [
    {
      title: '摘要',
      icon: FileText,
      content: analysis.abstract,
      type: 'text' as const,
    },
    {
      title: '核心发现',
      icon: Lightbulb,
      content: analysis.keyFindings,
      type: 'list' as const,
    },
    {
      title: '研究方法',
      icon: Target,
      content: analysis.methodology,
      type: 'text' as const,
    },
    {
      title: '创新点',
      icon: BookOpen,
      content: analysis.innovations,
      type: 'list' as const,
    },
    {
      title: '结论',
      icon: Target,
      content: analysis.conclusions,
      type: 'text' as const,
    },
    {
      title: '局限性',
      icon: AlertTriangle,
      content: analysis.limitations,
      type: 'list' as const,
    },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* 论文标题和作者 */}
      <div className="card p-6">
        <h1 className="text-xl font-serif font-semibold text-ink-900 dark:text-paper-100 leading-tight">
          {analysis.title}
        </h1>
        {analysis.authors.length > 0 && (
          <div className="flex items-center gap-2 mt-3 text-sm text-ink-600 dark:text-ink-400">
            <Users size={14} />
            <span>{analysis.authors.join(', ')}</span>
          </div>
        )}
        {analysis.keywords.length > 0 && (
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <Tag size={14} className="text-ink-400" />
            {analysis.keywords.map((keyword, index) => (
              <span key={index} className="tag">
                {keyword}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 分析内容 */}
      <div className="grid gap-4 md:grid-cols-2">
        {sections.map((section, index) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`card p-5 ${section.type === 'text' && section.title === '摘要' ? 'md:col-span-2' : ''}`}
          >
            <div className="flex items-center gap-2 mb-3">
              <section.icon size={18} className="text-accent-warm" />
              <h2 className="font-medium text-ink-900 dark:text-paper-100">
                {section.title}
              </h2>
            </div>
            {section.type === 'text' ? (
              <p className="text-sm text-ink-700 dark:text-paper-300 leading-relaxed">
                {section.content as string}
              </p>
            ) : (
              <ul className="space-y-2">
                {(section.content as string[]).map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-ink-700 dark:text-paper-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-warm mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
