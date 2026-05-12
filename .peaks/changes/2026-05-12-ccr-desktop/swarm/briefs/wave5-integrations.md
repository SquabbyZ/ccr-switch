# Wave 5: Polish & Quality

## Overview
Add animations, toast notifications, error handling, and the first-run wizard. Ensure a polished user experience.

## Tasks

### 5.1 Animations and Transitions
- **Page transitions**: Fade + slide between views
- **Modal animations**: Scale + fade in
- **Button interactions**:
  - Glow on hover
  - Scale on click
  - Pulse on success
- **List items**: Staggered fade-in
- **Scanline effect**: Subtle CRT overlay

### 5.2 Toast Notifications
Using `sonner` or custom implementation:
- Success (green border): Operation successful
- Error (red border): Operation failed
- Warning (yellow border): Caution needed
- Info (blue border): Information

**Types**:
- Config saved
- Server started/stopped
- Model switched
- Preset applied
- API key stored

### 5.3 Error Handling
- **Form validation errors**: Inline red text below field
- **API errors**: Toast notification + console log
- **Server errors**: Status indicator + detailed toast
- **Network errors**: Retry option in toast

### 5.4 First-Run Wizard
Steps:
1. **Welcome**: Introduction + what CCR Desktop does
2. **Check CCR**: Detect if CCR is installed
   - If not: Show install instructions
3. **Quick Setup**: Import existing config or start fresh
4. **Add First Provider**: Guided provider creation
5. **Complete**: Summary + "Get Started"

### 5.5 Settings Panel Refinement
- Add "Reset to Defaults" option
- Add "Export All Data"
- Add "About" with version, credits, links
- Settings persistence across sessions

## Deliverables
- Smooth animations throughout
- Toast notifications for all operations
- Graceful error handling
- Working first-run wizard

## Testing
- [ ] Animations run at 60fps
- [ ] Toasts appear and auto-dismiss
- [ ] Errors show meaningful messages
- [ ] Wizard completes successfully

## Dependencies
- Wave 4 must complete before Wave 5

## Notes
- Use framer-motion for animations
- Respect `prefers-reduced-motion`
- Keep error messages user-friendly
