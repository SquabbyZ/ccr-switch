import { useState } from 'react';
import { useConfigStore, type Provider } from '@/stores/appStore';
import { Plus, Trash2, Edit2, Plug } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function ProvidersPage() {
  const { config, updateConfig } = useConfigStore();
  const [isAdding, setIsAdding] = useState(false);
  const [editingProvider, setEditingProvider] = useState<Provider | null>(null);

  const providers = config?.Providers || [];

  const handleAddProvider = () => {
    setIsAdding(true);
    setEditingProvider({
      name: '',
      api_base_url: '',
      api_key: '',
      models: [],
    });
  };

  const handleSaveProvider = () => {
    if (!editingProvider) return;

    const newProviders = isAdding
      ? [...providers, editingProvider]
      : providers.map((p) => (p.name === editingProvider.name ? editingProvider : p));

    updateConfig({
      ...config,
      Providers: newProviders,
    } as any);

    setIsAdding(false);
    setEditingProvider(null);
  };

  const handleDeleteProvider = (name: string) => {
    const newProviders = providers.filter((p) => p.name !== name);
    updateConfig({
      ...config,
      Providers: newProviders,
    } as any);
  };

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-text-primary flex items-center gap-3">
              <Plug className="text-primary" />
              Provider 管理
            </h2>
            <p className="text-text-secondary mt-1">管理你的 API 提供商配置</p>
          </div>
          <button
            onClick={handleAddProvider}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary
                       text-background-base font-medium text-sm
                       hover:opacity-90 transition-opacity glow-primary"
          >
            <Plus className="inline-block w-4 h-4 mr-1" />
            添加 Provider
          </button>
        </div>

        {/* Provider List */}
        {providers.length === 0 ? (
          <div className="text-center py-16 rounded-xl bg-background-surface border border-border-subtle">
            <Plug className="w-12 h-12 text-text-muted mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">暂无 Provider</h3>
            <p className="text-sm text-text-muted mb-4">
              添加你的第一个 Provider 开始使用
            </p>
            <button
              onClick={handleAddProvider}
              className="px-4 py-2 rounded-lg border border-primary text-primary text-sm
                         hover:bg-primary/10 transition-colors"
            >
              添加 Provider
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence>
              {providers.map((provider, index) => (
                <motion.div
                  key={provider.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05 }}
                  className="p-5 rounded-xl bg-background-surface border border-border-subtle
                             hover:border-primary/30 transition-colors group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-text-primary">{provider.name}</h3>
                      <p className="text-xs text-text-muted mt-1 truncate max-w-[200px]">
                        {provider.api_base_url}
                      </p>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => {
                          setEditingProvider(provider);
                          setIsAdding(false);
                        }}
                        className="p-1.5 rounded-lg hover:bg-background-hover text-text-muted
                                   hover:text-text-primary transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProvider(provider.name)}
                        className="p-1.5 rounded-lg hover:bg-status-error/10 text-text-muted
                                   hover:text-status-error transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-xs bg-primary/10 text-primary">
                      {provider.models.length} 模型
                    </span>
                    {provider.transformer && (
                      <span className="px-2 py-0.5 rounded text-xs bg-secondary/10 text-secondary">
                        Transformer
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Add/Edit Modal */}
        <AnimatePresence>
          {(isAdding || editingProvider) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
              onClick={() => {
                setIsAdding(false);
                setEditingProvider(null);
              }}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md p-6 rounded-xl bg-background-surface
                           border border-border-subtle shadow-xl"
              >
                <h3 className="text-lg font-semibold text-text-primary mb-4">
                  {isAdding ? '添加 Provider' : '编辑 Provider'}
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-text-secondary mb-1">名称</label>
                    <input
                      type="text"
                      value={editingProvider?.name || ''}
                      onChange={(e) =>
                        setEditingProvider((prev) =>
                          prev ? { ...prev, name: e.target.value } : null
                        )
                      }
                      className="w-full px-3 py-2 rounded-lg bg-background-base
                                 border border-border-default text-text-primary
                                 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/20"
                      placeholder="openrouter"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-text-secondary mb-1">API URL</label>
                    <input
                      type="text"
                      value={editingProvider?.api_base_url || ''}
                      onChange={(e) =>
                        setEditingProvider((prev) =>
                          prev ? { ...prev, api_base_url: e.target.value } : null
                        )
                      }
                      className="w-full px-3 py-2 rounded-lg bg-background-base
                                 border border-border-default text-text-primary
                                 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/20"
                      placeholder="https://api.openrouter.ai/v1/chat/completions"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-text-secondary mb-1">API Key</label>
                    <input
                      type="password"
                      value={editingProvider?.api_key || ''}
                      onChange={(e) =>
                        setEditingProvider((prev) =>
                          prev ? { ...prev, api_key: e.target.value } : null
                        )
                      }
                      className="w-full px-3 py-2 rounded-lg bg-background-base
                                 border border-border-default text-text-primary
                                 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/20"
                      placeholder="sk-..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-text-secondary mb-1">模型 (逗号分隔)</label>
                    <input
                      type="text"
                      value={editingProvider?.models?.join(', ') || ''}
                      onChange={(e) =>
                        setEditingProvider((prev) =>
                          prev
                            ? {
                                ...prev,
                                models: e.target.value.split(',').map((m) => m.trim()),
                              }
                            : null
                        )
                      }
                      className="w-full px-3 py-2 rounded-lg bg-background-base
                                 border border-border-default text-text-primary
                                 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/20"
                      placeholder="anthropic/claude-3.5-sonnet, gpt-4"
                    />
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => {
                      setIsAdding(false);
                      setEditingProvider(null);
                    }}
                    className="flex-1 px-4 py-2 rounded-lg border border-border-default
                               text-text-secondary hover:bg-background-hover transition-colors"
                  >
                    取消
                  </button>
                  <button
                    onClick={handleSaveProvider}
                    className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary
                               text-background-base font-medium hover:opacity-90 transition-opacity"
                  >
                    保存
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
