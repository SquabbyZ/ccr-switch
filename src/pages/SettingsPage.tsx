import { Settings as SettingsIcon, Globe, Shield, Bell } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

export function SettingsPage() {
  const [autoStart, setAutoStart] = useState(false);
  const [minimizeToTray, setMinimizeToTray] = useState(true);
  const [closeToTray, setCloseToTray] = useState(false);

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-text-primary flex items-center gap-3">
            <SettingsIcon className="text-text-secondary" />
            设置
          </h2>
          <p className="text-text-secondary mt-1">配置应用程序行为</p>
        </div>

        {/* Settings Sections */}
        <div className="space-y-6">
          {/* General Settings */}
          <div className="p-6 rounded-xl bg-background-surface border border-border-subtle">
            <h3 className="text-lg font-medium text-text-primary mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              常规
            </h3>

            <div className="space-y-4">
              {/* Auto Start */}
              <div className="flex items-center justify-between py-3 border-b border-border-subtle/50">
                <div>
                  <p className="text-sm font-medium text-text-primary">开机自启</p>
                  <p className="text-xs text-text-muted mt-0.5">
                    系统启动时自动运行 CCR Desktop
                  </p>
                </div>
                <button
                  onClick={() => setAutoStart(!autoStart)}
                  className={`relative w-12 h-6 rounded-full transition-colors
                              ${autoStart ? 'bg-primary' : 'bg-border-default'}`}
                >
                  <motion.div
                    animate={{ x: autoStart ? 24 : 2 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className="absolute top-1 w-4 h-4 rounded-full bg-white shadow"
                  />
                </button>
              </div>

              {/* Minimize to Tray */}
              <div className="flex items-center justify-between py-3 border-b border-border-subtle/50">
                <div>
                  <p className="text-sm font-medium text-text-primary">最小化到托盘</p>
                  <p className="text-xs text-text-muted mt-0.5">
                    最小化时隐藏到系统托盘
                  </p>
                </div>
                <button
                  onClick={() => setMinimizeToTray(!minimizeToTray)}
                  className={`relative w-12 h-6 rounded-full transition-colors
                              ${minimizeToTray ? 'bg-primary' : 'bg-border-default'}`}
                >
                  <motion.div
                    animate={{ x: minimizeToTray ? 24 : 2 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className="absolute top-1 w-4 h-4 rounded-full bg-white shadow"
                  />
                </button>
              </div>

              {/* Close to Tray */}
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-text-primary">关闭到托盘</p>
                  <p className="text-xs text-text-muted mt-0.5">
                    点击关闭按钮时最小化到托盘而非退出
                  </p>
                </div>
                <button
                  onClick={() => setCloseToTray(!closeToTray)}
                  className={`relative w-12 h-6 rounded-full transition-colors
                              ${closeToTray ? 'bg-primary' : 'bg-border-default'}`}
                >
                  <motion.div
                    animate={{ x: closeToTray ? 24 : 2 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className="absolute top-1 w-4 h-4 rounded-full bg-white shadow"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div className="p-6 rounded-xl bg-background-surface border border-border-subtle">
            <h3 className="text-lg font-medium text-text-primary mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-secondary" />
              安全
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-text-primary">API Key 加密</p>
                  <p className="text-xs text-text-muted mt-0.5">
                    API Key 使用 AES-256-GCM 加密存储
                  </p>
                </div>
                <span className="px-2 py-1 rounded text-xs bg-status-success/20 text-status-success">
                  已启用
                </span>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="p-6 rounded-xl bg-background-surface border border-border-subtle">
            <h3 className="text-lg font-medium text-text-primary mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5 text-accent" />
              通知
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-text-primary">服务器状态通知</p>
                  <p className="text-xs text-text-muted mt-0.5">
                    服务器启动/停止时显示通知
                  </p>
                </div>
                <span className="px-2 py-1 rounded text-xs bg-status-success/20 text-status-success">
                  已启用
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
