# PaperLens - 论文智能解读平台

一个基于阿里云 ESA Pages 边缘计算的智能论文解读平台，帮助研究人员和学生快速理解学术论文核心内容。

## 功能特点

- **智能解读** - 快速提取论文核心观点、方法论和创新点
- **结构化输出** - 将复杂论文内容整理为清晰的结构化笔记
- **边缘计算** - 基于阿里云ESA边缘节点，响应更快速
- **多语言支持** - 支持中英文论文解读与翻译
- **深色模式** - 支持明暗主题切换，保护眼睛

## 技术栈

### 前端
- React 18 + TypeScript
- Tailwind CSS
- Framer Motion
- Zustand (状态管理)
- React Router
- Vite

### 后端
- 阿里云 ESA Edge Functions
- 通义千问 API (可配置其他兼容API)

## 项目结构

```
15_PaperLens_论文智能解读/
├── frontend/                 # 前端项目
│   ├── src/
│   │   ├── components/      # React 组件
│   │   ├── pages/           # 页面组件
│   │   ├── store.ts         # 状态管理
│   │   ├── App.tsx          # 主应用
│   │   └── index.css        # 全局样式
│   ├── package.json
│   └── vite.config.ts
├── functions/               # Edge Functions
│   └── api/
│       └── analyze.js       # 论文分析 API
└── README.md
```

## 部署说明

### 1. 安装依赖

```bash
cd frontend
npm install
```

### 2. 本地开发

```bash
npm run dev
```

### 3. 构建生产版本

```bash
npm run build
```

### 4. 部署到 ESA Pages

1. 在阿里云 ESA 控制台创建 Pages 项目
2. 连接 Git 仓库或上传构建产物
3. 配置环境变量：
   - `AI_API_KEY`: AI API 密钥
   - `AI_API_URL`: AI API 地址 (可选)
   - `AI_MODEL`: AI 模型名称 (可选，默认 qwen-turbo)

## 设计理念

遵循"去AI味"设计原则：
- 温暖的米白/浅灰色调，避免蓝紫渐变
- 专业的学术字体组合 (Inter + JetBrains Mono + Crimson Pro)
- 简洁的卡片布局，避免过度圆角
- 微妙的阴影和过渡效果
- 深色模式支持

## 许可证

MIT License
