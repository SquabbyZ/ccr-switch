# CCR Desktop - Technical Stack & Architecture

## 1. Technology Stack

### Frontend (Renderer)
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.x | UI Framework |
| TypeScript | 5.x | Type Safety |
| Vite | 6.x | Build Tool |
| Tailwind CSS | 3.x | Styling |
| Radix UI | (via shadcn/ui) | Component primitives |
| Zustand | 5.x | Client State Management |
| React Query | 5.x | Server state (CCR API) |
| Framer Motion | 12.x | Animations |
| Lucide React | latest | Icons |

### Backend (Tauri)
| Technology | Version | Purpose |
|------------|---------|---------|
| Tauri | 2.x | Desktop Framework |
| Rust | 1.85+ | Backend Language |
| rusqlite | 0.31 | Local Database (encrypted keys) |
| serde_json | 1.x | JSON handling |
| tauri-plugin-store | 2.x | Secure storage |
| tauri-plugin-log | 2.x | Logging |
| aes-gcm | 0.10+ | API Key encryption |

### Build & Tooling
| Technology | Purpose |
|------------|---------|
| pnpm | Package Manager |
| ESLint + Prettier | Code Quality |
| Vitest | Unit Testing |

## 2. Project Structure

```
ccr-desktop/
├── src/                          # React frontend
│   ├── components/
│   │   ├── ui/                   # shadcn/ui components
│   │   ├── providers/            # Provider management UI
│   │   ├── router/               # Router config UI
│   │   ├── presets/              # Preset management UI
│   │   ├── settings/             # Settings panel
│   │   └── layout/               # App layout components
│   ├── hooks/                    # Custom React hooks
│   ├── stores/                   # Zustand stores
│   ├── lib/                     # Utilities
│   ├── styles/                  # Global styles, CSS vars
│   └── App.tsx
├── src-tauri/                    # Rust backend
│   ├── src/
│   │   ├── commands/             # Tauri commands
│   │   │   ├── mod.rs
│   │   │   ├── config.rs         # Config management
│   │   │   ├── crypto.rs         # Key encryption
│   │   │   ├── proxy.rs          # CCR server control
│   │   │   ├── preset.rs         # Preset management
│   │   │   └── tray.rs           # System tray
│   │   ├── lib.rs
│   │   └── main.rs
│   ├── Cargo.toml
│   └── tauri.conf.json
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## 3. Core Modules Architecture

### 3.1 Config Manager (Rust)

**职责**: 管理 config.json 的读写同步

**API (Tauri Commands)**:
```rust
#[tauri::command]
fn get_config() -> Result<Config, String>;

#[tauri::command]
fn update_config(config: Config) -> Result<(), String>;

#[tauri::command]
fn validate_provider(provider: Provider) -> Result<bool, String>;

#[tauri::command]
fn export_config(path: String) -> Result<(), String>;

#[tauri::command]
fn import_config(path: String) -> Result<Config, String>;
```

### 3.2 Crypto Vault (Rust)

**职责**: API Key 加密存储

**API**:
```rust
#[tauri::command]
fn store_api_key(key: String, value: String) -> Result<(), String>;

#[tauri::command]
fn get_api_key(key: String) -> Result<String, String>;

#[tauri::command]
fn delete_api_key(key: String) -> Result<(), String>;

#[tauri::command]
fn list_keys() -> Result<Vec<String>, String>;
```

**加密方案**:
- Algorithm: AES-256-GCM
- Key derivation: Argon2 from machine-specific secret
- Storage: SQLite with encrypted values

### 3.3 Proxy Controller (Rust)

**职责**: 控制 CCR Server 的启动/停止

**API**:
```rust
#[tauri::command]
fn start_server() -> Result<u16, String>;  // Returns port

#[tauri::command]
fn stop_server() -> Result<(), String>;

#[tauri::command]
fn get_server_status() -> Result<ServerStatus, String>;

