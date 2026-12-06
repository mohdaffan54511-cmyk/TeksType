import React from "react";
import { Lesson } from "../types/lessonTypes";
import { UserProgress } from "../services/storageService";

interface LessonSelectModalProps {
  lessons?: Lesson[];
  curriculum?: Lesson[];
  progress?: UserProgress;
  currentLessonId: number;
  isOpen: boolean;
  onClose: () => void;
  onSelectLesson: (lessonId: number) => void;
}

export const LessonSelectModal: React.FC<LessonSelectModalProps> = ({
  lessons,
  curriculum,
  progress,
  currentLessonId,
  isOpen,
  onClose,
  onSelectLesson
}) => {
  if (!isOpen) return null;

  // Prop safety fallback (supports both 'lessons' and 'curriculum')
  const allLessons: Lesson[] = lessons || curriculum || [];
  const unlockedId = progress?.unlockedLessonId ?? 1;
  const completed = progress?.completedLessons ?? {};
  const totalStars = progress?.totalStars ?? 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="w-full max-w-4xl max-h-[85vh] bg-[#0d1527] border border-white/10 rounded-3xl flex flex-col shadow-2xl overflow-hidden text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#070b14]/60">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#ccff00] bg-[#ccff00]/10 px-2.5 py-0.5 rounded-full border border-[#ccff00]/20">
                Course Map
              </span>
              <h2 className="text-xl font-black text-white tracking-tight">150 Lessons Curriculum</h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Total Stars Earned: <span className="text-amber-400 font-bold">★ {totalStars}</span> / 450
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Lesson Grid */}
        <div className="p-6 overflow-y-auto space-y-7 custom-scrollbar">
          {Array.from({ length: 10 }, (_, i) => i + 1).map((stageNum) => {
            const stageLessons = allLessons.filter(
              (l: any) => (l.stage ?? l.stageId) === stageNum
            );
            if (stageLessons.length === 0) return null;

            return (
              <div key={stageNum} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black tracking-wider uppercase text-[#ccff00]">
                    Stage {stageNum} — Lessons {stageLessons[0]?.id} to {stageLessons[stageLessons.length - 1]?.id}
                  </h3>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 gap-2.5">
                  {stageLessons.map((l: any) => {
                    const isUnlocked = l.id <= unlockedId;
                    const isCurrent = l.id === currentLessonId;
                    const result = completed[l.id];
                    const stars = typeof result === "number" ? result : result?.stars ?? 0;
                    const isExam = (l.lessonNumber === 15) || (l.id % 15 === 0);

                    return (
                      <button
                        key={l.id}
                        disabled={!isUnlocked}
                        onClick={() => {
                          onSelectLesson(l.id);
                          onClose();
                        }}
                        className={`flex flex-col items-center justify-center p-2.5 rounded-2xl text-xs font-mono transition-all border ${
                          isCurrent
                            ? "bg-[#ccff00] text-black border-[#ccff00] font-black shadow-[0_0_15px_rgba(204,255,0,0.3)] scale-105"
                            : isUnlocked
                            ? "bg-white/[0.04] border-white/10 hover:border-[#ccff00]/50 hover:bg-white/[0.08] text-slate-200"
                            : "bg-black/40 border-white/5 text-slate-600 cursor-not-allowed opacity-40"
                        }`}
                      >
                        <span className="font-extrabold">{isExam ? "EXAM" : `#${l.id}`}</span>
                        {isUnlocked ? (
                          <span className={`text-[10px] mt-1 ${isCurrent ? "text-black" : "text-amber-400"}`}>
                            {stars > 0 ? "★".repeat(stars) : "–"}
                          </span>
                        ) : (
                          <span className="text-[10px] mt-1 text-slate-600">🔒</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
