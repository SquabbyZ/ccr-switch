# CCR Desktop - OpenSpec Summary

## Project Overview

**Project Name**: CCR Desktop (Claude Code Router Desktop)
**Type**: Tauri 2 + React Desktop Application
**Core Functionality**: A cyberpunk-styled desktop control center for Claude Code Router that provides visual configuration, quick model switching, and system tray integration.
**Target Users**: Developers using Claude Code who want a simpler way to configure and use CCR.

## Design Language

### Visual Style
- **Theme**: Cyberpunk Terminal
- **Primary Color**: Neon Green (#00FF9F)
- **Secondary Color**: Neon Purple (#BD00FF)
- **Accent Color**: Electric Blue (#00D4FF)
- **Background**: Dark (#0A0A0F, #12121A)
- **Typography**: JetBrains Mono (code), Inter (UI)

### Key Visual Elements
- Scanline overlay effect (subtle)
- Neon glow borders on interactive elements
- Gradient backgrounds on primary buttons
- Pulse animations for active states
- Terminal-style monospace fonts

## Feature Set

### Must Have (MVP)
1. **Provider Management**
   - Visual CRUD for providers
   - Built-in presets (OpenRouter, DeepSeek, Ollama, Gemini)
   - API key secure storage

2. **Router Configuration**
   - Visual routing rules editor (default, background, think, longContext, webSearch)
   - Token threshold configuration
   - Real-time config preview

3. **System Tray Integration**
   - Minimize to tray
   - Quick model switch menu
   - Current model display
   - Show/hide main window

4. **CCR Server Control**
   - Start/stop/restart server
   - Status indicator
   - Auto-start option

5. **Preset Management**
   - Save/load/delete presets
   - Import/export preset files

### Should Have
6. **One-Click Setup**
   - Alias configuration helper
   - First-run wizard

7. **Settings**
   - Theme toggle (future)
   - Auto-launch on startup
   - Notification preferences

### Nice to Have (Future)
- Provider health monitoring
- Usage statistics
- Community presets marketplace

## Technical Approach

### Stack
- **Framework**: Tauri 2.x
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn/ui (Radix primitives)
- **State**: Zustand (client) + React Query (server)
- **Backend**: Rust with rusqlite for secure storage

### Architecture
```
React UI (Renderer)
    ↓ IPC
Rust Backend (Tauri)
    ↓ child_process
CCR Server (Node.js)
```

### Key Integration Points
- CCR's `config.json` for configuration
- CCR's built-in server (port 3456)
- CCR's preset system

## File Structure

```
ccr-desktop/
├── src/                    # React frontend
├── src-tauri/             # Rust backend
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## Constraints

- Desktop-only (Windows, macOS, Linux)
- Requires CCR to be installed
- Node.js required for CCR server
- No mobile support

## Success Criteria

- [ ] 3-minute first-time setup
- [ ] All CLI commands accessible via UI
- [ ] API keys never in plaintext
- [ ] System tray quick switch < 2 clicks
- [ ] All config options have explanations
