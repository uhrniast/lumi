import { useState } from 'react';
import { X, Check } from 'lucide-react';
import { useApp } from '../context';
import { AccentColor, ACCENT_COLORS, Subject } from '../types';

const EMOJIS = ['📚', '📖', '✏️', '🔬', '🧮', '🌍', '💡', '🎨', '🎵', '⚗️', '🧬', '📐', '🏛️', '💻', '📊', '🔭', '🌿', '🎯', '💎', '🚀'];
const COLORS: AccentColor[] = ['indigo', 'violet', 'pink', 'rose', 'amber', 'emerald', 'sky'];

const COLOR_LABELS: Record<AccentColor, string> = {
  indigo: 'Indigo', violet: 'Violet', pink: 'Pink', rose: 'Rose',
  amber: 'Amber', emerald: 'Emerald', sky: 'Sky',
};

interface SubjectModalProps {
  onClose: () => void;
  editing?: Subject;
}

export default function SubjectModal({ onClose, editing }: SubjectModalProps) {
  const { state, addSubject, updateSubject, toast } = useApp();
  const { theme } = state.settings;
  const isDark = theme === 'dark' || theme === 'amoled';
  const isAmoled = theme === 'amoled';

  const [name, setName] = useState(editing?.name || '');
  const [icon, setIcon] = useState(editing?.icon || '📚');
  const [color, setColor] = useState<AccentColor>(editing?.color || 'indigo');

  const card = isAmoled ? '#0d0d14' : isDark ? '#161622' : '#ffffff';
  const text = isDark ? '#e2e8f0' : '#0f172a';
  const sub = isDark ? '#64748b' : '#94a3b8';
  const inputBg = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)';
  const border = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';

  function handleSave() {
    if (!name.trim()) { toast('Please enter a subject name', 'error'); return; }
    if (editing) {
      updateSubject(editing.id, { name: name.trim(), icon, color });
      toast('Subject updated ✓');
    } else {
      addSubject({ name: name.trim(), icon, color });
      toast('Subject created ✓');
    }
    onClose();
  }

  const accent = ACCENT_COLORS[color];

  return (
    <>
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-sheet" style={{ background: card, color: text }}>
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-10 h-1 rounded-full" style={{ background: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.12)' }} />
        </div>

        <div className="px-5 pb-4">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-lg">{editing ? 'Edit Subject' : 'New Subject'}</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: inputBg }}
            >
              <X size={16} style={{ color: sub }} />
            </button>
          </div>

          {/* Name */}
          <div className="mb-4">
            <label className="text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ color: sub }}>
              Subject Name
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Mathematics, History..."
              className="input-base"
              style={{
                background: inputBg,
                border: `1.5px solid ${border}`,
                color: text,
              }}
              autoFocus
            />
          </div>

          {/* Icon picker */}
          <div className="mb-4">
            <label className="text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ color: sub }}>
              Icon
            </label>
            <div className="flex flex-wrap gap-2">
              {EMOJIS.map(e => (
                <button
                  key={e}
                  onClick={() => setIcon(e)}
                  className="w-10 h-10 rounded-xl text-lg flex items-center justify-center press-effect transition-all"
                  style={{
                    background: icon === e ? `${accent.hex}20` : inputBg,
                    border: `1.5px solid ${icon === e ? accent.hex : 'transparent'}`,
                    transform: icon === e ? 'scale(1.12)' : 'scale(1)',
                  }}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          {/* Color picker */}
          <div className="mb-6">
            <label className="text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ color: sub }}>
              Color
            </label>
            <div className="flex gap-2 flex-wrap">
              {COLORS.map(c => {
                const cl = ACCENT_COLORS[c];
                return (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className="flex flex-col items-center gap-1 press-effect"
                  >
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
                      style={{
                        background: cl.hex,
                        transform: color === c ? 'scale(1.15)' : 'scale(1)',
                        boxShadow: color === c ? `0 4px 16px ${cl.hex}60` : 'none',
                      }}
                    >
                      {color === c && <Check size={14} color="white" strokeWidth={3} />}
                    </div>
                    <span className="text-[9px] font-medium" style={{ color: sub }}>{COLOR_LABELS[c]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preview */}
          <div
            className="rounded-2xl p-4 mb-6 flex items-center gap-3"
            style={{
              background: `linear-gradient(135deg, ${accent.hex}, ${accent.hex}cc)`,
            }}
          >
            <span className="text-3xl">{icon}</span>
            <div>
              <p className="font-bold text-white">{name || 'Subject Name'}</p>
              <p className="text-white/70 text-xs">0 notes</p>
            </div>
          </div>

          {/* Button */}
          <button
            onClick={handleSave}
            className="w-full py-4 rounded-2xl font-bold text-white text-base press-effect"
            style={{
              background: `linear-gradient(135deg, ${accent.hex}, ${accent.hex}cc)`,
              boxShadow: `0 8px 24px ${accent.hex}40`,
            }}
          >
            {editing ? 'Update Subject' : 'Create Subject'}
          </button>
        </div>
      </div>
    </>
  );
}
