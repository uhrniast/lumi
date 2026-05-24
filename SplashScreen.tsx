import { useEffect, useState } from 'react';

interface SplashScreenProps {
  appName: string;
  appLogo: string | null;
  onComplete: () => void;
}

export default function SplashScreen({ appName, appLogo, onComplete }: SplashScreenProps) {
  const [phase, setPhase] = useState<'logo' | 'text' | 'progress' | 'done'>('logo');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('text'), 400);
    const t2 = setTimeout(() => setPhase('progress'), 900);
    const t3 = setTimeout(() => setPhase('done'), 2400);
    const t4 = setTimeout(() => onComplete(), 2700);

    // Animate progress
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + 3.5;
      });
    }, 50);

    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4);
      clearInterval(interval);
    };
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{
        background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #6366f1 100%)',
        opacity: phase === 'done' ? 0 : 1,
        transition: 'opacity 0.4s ease',
        pointerEvents: phase === 'done' ? 'none' : 'all',
      }}
    >
      {/* Animated background circles */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute w-96 h-96 rounded-full"
          style={{
            background: 'rgba(255,255,255,0.06)',
            top: '-10%',
            right: '-15%',
            animation: 'spin-slow 12s linear infinite',
          }}
        />
        <div
          className="absolute w-72 h-72 rounded-full"
          style={{
            background: 'rgba(255,255,255,0.04)',
            bottom: '-5%',
            left: '-10%',
            animation: 'spin-slow 18s linear infinite reverse',
          }}
        />
        <div
          className="absolute w-40 h-40 rounded-full"
          style={{
            background: 'rgba(255,255,255,0.08)',
            top: '30%',
            left: '5%',
            animation: 'float 4s ease-in-out infinite',
          }}
        />
      </div>

      {/* Logo */}
      <div
        className="relative mb-6 z-10"
        style={{
          opacity: phase === 'logo' || phase === 'text' || phase === 'progress' ? 1 : 0,
          transform: phase === 'logo' ? 'scale(0.6) rotate(-10deg)' : 'scale(1) rotate(0deg)',
          transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
          animation: phase !== 'logo' ? 'float 3s ease-in-out infinite' : undefined,
        }}
      >
        <div
          className="w-28 h-28 rounded-3xl overflow-hidden flex items-center justify-center"
          style={{
            background: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.2) inset',
          }}
        >
          {appLogo ? (
            <img src={appLogo} alt={appName} className="w-20 h-20 object-contain" />
          ) : (
            <img src="/lumen-logo.png" alt={appName} className="w-20 h-20 object-contain" />
          )}
        </div>
        {/* Glow ring */}
        <div
          className="absolute inset-0 rounded-3xl animate-pulse-glow"
          style={{
            boxShadow: '0 0 40px 10px rgba(255,255,255,0.2)',
          }}
        />
      </div>

      {/* App Name */}
      <div
        className="z-10 text-center"
        style={{
          opacity: phase === 'text' || phase === 'progress' ? 1 : 0,
          transform: phase === 'text' || phase === 'progress' ? 'translateY(0)' : 'translateY(12px)',
          transition: 'all 0.5s ease 0.1s',
        }}
      >
        <h1
          className="text-white font-bold mb-1"
          style={{
            fontSize: '40px',
            letterSpacing: '0.12em',
            fontFamily: 'Instrument Serif, serif',
            textShadow: '0 2px 20px rgba(0,0,0,0.2)',
          }}
        >
          {appName}
        </h1>
        <p
          className="text-white/60 text-sm tracking-widest uppercase font-medium"
          style={{ letterSpacing: '0.25em' }}
        >
          Premium Daily Notes
        </p>
      </div>

      {/* Progress bar */}
      <div
        className="z-10 mt-12 w-48"
        style={{
          opacity: phase === 'progress' ? 1 : 0,
          transition: 'opacity 0.4s ease',
        }}
      >
        <div className="w-full h-1 rounded-full bg-white/20 overflow-hidden">
          <div
            className="h-full rounded-full bg-white/80"
            style={{
              width: `${progress}%`,
              transition: 'width 0.05s linear',
            }}
          />
        </div>
      </div>

      {/* Version */}
      <div className="absolute bottom-8 z-10 text-white/30 text-xs" style={{ bottom: 'max(32px, env(safe-area-inset-bottom) + 16px)' }}>
        v2.0 · Lumen Notes
      </div>
    </div>
  );
}
