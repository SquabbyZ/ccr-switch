# Wave 1: Foundation

## Overview
Set up the base project with Tauri 2 + React + Vite, configure Tailwind CSS with the cyberpunk theme, and create the basic application layout.

## Tasks

### 1.1 Initialize Tauri + React + Vite Project
- Use `npm create tauri-app@latest` with React + TypeScript template
- Verify empty shell builds and runs
- Install dependencies: pnpm

### 1.2 Configure Tailwind CSS
- Install Tailwind CSS 3.x
- Configure custom cyberpunk color palette in `tailwind.config.js`
- Set up CSS variables for design tokens
- Add JetBrains Mono font

### 1.3 Set up shadcn/ui
- Initialize shadcn/ui with dark theme
- Install core components: Button, Input, Card, Dialog, DropdownMenu, Select, Tabs, Tooltip, Switch
- Override default styles with cyberpunk theme

### 1.4 Create Base Layout
```
┌─────────────────────────────────────────┐
│ Title Bar                               │
├────────┬────────────────────────────────┤
│        │                                │
│ Sidebar│     Content Area               │
│        │                                │
│        │                                │
└────────┴────────────────────────────────┘
```
- Implement sidebar with navigation items
- Create content area with route-based rendering
- Add basic title bar (can use native later)

### 1.5 Tauri Commands Scaffold
- Set up Rust command modules
- Create basic `get_app_info()` command
- Verify IPC communication works

## Deliverables
- Running Tauri dev server with blank window
- Tailwind configured with cyberpunk theme
- Base layout with sidebar navigation
- Empty Tauri commands structure

## Testing
- [ ] `pnpm tauri dev` starts without errors
- [ ] Tailwind classes apply correctly
- [ ] Layout renders on window

## Dependencies
- Wave 1 must complete before Wave 2

## Notes
- Follow cc-switch's project structure as reference
- Path to reference: `/c/Users/smallMark/Desktop/cc-switch-ref`
