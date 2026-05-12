import { useState } from 'react';
import { Home, Settings, Plug, Target, Package, Zap, Info, type LucideIcon } from 'lucide-react';
import { useAppStore, dockItems, type PageId } from '@/stores/appStore';
import { motion, AnimatePresence } from 'framer-motion';

const iconMap: Record<string, LucideIcon> = {
  Home,
  Settings,
  Plug,
  Target,
  Package,
  Zap,
  Info,
};

export function Dock() {
  const { currentPage, setCurrentPage, isServerRunning } = useAppStore();
  const [hoveredId, setHoveredId] = useState<PageId | null>(null);

  const handleMouseEnter = (id: PageId) => {
    setHoveredId(id);
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      {/* Dock Container */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="flex items-end gap-3 px-6 py-4 rounded-2xl
                   bg-background-surface/80 backdrop-blur-xl
                   border border-border-subtle
                   shadow-lg shadow-black/50"
      >
        {dockItems.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive = currentPage === item.id;
          const isHovered = hoveredId === item.id;

          return (
            <div key={item.id} className="relative flex flex-col items-center">
              {/* Tooltip */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute bottom-full mb-3 px-3 py-1.5 rounded-lg
                               bg-background-elevated border border-border-subtle
                               shadow-lg whitespace-nowrap pointer-events-none"
                    style={{ left: '50%', transform: 'translateX(-50%)' }}
                  >
                    <div className="text-xs font-medium text-text-primary">{item.labelZh}</div>
                    <div className="text-[10px] text-text-muted">{item.label}</div>
                    {/* Tooltip arrow */}
                    <div
                      className="absolute top-full left-1/2 -translate-x-1/2
                                  border-4 border-transparent border-t-background-elevated"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Dock Item */}
              <motion.button
                onClick={() => setCurrentPage(item.id)}
                onMouseEnter={() => handleMouseEnter(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                whileHover={{ scale: 1.15, y: -8 }}
                whileTap={{ scale: 0.95 }}
                animate={isActive ? {
                  scale: [1, 1.1, 1],
                  transition: { duration: 0.3 }
                } : {}}
                className={`
                  relative w-12 h-12 rounded-xl flex items-center justify-center
                  transition-colors duration-200 cursor-pointer
                  ${isActive
                    ? 'bg-primary/20 text-primary'
                    : 'bg-background-hover/50 text-text-secondary hover:text-text-primary'
                  }
                `}
              >
                {/* Active glow */}
                {isActive && (
                  <motion.div
                    layoutId="activeGlow"
                    className="absolute inset-0 rounded-xl glow-primary"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}

                {/* Server status indicator for Server item */}
                {item.id === 'server' && (
                  <span
                    className={`absolute top-1 right-1 w-2 h-2 rounded-full
                                ${isServerRunning
                                  ? 'bg-status-success animate-pulse'
                                  : 'bg-status-error'
                                }`}
                  />
                )}

                <Icon size={22} className="relative z-10" />

                {/* Hover glow effect */}
                {isHovered && !isActive && (
                  <div className="absolute inset-0 rounded-xl bg-primary/10" />
                )}
              </motion.button>

              {/* Active indicator dot */}
              {isActive && (
                <motion.div
                  layoutId="activeDot"
                  className="absolute -bottom-2 w-1.5 h-1.5 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </div>
          );
        })}
      </motion.div>

      {/* Scanline effect overlay */}
      <div className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)',
          }}
        />
      </div>
    </div>
  );
}
