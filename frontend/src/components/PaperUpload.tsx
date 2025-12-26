import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, Link as LinkIcon } from 'lucide-react'

interface PaperUploadProps {
  onFileSelect: (file: File) => void
  onUrlSubmit: (url: string) => void
  isLoading: boolean
}

export default function PaperUpload({ onFileSelect, onUrlSubmit, isLoading }: PaperUploadProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles[0])
    }
  }, [onFileSelect])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'text/plain': ['.txt'],
    },
    maxFiles: 1,
    disabled: isLoading,
  })

  const handleUrlSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const url = formData.get('paperUrl') as string
    if (url.trim()) {
      onUrlSubmit(url.trim())
    }
  }

  return (
    <div className="space-y-6">
      {/* 文件上传区域 */}
      <div
        {...getRootProps()}
        className={`
          relative border-2 border-dashed rounded-subtle p-8 text-center cursor-pointer
          transition-all duration-200
          ${isDragActive
            ? 'border-accent-warm bg-accent-warm/5'
            : 'border-paper-300 dark:border-ink-600 hover:border-accent-warm hover:bg-paper-100 dark:hover:bg-ink-800'
          }
          ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-paper-200 dark:bg-ink-700 flex items-center justify-center">
            {isDragActive ? (
              <FileText className="w-6 h-6 text-accent-warm" />
            ) : (
              <Upload className="w-6 h-6 text-ink-500 dark:text-ink-400" />
            )}
          </div>
          <div>
            <p className="text-ink-700 dark:text-paper-200 font-medium">
              {isDragActive ? '释放以上传文件' : '拖拽论文文件到此处'}
            </p>
            <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">
              或点击选择文件 (支持 PDF、TXT)
            </p>
          </div>
        </div>
      </div>

      {/* 分隔线 */}
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-paper-200 dark:bg-ink-700" />
        <span className="text-sm text-ink-400">或</span>
        <div className="flex-1 h-px bg-paper-200 dark:bg-ink-700" />
      </div>

      {/* URL 输入 */}
      <form onSubmit={handleUrlSubmit} className="space-y-3">
        <div className="relative">
          <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
          <input
            type="url"
            name="paperUrl"
            placeholder="输入论文链接 (arXiv, DOI, 直接PDF链接等)"
            className="input pl-10"
            disabled={isLoading}
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? '解析中...' : '开始解读'}
        </button>
      </form>
    </div>
  )
}
