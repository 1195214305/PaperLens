import { useNavigate } from 'react-router-dom'

export default function Analysis() {
  const navigate = useNavigate()

  return (
    <div className="text-center py-12">
      <p className="text-ink-600 dark:text-ink-400">
        请从首页上传论文开始分析
      </p>
      <button
        onClick={() => navigate('/')}
        className="btn-primary mt-4"
      >
        返回首页
      </button>
    </div>
  )
}
