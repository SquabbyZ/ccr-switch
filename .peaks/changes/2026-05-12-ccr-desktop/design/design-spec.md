# CCR Desktop - Design Specification

## 1. Design Direction

**Theme**: Cyberpunk Terminal - 融合经典终端美学与现代桌面应用体验

**Mood Board**:
- 终端窗口的熟悉感
- 霓虹灯光的视觉冲击力
- 赛博朋克的未来科技感
- 专业开发者工具的实用性

## 2. Color Palette

### Core Colors
```css
:root {
  /* Primary - Neon Green */
  --color-primary: #00FF9F;
  --color-primary-dim: #00CC7F;
  --color-primary-glow: rgba(0, 255, 159, 0.3);

  /* Secondary - Neon Purple */
  --color-secondary: #BD00FF;
  --color-secondary-dim: #9900CC;
  --color-secondary-glow: rgba(189, 0, 255, 0.3);

  /* Accent - Electric Blue */
  --color-accent: #00D4FF;
  --color-accent-glow: rgba(0, 212, 255, 0.3);

  /* Backgrounds */
  --bg-base: #0A0A0F;
  --bg-surface: #12121A;
  --bg-elevated: #1A1A24;
  --bg-hover: #222230;

  /* Borders */
  --border-subtle: #2A2A3A;
  --border-default: #3A3A4A;
  --border-glow: var(--color-primary-glow);

  /* Text */
  --text-primary: #E8E8EC;
  --text-secondary: #9898A8;
  --text-muted: #5A5A6A;

  /* Status */
  --color-success: #00FF9F;
  --color-warning: #FFB800;
  --color-error: #FF4466;
  --color-info: #00D4FF;

  /* Gradients */
  --gradient-neon: linear-gradient(135deg, #00FF9F 0%, #BD00FF 100%);
  --gradient-glow: linear-gradient(135deg, rgba(0,255,159,0.2) 0%, rgba(189,0,255,0.2) 100%);
}
```

### Semantic Usage
| Token | Usage | Hex |
|-------|-------|-----|
| `primary` | 主要操作按钮、活跃状态、图标 | #00FF9F |
| `secondary` | 次要强调、渐变、装饰 | #BD00FF |
| `accent` | 链接、提示、特殊高亮 | #00D4FF |
| `success` | 连接成功、验证通过 | #00FF9F |
| `warning` | 需要注意、确认操作 | #FFB800 |
| `error` | 错误状态、危险操作 | #FF4466 |

## 3. Typography

### Font Stack
```css
/* 代码和标签 */
font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;

/* 界面文本 */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* 数字和统计 */
font-family: 'JetBrains Mono', monospace;
```

### Type Scale
```css
--text-xs: 0.75rem;    /* 12px - 标签、徽章 */
--text-sm: 0.875rem;   /* 14px - 次要文本 */
--text-base: 1rem;     /* 16px - 正文 */
--text-lg: 1.125rem;   /* 18px - 小标题 */
--text-xl: 1.25rem;    /* 20px - 标题 */
--text-2xl: 1.5rem;    /* 24px - 页面标题 */
--text-3xl: 2rem;      /* 32px - Hero 标题 */
```

### Font Weights
- `400`: 正文、说明
- `500`: 标签、次要标题
- `600`: 主要标题
- `700`: 强调、徽章

## 4. Spacing System

```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
```

## 5. Border & Radius

```css
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-xl: 16px;

/* 边框宽度 */
--border-width: 1px;
--border-width-thick: 2px;
```

## 6. Shadows & Glows

```css
/* 基础阴影 */
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3);
--shadow-md: 0 4px 6px rgba(0, 0, 0, 0.4);
--shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.5);

/* 霓虹发光 */
--glow-primary: 0 0 10px rgba(0, 255, 159, 0.5), 0 0 20px rgba(0, 255, 159, 0.3), 0 0 30px rgba(0, 255, 159, 0.1);
--glow-secondary: 0 0 10px rgba(189, 0, 255, 0.5), 0 0 20px rgba(189, 0, 255, 0.3);
--glow-accent: 0 0 10px rgba(0, 212, 255, 0.5), 0 0 20px rgba(0, 212, 255, 0.3);

/* 卡片发光边框 */
--border-glow-primary: 0 0 0 1px var(--color-primary-glow), 0 0 15px var(--color-primary-glow);
--border-glow-secondary: 0 0 0 1px var(--color-secondary-glow), 0 0 15px var(--color-secondary-glow);
```

## 7. Motion & Animation

### Durations
```css
--duration-fast: 150ms;
--duration-normal: 250ms;
--duration-slow: 400ms;
```

### Easing
```css
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
--ease-out-back: cubic-bezier(0.34, 1.56, 0.64, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
```

### Animation Patterns
1. **Pulse Glow**: 活跃状态指示器 - 呼吸式发光动画 (2s infinite)
2. **Fade In**: 内容加载 - opacity 0→1, 250ms
3. **Slide Up**: 面板出现 - translateY(10px)→0, 300ms ease-out
4. **Scale In**: 模态框 - scale(0.95)→1, 200ms ease-out
5. **Border Scan**: 扫描线效果 - 从上到下循环 (8s)

## 8. Visual Effects

### Scanline Overlay
```css
.scanlines::before {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 0, 0, 0.1) 2px,
    rgba(0, 0, 0, 0.1) 4px
  );
  pointer-events: none;
  z-index: 1000;
  opacity: 0.3;
}
```

