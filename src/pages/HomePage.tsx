import { useAppStore } from '@/stores/appStore';

export function HomePage() {
  const { isServerRunning, serverPort, setCurrentPage } = useAppStore();

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        {/* Welcome Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-text-primary mb-2">
            欢迎使用 CCR Desktop
          </h2>
          <p className="text-text-secondary">
            Claude Code Router 桌面控制中心 - 简化配置，轻松路由
          </p>
        </div>

        {/* Quick Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Server Status Card */}
          <div className="p-6 rounded-xl bg-background-surface border border-border-subtle">
            <div className="flex items-center gap-3 mb-4">
              <div
                className={`w-3 h-3 rounded-full ${
                  isServerRunning ? 'bg-status-success animate-pulse' : 'bg-status-error'
                }`}
              />
              <span className="text-sm font-medium text-text-primary">服务器状态</span>
            </div>
            <div className="text-2xl font-bold text-text-primary">
              {isServerRunning ? '运行中' : '已停止'}
            </div>
            {isServerRunning && serverPort && (
              <div className="text-sm text-text-muted mt-1">端口: {serverPort}</div>
            )}
          </div>

          {/* Quick Actions Card */}
          <div className="p-6 rounded-xl bg-background-surface border border-border-subtle">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-status-info" />
              <span className="text-sm font-medium text-text-primary">快速操作</span>
            </div>
            <div className="space-y-2">
              <button
                onClick={() => setCurrentPage('providers')}
                className="w-full px-3 py-2 text-sm text-left text-text-secondary hover:text-text-primary hover:bg-background-hover rounded-lg transition-colors"
              >
                + 添加 Provider
              </button>
              <button
                onClick={() => setCurrentPage('router')}
                className="w-full px-3 py-2 text-sm text-left text-text-secondary hover:text-text-primary hover:bg-background-hover rounded-lg transition-colors"
              >
                配置路由规则
              </button>
            </div>
          </div>

          {/* Current Config Card */}
          <div className="p-6 rounded-xl bg-background-surface border border-border-subtle">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-status-warning" />
              <span className="text-sm font-medium text-text-primary">配置状态</span>
            </div>
            <div className="text-2xl font-bold text-text-primary">
              未配置
            </div>
            <div className="text-sm text-text-muted mt-1">
              点击开始设置
            </div>
          </div>
        </div>

        {/* Getting Started */}
        <div className="p-6 rounded-xl bg-background-surface border border-border-subtle">
          <h3 className="text-lg font-semibold text-text-primary mb-4">快速开始</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-primary/20 text-primary flex items-center justify-center text-sm font-bold shrink-0">
                1
              </div>
              <div>
                <h4 className="text-sm font-medium text-text-primary">添加 Provider</h4>
                <p className="text-xs text-text-muted mt-1">
                  配置你的 API 提供商，如 OpenRouter、DeepSeek 或自定义端点
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-secondary/20 text-secondary flex items-center justify-center text-sm font-bold shrink-0">
                2
              </div>
              <div>
                <h4 className="text-sm font-medium text-text-primary">设置路由规则</h4>
                <p className="text-xs text-text-muted mt-1">
                  为不同场景配置默认模型：default、background、think 等
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-accent/20 text-accent flex items-center justify-center text-sm font-bold shrink-0">
                3
              </div>
              <div>
                <h4 className="text-sm font-medium text-text-primary">启动服务</h4>
                <p className="text-xs text-text-muted mt-1">
                  一键启动 CCR 服务器，开始使用 Claude Code
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
