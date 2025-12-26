# PaperLens - 论文智能解读平台

一个基于阿里云 ESA Pages 边缘计算的智能论文解读平台，帮助研究人员和学生快速理解学术论文核心内容。

> 本项目由 [阿里云ESA](https://www.aliyun.com/product/esa) 提供加速、计算和保护

![阿里云ESA](https://img.alicdn.com/imgextra/i3/O1CN01H1UU3i1Cti9lYtFrs_!!6000000000139-2-tps-7534-844.png)

## 功能特点

- **智能解读** - 快速提取论文核心观点、方法论和创新点
- **结构化输出** - 将复杂论文内容整理为清晰的结构化笔记
- **边缘计算** - 基于阿里云ESA边缘节点，响应更快速
- **多语言支持** - 支持中英文论文解读与翻译
- **深色模式** - 支持明暗主题切换，保护眼睛
- **用户自定义API** - 支持配置自己的通义千问API Key

## How We Use Edge

PaperLens 充分利用阿里云 ESA 边缘计算能力：

1. **ESA Pages 静态托管** - 前端 SPA 应用部署在全球边缘节点，用户就近访问，延迟极低
2. **Edge Functions** - 边缘函数处理论文 URL 内容抓取，解决跨域问题
3. **边缘缓存** - 静态资源（JS/CSS/字体）在边缘节点缓存，首屏加载 < 1s
4. **数据安全** - 用户 API Key 存储在本地浏览器，敏感数据不经过中心服务器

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
PaperLens/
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
3. 构建配置：
   - 构建命令: `cd frontend && npm install && npm run build`
   - 输出目录: `frontend/dist`

## 设计理念

遵循"去AI味"设计原则：
- 温暖的米白/浅灰色调，避免蓝紫渐变
- 专业的学术字体组合 (Inter + JetBrains Mono + Crimson Pro)
- 简洁的卡片布局，避免过度圆角
- 微妙的阴影和过渡效果
- 深色模式支持

## AI 模型

- 默认模型：qwen-turbo（通义千问-Turbo）
- 可选模型：qwen-plus、qwen-max、qwen-long
- API 接口：https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions

## 许可证

MIT License
