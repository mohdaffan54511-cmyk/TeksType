import React from "react";
import { LessonResult } from "../types/lessonTypes";
import { detectWeakKeys, generateWeakKeyDrill } from "../engine/weakKeyEngine";
import { STAGE_WORD_BANKS } from "../data/wordBank";

interface ResultModalProps {
  result: LessonResult;
  targetWpm: number;
  minAccuracy: number;
  onNextLesson: () => void;
  onRetry: () => void;
  onCustomDrill: (drillText: string) => void;
}

export const ResultModal: React.FC<ResultModalProps> = ({
  result,
  targetWpm,
  minAccuracy,
  onNextLesson,
  onRetry,
  onCustomDrill
}) => {
  const isPassed = result.stars > 0;
  const weakKeys = detectWeakKeys(result.errorsByChar, 2);

  const handleWeakDrillClick = () => {
    const pool = STAGE_WORD_BANKS[result.stageId] || [];
    const drill = generateWeakKeyDrill(weakKeys, pool, 15);
    onCustomDrill(drill);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col gap-6 text-center">
        
        {/* Header & Stars */}
        <div>
          <h2 className={`text-2xl font-bold ${isPassed ? "text-emerald-400" : "text-rose-400"}`}>
            {isPassed ? "Lesson Complete!" : "Target Not Met"}
          </h2>
          <div className="flex justify-center gap-1.5 mt-2 text-2xl">
            {[1, 2, 3].map((starIdx) => (
              <span
                key={starIdx}
                className={starIdx <= result.stars ? "text-amber-400" : "text-slate-700"}
              >
                ★
              </span>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 font-mono">
          <div className="flex flex-col">
            <span className="text-xs text-slate-400">Net WPM</span>
            <span className={`text-2xl font-bold ${result.netWpm >= targetWpm ? "text-emerald-400" : "text-amber-400"}`}>
              {result.netWpm}
            </span>
            <span className="text-[10px] text-slate-500">Target: {targetWpm}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-slate-400">Accuracy</span>
            <span className={`text-2xl font-bold ${result.accuracy >= minAccuracy ? "text-emerald-400" : "text-rose-400"}`}>
              {result.accuracy}%
            </span>
            <span className="text-[10px] text-slate-500">Min: {minAccuracy}%</span>
          </div>
        </div>

        {/* Weak Keys Recovery Box */}
        {weakKeys.length > 0 && (
          <div className="bg-amber-950/20 border border-amber-800/40 rounded-xl p-3 text-left">
            <span className="text-xs font-semibold text-amber-300 block mb-1">
              Struggling Keys Detected:
            </span>
            <div className="flex flex-wrap gap-1.5 items-center justify-between">
              <div className="flex gap-1">
                {weakKeys.map((k) => (
                  <span key={k} className="px-2 py-0.5 bg-amber-500/20 text-amber-300 rounded font-mono text-xs">
                    {k}
                  </span>
                ))}
              </div>
              <button
                onClick={handleWeakDrillClick}
                className="text-xs text-amber-400 hover:text-amber-300 underline font-medium"
              >
                Practice Weak Keys →
              </button>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 mt-2">
          <button
            onClick={onRetry}
            className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl transition-all"
          >
            Try Again
          </button>
          {isPassed && (
            <button
              onClick={onNextLesson}
              className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-emerald-900/40"
            >
              Next Lesson →
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