### Neon Border Gradient
```css
.neon-border {
  position: relative;
  border: 1px solid var(--border-subtle);
}

.neon-border::before {
  content: '';
  position: absolute;
  inset: -1px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  border-radius: inherit;
  z-index: -1;
  opacity: 0.5;
  filter: blur(8px);
}
```

## 9. Component Specifications

### 9.1 Sidebar Navigation
- Width: 220px (expanded), 64px (collapsed)
- Background: `--bg-surface`
- Items: Icon + Label, 44px height
- Active indicator: Left border glow + background tint
- Hover: Background lighten

### 9.2 Cards
- Background: `--bg-elevated`
- Border: 1px solid `--border-subtle`
- Border-radius: `--radius-lg`
- Padding: `--space-5`
- Hover (if interactive): Border brightens, subtle glow

### 9.3 Buttons

**Primary Button**
```css
background: var(--gradient-neon);
color: #0A0A0F;
font-weight: 600;
padding: var(--space-3) var(--space-5);
border-radius: var(--radius-md);
box-shadow: var(--glow-primary);
transition: all var(--duration-fast) var(--ease-out-expo);
```
Hover: Brightness 110%, enhanced glow
Active: Scale 0.98

**Secondary Button**
```css
background: transparent;
border: 1px solid var(--color-primary);
color: var(--color-primary);
```
Hover: Background tint, border glow

**Ghost Button**
```css
background: transparent;
color: var(--text-secondary);
border: none;
```
Hover: Color brightens, subtle background

### 9.4 Input Fields
```css
background: var(--bg-base);
border: 1px solid var(--border-default);
border-radius: var(--radius-md);
padding: var(--space-3) var(--space-4);
color: var(--text-primary);
font-family: 'JetBrains Mono', monospace;
```
Focus: Border color → `--color-primary`, box-shadow: `--glow-primary`

### 9.5 Toggle Switch
- Off: Gray track, dark thumb
- On: Gradient track (neon), glowing thumb
- Transition: 200ms with slight bounce

### 9.6 Dropdown/Select
- Trigger: Input-like styling with chevron
- Menu: Elevated surface, max-height with scroll
- Items: 40px height, hover highlight
- Selected: Checkmark icon + primary color text

### 9.7 Tooltips
- Background: `--bg-elevated` with 90% opacity
- Border: 1px solid `--border-subtle`
- Text: `--text-secondary`, 13px
- Max-width: 280px
- Arrow: Pointing to trigger

### 9.8 Modal/Dialog
- Overlay: Black 70% opacity + blur
- Container: `--bg-surface`, max-width 560px
- Border: 1px gradient glow
- Animation: Scale + fade in

### 9.9 Status Indicators
- Dot indicator: 8px circle
- Pulse animation when "active"
- Colors: success/warning/error

### 9.10 Toast Notifications
- Position: Bottom-right
- Background: `--bg-elevated`
- Border-left: 3px solid status color
- Auto-dismiss: 4s
- Stack upward

## 10. Layout Structure

### Main Layout (Bottom Dock Navigation)
```
┌─────────────────────────────────────────────────────────┐
│ Title Bar (CCR Desktop)              [_] [□] [X]       │
├─────────────────────────────────────────────────────────┤
│                                                        │
│                                                        │
│              Content Area                              │
│         ┌────────────────────────────┐                │
│         │                            │                │
│         │  Dynamic content based on  │                │
│         │  selected Dock item         │                │
│         │                            │                │
│         └────────────────────────────┘                │
│                                                        │
│                                                        │
├─────────────────────────────────────────────────────────┤
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐    │
│  │ 🏠 │ │ ⚙️ │ │ 🔌 │ │ 🎯 │ │ 📦 │ │ ⚡ │ │ ℹ️ │    │
│  │    │ │    │ │    │ │    │ │    │ │    │ │    │    │
│  └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘    │
│                    Bottom Dock Bar                     │
└─────────────────────────────────────────────────────────┘
```

### Bottom Dock (macOS Style)
- Height: 72px
- Position: Fixed at bottom
- Background: `--bg-surface` with glass blur effect
- Dock Items:
  - Size: 48x48px icons
  - Rounded corners: 12px
  - Active indicator: Neon glow underneath
  - Hover: Scale up 1.1x + tooltip
- Spacing: 12px gap between items

### Dock Items (Navigation)
| Icon | Label | Description |
|------|-------|-------------|
| 🏠 Home | 首页 | Dashboard overview |
| ⚙️ Settings | 设置 | App settings |
| 🔌 Providers | 提供商 | Provider management |
| 🎯 Router | 路由 | Routing configuration |
| 📦 Presets | 预设 | Preset management |
| ⚡ Server | 服务 | Server control & status |
| ℹ️ About | 关于 | App info |

### Responsive Strategy
- Desktop-first (min 1024px)
- Dock always visible at bottom
- No mobile support (desktop productivity tool)

## 11. Icon System

**Icon Library**: Lucide React (clean, consistent stroke icons)

**Custom Icons Needed**:
- CCR Logo (custom SVG)
- Provider logos (OpenRouter, DeepSeek, Ollama, etc.)

**Icon Sizes**:
- Sidebar: 20px
- Buttons: 16px
- Inline: 14px
- Large display: 24px

## 12. Accessibility

- All interactive elements keyboard accessible
- Focus visible states (glow ring)
- Color not sole indicator (always pair with icon/text)
- Sufficient contrast for text (WCAG AA)
- Reduced motion option respected
