import { create } from 'zustand';

export type PageId = 'home' | 'settings' | 'providers' | 'router' | 'presets' | 'server' | 'about';

interface DockItem {
  id: PageId;
  icon: string;
  label: string;
  labelZh: string;
}

export const dockItems: DockItem[] = [
  { id: 'home', icon: 'Home', label: 'Home', labelZh: '首页' },
  { id: 'settings', icon: 'Settings', label: 'Settings', labelZh: '设置' },
  { id: 'providers', icon: 'Plug', label: 'Providers', labelZh: '提供商' },
  { id: 'router', icon: 'Target', label: 'Router', labelZh: '路由' },
  { id: 'presets', icon: 'Package', label: 'Presets', labelZh: '预设' },
  { id: 'server', icon: 'Zap', label: 'Server', labelZh: '服务' },
  { id: 'about', icon: 'Info', label: 'About', labelZh: '关于' },
];

interface AppState {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  isServerRunning: boolean;
  setServerRunning: (running: boolean) => void;
  serverPort: number | null;
  setServerPort: (port: number | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentPage: 'home',
  setCurrentPage: (page) => set({ currentPage: page }),
  isServerRunning: false,
  setServerRunning: (running) => set({ isServerRunning: running }),
  serverPort: null,
  setServerPort: (port) => set({ serverPort: port }),
}));

interface ConfigState {
  config: CCRConfig | null;
  isDirty: boolean;
  isLoading: boolean;
  setConfig: (config: CCRConfig | null) => void;
  updateConfig: (config: CCRConfig) => void;
  setDirty: (dirty: boolean) => void;
  setLoading: (loading: boolean) => void;
}

export interface Provider {
  name: string;
  api_base_url: string;
  api_key: string;
  models: string[];
  transformer?: {
    use: string[];
    [key: string]: unknown;
  };
}

export interface Router {
  default?: string;
  background?: string;
  think?: string;
  longContext?: string;
  longContextThreshold?: number;
  webSearch?: string;
  image?: string;
}

export interface CCRConfig {
  APIKEY?: string;
  PROXY_URL?: string;
  LOG?: boolean;
  LOG_LEVEL?: string;
  HOST?: string;
  API_TIMEOUT_MS?: number;
  NON_INTERACTIVE_MODE?: boolean;
  Providers?: Provider[];
  Router?: Router;
  Transformers?: Record<string, unknown>[];
}

export const useConfigStore = create<ConfigState>((set) => ({
  config: null,
  isDirty: false,
  isLoading: false,
  setConfig: (config) => set({ config, isDirty: false }),
  updateConfig: (config) => set({ config, isDirty: true }),
  setDirty: (dirty) => set({ isDirty: dirty }),
  setLoading: (loading) => set({ isLoading: loading }),
}));
