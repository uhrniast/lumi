import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useApp } from '../context';
import { ACCENT_COLORS, AccentColor } from '../types';

const ACCENT_COLORS_LIST: AccentColor[] = ['indigo', 'violet', 'pink', 'rose', 'amber', 'emerald', 'sky'];

const slides = [
  {
    emoji: '✨',
    title: 'Welcome to Lumen',
    sub: 'Your premium note-taking companion for students and productivity enthusiasts.',
    gradient: ['#6366f1', '#8b5cf6'],
  },
  {
    emoji: '📚',
    title: 'Organize by Subject',
    sub: 'Create color-coded subjects with custom icons. Keep your notes perfectly organized.',
    gradient: ['#ec4899', '#f43f5e'],
  },
  {
    emoji: '✏️',
    title: 'Rich Note Editor',
    sub: 'Write beautifully with headers, lists, code blocks, colored text, and more.',
    gradient: ['#10b981', '#0ea5e9'],
  },
  {
    emoji: '📊',
    title: 'Track Your Progress',
    sub: 'Study streaks, activity charts, and word count analytics keep you motivated.',
    gradient: ['#f59e0b', '#f97316'],
  },
];

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const { state, updateSettings } = useApp();
  const { settings } = state;
  const isDark = settings.theme === 'dark' || settings.theme === 'amoled';
  const [step, setStep] = useState(0);
  const [selectedColor, setSelectedColor] = useState<AccentColor>(settings.accentColor);
  const isLast = step === slides.length - 1;
  const isColorStep = step === 1;

  const slide = slides[step];

  function handleNext() {
    if (isColorStep) updateSettings({ accentColor: selectedColor });
    if (isLast) {
      onComplete();
    } else {
      setStep(s => s + 1);
    }
  }

  const text = isDark ? '#e2e8f0' : '#0f172a';
  const sub = isDark ? '#64748b' : '#94a3b8';
  const inputBg = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)';

  return (
    <div
      className="fixed inset-0 z-[500] flex flex-col overflow-hidden"
      style={{
        background: `linear-gradient(160deg, ${slide.gradient[0]}22 0%, ${slide.gradient[1]}11 100%)`,
        backgroundColor: isDark ? '#0f0f16' : '#f8f9ff',
      }}
    >
      {/* Skip */}
      <div className="flex justify-end px-5 pt-5" style={{ paddingTop: 'max(20px, env(safe-area-inset-top) + 8px)' }}>
        <button
          onClick={onComplete}
          className="text-sm font-semibold px-4 py-2 rounded-xl"
          style={{ background: inputBg, color: sub }}
        >
          Skip
        </button>
      </div>

      {/* Slide indicators */}
      <div className="flex justify-center gap-2 mt-4">
        {slides.map((_, i) => (
          <div
            key={i}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === step ? 24 : 6,
              height: 6,
              background: i === step
                ? `linear-gradient(90deg, ${slide.gradient[0]}, ${slide.gradient[1]})`
                : isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)',
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        {/* Emoji */}
        <div
          className="w-28 h-28 rounded-3xl flex items-center justify-center mb-8 animate-float"
          style={{
            background: `linear-gradient(135deg, ${slide.gradient[0]}, ${slide.gradient[1]})`,
            boxShadow: `0 20px 60px ${slide.gradient[0]}50`,
          }}
        >
          <span className="text-5xl">{slide.emoji}</span>
        </div>

        <h1
          className="text-3xl font-bold text-center mb-3 animate-slide-up"
          style={{ color: text, fontFamily: 'Instrument Serif, serif' }}
        >
          {slide.title}
        </h1>
        <p
          className="text-base text-center leading-relaxed max-w-xs animate-slide-up"
          style={{ color: sub }}
        >
          {slide.sub}
        </p>

        {/* Color picker on slide 2 */}
        {isColorStep && (
          <div className="mt-8 w-full animate-fade-in">
            <p className="text-xs font-bold uppercase tracking-widest text-center mb-4" style={{ color: sub }}>
              Pick your accent color
            </p>
            <div className="flex justify-center gap-3 flex-wrap">
              {ACCENT_COLORS_LIST.map(c => (
                <button
                  key={c}
                  onClick={() => setSelectedColor(c)}
                  className="w-12 h-12 rounded-2xl flex items-center justify-center press-effect transition-all"
                  style={{
                    background: ACCENT_COLORS[c].hex,
                    transform: selectedColor === c ? 'scale(1.2)' : 'scale(1)',
                    boxShadow: selectedColor === c ? `0 8px 24px ${ACCENT_COLORS[c].hex}60` : 'none',
                    border: selectedColor === c ? '3px solid white' : '3px solid transparent',
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Button */}
      <div
        className="px-6 pb-10"
        style={{ paddingBottom: 'max(40px, env(safe-area-inset-bottom) + 24px)' }}
      >
        <button
          onClick={handleNext}
          className="w-full py-4 rounded-2xl font-bold text-white text-base flex items-center justify-center gap-2 press-effect"
          style={{
            background: `linear-gradient(135deg, ${slide.gradient[0]}, ${slide.gradient[1]})`,
            boxShadow: `0 12px 32px ${slide.gradient[0]}50`,
          }}
        >
          {isLast ? 'Get Started 🚀' : 'Continue'}
          {!isLast && <ChevronRight size={18} />}
        </button>
      </div>
    </div>
  );
}
