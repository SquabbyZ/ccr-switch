# Wave 6: Final Verification

## Overview
Build and test the complete application, perform code review and security audit, and create release artifacts.

## Tasks

### 6.1 Build Application
```bash
pnpm tauri build
```
- Verify build completes without errors
- Check executable runs outside dev environment
- Test on Windows (primary target)

### 6.2 Feature Verification
Verify all features from PRD:

| Feature | Status | Notes |
|---------|--------|-------|
| Provider CRUD | [ ] | Add, edit, delete providers |
| Router Config | [ ] | All routing scenarios |
| System Tray | [ ] | Icon, menu, quick switch |
| Server Control | [ ] | Start/stop/restart |
| Preset Management | [ ] | Save, load, export |
| API Key Storage | [ ] | Encrypted, not in plaintext |
| First-Run Wizard | [ ] | Completes successfully |

### 6.3 Code Review
- Review Rust code for:
  - Error handling
  - Memory safety
  - Security best practices
- Review React code for:
  - Component organization
  - State management
  - Type safety

### 6.4 Security Audit
- Verify API keys never in plaintext
- Check file permissions on config
- Review child process handling
- Test for injection vulnerabilities

### 6.5 Create Release Artifacts
- [ ] Windows .exe installer
- [ ] Portable .exe
- [ ] Release notes
- [ ] Update documentation

## Deliverables
- Working release build
- Verified all features
- No critical security issues
- Release artifacts ready

## Testing
- [ ] Clean install works
- [ ] All features functional
- [ ] No console errors
- [ ] No memory leaks

## Dependencies
- All previous waves complete

## Notes
- Use release profile for optimized build
- Test on clean Windows environment if possible
- Keep artifacts small (<100MB)
