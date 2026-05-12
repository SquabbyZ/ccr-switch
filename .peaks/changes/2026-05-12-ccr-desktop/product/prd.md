# CCR Desktop - Product Requirements Document

## 1. Concept & Vision

**CCR Desktop** (Claude Code Router Desktop) - 一个赛博朋克风格的桌面控制中心，让用户无需记忆任何命令行即可轻松配置和使用 Claude Code Router。

**核心理念**: "零学习成本，一键式操作" - 将复杂的 config.json 配置转化为直观的可视化操作，让任何人都能轻松使用 CCR 的强大路由功能。

**设计语言**: 终端/赛博朋克风格 - 霓虹绿/紫色光晕、终端字体、扫描线效果、发光边框，让开发者感受到熟悉的终端氛围同时享受现代 UI 的便利。

## 2. What This Solves

### 当前 CCR 的痛点

| 痛点 | 现状 | 解决方案 |
|------|------|----------|
| config.json 配置复杂 | 手动编辑 JSON，易出错 | 可视化配置向导 |
| 50+ 配置项不理解 | 无解释，靠试错 | Tooltip 即时说明 |
| 切换模型繁琐 | 需要记住 /model 命令 | 托盘快捷菜单 |
| Preset 管理不便 | 只能命令行操作 | 可视化管理界面 |
| API Key 明文存储 | config.json 明文保存 | 加密保险箱 |
| 多命令记不住 | ccr start/code/ui/model... | 统一入口 + 智能引导 |
| 不知道如何开始 | 文档分散 | 首次使用引导 |

## 3. Core Features

### 3.1 Provider 管理
- **可视化 Provider 编辑器**: 不用手写 JSON，表单式添加/编辑 Provider
- **内置 Presets**: OpenRouter、DeepSeek、Ollama、Gemini 等一键导入
- **健康状态检测**: 显示各 Provider 连接状态和响应速度
- **API Key 安全存储**: 敏感信息加密，不在 config.json 明文存储

### 3.2 Router 可视化配置
- **场景化路由设置**: default / background / think / longContext / webSearch
- **拖拽排序**: 调整 Provider 优先级
- **Token 阈值配置**: longContext 触发阈值可视化设置
- **实时预览**: 生成的 config.json 预览，对比修改前后

### 3.3 Transformer 管理
- **内置 Transformer 库**: openrouter、deepseek、gemini 等一键应用
- **参数可视化配置**: maxtoken、provider 等参数 UI 调整
- **自定义 Transformer**: 支持加载自定义 JS 插件

### 3.4 快速模型切换 (系统托盘)
- **最小化到托盘**: 不占用任务栏
- **一键切换模型**: 下拉菜单选择，预设快捷键
- **当前状态显示**: 显示当前使用的 Provider + Model
- **最近使用记录**: 快速重复选择

### 3.5 Preset 一键管理
- **导入/导出**: 可视化导入导出 Preset
- **Preset 市场**: 社区 Preset 一键安装 (预留)
- **配置快照**: 保存当前配置为快照，快速回滚

### 3.6 一键式启动 (One-Click Setup)
- **智能别名设置**: 自动配置 `alias claude='ccr code'` 等常用别名
- **环境变量引导**: 帮助配置 ANTHROPIC_AUTH_TOKEN 等
- **启动向导**: 首次使用引导，完成基础配置

### 3.7 服务状态监控
- **实时日志**: 查看路由请求日志
- **用量统计**: 记录各 Provider 请求次数 (预留)
- **健康检查**: 定时检测 Provider 可用性

## 4. User Flows

### Flow 1: 首次使用引导
```
启动应用 → 检测是否安装 CCR → 未安装 → 显示安装向导
       ↓
    已安装 → 检测 config.json → 无配置 → 显示快速配置向导
       ↓
    有配置 → 进入主界面 → 显示托盘图标
```

### Flow 2: 添加 Provider
```
主界面 Provider 面板 → 点击"添加 Provider"
       ↓
    选择类型 (OpenRouter/DeepSeek/Ollama/自定义)
       ↓
    填写表单 (名称、API URL、Key) → 带 Tooltip 说明每个字段
       ↓
    选择模型 → 从列表选择或手动输入
       ↓
    配置 Transformer (可选)
       ↓
    保存 → 自动同步到 config.json
```

### Flow 3: 切换模型
```
托盘菜单点击 或 快捷键 → 弹出快速切换面板
       ↓
    选择场景 (default/think/background/longContext)
       ↓
    选择 Provider + Model 组合
       ↓
    确认 → 立即生效 → 显示切换成功通知
```

### Flow 4: 管理 Preset
```
Preset 面板 → 查看已保存的 Preset 列表
       ↓
    点击应用 → 覆盖当前配置
       ↓
    导出 → 保存为文件
       ↓
    导入 → 从文件加载
```

## 5. Architecture

### 5.1 分层架构

