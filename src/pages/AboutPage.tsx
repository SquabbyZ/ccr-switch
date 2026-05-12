import { Github, Heart } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto text-center">
        {/* Logo */}
        <div className="mb-8">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary to-secondary
                         flex items-center justify-center mb-4 glow-primary">
            <span className="text-2xl font-bold text-background-base">CCR</span>
          </div>
          <h2 className="text-2xl font-bold text-text-primary">CCR Desktop</h2>
          <p className="text-text-secondary mt-1">版本 0.1.0</p>
        </div>

        {/* Description */}
        <div className="p-6 rounded-xl bg-background-surface border border-border-subtle mb-8">
          <p className="text-text-secondary leading-relaxed">
            CCR Desktop 是一个基于 Tauri + React 构建的桌面应用程序，
            为 Claude Code Router 提供可视化配置界面和系统托盘快速切换功能。
          </p>
          <p className="text-text-muted text-sm mt-4">
            简化配置流程，让你可以专注于使用 Claude Code 进行高效编程。
          </p>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <a
            href="https://github.com/musistudio/claude-code-router"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 p-4 rounded-xl
                       bg-background-surface border border-border-subtle
                       text-text-secondary hover:text-text-primary hover:border-primary/30
                       transition-colors"
          >
            <Github className="w-5 h-5" />
            <span>CCR 项目</span>
          </a>
          <a
            href="https://github.com/farion1231/cc-switch"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 p-4 rounded-xl
                       bg-background-surface border border-border-subtle
                       text-text-secondary hover:text-text-primary hover:border-primary/30
                       transition-colors"
          >
            <Github className="w-5 h-5" />
            <span>cc-switch 参考</span>
          </a>
        </div>

        {/* Tech Stack */}
        <div className="p-6 rounded-xl bg-background-surface border border-border-subtle mb-8">
          <h3 className="text-sm font-medium text-text-primary mb-4">技术栈</h3>
          <div className="flex flex-wrap justify-center gap-2">
            {['Tauri 2', 'React 18', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Zustand', 'Framer Motion'].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs bg-primary/10 text-primary border border-primary/20"
                >
                  {tech}
                </span>
              )
            )}
          </div>
        </div>

        {/* Credits */}
        <div className="text-center text-sm text-text-muted">
          <p className="flex items-center justify-center gap-1">
            用 <Heart className="w-4 h-4 text-status-error" /> 构建
          </p>
          <p className="mt-2">MIT License</p>
        </div>
      </div>
    </div>
  );
}
