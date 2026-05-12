# Wave 4: System Integration

## Overview
Implement system tray functionality, quick model switching, and other OS-level integrations.

## Tasks

### 4.1 System Tray Implementation
Configure in `src-tauri/src/commands/tray.rs`:

**Tray Icon**: CCR logo (create from existing assets)

**Tray Menu Structure**:
```
CCR Desktop
─────────────────
Current: provider/model
─────────────────
Quick Switch →
  Default:    [models...]
  Background: [models...]
  Think:      [models...]
  LongCtx:    [models...]
─────────────────
Open Window
Settings
─────────────────
Quit
```

### 4.2 Quick Model Switch Menu
- Submenu for each routing scenario
- Show available models from config
- Checkmark on current selection
- Click to switch immediately

### 4.3 Server Status Indicator
- System tray icon changes:
  - Green dot: Server running
  - Yellow dot: Starting
  - Red dot: Error
  - Gray dot: Stopped
- Tooltip shows current model

### 4.4 Window Controls
- Minimize to tray (instead of taskbar)
- Close button behavior: minimize to tray (with setting)
- Restore window from tray click
- Always on top option

### 4.5 Auto-start Settings
```rust
// Settings stored in app config
auto_start: bool,
minimize_to_tray: bool,
close_to_tray: bool,
```

## Deliverables
- System tray icon with functional menu
- Quick switch works from tray
- Window minimizes to tray
- Auto-start toggle functional

## Testing
- [ ] Tray icon appears
- [ ] All menu items work
- [ ] Model switch takes effect immediately
- [ ] Window restores from tray

## Dependencies
- Wave 3 must complete before Wave 4

## Notes
- Follow Tauri 2 tray API
- Use `tauri-plugin-single-instance` for single instance
- Handle tray click events properly
