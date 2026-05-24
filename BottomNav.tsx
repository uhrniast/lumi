import { Home, BookOpen, BarChart2, Settings, Search } from 'lucide-react';
import { View, ACCENT_COLORS } from '../types';
import { useApp } from '../context';

interface BottomNavProps {
  view: View;
  onNavigate: (v: View) => void;
}

const navItems: { id: View; icon: typeof Home; label: string; emoji: string }[] = [
  { id: 'dashboard', icon: Home, label: 'Home', emoji: '🏠' },
  { id: 'notes', icon: BookOpen, label: 'Notes', emoji: '📚' },
  { id: 'search', icon: Search, label: 'Search', emoji: '🔍' },
  { id: 'analytics', icon: BarChart2, label: 'Stats', emoji: '📊' },
  { id: 'settings', icon: Settings, label: 'Settings', emoji: '⚙️' },
];

export default function BottomNav({ view, onNavigate }: BottomNavProps) {
  const { state } = useApp();
  const { theme, accentColor } = state.settings;
  const isDark = theme === 'dark' || theme === 'amoled';
  const isAmoled = theme === 'amoled';
  const accent = ACCENT_COLORS[accentColor];

  return (
    <nav
      className="bottom-nav"
      style={{
        background: isAmoled
          ? 'rgba(0,0,0,0.98)'
          : isDark
          ? 'rgba(10,10,18,0.97)'
          : 'rgba(255,255,255,0.97)',
        backdropFilter: 'blur(30px)',
        WebkitBackdropFilter: 'blur(30px)',
        borderTop: isDark
          ? '1px solid rgba(255,255,255,0.05)'
          : '1px solid rgba(0,0,0,0.06)',
        boxShadow: isDark
          ? '0 -8px 32px rgba(0,0,0,0.4)'
          : '0 -4px 24px rgba(0,0,0,0.06)',
      }}
    >
      <div
        className="flex items-center justify-around"
        style={{ paddingTop: 8, paddingBottom: `max(12px, env(safe-area-inset-bottom))` }}
      >
        {navItems.map(({ id, icon: Icon, label }) => {
          const active = view === id;
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className="flex flex-col items-center gap-0.5 relative"
              style={{ minWidth: 56, paddingTop: 4, paddingBottom: 2 }}
            >
              {/* Active indicator pill */}
              {active && (
                <div
                  className="absolute -top-2 left-1/2 -translate-x-1/2 h-0.5 rounded-full"
                  style={{
                    width: 20,
                    background: accent.hex,
                    boxShadow: `0 0 8px ${accent.hex}`,
                  }}
                />
              )}

              {/* Icon container */}
              <div
                className="flex items-center justify-center rounded-2xl transition-all duration-200 press-effect"
                style={{
                  width: 44,
                  height: 32,
                  background: active
                    ? isDark
                      ? `${accent.hex}22`
                      : `${accent.hex}15`
                    : 'transparent',
                  transform: active ? 'scale(1.05)' : 'scale(1)',
                }}
              >
                <Icon
                  size={20}
                  strokeWidth={active ? 2.5 : 1.7}
                  style={{
                    color: active ? accent.hex : isDark ? '#4b5563' : '#9ca3af',
                    transition: 'all 0.2s',
                  }}
                />
              </div>

              {/* Label */}
              <span
                className="text-[10px] font-bold transition-all duration-200"
                style={{
                  color: active ? accent.hex : isDark ? '#4b5563' : '#9ca3af',
                  letterSpacing: active ? '0.02em' : '0',
                }}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
