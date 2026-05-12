# Wave 3: Backend Integration

## Overview
Implement the Rust backend with Tauri commands for config management, API key encryption, and CCR server control. Connect the UI to the backend.

## Tasks

### 3.1 Config Manager Commands
Implement in `src-tauri/src/commands/config.rs`:

```rust
#[tauri::command]
fn get_config() -> Result<Config, String>

#[tauri::command]
fn update_config(config: Config) -> Result<(), String>

#[tauri::command]
fn validate_provider(provider: Provider) -> Result<bool, String>

#[tauri::command]
fn export_config(path: String) -> Result<(), String>

#[tauri::command]
fn import_config(path: String) -> Result<Config, String>
```

### 3.2 Crypto Vault
Implement in `src-tauri/src/commands/crypto.rs`:
- AES-256-GCM encryption
- Machine-specific key derivation (Argon2)
- SQLite storage for encrypted keys

```rust
#[tauri::command]
fn store_api_key(key: String, value: String) -> Result<(), String>

#[tauri::command]
fn get_api_key(key: String) -> Result<String, String>

#[tauri::command]
fn delete_api_key(key: String) -> Result<(), String>
```

### 3.3 Proxy Controller
Implement in `src-tauri/src/commands/proxy.rs`:
- Start CCR server as child process
- Monitor server health
- Handle graceful shutdown

```rust
#[tauri::command]
fn start_server() -> Result<u16, String>

#[tauri::command]
fn stop_server() -> Result<(), String>

#[tauri::command]
fn get_server_status() -> Result<ServerStatus, String>

#[tauri::command]
fn restart_server() -> Result<(), String>
```

### 3.4 Connect UI to Backend
- Create Zustand stores for:
  - `configStore` - current config
  - `serverStore` - server status
  - `uiStore` - UI state (modals, selections)
- Wire up React Query for:
  - Server status polling
  - Config fetching

### 3.5 Add React Query Integration
```typescript
// Config queries
const configQuery = useQuery({
  queryKey: ['config'],
  queryFn: () => invoke('get_config'),
});

// Server status
const statusQuery = useQuery({
  queryKey: ['server-status'],
  queryFn: () => invoke('get_server_status'),
  refetchInterval: 5000,
});
```

## Deliverables
- Tauri commands functional
- API keys encrypted in storage
- Server can be started/stopped
- UI reflects backend state

## Testing
- [ ] Config saves/loads correctly
- [ ] API keys are encrypted (not visible in storage)
- [ ] Server starts and stops
- [ ] UI updates when config changes

## Dependencies
- Wave 1, 2 must complete before Wave 3

## Notes
- Use `serde` for JSON serialization
- Handle errors gracefully with `anyhow`
- Log all operations for debugging
