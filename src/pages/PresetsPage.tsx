import { Package } from 'lucide-react';

export function PresetsPage() {
  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-text-primary flex items-center gap-3">
            <Package className="text-accent" />
            预设管理
          </h2>
          <p className="text-text-secondary mt-1">保存、加载和管理配置预设</p>
        </div>

        {/* Empty State */}
        <div className="text-center py-16 rounded-xl bg-background-surface border border-border-subtle">
          <Package className="w-12 h-12 text-text-muted mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">暂无预设</h3>
          <p className="text-sm text-text-muted mb-4">
            保存当前配置为预设，方便快速切换
          </p>
          <div className="flex justify-center gap-3">
            <button className="px-4 py-2 rounded-lg border border-border-default
                               text-text-secondary hover:bg-background-hover transition-colors text-sm">
              导入预设
            </button>
            <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary
                               text-background-base font-medium text-sm hover:opacity-90 transition-opacity">
              保存当前配置
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