#[tauri::command]
fn restart_server() -> Result<(), String>;
```

### 3.4 Preset Manager (Rust)

**职责**: 配置快照管理

**API**:
```rust
#[tauri::command]
fn list_presets() -> Result<Vec<PresetMeta>, String>;

#[tauri::command]
fn save_preset(name: String, config: Config) -> Result<(), String>;

#[tauri::command]
fn load_preset(name: String) -> Result<Config, String>;

#[tauri::command]
fn delete_preset(name: String) -> Result<(), String>;

#[tauri::command]
fn export_preset(name: String, path: String) -> Result<(), String>;

#[tauri::command]
fn import_preset(path: String) -> Result<(), String>;
```

### 3.5 Tray Manager (Rust)

**职责**: 系统托盘菜单

**Menu Items**:
- Current Model Display (disabled, info only)
- Separator
- Quick Switch Submenu:
  - Default: [model list]
  - Background: [model list]
  - Think: [model list]
- Separator
- Open Main Window
- Settings
- Separator
- Quit

## 4. Frontend State Management

### Zustand Stores

```typescript
// configStore.ts - Current config state
interface ConfigStore {
  config: CCRConfig | null;
  isDirty: boolean;
  isLoading: boolean;
  loadConfig: () => Promise<void>;
  updateConfig: (config: CCRConfig) => void;
  saveConfig: () => Promise<void>;
}

// serverStore.ts - CCR server state
interface ServerStore {
  status: 'stopped' | 'starting' | 'running' | 'error';
  port: number | null;
  start: () => Promise<void>;
  stop: () => Promise<void>;
  restart: () => Promise<void>;
}

// trayStore.ts - Tray state
interface TrayStore {
  currentModel: string;
  recentModels: string[];
  setCurrentModel: (model: string) => void;
}
```

### React Query Usage

```typescript
// CCR Server API polling
const { data: serverStatus } = useQuery({
  queryKey: ['server-status'],
  queryFn: () => invoke('get_server_status'),
  refetchInterval: 5000, // Poll every 5s
});

// Config sync
const { data: config, refetch } = useQuery({
  queryKey: ['ccr-config'],
  queryFn: () => invoke('get_config'),
});
```

## 5. IPC Communication Pattern

### Example: Adding a Provider

```
User clicks "Add Provider"
        ↓
Frontend: Opens ProviderFormModal
        ↓
User fills form → onSubmit
        ↓
Frontend: invoke('add_provider', { provider })
        ↓
Rust: Validate provider → Update config.json
        ↓
Rust: If API key provided → Encrypt → Store in vault
        ↓
Rust: Return success
        ↓
Frontend: toast.success() → refetch config
```

## 6. Security Considerations

1. **API Key Storage**: Never store plaintext; use AES-256-GCM encryption
2. **Memory**: Clear sensitive data after use
3. **config.json**: Warn if permissions too open
4. **Child Process**: Run CCR server as child, not system service
5. **No telemetry**: No external data collection

## 7. Dependencies from CCR Source

Reuse from `/c/Users/smallMark/Desktop/ccr-source/`:
- `packages/core` - Router logic, transformers
- `packages/server` - HTTP server implementation
- `packages/shared` - Shared types and utilities

**Strategy**: Keep CCR as a dependency, control via Tauri child_process

## 8. Development Phases

### Phase 1: Foundation
- [ ] Initialize Tauri + React project
- [ ] Set up Tailwind + shadcn/ui with cyberpunk theme
- [ ] Basic layout (sidebar + content area)
- [ ] Tauri commands scaffold

### Phase 2: Core Features
- [ ] Config Manager (read/write config.json)
- [ ] Provider CRUD UI
- [ ] Router config UI
- [ ] System tray integration

### Phase 3: Advanced Features
- [ ] Crypto vault for API keys
- [ ] Preset management
- [ ] CCR server control (start/stop)
- [ ] Quick model switch UI

### Phase 4: Polish
- [ ] Animations and transitions
- [ ] Error handling and toasts
- [ ] First-run wizard
- [ ] Build and release
