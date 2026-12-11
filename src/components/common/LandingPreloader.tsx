import React, { useState, useEffect } from 'react';

interface LandingPreloaderProps {
  onComplete?: () => void;
  duration?: number; // duration in ms, default 1500ms
}

export const LandingPreloader: React.FC<LandingPreloaderProps> = ({
  onComplete,
  duration = 1500,
}) => {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const startTime = performance.now();

    const interval = setInterval(() => {
      const elapsed = performance.now() - startTime;
      const currentProgress = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(currentProgress);

      if (elapsed >= duration) {
        clearInterval(interval);
        setIsFading(true);
        setTimeout(() => {
          setIsVisible(false);
          onComplete?.();
        }, 650); // Matches the fade duration (650ms)
      }
    }, 16);

    return () => clearInterval(interval);
  }, [duration, onComplete]);

  // Allow clicking anywhere to skip
  const handleSkip = () => {
    setIsFading(true);
    setTimeout(() => {
      setIsVisible(false);
      onComplete?.();
    }, 300);
  };

  if (!isVisible) return null;

  return (
    <div
      onClick={handleSkip}
      role="status"
      aria-label="Loading Vivtron"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center cursor-pointer select-none transition-all duration-650 ease-out ${
        isFading ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      } backdrop-blur-md bg-white/40 dark:bg-slate-950/40`}
    >
      <div className="relative flex flex-col items-center justify-center p-6 sm:p-8">
        {/* Soft Radial Electric Aura (Without any solid background) */}
        <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-[#082B59]/20 via-[#35C759]/25 to-emerald-400/20 blur-3xl animate-pulse pointer-events-none" />

        {/* Circular Charging Ring & Emblem Container */}
        <div className="relative flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44">
          {/* Animated Rotating Gradient Ring */}
          <svg className="absolute inset-0 w-full h-full -rotate-90 animate-[spin_3s_linear_infinite]" viewBox="0 0 100 100">
            <defs>
              <linearGradient id="preloader-electric-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#082B59" />
                <stop offset="50%" stopColor="#00A884" />
                <stop offset="100%" stopColor="#35C759" />
              </linearGradient>
            </defs>
            {/* Subtle background track */}
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className="text-slate-300/40 dark:text-slate-700/40"
            />
            {/* Active glowing electric tracer */}
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              stroke="url(#preloader-electric-grad)"
              strokeWidth="3.5"
              strokeDasharray="276"
              strokeDashoffset={276 - (276 * progress) / 100}
              strokeLinecap="round"
              className="transition-[stroke-dashoffset] duration-100 ease-out"
            />
          </svg>

          {/* Outer Subtle Spinning Spark Dots */}
          <div className="absolute inset-[-10px] rounded-full border border-dashed border-[#35C759]/30 dark:border-[#35C759]/40 animate-[spin_8s_linear_infinite_reverse] pointer-events-none" />

          {/* Clean Transparent Emblem (No Background, No Text) */}
          <div className="relative z-10 flex items-center justify-center p-3 sm:p-4">
            <img
              src="/images/vivtron-emblem-clean.png"
              alt="Vivtron Emblem"
              className="w-24 h-24 sm:w-30 sm:h-30 object-contain drop-shadow-[0_8px_24px_rgba(53, 199, 89,0.35)] dark:drop-shadow-[0_8px_24px_rgba(53,199,89,0.45)] animate-[pulse_2.2s_ease-in-out_infinite]"
            />
          </div>
        </div>

        {/* Minimal High-Tech Electric Charging Bar */}
        <div className="mt-8 flex flex-col items-center gap-2">
          <div className="w-36 sm:w-44 h-1.5 bg-slate-200/80 dark:bg-slate-800/80 rounded-full overflow-hidden shadow-inner p-[1px]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#082B59] via-[#00A884] to-[#35C759] shadow-[0_0_12px_rgba(53, 199, 89,0.8)] transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
