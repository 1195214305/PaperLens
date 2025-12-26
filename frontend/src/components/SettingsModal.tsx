import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Key, Globe, Cpu, Eye, EyeOff, ExternalLink } from 'lucide-react'
import { useStore } from '../store'

export default function SettingsModal() {
  const { apiSettings, setApiSettings, showSettings, setShowSettings } = useStore()
  const [showApiKey, setShowApiKey] = useState(false)
  const [localSettings, setLocalSettings] = useState(apiSettings)

  const handleSave = () => {
    setApiSettings(localSettings)
    setShowSettings(false)
  }

  const handleClose = () => {
    setLocalSettings(apiSettings)
    setShowSettings(false)
  }

  const modelOptions = [
    { value: 'qwen-turbo', label: 'Qwen Turbo (快速)' },
    { value: 'qwen-plus', label: 'Qwen Plus (均衡)' },
    { value: 'qwen-max', label: 'Qwen Max (强大)' },
    { value: 'qwen-long', label: 'Qwen Long (长文本)' },
  ]

  return (
    <AnimatePresence>
      {showSettings && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/50 z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white dark:bg-ink-800 rounded-subtle shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-paper-200 dark:border-ink-700">
                <h2 className="text-lg font-medium text-ink-900 dark:text-paper-100">
                  API 设置
                </h2>
                <button
                  onClick={handleClose}
                  className="p-1 rounded-subtle text-ink-500 hover:bg-paper-100 dark:hover:bg-ink-700 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Content */}
              <div className="p-4 space-y-4">
                {/* API Key */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-ink-700 dark:text-paper-200 mb-1.5">
                    <Key size={14} />
                    通义千问 API Key
                  </label>
                  <div className="relative">
                    <input
                      type={showApiKey ? 'text' : 'password'}
                      value={localSettings.apiKey}
                      onChange={(e) => setLocalSettings({ ...localSettings, apiKey: e.target.value })}
                      placeholder="sk-xxxxxxxxxxxxxxxx"
                      className="input pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowApiKey(!showApiKey)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-ink-400 hover:text-ink-600 dark:hover:text-paper-300"
                    >
                      {showApiKey ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  <p className="text-xs text-ink-500 dark:text-ink-400 mt-1.5">
                    <a
                      href="https://dashscope.console.aliyun.com/apiKey"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-accent-warm hover:underline"
                    >
                      获取 API Key <ExternalLink size={12} />
                    </a>
                  </p>
                </div>

                {/* API URL */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-ink-700 dark:text-paper-200 mb-1.5">
                    <Globe size={14} />
                    API 地址
                  </label>
                  <input
                    type="url"
                    value={localSettings.apiUrl}
                    onChange={(e) => setLocalSettings({ ...localSettings, apiUrl: e.target.value })}
                    placeholder="https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions"
                    className="input"
                  />
                  <p className="text-xs text-ink-500 dark:text-ink-400 mt-1.5">
                    支持 OpenAI 兼容格式的 API 地址
                  </p>
                </div>

                {/* Model */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-ink-700 dark:text-paper-200 mb-1.5">
                    <Cpu size={14} />
                    模型选择
                  </label>
                  <select
                    value={localSettings.model}
                    onChange={(e) => setLocalSettings({ ...localSettings, model: e.target.value })}
                    className="input"
                  >
                    {modelOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Info */}
                <div className="p-3 bg-paper-100 dark:bg-ink-700 rounded-subtle text-xs text-ink-600 dark:text-ink-300">
                  <p className="font-medium mb-1">说明</p>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>API Key 仅保存在本地浏览器中</li>
                    <li>不会上传到服务器</li>
                    <li>清除浏览器数据会删除设置</li>
                  </ul>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-end gap-2 p-4 border-t border-paper-200 dark:border-ink-700">
                <button
                  onClick={handleClose}
                  className="btn-secondary"
                >
                  取消
                </button>
                <button
                  onClick={handleSave}
                  className="btn-primary"
                >
                  保存设置
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
