import { useConfigStore } from '@/stores/appStore';
import { Target, Zap } from 'lucide-react';

const routingScenarios = [
  { key: 'default', label: '默认', description: '常规任务使用的模型', placeholder: 'provider/model' },
  { key: 'background', label: '后台', description: '后台任务使用的轻量模型', placeholder: 'provider/model' },
  { key: 'think', label: '思考', description: '推理/分析任务使用的模型', placeholder: 'provider/model' },
  { key: 'longContext', label: '长上下文', description: '处理长文档时的模型', placeholder: 'provider/model' },
  { key: 'webSearch', label: '网页搜索', description: '需要联网搜索时使用的模型', placeholder: 'provider/model' },
];

export function RouterPage() {
  const { config, updateConfig } = useConfigStore();

  const router = config?.Router || {};
  const providers = config?.Providers || [];

  const handleRoutingChange = (key: string, value: string) => {
    updateConfig({
      ...config,
      Router: {
        ...router,
        [key]: value,
      },
    } as any);
  };

  const handleThresholdChange = (value: number) => {
    updateConfig({
      ...config,
      Router: {
        ...router,
        longContextThreshold: value,
      },
    } as any);
  };

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-text-primary flex items-center gap-3">
            <Target className="text-secondary" />
            路由配置
          </h2>
          <p className="text-text-secondary mt-1">为不同场景配置默认模型路由</p>
        </div>

        {/* Routing Rules */}
        <div className="space-y-4 mb-8">
          {routingScenarios.map((scenario) => (
            <div
              key={scenario.key}
              className="p-5 rounded-xl bg-background-surface border border-border-subtle"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-medium text-text-primary">{scenario.label}</h3>
                  <p className="text-xs text-text-muted mt-0.5">{scenario.description}</p>
                </div>
                {scenario.key === 'longContext' && router.longContextThreshold && (
                  <span className="text-xs text-primary">
                    阈值: {router.longContextThreshold} tokens
                  </span>
                )}
              </div>

              <select
                value={router[scenario.key as keyof typeof router] || ''}
                onChange={(e) => handleRoutingChange(scenario.key, e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-background-base
                           border border-border-default text-text-primary
                           focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/20"
              >
                <option value="">选择模型...</option>
                {providers.map((provider) =>
                  provider.models.map((model) => (
                    <option key={`${provider.name}/${model}`} value={`${provider.name},${model}`}>
                      {provider.name} / {model}
                    </option>
                  ))
                )}
              </select>
            </div>
          ))}
        </div>

        {/* Long Context Threshold */}
        <div className="p-5 rounded-xl bg-background-surface border border-border-subtle mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-medium text-text-primary">长上下文阈值</h3>
              <p className="text-xs text-text-muted mt-0.5">
                超过此 token 数时触发长上下文路由
              </p>
            </div>
            <span className="text-lg font-bold text-primary">
              {router.longContextThreshold || 60000}
            </span>
          </div>

          <input
            type="range"
            min={10000}
            max={200000}
            step={10000}
            value={router.longContextThreshold || 60000}
            onChange={(e) => handleThresholdChange(Number(e.target.value))}
            className="w-full accent-primary"
          />

          <div className="flex justify-between text-xs text-text-muted mt-2">
            <span>10K</span>
            <span>100K</span>
            <span>200K</span>
          </div>
        </div>

        {/* Preview */}
        <div className="p-5 rounded-xl bg-background-base border border-border-subtle">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-medium text-text-primary">配置预览</h3>
          </div>
          <pre className="text-xs text-text-secondary font-mono overflow-x-auto">
            {JSON.stringify({ Router: router }, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
