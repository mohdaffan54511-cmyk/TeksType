import React from "react";
import { Lesson, LessonResult } from "../types/lessonTypes";

interface ResultModalProps {
  result: LessonResult;
  lesson: Lesson;
  onNext: () => void;
  onRetry: () => void;
  onClose: () => void;
}

export const ResultModal: React.FC<ResultModalProps> = ({
  result,
  lesson,
  onNext,
  onRetry,
}) => {
  const targetWpm = (lesson as any)?.targetWPM ?? (lesson as any)?.targetWpm ?? 25;
  const minAccuracy = (lesson as any)?.minAccuracy ?? 95;
  const starsCount = Math.max(1, Math.min(4, result.stars || 1));

  const isMastered = starsCount === 4;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-gradient-to-b from-[#131b2e] to-[#0a0f1d] border border-white/10 rounded-3xl p-8 shadow-[0_25px_60px_rgba(0,0,0,0.7)] text-center overflow-hidden">
        
        {/* Subtle Ambient Glow behind Stars */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-48 h-20 bg-amber-500/15 blur-3xl pointer-events-none rounded-full" />

        {/* Modal Header */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold tracking-wide uppercase mb-3">
          Lesson Complete
        </div>
        
        <h2 className="text-2xl font-black text-white tracking-tight">
          {isMastered ? "Mastery Achieved!" : "Great Progress!"}
        </h2>

        {/* 4-Star Display */}
        <div className="flex items-center justify-center gap-2.5 my-6">
          {[1, 2, 3, 4].map((starIndex) => {
            const isEarned = starIndex <= starsCount;
            return (
              <div
                key={starIndex}
                className={`transition-all duration-300 transform ${
                  isEarned
                    ? "text-amber-400 scale-110 drop-shadow-[0_0_12px_rgba(251,191,36,0.6)]"
                    : "text-slate-700 scale-95"
                }`}
              >
                <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </div>
            );
          })}
        </div>

        {/* Key Metrics Bento Card */}
        <div className="grid grid-cols-2 gap-3 p-4 bg-white/[0.03] border border-white/5 rounded-2xl mb-6">
          {/* Net WPM */}
          <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-[#0e1626]/80 border border-white/5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Net WPM</span>
            <div className="text-3xl font-black text-amber-400 tracking-tight my-1">
              {result.netWpm ?? result.wpm}
            </div>
            <span className="text-[11px] font-semibold text-slate-500">
              Target: <span className="text-slate-300">{targetWpm}</span>
            </span>
          </div>

          {/* Accuracy */}
          <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-[#0e1626]/80 border border-white/5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Accuracy</span>
            <div className={`text-3xl font-black tracking-tight my-1 ${
              result.accuracy >= minAccuracy ? "text-emerald-400" : "text-rose-400"
            }`}>
              {result.accuracy}%
            </div>
            <span className="text-[11px] font-semibold text-slate-500">
              Min: <span className="text-slate-300">{minAccuracy}%</span>
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onRetry}
            className="w-full py-3.5 px-4 rounded-xl text-xs font-bold text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
          >
            Try Again
          </button>
          <button
            type="button"
            onClick={onNext}
            className="w-full py-3.5 px-4 rounded-xl text-xs font-extrabold text-black bg-gradient-to-r from-[#ccff00] to-[#b3e600] hover:brightness-105 shadow-[0_0_20px_rgba(204,255,0,0.3)] transition-all cursor-pointer flex items-center justify-center gap-1.5"
          >
            <span>Next Lesson</span>
            <span className="text-sm font-black">→</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default ResultModal;
