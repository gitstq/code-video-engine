# 🎬 CodeVideo Engine

> **轻量级编程式视频创作引擎** — 用 TypeScript 代码创建精美视频，零 FFmpeg 依赖，中文优先设计

[English](#english) | [日本語](#日本語) | **简体中文**

---

## 🎉 项目介绍

**CodeVideo Engine** 是一款面向开发者的轻量级编程式视频创作引擎。它让你能够使用 TypeScript 代码和直观的组件系统来创建精美的视频内容——无需复杂的视频编辑软件，无需 FFmpeg 依赖。

### 💡 灵感来源

受到 Remotion 等编程式视频工具的启发，我们希望打造一个更加轻量、更易上手、更适合中国开发者的视频创作方案。

### 🔥 自研差异化亮点

| 特性 | CodeVideo Engine | 其他方案 |
|------|-----------------|---------|
| **FFmpeg 依赖** | ❌ 零依赖，纯 Canvas + MediaRecorder | ✅ 需要 FFmpeg |
| **中文支持** | ✅ 内置中文字体和字幕模板 | ❌ 需手动配置 |
| **竖屏预设** | ✅ 抖音/B站/小红书一键适配 | ❌ 需自行计算 |
| **安装体积** | 🪶 < 2MB（仅核心依赖） | 📦 50MB+ |
| **上手难度** | 🟢 低（CLI + 模板驱动） | 🟡 中高 |

---

## ✨ 核心特性

- 🎨 **组件化视频创作** — Text、Rect、Circle、Image、Chart 等丰富组件，像搭积木一样创建视频
- ⚡ **零 FFmpeg 依赖** — 基于 HTML5 Canvas + MediaRecorder API，无需安装任何系统依赖
- 🇨🇳 **中文优先设计** — 内置 5 款中文字体、字幕模板、竖屏短视频预设（9:16）
- 📊 **数据驱动视频** — 原生支持 CSV/JSON 数据源，一键生成数据可视化视频
- 🎬 **内置模板库** — 社交媒体、数据报告、产品演示、文字幻灯片等开箱即用模板
- 🔄 **15+ 缓动函数** — linear、easeInOut、spring、bounce、elastic 等专业动画效果
- 🛠️ **CLI + Web 预览** — 命令行工具 + 浏览器实时预览，开发体验一流
- 📐 **9 种格式预设** — YouTube、TikTok、Bilibili、微信朋友圈等主流平台一键适配
- 🧩 **转场效果** — 淡入淡出、滑动、擦除等场景转场效果
- 📦 **极轻量** — 核心引擎零运行时依赖，安装体积 < 2MB

---

## 🚀 快速开始

### 环境要求

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0（或 pnpm / yarn）

### 安装

```bash
# 全局安装 CLI
npm install -g code-video-engine

# 或使用 npx 直接运行（无需安装）
npx code-video-engine --help
```

### 创建新项目

```bash
# 使用脚手架创建新项目
npx code-video-engine create my-video

# 进入项目目录
cd my-video

# 安装依赖
npm install
```

### 本地开发

```bash
# 启动 Web 预览服务器
npm run preview

# 渲染视频
npm run render

# 渲染指定输出路径
npm run render -- --output ./output/my-video.webm
```

### 快速示例

```typescript
import { Composition, Scene, Text, Rect, Circle, AbsoluteFill } from 'code-video-engine';

// 创建视频合成
const video = new Composition({
  width: 1920,
  height: 1080,
  fps: 30,
  duration: 5, // 5秒
  backgroundColor: '#0f0f23',
});

// 添加场景
const scene = new Scene({ startTime: 0, endTime: 5 });

// 添加标题文字（带动画）
const title = new Text({
  content: '🎬 CodeVideo Engine',
  fontSize: 72,
  fontFamily: 'Noto Sans SC',
  color: '#ffffff',
  x: 960,
  y: 400,
  anchor: 'center',
});

// 添加副标题
const subtitle = new Text({
  content: '用代码创造精彩视频',
  fontSize: 36,
  fontFamily: 'Noto Sans SC',
  color: '#a0a0ff',
  x: 960,
  y: 520,
  anchor: 'center',
});

// 添加装饰圆圈
const circle = new Circle({
  x: 960,
  y: 540,
  radius: 300,
  fill: 'rgba(100, 100, 255, 0.1)',
  strokeWidth: 2,
  strokeColor: '#6060ff',
});

scene.add(circle, title, subtitle);
video.addScene(scene);

// 导出视频
await video.export('./output/my-first-video.webm');
```

---

## 📖 详细使用指南

### CLI 命令

```bash
# 查看帮助
code-video-engine --help

# 创建新项目
code-video-engine create <project-name>

# 启动 Web 预览
code-video-engine preview

# 渲染视频
code-video-engine render [options]
  --input, -i     输入文件路径 (默认: src/index.ts)
  --output, -o    输出文件路径 (默认: output/video.webm)
  --fps           帧率 (默认: 30)
  --quality       视频质量 0-1 (默认: 0.8)

# 查看可用模板
code-video-engine templates

# 查看格式预设
code-video-engine templates --presets
```

### 使用模板快速创建

```typescript
import { templates } from 'code-video-engine';

// 社交媒体竖屏视频（9:16）
const socialVideo = templates.socialMedia({
  title: '今日推荐',
  content: '用代码创造无限可能 ✨',
  cta: '关注了解更多',
  backgroundColor: '#667eea',
  duration: 10,
});

await socialVideo.export('./social-video.webm');

// 数据报告视频（16:9）
const reportVideo = templates.dataReport({
  title: '2024年度数据报告',
  data: [
    { label: '一月', value: 1200 },
    { label: '二月', value: 1800 },
    { label: '三月', value: 2400 },
  ],
  duration: 15,
});

await reportVideo.export('./report-video.webm');
```

### 使用格式预设

```typescript
import { presets } from 'code-video-engine';

// 获取抖音竖屏格式
const douyinFormat = presets.get('douyin');
// { width: 1080, height: 1920, fps: 30 }

// 获取 YouTube 横屏格式
const youtubeFormat = presets.get('youtube');
// { width: 1920, height: 1080, fps: 30 }

// 获取 Bilibili 格式
const bilibiliFormat = presets.get('bilibili');
// { width: 1920, height: 1080, fps: 60 }

// 在合成中使用
const video = new Composition({
  ...bilibiliFormat,
  duration: 10,
});
```

### 动画与缓动

```typescript
import { Composition, Text, easing } from 'code-video-engine';

const text = new Text({
  content: '弹性动画效果',
  fontSize: 48,
  x: 100,
  y: 540,
});

// 使用 spring 缓动函数
text.animate('x', {
  from: -200,
  to: 960,
  duration: 60, // 帧数
  easing: easing.spring({ stiffness: 100, damping: 10 }),
});

// 使用 bounce 缓动函数
text.animate('opacity', {
  from: 0,
  to: 1,
  duration: 30,
  easing: easing.bounce,
});
```

### 数据驱动视频

```typescript
import { Composition, Chart, Text, dataParser } from 'code-video-engine';

// 从 CSV 文件加载数据
const data = dataParser.parseCSV('./data/sales.csv');

const video = new Composition({
  width: 1920,
  height: 1080,
  fps: 30,
  duration: 10,
});

// 创建数据图表
const chart = new Chart({
  type: 'bar',
  data: data.map(row => ({ label: row.month, value: Number(row.sales) })),
  x: 960,
  y: 540,
  width: 1200,
  height: 600,
  barColor: '#667eea',
  animate: true,
  animationDuration: 120, // 帧数
});
```

### 可用缓动函数

| 函数 | 说明 |
|------|------|
| `easing.linear` | 线性 |
| `easing.easeIn` | 渐入 |
| `easing.easeOut` | 渐出 |
| `easing.easeInOut` | 渐入渐出 |
| `easing.spring(config)` | 弹簧效果 |
| `easing.bounce` | 弹跳效果 |
| `easing.elastic` | 弹性效果 |
| `easing.back` | 回弹效果 |
| `easing.circIn/Out/InOut` | 圆形缓动 |
| `easing.cubicIn/Out/InOut` | 三次方缓动 |
| `easing.expoIn/Out/InOut` | 指数缓动 |
| `easing.quartIn/Out/InOut` | 四次方缓动 |
| `easing.quintIn/Out/InOut` | 五次方缓动 |

---

## 💡 设计思路与迭代规划

### 设计理念

1. **零依赖哲学** — 核心引擎不依赖任何系统级工具（如 FFmpeg），降低安装和使用门槛
2. **中文优先** — 面向中国开发者，内置中文字体、竖屏预设、国内平台适配
3. **组件化思维** — 借鉴 React 组件化思想，让视频创作像写 UI 一样直观
4. **数据驱动** — 支持从 CSV/JSON 数据源自动生成视频，适合批量内容生产

### 技术选型原因

| 技术 | 选型原因 |
|------|---------|
| TypeScript | 类型安全，开发体验好，生态成熟 |
| Canvas API | 浏览器原生支持，性能优秀，无需额外依赖 |
| MediaRecorder | 浏览器原生 API，零依赖视频录制 |
| Commander.js | Node.js CLI 标准库，简单可靠 |
| Vite | 极速开发体验，原生 ESM 支持 |

### 后续迭代计划

- [ ] 🎯 **Web 编辑器** — 可视化拖拽式视频编辑器
- [ ] 🤖 **AI 辅助** — AI 生成视频脚本和动画方案
- [ ] 🎵 **音频支持** — 背景音乐、音效、语音合成
- [ ] 📱 **更多模板** — 直播切片、知识科普、Vlog 等模板
- [ ] 🔌 **插件系统** — 支持第三方组件和模板插件
- [ ] 🌐 **云端渲染** — 支持云端批量渲染和 API 调用
- [ ] 📲 **小程序适配** — 微信/抖音小程序视频生成

---

## 📦 打包与部署

### 作为 npm 包使用

```bash
npm install code-video-engine
```

### 从源码构建

```bash
git clone https://github.com/gitstq/code-video-engine.git
cd code-video-engine
npm install
npm run build
```

### 全局安装

```bash
npm install -g .
code-video-engine --version
```

### 兼容环境

| 环境 | 最低版本 | 说明 |
|------|---------|------|
| Node.js | 18.0+ | LTS 版本推荐 |
| Chrome | 80+ | Web 预览 |
| Firefox | 75+ | Web 预览 |
| Safari | 14+ | Web 预览 |
| Edge | 80+ | Web 预览 |

> ⚠️ **注意**：视频渲染功能依赖浏览器的 MediaRecorder API，建议使用最新版 Chrome 以获得最佳兼容性。

---

## 🤝 贡献指南

我们欢迎所有形式的贡献！无论是提交 Bug、改进文档，还是贡献新功能。

### 提交规范

遵循 Angular 提交规范：

```
feat: 新增功能
fix: 修复问题
docs: 文档更新
style: 代码格式调整
refactor: 代码重构
test: 测试用例
chore: 构建/工具链更新
```

### 提交流程

1. Fork 本仓库
2. 创建功能分支：`git checkout -b feat/my-new-feature`
3. 提交更改：`git commit -m 'feat: 添加新功能'`
4. 推送分支：`git push origin feat/my-new-feature`
5. 提交 Pull Request

### Issue 反馈

请使用 [GitHub Issues](https://github.com/gitstq/code-video-engine/issues) 提交 Bug 报告或功能建议，提交时请附上：

- 问题描述
- 复现步骤
- 期望行为
- 实际行为
- 运行环境信息

---

## 📄 开源协议

本项目基于 [MIT License](./LICENSE) 开源。

```
MIT License

Copyright (c) 2024 CodeVideo Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

<p align="center">
  用代码创造精彩视频 🎬<br/>
  Made with ❤️ by <a href="https://github.com/gitstq">gitstq</a>
</p>

---

<a id="english"></a>

# 🎬 CodeVideo Engine

> **Lightweight Programmatic Video Creation Engine** — Create stunning videos with TypeScript code, zero FFmpeg dependency, Chinese-first design

**简体中文** | [日本語](#日本語) | English

---

## 🎉 Introduction

**CodeVideo Engine** is a lightweight programmatic video creation engine designed for developers. It enables you to create stunning video content using TypeScript code and an intuitive component system — no complex video editing software required, no FFmpeg dependency.

### 💡 Inspiration

Inspired by programmatic video tools like Remotion, we aim to build a lighter, more accessible, and more China-developer-friendly video creation solution.

### 🔥 Differentiation Highlights

| Feature | CodeVideo Engine | Other Solutions |
|---------|-----------------|-----------------|
| **FFmpeg Dependency** | ❌ Zero dependency, pure Canvas + MediaRecorder | ✅ Requires FFmpeg |
| **Chinese Support** | ✅ Built-in Chinese fonts & subtitle templates | ❌ Manual configuration needed |
| **Vertical Video** | ✅ TikTok/Bilibili/Xiaohongshu one-click presets | ❌ Manual calculation |
| **Install Size** | 🪶 < 2MB (core only) | 📦 50MB+ |
| **Learning Curve** | 🟢 Low (CLI + template-driven) | 🟡 Medium-High |

---

## ✨ Core Features

- 🎨 **Component-Based Video Creation** — Rich components: Text, Rect, Circle, Image, Chart, etc. Build videos like assembling blocks
- ⚡ **Zero FFmpeg Dependency** — Based on HTML5 Canvas + MediaRecorder API, no system dependencies
- 🇨🇳 **Chinese-First Design** — Built-in 5 Chinese fonts, subtitle templates, vertical video presets (9:16)
- 📊 **Data-Driven Videos** — Native CSV/JSON data source support, one-click data visualization videos
- 🎬 **Built-in Template Library** — Social media, data reports, product demos, text slideshows ready to use
- 🔄 **15+ Easing Functions** — linear, easeInOut, spring, bounce, elastic and more professional animations
- 🛠️ **CLI + Web Preview** — Command-line tool + browser real-time preview, excellent DX
- 📐 **9 Format Presets** — YouTube, TikTok, Bilibili, WeChat Moments and more
- 🧩 **Transition Effects** — Fade, slide, wipe and more scene transitions
- 📦 **Ultra Lightweight** — Zero runtime dependencies for core engine, < 2MB install size

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0 (or pnpm / yarn)

### Installation

```bash
# Install CLI globally
npm install -g code-video-engine

# Or use npx directly (no install needed)
npx code-video-engine --help
```

### Create a New Project

```bash
# Scaffold a new project
npx code-video-engine create my-video

# Navigate to project directory
cd my-video

# Install dependencies
npm install
```

### Local Development

```bash
# Start Web preview server
npm run preview

# Render video
npm run render

# Render with custom output path
npm run render -- --output ./output/my-video.webm
```

### Quick Example

```typescript
import { Composition, Scene, Text, Rect, Circle } from 'code-video-engine';

// Create a video composition
const video = new Composition({
  width: 1920,
  height: 1080,
  fps: 30,
  duration: 5,
  backgroundColor: '#0f0f23',
});

// Add a scene
const scene = new Scene({ startTime: 0, endTime: 5 });

// Add title text with animation
const title = new Text({
  content: '🎬 CodeVideo Engine',
  fontSize: 72,
  fontFamily: 'Noto Sans SC',
  color: '#ffffff',
  x: 960,
  y: 400,
  anchor: 'center',
});

// Add subtitle
const subtitle = new Text({
  content: 'Create Amazing Videos with Code',
  fontSize: 36,
  fontFamily: 'Noto Sans SC',
  color: '#a0a0ff',
  x: 960,
  y: 520,
  anchor: 'center',
});

// Add decorative circle
const circle = new Circle({
  x: 960,
  y: 540,
  radius: 300,
  fill: 'rgba(100, 100, 255, 0.1)',
  strokeWidth: 2,
  strokeColor: '#6060ff',
});

scene.add(circle, title, subtitle);
video.addScene(scene);

// Export video
await video.export('./output/my-first-video.webm');
```

---

## 📖 Detailed Guide

### CLI Commands

```bash
# View help
code-video-engine --help

# Create new project
code-video-engine create <project-name>

# Start Web preview
code-video-engine preview

# Render video
code-video-engine render [options]
  --input, -i     Input file path (default: src/index.ts)
  --output, -o    Output file path (default: output/video.webm)
  --fps           Frame rate (default: 30)
  --quality       Video quality 0-1 (default: 0.8)

# List available templates
code-video-engine templates

# List format presets
code-video-engine templates --presets
```

### Using Templates

```typescript
import { templates } from 'code-video-engine';

// Social media vertical video (9:16)
const socialVideo = templates.socialMedia({
  title: 'Today\'s Pick',
  content: 'Create unlimited possibilities with code ✨',
  cta: 'Follow for more',
  backgroundColor: '#667eea',
  duration: 10,
});

await socialVideo.export('./social-video.webm');

// Data report video (16:9)
const reportVideo = templates.dataReport({
  title: '2024 Annual Report',
  data: [
    { label: 'Jan', value: 1200 },
    { label: 'Feb', value: 1800 },
    { label: 'Mar', value: 2400 },
  ],
  duration: 15,
});

await reportVideo.export('./report-video.webm');
```

### Using Format Presets

```typescript
import { presets } from 'code-video-engine';

// Get TikTok vertical format
const tiktokFormat = presets.get('tiktok');
// { width: 1080, height: 1920, fps: 30 }

// Get YouTube landscape format
const youtubeFormat = presets.get('youtube');
// { width: 1920, height: 1080, fps: 30 }

// Use in composition
const video = new Composition({
  ...youtubeFormat,
  duration: 10,
});
```

### Animation & Easing

```typescript
import { Composition, Text, easing } from 'code-video-engine';

const text = new Text({
  content: 'Spring Animation',
  fontSize: 48,
  x: 100,
  y: 540,
});

// Spring easing
text.animate('x', {
  from: -200,
  to: 960,
  duration: 60,
  easing: easing.spring({ stiffness: 100, damping: 10 }),
});

// Bounce easing
text.animate('opacity', {
  from: 0,
  to: 1,
  duration: 30,
  easing: easing.bounce,
});
```

### Available Easing Functions

| Function | Description |
|----------|-------------|
| `easing.linear` | Linear |
| `easing.easeIn` | Ease in |
| `easing.easeOut` | Ease out |
| `easing.easeInOut` | Ease in-out |
| `easing.spring(config)` | Spring effect |
| `easing.bounce` | Bounce effect |
| `easing.elastic` | Elastic effect |
| `easing.back` | Back effect |
| `easing.circIn/Out/InOut` | Circular easing |
| `easing.cubicIn/Out/InOut` | Cubic easing |
| `easing.expoIn/Out/InOut` | Exponential easing |
| `easing.quartIn/Out/InOut` | Quartic easing |
| `easing.quintIn/Out/InOut` | Quintic easing |

---

## 💡 Design Philosophy & Roadmap

### Design Principles

1. **Zero Dependency Philosophy** — Core engine has no system-level dependencies (like FFmpeg)
2. **Chinese-First** — Built-in Chinese fonts, vertical presets, domestic platform adaptation
3. **Component Thinking** — React-inspired component model for intuitive video creation
4. **Data-Driven** — CSV/JSON data sources for automated batch video production

### Tech Stack Choices

| Technology | Reason |
|-----------|--------|
| TypeScript | Type safety, great DX, mature ecosystem |
| Canvas API | Native browser support, excellent performance |
| MediaRecorder | Native browser API, zero-dependency recording |
| Commander.js | Standard Node.js CLI library |
| Vite | Lightning-fast dev experience, native ESM |

### Roadmap

- [ ] 🎯 **Web Editor** — Visual drag-and-drop video editor
- [ ] 🤖 **AI Assistance** — AI-powered script and animation generation
- [ ] 🎵 **Audio Support** — Background music, sound effects, TTS
- [ ] 📱 **More Templates** — Live clips, educational, Vlog templates
- [ ] 🔌 **Plugin System** — Third-party component and template plugins
- [ ] 🌐 **Cloud Rendering** — Cloud batch rendering and API access
- [ ] 📲 **Mini Program** — WeChat/Douyin mini program video generation

---

## 📦 Build & Deploy

### As npm Package

```bash
npm install code-video-engine
```

### Build from Source

```bash
git clone https://github.com/gitstq/code-video-engine.git
cd code-video-engine
npm install
npm run build
```

### Global Install

```bash
npm install -g .
code-video-engine --version
```

### Compatible Environments

| Environment | Min Version | Notes |
|-------------|------------|-------|
| Node.js | 18.0+ | LTS recommended |
| Chrome | 80+ | Web preview |
| Firefox | 75+ | Web preview |
| Safari | 14+ | Web preview |
| Edge | 80+ | Web preview |

> ⚠️ **Note**: Video rendering relies on the browser's MediaRecorder API. Latest Chrome is recommended for best compatibility.

---

## 🤝 Contributing

We welcome all forms of contribution! Whether it's bug reports, documentation improvements, or new features.

### Commit Convention

Follow the Angular commit convention:

```
feat: new feature
fix: bug fix
docs: documentation update
style: code formatting
refactor: code refactoring
test: test cases
chore: build/tooling updates
```

### Contribution Flow

1. Fork this repository
2. Create feature branch: `git checkout -b feat/my-new-feature`
3. Commit changes: `git commit -m 'feat: add new feature'`
4. Push branch: `git push origin feat/my-new-feature`
5. Submit a Pull Request

### Issue Reporting

Please use [GitHub Issues](https://github.com/gitstq/code-video-engine/issues) for bug reports or feature requests. Include:

- Problem description
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment info

---

## 📄 License

This project is licensed under the [MIT License](./LICENSE).

```
MIT License

Copyright (c) 2024 CodeVideo Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

<p align="center">
  Create Amazing Videos with Code 🎬<br/>
  Made with ❤️ by <a href="https://github.com/gitstq">gitstq</a>
</p>

---

<a id="日本語"></a>

# 🎬 CodeVideo Engine

> **軽量プログラマティック動画制作エンジン** — TypeScript コードで美しい動画を作成、FFmpeg 依存ゼロ、中国語ファースト設計

**简体中文** | 日本語 | [English](#english)

---

## 🎉 プロジェクト紹介

**CodeVideo Engine** は、開発者向けの軽量プログラマティック動画制作エンジンです。TypeScript コードと直感的なコンポーネントシステムを使って、美しい動画コンテンツを作成できます。複雑な動画編集ソフトは不要、FFmpeg 依存もゼロです。

### 💡 インスピレーション

Remotion などのプログラマティック動画ツールにインスパイアされ、より軽量で、より使いやすく、中国の開発者に適した動画制作ソリューションを目指しました。

### 🔥 差別化ハイライト

| 特徴 | CodeVideo Engine | 他のソリューション |
|------|-----------------|-------------------|
| **FFmpeg 依存** | ❌ ゼロ依存、Canvas + MediaRecorder のみ | ✅ FFmpeg が必要 |
| **中国語サポート** | ✅ 内蔵中国語フォント・字幕テンプレート | ❌ 手動設定が必要 |
| **縦型動画** | ✅ 抖音/Bilibili/小紅書ワンクリック対応 | ❌ 手動計算が必要 |
| **インストールサイズ** | 🪶 < 2MB（コアのみ） | 📦 50MB+ |
| **学習コスト** | 🟢 低（CLI + テンプレート駆動） | 🟡 中〜高 |

---

## ✨ コア機能

- 🎨 **コンポーネントベース動画制作** — Text、Rect、Circle、Image、Chart など豊富なコンポーネント
- ⚡ **FFmpeg 依存ゼロ** — HTML5 Canvas + MediaRecorder API ベース
- 🇨🇳 **中国語ファースト設計** — 5種類の中国語フォント、字幕テンプレート、縦型動画プリセット内蔵
- 📊 **データ駆動動画** — CSV/JSON データソースのネイティブサポート
- 🎬 **内蔵テンプレート** — SNS、データレポート、製品デモ、テキストスライドショー
- 🔄 **15+ イージング関数** — linear、easeInOut、spring、bounce、elastic など
- 🛠️ **CLI + Web プレビュー** — コマンドラインツール + ブラウザリアルタイムプレビュー
- 📐 **9種類のフォーマットプリセット** — YouTube、TikTok、Bilibili、WeChat Moments など
- 🧩 **トランジション効果** — フェード、スライド、ワイプなどのシーン転換
- 📦 **超軽量** — コアエンジンのランタイム依存ゼロ、< 2MB

---

## 🚀 クイックスタート

### 動作環境

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0（または pnpm / yarn）

### インストール

```bash
# グローバルインストール
npm install -g code-video-engine

# または npx で直接実行（インストール不要）
npx code-video-engine --help
```

### 新規プロジェクト作成

```bash
# プロジェクトをスキャフォールド
npx code-video-engine create my-video

# プロジェクトディレクトリに移動
cd my-video

# 依存関係をインストール
npm install
```

### ローカル開発

```bash
# Web プレビューサーバーを起動
npm run preview

# 動画をレンダリング
npm run render

# カスタム出力パスでレンダリング
npm run render -- --output ./output/my-video.webm
```

### クイック例

```typescript
import { Composition, Scene, Text, Circle } from 'code-video-engine';

// 動画コンポジションを作成
const video = new Composition({
  width: 1920,
  height: 1080,
  fps: 30,
  duration: 5,
  backgroundColor: '#0f0f23',
});

// シーンを追加
const scene = new Scene({ startTime: 0, endTime: 5 });

// タイトルテキスト
const title = new Text({
  content: '🎬 CodeVideo Engine',
  fontSize: 72,
  fontFamily: 'Noto Sans SC',
  color: '#ffffff',
  x: 960,
  y: 400,
  anchor: 'center',
});

// サブタイトル
const subtitle = new Text({
  content: 'コードで素晴らしい動画を',
  fontSize: 36,
  fontFamily: 'Noto Sans SC',
  color: '#a0a0ff',
  x: 960,
  y: 520,
  anchor: 'center',
});

// 装飾サークル
const circle = new Circle({
  x: 960,
  y: 540,
  radius: 300,
  fill: 'rgba(100, 100, 255, 0.1)',
  strokeWidth: 2,
  strokeColor: '#6060ff',
});

scene.add(circle, title, subtitle);
video.addScene(scene);

// 動画をエクスポート
await video.export('./output/my-first-video.webm');
```

---

## 📖 詳細ガイド

### CLI コマンド

```bash
# ヘルプを表示
code-video-engine --help

# 新規プロジェクト作成
code-video-engine create <project-name>

# Web プレビュー起動
code-video-engine preview

# 動画レンダリング
code-video-engine render [options]
  --input, -i     入力ファイルパス (デフォルト: src/index.ts)
  --output, -o    出力ファイルパス (デフォルト: output/video.webm)
  --fps           フレームレート (デフォルト: 30)
  --quality       動画品質 0-1 (デフォルト: 0.8)

# 利用可能なテンプレートを表示
code-video-engine templates

# フォーマットプリセットを表示
code-video-engine templates --presets
```

### テンプレートの使用

```typescript
import { templates } from 'code-video-engine';

// SNS 縦型動画 (9:16)
const socialVideo = templates.socialMedia({
  title: '本日のおすすめ',
  content: 'コードで無限の可能性を ✨',
  cta: 'フォローして了解更多',
  backgroundColor: '#667eea',
  duration: 10,
});

await socialVideo.export('./social-video.webm');

// データレポート動画 (16:9)
const reportVideo = templates.dataReport({
  title: '2024年度データレポート',
  data: [
    { label: '1月', value: 1200 },
    { label: '2月', value: 1800 },
    { label: '3月', value: 2400 },
  ],
  duration: 15,
});

await reportVideo.export('./report-video.webm');
```

### アニメーションとイージング

```typescript
import { Composition, Text, easing } from 'code-video-engine';

const text = new Text({
  content: 'スプリングアニメーション',
  fontSize: 48,
  x: 100,
  y: 540,
});

// スプリングイージング
text.animate('x', {
  from: -200,
  to: 960,
  duration: 60,
  easing: easing.spring({ stiffness: 100, damping: 10 }),
});

// バウンスイージング
text.animate('opacity', {
  from: 0,
  to: 1,
  duration: 30,
  easing: easing.bounce,
});
```

### 利用可能なイージング関数

| 関数 | 説明 |
|------|------|
| `easing.linear` | リニア |
| `easing.easeIn` | イーズイン |
| `easing.easeOut` | イーズアウト |
| `easing.easeInOut` | イーズインアウト |
| `easing.spring(config)` | スプリング効果 |
| `easing.bounce` | バウンス効果 |
| `easing.elastic` | エラスティック効果 |
| `easing.back` | バック効果 |
| `easing.circIn/Out/InOut` | サークルイージング |
| `easing.cubicIn/Out/InOut` | キュービックイージング |
| `easing.expoIn/Out/InOut` | エクスポネンシャルイージング |
| `easing.quartIn/Out/InOut` | クォーティックイージング |
| `easing.quintIn/Out/InOut` | クインティックイージング |

---

## 💡 設計思想とロードマップ

### 設計原則

1. **ゼロ依存哲学** — コアエンジンはシステムレベルの依存（FFmpeg 等）を持たない
2. **中国語ファースト** — 中国語フォント、縦型プリセット、国内プラットフォーム対応を内蔵
3. **コンポーネント思考** — React のコンポーネントモデルを参考し、直感的な動画制作を実現
4. **データ駆動** — CSV/JSON データソースによる自動バッチ動画生成

### テクニカルスタック選定理由

| テクノロジー | 選定理由 |
|-------------|---------|
| TypeScript | 型安全性、優れた DX、成熟したエコシステム |
| Canvas API | ブラウザネイティブ対応、優れたパフォーマンス |
| MediaRecorder | ブラウザネイティブ API、ゼロ依存録画 |
| Commander.js | Node.js CLI の標準ライブラリ |
| Vite | 超高速開発体験、ネイティブ ESM サポート |

### 今後の計画

- [ ] 🎯 **Web エディター** — ビジュアルドラッグ＆ドロップ動画エディター
- [ ] 🤖 **AI アシスト** — AI によるスクリプト・アニメーション生成
- [ ] 🎵 **オーディオサポート** — BGM、効果音、音声合成
- [ ] 📱 **テンプレート追加** — ライブ配信クリップ、教育、Vlog テンプレート
- [ ] 🔌 **プラグインシステム** — サードパーティコンポーネント・テンプレート
- [ ] 🌐 **クラウドレンダリング** — クラウドバッチレンダリングと API アクセス
- [ ] 📲 **ミニプログラム** — WeChat/抖音ミニプログラム動画生成

---

## 📦 ビルド＆デプロイ

### npm パッケージとして使用

```bash
npm install code-video-engine
```

### ソースからビルド

```bash
git clone https://github.com/gitstq/code-video-engine.git
cd code-video-engine
npm install
npm run build
```

### グローバルインストール

```bash
npm install -g .
code-video-engine --version
```

### 対応環境

| 環境 | 最低バージョン | 備考 |
|------|-------------|------|
| Node.js | 18.0+ | LTS 推奨 |
| Chrome | 80+ | Web プレビュー |
| Firefox | 75+ | Web プレビュー |
| Safari | 14+ | Web プレビュー |
| Edge | 80+ | Web プレビュー |

> ⚠️ **注意**: 動画レンダリングはブラウザの MediaRecorder API に依存します。最高の互換性のため、最新版 Chrome の使用を推奨します。

---

## 🤝 コントリビューション

すべての形式のコントリビューションを歓迎します！バグ報告、ドキュメント改善、新機能の追加など。

### コミット規約

Angular コミット規約に従ってください：

```
feat: 新機能
fix: バグ修正
docs: ドキュメント更新
style: コードフォーマット
refactor: リファクタリング
test: テストケース
chore: ビルド/ツール更新
```

### コントリビューションフロー

1. リポジトリをフォーク
2. フィーチャーブランチを作成: `git checkout -b feat/my-new-feature`
3. 変更をコミット: `git commit -m 'feat: 新機能を追加'`
4. ブランチをプッシュ: `git push origin feat/my-new-feature`
5. Pull Request を提出

### Issue 報告

バグ報告や機能リクエストは [GitHub Issues](https://github.com/gitstq/code-video-engine/issues) をご利用ください。以下を含めてください：

- 問題の説明
- 再現手順
- 期待される動作
- 実際の動作
- 環境情報

---

## 📄 ライセンス

このプロジェクトは [MIT License](./LICENSE) の下で公開されています。

```
MIT License

Copyright (c) 2024 CodeVideo Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

<p align="center">
  コードで素晴らしい動画を 🎬<br/>
  Made with ❤️ by <a href="https://github.com/gitstq">gitstq</a>
</p>
