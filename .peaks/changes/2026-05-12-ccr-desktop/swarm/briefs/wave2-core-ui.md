# Wave 2: Core UI Components

## Overview
Build the core UI components for Provider management, Router configuration, and Preset management. This wave focuses on the visual interface without backend connectivity.

## Tasks

### 2.1 Provider List/Grid View
- Create `ProviderCard` component showing:
  - Provider name and icon
  - Model count
  - Health status indicator (dot)
  - Quick actions (edit, delete)
- Create `ProviderList` with grid layout
- Add empty state for no providers

### 2.2 Provider Form Modal
- Create `ProviderFormModal` dialog
- Form fields:
  - Name (text input)
  - API Base URL (text input with URL validation)
  - API Key (password input with visibility toggle)
  - Models (multi-select or tag input)
  - Transformer (select dropdown)
- Add tooltips explaining each field
- Include preset selector for common providers

### 2.3 Router Configuration Panel
- Create routing rules editor
- Each scenario (default, background, think, longContext, webSearch):
  - Provider + Model select dropdowns
  - Enable/disable toggle
- Add token threshold slider for longContext
- Preview generated config.json

### 2.4 Preset Management UI
- Create preset list view
- Preset card showing:
  - Name
  - Description
  - Provider count
  - Last modified
- Actions: Apply, Export, Delete
- Add "Save Current as Preset" button

### 2.5 Settings Panel
- Create settings page with sections:
  - General (auto-start, minimize to tray)
  - Security (key storage info)
  - About (version, links)
- Toggle switches for boolean options

## Deliverables
- All UI components rendered correctly
- Form validation works
- Tooltips display on hover
- Empty states handled

## Testing
- [ ] All forms validate input
- [ ] Tooltips appear on hover
- [ ] Empty states show appropriate messages
- [ ] Modal opens/closes correctly

## Dependencies
- Wave 1 must complete before Wave 2

## Notes
- UI should match design-spec.md colors and spacing
- Use framer-motion for modal animations
- Keep components in `src/components/`
