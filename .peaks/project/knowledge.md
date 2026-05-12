# CCR Desktop - Project Knowledge

## Overview
Building a Tauri + React desktop application for Claude Code Router (CCR), based on the cc-switch architecture.

## Reference Projects
- **cc-switch** (Desktop App Reference): Tauri 2 + React 18 + TypeScript + Tailwind CSS + Radix UI
  - Path: `/c/Users/smallMark/Desktop/cc-switch-ref`
  - Features: Provider management, MCP management, system tray, SQLite database
- **claude-code-router** (Source Project): Node.js CLI tool with complex config.json
  - Path: `/c/Users/smallMark/Desktop/ccr-source`
  - Packages: cli, core, server, shared, ui

## Tech Stack (Initial)
- **Framework**: Tauri 2.x
- **Frontend**: React 18 + TypeScript + Vite
- **UI**: Tailwind CSS + shadcn/ui (Radix UI) components
- **State**: Zustand for client state
- **Backend**: Rust + SQLite for local config storage
- **Proxy**: CCR's built-in proxy server (Node.js server)

## Key CCR Concepts
- **Providers**: API providers (OpenRouter, DeepSeek, Ollama, etc.)
- **Router**: Routing rules (default, background, think, longContext, webSearch)
- **Transformers**: Request/response transformers for different providers
- **Presets**: Saved configuration presets
- **CLI Commands**: ccr code, ccr ui, ccr model, ccr preset, ccr activate
