import { useState } from 'react';
import { useAppStore } from '@/stores/appStore';
import { Zap, Play, Square, RotateCcw } from 'lucide-react';
import { invoke } from '@tauri-apps/api/core';
import { motion } from 'framer-motion';

export function ServerPage() {
  const { isServerRunning, setServerRunning, serverPort, setServerPort } = useAppStore();
  const [isLoading, setIsLoading] = useState(false);

  const handleStartServer = async () => {
    setIsLoading(true);
    try {
      const port = await invoke<number>('start_server');
      setServerPort(port);
      setServerRunning(true);
    } catch (error) {
      console.error('Failed to start server:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStopServer = async () => {
    setIsLoading(true);
    try {
      await invoke('stop_server');
      setServerRunning(false);
    } catch (error) {
      console.error('Failed to stop server:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRestartServer = async () => {
    setIsLoading(true);
    try {
      await invoke('restart_server');
      const port = await invoke<number>('start_server');
      setServerPort(port);
      setServerRunning(true);
    } catch (error) {
      console.error('Failed to restart server:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-text-primary flex items-center gap-3">
            <Zap className="text-status-warning" />
            服务器控制
          </h2>
          <p className="text-text-secondary mt-1">启动和管理 CCR 服务器</p>
        </div>

        {/* Server Status Card */}
        <div className="p-8 rounded-xl bg-background-surface border border-border-subtle mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              {/* Status indicator */}
              <motion.div
                animate={{
                  scale: isServerRunning ? [1, 1.2, 1] : 1,
                  opacity: isServerRunning ? 1 : 0.5,
                }}
                transition={{ repeat: isServerRunning ? Infinity : 0, duration: 2 }}
                className={`w-16 h-16 rounded-2xl flex items-center justify-center
                            ${isServerRunning
                              ? 'bg-status-success/20 text-status-success'
                              : 'bg-status-error/20 text-status-error'
                            }`}
              >
                <Zap className="w-8 h-8" />
              </motion.div>

              <div>
                <h3 className="text-xl font-semibold text-text-primary">
                  {isServerRunning ? '服务器运行中' : '服务器已停止'}
                </h3>
                {isServerRunning && serverPort && (
                  <p className="text-sm text-text-secondary mt-1">
                    http://127.0.0.1:{serverPort}
                  </p>
                )}
              </div>
            </div>

            {/* Status badge */}
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium
                          ${isServerRunning
                            ? 'bg-status-success/20 text-status-success'
                            : 'bg-status-error/20 text-status-error'
                          }`}
            >
              {isServerRunning ? '在线' : '离线'}
            </span>
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-3 gap-4">
            {!isServerRunning ? (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleStartServer}
                disabled={isLoading}
                className="col-span-3 flex items-center justify-center gap-2 px-6 py-3
                           rounded-xl bg-gradient-to-r from-status-success to-primary
                           text-background-base font-semibold
                           disabled:opacity-50 disabled:cursor-not-allowed
                           hover:opacity-90 transition-opacity"
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <RotateCcw className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <Play className="w-5 h-5" />
                )}
                启动服务器
              </motion.button>
            ) : (
              <>
                <button
                  onClick={handleStopServer}
                  disabled={isLoading}
                  className="flex items-center justify-center gap-2 px-4 py-3
                             rounded-xl bg-status-error/20 text-status-error
                             hover:bg-status-error/30 transition-colors
                             disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Square className="w-5 h-5" />
                  停止
                </button>
                <button
                  onClick={handleRestartServer}
                  disabled={isLoading}
                  className="flex items-center justify-center gap-2 px-4 py-3
                             rounded-xl bg-status-warning/20 text-status-warning
                             hover:bg-status-warning/30 transition-colors
                             disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <RotateCcw className="w-5 h-5" />
                  重启
                </button>
                <button
                  disabled
                  className="flex items-center justify-center gap-2 px-4 py-3
                             rounded-xl bg-background-hover text-text-muted cursor-not-allowed"
                >
                  <Zap className="w-5 h-5" />
                  运行中
                </button>
              </>
            )}
          </div>
        </div>

        {/* Info Card */}
        <div className="p-5 rounded-xl bg-background-base border border-border-subtle">
          <h4 className="text-sm font-medium text-text-primary mb-3">使用说明</h4>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>1. 确保已安装 Claude Code Router: <code className="text-primary">npm install -g @musistudio/claude-code-router</code></li>
            <li>2. 启动服务器后，配置将被加载并应用到 CCR</li>
            <li>3. 服务器地址: <code className="text-primary">http://127.0.0.1:{serverPort || 3456}</code></li>
            <li>4. 使用 <code className="text-primary">ccr code</code> 启动 Claude Code</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
