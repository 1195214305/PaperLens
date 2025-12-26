import { motion } from 'framer-motion'
import { BookOpen, Zap, Shield, Code } from 'lucide-react'

export default function About() {
  const techStack = [
    { name: 'React 18', description: '现代化前端框架' },
    { name: 'TypeScript', description: '类型安全' },
    { name: 'Tailwind CSS', description: '原子化样式' },
    { name: 'Framer Motion', description: '流畅动画' },
    { name: 'Zustand', description: '轻量状态管理' },
    { name: 'Vite', description: '极速构建工具' },
  ]

  return (
    <div className="max-w-2xl mx-auto space-y-12">
      {/* 项目介绍 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="w-16 h-16 mx-auto rounded-full bg-paper-200 dark:bg-ink-700 flex items-center justify-center mb-4">
          <BookOpen size={32} className="text-accent-warm" />
        </div>
        <h1 className="text-2xl font-serif font-semibold text-ink-900 dark:text-paper-100">
          关于 PaperLens
        </h1>
        <p className="mt-4 text-ink-600 dark:text-ink-400 leading-relaxed">
          PaperLens 是一个基于阿里云 ESA 边缘计算的智能论文解读平台。
          我们利用 AI 技术帮助研究人员和学生快速理解学术论文的核心内容，
          提取关键信息，节省阅读时间。
        </p>
      </motion.div>

      {/* 核心功能 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card p-6"
      >
        <h2 className="font-medium text-ink-900 dark:text-paper-100 mb-4 flex items-center gap-2">
          <Zap size={18} className="text-accent-warm" />
          核心功能
        </h2>
        <ul className="space-y-3 text-sm text-ink-700 dark:text-paper-300">
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-warm mt-2 flex-shrink-0" />
            <span><strong>智能摘要提取</strong> - 自动识别论文标题、作者、摘要等基本信息</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-warm mt-2 flex-shrink-0" />
            <span><strong>核心发现解读</strong> - 提取论文的主要研究发现和结论</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-warm mt-2 flex-shrink-0" />
            <span><strong>方法论分析</strong> - 解析研究方法和实验设计</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-warm mt-2 flex-shrink-0" />
            <span><strong>创新点识别</strong> - 突出论文的创新贡献和独特之处</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-warm mt-2 flex-shrink-0" />
            <span><strong>局限性分析</strong> - 客观评估研究的局限性和改进空间</span>
          </li>
        </ul>
      </motion.div>

      {/* 技术栈 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card p-6"
      >
        <h2 className="font-medium text-ink-900 dark:text-paper-100 mb-4 flex items-center gap-2">
          <Code size={18} className="text-accent-warm" />
          技术栈
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className="p-3 bg-paper-100 dark:bg-ink-700 rounded-subtle"
            >
              <div className="font-medium text-sm text-ink-900 dark:text-paper-100">
                {tech.name}
              </div>
              <div className="text-xs text-ink-500 dark:text-ink-400 mt-0.5">
                {tech.description}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 隐私说明 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card p-6"
      >
        <h2 className="font-medium text-ink-900 dark:text-paper-100 mb-4 flex items-center gap-2">
          <Shield size={18} className="text-accent-warm" />
          隐私保护
        </h2>
        <p className="text-sm text-ink-700 dark:text-paper-300 leading-relaxed">
          我们重视您的隐私。上传的论文仅用于即时分析，不会被存储或用于其他目的。
          所有数据处理均在阿里云边缘节点完成，确保低延迟的同时保护您的数据安全。
        </p>
      </motion.div>

      {/* 版权信息 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-center text-sm text-ink-500 dark:text-ink-400"
      >
        <p>PaperLens © 2024</p>
        <p className="mt-1">基于阿里云 ESA Pages 构建</p>
      </motion.div>
    </div>
  )
}
