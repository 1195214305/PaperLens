import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, BookOpen, Zap, Globe, Settings } from 'lucide-react'
import PaperUpload from '../components/PaperUpload'
import LoadingState from '../components/LoadingState'
import AnalysisResult from '../components/AnalysisResult'
import { useStore, type PaperAnalysis } from '../store'

export default function Home() {
  const { isAnalyzing, setAnalyzing, currentPaper, setCurrentPaper, addToHistory, apiSettings, setShowSettings } = useStore()
  const [error, setError] = useState<string | null>(null)

  const analyzePaperWithAI = async (content: string): Promise<PaperAnalysis> => {
    const { apiKey, apiUrl, model } = apiSettings

    if (!apiKey) {
      throw new Error('请先在设置中配置 API Key')
    }

    const prompt = `你是一个专业的学术论文分析助手。请分析以下论文内容，并以JSON格式返回分析结果。

论文内容：
${content.slice(0, 15000)}${content.length > 15000 ? '...[内容已截断]' : ''}

请返回以下格式的JSON（确保是有效的JSON格式）：
{
  "title": "论文标题",
  "authors": ["作者1", "作者2"],
  "abstract": "论文摘要（如果原文没有，请根据内容生成一个简洁的摘要）",
  "keyFindings": ["核心发现1", "核心发现2", "核心发现3"],
  "methodology": "研究方法描述",
  "conclusions": "主要结论",
  "innovations": ["创新点1", "创新点2"],
  "limitations": ["局限性1", "局限性2"],
  "keywords": ["关键词1", "关键词2", "关键词3"]
}

注意：
1. 所有内容使用中文
2. 如果某些信息无法从论文中提取，请基于内容合理推断
3. 确保返回的是有效的JSON格式`

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: model,
        messages: [
          { role: 'user', content: prompt }
        ],
        temperature: 0.3,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.error?.message || `API 请求失败: ${response.status}`)
    }

    const data = await response.json()
    const aiResponse = data.choices?.[0]?.message?.content || ''

    const jsonMatch = aiResponse.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }

    throw new Error('AI 返回格式错误')
  }

  const analyzePaper = async (input: File | string) => {
    setAnalyzing(true)
    setError(null)
    setCurrentPaper(null)

    try {
      let content = ''

      if (typeof input === 'string') {
        // URL input - try to fetch content
        try {
          const response = await fetch(`/api/fetch-url?url=${encodeURIComponent(input)}`)
          if (response.ok) {
            content = await response.text()
          } else {
            // If fetch fails, use URL as content hint
            content = `论文链接: ${input}\n请基于此链接分析论文内容。`
          }
        } catch {
          content = `论文链接: ${input}\n请基于此链接分析论文内容。`
        }
      } else {
        // File input
        content = await input.text()
      }

      const result = await analyzePaperWithAI(content)
      const paperAnalysis: PaperAnalysis = {
        ...result,
        id: crypto.randomUUID(),
        createdAt: new Date(),
      }

      setCurrentPaper(paperAnalysis)
      addToHistory(paperAnalysis)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '发生未知错误'
      setError(errorMessage)

      if (errorMessage.includes('API Key')) {
        setShowSettings(true)
      }
    } finally {
      setAnalyzing(false)
    }
  }

  const handleFileSelect = (file: File) => {
    analyzePaper(file)
  }

  const handleUrlSubmit = (url: string) => {
    analyzePaper(url)
  }

  const features = [
    {
      icon: Sparkles,
      title: '智能解读',
      description: '快速提取论文核心观点、方法论和创新点',
    },
    {
      icon: BookOpen,
      title: '结构化输出',
      description: '将复杂论文内容整理为清晰的结构化笔记',
    },
    {
      icon: Zap,
      title: '边缘计算',
      description: '基于阿里云ESA边缘节点，响应更快速',
    },
    {
      icon: Globe,
      title: '多语言支持',
      description: '支持中英文论文解读与翻译',
    },
  ]

  const hasApiKey = !!apiSettings.apiKey

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      {!currentPaper && !isAnalyzing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h1 className="text-3xl md:text-4xl font-serif font-semibold text-ink-900 dark:text-paper-100 leading-tight">
            让学术论文阅读
            <br />
            <span className="text-accent-warm">更高效</span>
          </h1>
          <p className="mt-4 text-ink-600 dark:text-ink-400 text-lg">
            上传论文或输入链接，AI 帮你快速理解核心内容
          </p>
        </motion.div>
      )}

      {/* API Key Warning */}
      {!currentPaper && !isAnalyzing && !hasApiKey && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl mx-auto"
        >
          <div className="p-4 bg-accent-warm/10 border border-accent-warm/30 rounded-subtle">
            <div className="flex items-start gap-3">
              <Settings size={20} className="text-accent-warm flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-ink-900 dark:text-paper-100">
                  需要配置 API Key
                </p>
                <p className="text-xs text-ink-600 dark:text-ink-400 mt-1">
                  请点击右上角设置按钮，配置您的通义千问 API Key 后即可使用论文解读功能。
                </p>
                <button
                  onClick={() => setShowSettings(true)}
                  className="mt-2 text-xs text-accent-warm hover:underline"
                >
                  立即配置 →
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Upload Section */}
      {!currentPaper && !isAnalyzing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-xl mx-auto"
        >
          <div className="card p-6">
            <PaperUpload
              onFileSelect={handleFileSelect}
              onUrlSubmit={handleUrlSubmit}
              isLoading={isAnalyzing}
            />
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-subtle text-red-700 dark:text-red-400 text-sm">
              {error}
            </div>
          )}
        </motion.div>
      )}

      {/* Loading State */}
      {isAnalyzing && <LoadingState />}

      {/* Analysis Result */}
      {currentPaper && !isAnalyzing && (
        <div className="space-y-4">
          <button
            onClick={() => setCurrentPaper(null)}
            className="btn-secondary"
          >
            ← 返回上传
          </button>
          <AnalysisResult analysis={currentPaper} />
        </div>
      )}

      {/* Features Section */}
      {!currentPaper && !isAnalyzing && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="text-center p-4"
            >
              <div className="w-10 h-10 mx-auto rounded-full bg-paper-200 dark:bg-ink-700 flex items-center justify-center mb-3">
                <feature.icon size={20} className="text-accent-warm" />
              </div>
              <h3 className="font-medium text-ink-900 dark:text-paper-100 text-sm">
                {feature.title}
              </h3>
              <p className="text-xs text-ink-500 dark:text-ink-400 mt-1">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  )
}