```
┌─────────────────────────────────────────────┐
│           React UI (Renderer)              │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐       │
│  │Provider │ │ Router  │ │ Preset  │  ...  │
│  │ Panel   │ │ Panel   │ │ Panel   │       │
│  └────┬────┘ └────┬────┘ └────┬────┘       │
│       └───────────┼───────────┘             │
│            Tauri Commands (IPC)             │
├───────────────┬─────────────┬───────────────┤
│     Rust Backend (Tauri)                    │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐       │
│  │Config   │ │ Crypto  │ │ Proxy   │       │
│  │Manager  │ │ (Key)   │ │Manager  │       │
│  └────┬────┘ └────┬────┘ └────┬────┘       │
│       └───────────┼───────────┘             │
│          SQLite + File System               │
└───────────────┬─────────────────────────────┘
                │ child_process
        ┌───────┴───────┐
        │ CCR Server    │
        │ (Node.js)     │
        │ port: 3456    │
        └───────────────┘
```

### 5.2 核心模块

| 模块 | 职责 | 技术 |
|------|------|------|
| UI Layer | 可视化界面、用户交互 | React 18 + Tailwind + Radix UI |
| IPC Bridge | 前端与 Rust 通信 | Tauri Commands |
| Config Manager | config.json 读写、同步 | Rust + serde_json |
| Crypto Vault | API Key 加密存储 | Rust + AES-GCM |
| Proxy Controller | 启动/停止 CCR Server | Rust + child_process |
| Preset Manager | 配置快照管理 | Rust + SQLite |
| Tray Manager | 系统托盘菜单 | Rust + tauri tray API |

### 5.3 数据流

```
User Action (UI)
      ↓
Tauri Command (IPC)
      ↓
Rust Handler
      ├── Config Update → Write config.json
      ├── Key Storage → Encrypt → SQLite
      └── Proxy Control → spawn/kill Node.js process
```

## 6. Design Language

### 6.1 Visual Direction: Cyberpunk Terminal

**色彩系统**:
```
Primary (Neon Green):  #00FF9F
Secondary (Neon Purple): #BD00FF
Accent (Electric Blue): #00D4FF
Background Dark:        #0D0D0D
Background Card:       #1A1A1A
Border Glow:           #00FF9F33 (33% opacity)
Text Primary:          #E0E0E0
Text Muted:           #808080
Error:                #FF4444
Success:              #00FF9F
Warning:              #FFB800
```

**视觉效果**:
- **扫描线叠加**: CRT 显示器扫描线效果 (subtle)
- **发光边框**: 活跃元素使用 box-shadow glow
- **终端字体**: JetBrains Mono / Fira Code
- **霓虹渐变**: 标题和重要按钮使用绿-紫渐变
- **动画**: 微妙的脉冲动画表示"活跃"状态

### 6.2 Layout Structure

```
┌────────────────────────────────────────────────────────┐
│  [≡] CCR Desktop              [_][□][×]              │  <- Title Bar
├────────┬───────────────────────────────────────────────┤
│        │                                               │
│  ◉     │   Main Content Area                          │
│  ◯     │   ┌─────────────────────────────────────┐     │
│  Provider  │                                     │     │
│        │   │   (Dynamic based on sidebar       │     │
│  ◯     │   │    selection)                      │     │
│  ◯     │   │                                     │     │
│  Router    │                                     │     │
│        │   └─────────────────────────────────────┘     │
│  ◯     │                                               │
│ Transformer   ┌─────────────────────────────────────┐   │
│        │   │ Status Bar: Server: Running | Model:.. │   │
│  ◯     │   └─────────────────────────────────────┘   │
│ Presets  │                                               │
│        │                                               │
│  ◯     │                                               │
│ Settings                                               │
├────────┴───────────────────────────────────────────────┤
│  Status: Connected to CCR Server | v1.0.0              │
└────────────────────────────────────────────────────────┘
```

### 6.3 Component States

**按钮**:
- Default: 透明背景 + 发光边框
- Hover: 背景填充渐变 + 增强发光
- Active: 内凹效果 + 缩小
- Disabled: 灰度 + 无发光

**输入框**:
- Default: 黑色背景 + 暗边框
- Focus: 霓虹绿边框 + 外发光
- Error: 红色边框 + 脉冲动画
- Success: 绿色边框 (验证通过)

## 7. Non-Goals (Out of Scope)

- 不实现 CCR Server 的所有功能，只做配置和启动控制
- 不做复杂的用量统计和计费（可预留接口）
- 不做 Web UI 那样的实时日志流（简单状态展示即可）

## 8. Success Metrics

- [ ] 用户可以在 3 分钟内完成首次配置并启动 CCR
- [ ] 无需记忆任何 CLI 命令即可完成所有操作
- [ ] API Key 始终加密存储，不在磁盘明文出现
- [ ] 系统托盘可以快速切换任何场景的模型
- [ ] 所有配置项都有 Tooltip 解释
