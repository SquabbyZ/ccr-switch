import { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dock } from '@/components/dock/Dock';
import { useAppStore } from '@/stores/appStore';
import { useConfigStore } from '@/stores/appStore';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const { currentPage, isServerRunning, serverPort } = useAppStore();
  const { isDirty } = useConfigStore();

  return (
    <div className="min-h-screen bg-background-base text-text-primary overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 255, 159, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 159, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col min-h-screen pb-24">
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-4 border-b border-border-subtle/50">
          <div className="flex items-center gap-3">
            {/* Logo */}
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-xs font-bold text-background-base">CCR</span>
            </div>
            <div>
              <h1 className="text-lg font-semibold text-text-primary gradient-text">
                CCR Desktop
              </h1>
              <p className="text-xs text-text-muted">Claude Code Router 控制中心</p>
            </div>
          </div>

          {/* Status indicators */}
          <div className="flex items-center gap-4">
            {/* Dirty indicator */}
            {isDirty && (
              <span className="text-xs text-status-warning flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-status-warning animate-pulse" />
                未保存
              </span>
            )}

            {/* Server status */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background-surface border border-border-subtle">
              <span
                className={`w-2 h-2 rounded-full ${
                  isServerRunning
                    ? 'bg-status-success animate-pulse'
                    : 'bg-status-error'
                }`}
              />
              <span className="text-xs text-text-secondary">
                {isServerRunning ? `服务器运行中 :${serverPort}` : '服务器已停止'}
              </span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Bottom Dock */}
      <Dock />
    </div>
  );
}
