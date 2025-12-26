import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface PaperAnalysis {
  id: string
  title: string
  authors: string[]
  abstract: string
  keyFindings: string[]
  methodology: string
  conclusions: string
  innovations: string[]
  limitations: string[]
  keywords: string[]
  createdAt: Date
}

export interface ApiSettings {
  apiKey: string
  apiUrl: string
  model: string
}

interface AppState {
  isDarkMode: boolean
  isAnalyzing: boolean
  currentPaper: PaperAnalysis | null
  history: PaperAnalysis[]
  apiSettings: ApiSettings
  showSettings: boolean
  toggleDarkMode: () => void
  setAnalyzing: (value: boolean) => void
  setCurrentPaper: (paper: PaperAnalysis | null) => void
  addToHistory: (paper: PaperAnalysis) => void
  clearHistory: () => void
  setApiSettings: (settings: Partial<ApiSettings>) => void
  setShowSettings: (show: boolean) => void
}

const defaultApiSettings: ApiSettings = {
  apiKey: '',
  apiUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
  model: 'qwen-turbo',
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      isDarkMode: window.matchMedia('(prefers-color-scheme: dark)').matches,
      isAnalyzing: false,
      currentPaper: null,
      history: [],
      apiSettings: defaultApiSettings,
      showSettings: false,

      toggleDarkMode: () => set((state) => {
        const newMode = !state.isDarkMode
        if (newMode) {
          document.documentElement.classList.add('dark')
        } else {
          document.documentElement.classList.remove('dark')
        }
        return { isDarkMode: newMode }
      }),

      setAnalyzing: (value) => set({ isAnalyzing: value }),

      setCurrentPaper: (paper) => set({ currentPaper: paper }),

      addToHistory: (paper) => set((state) => ({
        history: [paper, ...state.history].slice(0, 20)
      })),

      clearHistory: () => set({ history: [] }),

      setApiSettings: (settings) => set((state) => ({
        apiSettings: { ...state.apiSettings, ...settings }
      })),

      setShowSettings: (show) => set({ showSettings: show }),
    }),
    {
      name: 'paperlens-storage',
      partialize: (state) => ({
        apiSettings: state.apiSettings,
        history: state.history,
        isDarkMode: state.isDarkMode,
      }),
    }
  )
)
