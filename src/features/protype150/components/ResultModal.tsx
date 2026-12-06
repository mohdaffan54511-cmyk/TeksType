import React from "react";
import { Lesson, LessonResult } from "../types/lessonTypes";

interface ResultModalProps {
  result: LessonResult;
  lesson: Lesson;
  onNext: () => void;
  onRetry: () => void;
  onClose?: () => void;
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-white border border-purple-100/90 rounded-[32px] p-8 shadow-[0_25px_70px_rgba(109,40,217,0.18)] text-center overflow-hidden">
        
        {/* Soft Ambient Glow */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-28 bg-purple-200/50 blur-3xl pointer-events-none rounded-full" />

        {/* Status Badge */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-[#6d28d9] text-[11px] font-black tracking-widest uppercase mb-3">
          Lesson Complete
        </div>

        <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
          {isMastered ? "Mastery Achieved!" : "Great Progress!"}
        </h2>

        {/* 4-Star Gold Display */}
        <div className="flex items-center justify-center gap-3 my-6">
          {[1, 2, 3, 4].map((starIndex) => {
            const isEarned = starIndex <= starsCount;
            return (
              <div
                key={starIndex}
                className={`transition-all duration-300 transform ${
                  isEarned
                    ? "text-amber-400 scale-110 drop-shadow-[0_2px_10px_rgba(251,191,36,0.6)]"
                    : "text-slate-200 scale-95"
                }`}
              >
                <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </div>
            );
          })}
        </div>

        {/* Metrics Card */}
        <div className="grid grid-cols-2 gap-3.5 p-4 bg-purple-50/50 border border-purple-100/80 rounded-2xl mb-7">
          {/* Net WPM */}
          <div className="flex flex-col items-center justify-center p-3.5 rounded-xl bg-white border border-purple-100/70 shadow-sm">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Net WPM</span>
            <div className="text-3xl font-black text-amber-500 tracking-tight my-1">
              {result.netWpm ?? result.wpm}
            </div>
            <span className="text-[11px] font-semibold text-slate-500">
              Target: <span className="text-slate-800 font-bold">{targetWpm}</span>
            </span>
          </div>

          {/* Accuracy */}
          <div className="flex flex-col items-center justify-center p-3.5 rounded-xl bg-white border border-purple-100/70 shadow-sm">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Accuracy</span>
            <div className={`text-3xl font-black tracking-tight my-1 ${
              result.accuracy >= minAccuracy ? "text-emerald-600" : "text-rose-500"
            }`}>
              {result.accuracy}%
            </div>
            <span className="text-[11px] font-semibold text-slate-500">
              Min: <span className="text-slate-800 font-bold">{minAccuracy}%</span>
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onRetry}
            className="w-full py-3.5 px-4 rounded-2xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200/80 transition-all cursor-pointer"
          >
            Try Again
          </button>
          <button
            type="button"
            onClick={onNext}
            className="w-full py-3.5 px-4 rounded-2xl text-xs font-black text-white bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] hover:from-[#5b21b6] hover:to-[#6d28d9] shadow-[0_8px_25px_rgba(109,40,217,0.35)] transition-all cursor-pointer flex items-center justify-center gap-1.5 hover:scale-[1.02]"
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
