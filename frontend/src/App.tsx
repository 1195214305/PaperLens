import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import SettingsModal from './components/SettingsModal'
import Home from './pages/Home'
import Analysis from './pages/Analysis'
import History from './pages/History'
import About from './pages/About'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-paper-50 dark:bg-ink-900 transition-colors duration-300">
        <Header />
        <SettingsModal />
        <main className="max-w-6xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/analysis" element={<Analysis />} />
            <Route path="/history" element={<History />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <footer className="border-t border-paper-200 dark:border-ink-700 py-6 mt-12">
          <div className="max-w-6xl mx-auto px-4 text-center text-ink-500 dark:text-ink-400 text-sm">
            <p>PaperLens - 让学术论文阅读更高效</p>
            <p className="mt-1 text-xs">Powered by Edge Computing</p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
