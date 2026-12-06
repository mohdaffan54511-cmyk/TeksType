import React from "react";
import { Lesson } from "../types/lessonTypes";
import { UserProgress } from "../services/storageService";

interface LessonSelectModalProps {
  isOpen: boolean;
  curriculum: Lesson[];
  progress: UserProgress;
  currentLessonId: number;
  onSelectLesson: (lessonId: number) => void;
  onClose: () => void;
}

export const LessonSelectModal: React.FC<LessonSelectModalProps> = ({
  isOpen,
  curriculum,
  progress,
  currentLessonId,
  onSelectLesson,
  onClose,
}) => {
  if (!isOpen) return null;

  const completedMap = (progress as any)?.completedLessons || {};
  const totalPossibleStars = curriculum.length * 4;

  const totalEarnedStars = Object.values(completedMap).reduce((acc: number, val: any) => {
    const stars = typeof val === "number" ? val : val?.stars || 0;
    return acc + stars;
  }, 0);

  const stages = [
    { stage: 1, title: "Stage 1 — Lessons 1 to 15", start: 1, end: 15 },
    { stage: 2, title: "Stage 2 — Lessons 16 to 30", start: 16, end: 30 },
    { stage: 3, title: "Stage 3 — Lessons 31 to 45", start: 31, end: 45 },
    { stage: 4, title: "Stage 4 — Lessons 46 to 60", start: 46, end: 60 },
    { stage: 5, title: "Stage 5 — Lessons 61 to 75", start: 61, end: 75 },
    { stage: 6, title: "Stage 6 — Lessons 76 to 90", start: 76, end: 90 },
    { stage: 7, title: "Stage 7 — Lessons 91 to 105", start: 91, end: 105 },
    { stage: 8, title: "Stage 8 — Lessons 106 to 120", start: 106, end: 120 },
    { stage: 9, title: "Stage 9 — Lessons 121 to 135", start: 121, end: 135 },
    { stage: 10, title: "Stage 10 — Lessons 136 to 150", start: 136, end: 150 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-4xl max-h-[85vh] bg-[#0c1222] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.8)] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-white/5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#ccff00] bg-[#ccff00]/10 px-2.5 py-0.5 rounded-full border border-[#ccff00]/20">
                COURSE MAP
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">150 Lessons Curriculum</h2>
            </div>
            <div className="text-xs text-slate-400 font-semibold flex items-center gap-1.5">
              <span>Total Stars:</span>
              <span className="text-amber-400 font-extrabold">★ {totalEarnedStars}</span>
              <span className="text-slate-600">/ {totalPossibleStars}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center text-lg transition-colors cursor-pointer border border-white/5"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Stage Grid */}
        <div className="overflow-y-auto pr-2 mt-6 space-y-8 scrollbar-thin scrollbar-thumb-white/10">
          {stages.map((st) => (
            <div key={st.stage}>
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3">
                {st.title}
              </h3>
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2.5">
                {curriculum.slice(st.start - 1, st.end).map((les) => {
                  const isCurrent = les.id === currentLessonId;
                  const lessonResult = completedMap[les.id];
                  const isCompleted = Boolean(lessonResult);
                  const stars = typeof lessonResult === "number" ? lessonResult : lessonResult?.stars || 0;

                  return (
                    <button
                      key={les.id}
                      onClick={() => onSelectLesson(les.id)}
                      className={`h-14 rounded-xl flex flex-col items-center justify-center text-xs font-bold transition-all cursor-pointer border ${
                        isCurrent
                          ? "bg-[#ccff00] text-black border-[#ccff00] shadow-[0_0_15px_rgba(204,255,0,0.4)]"
                          : isCompleted
                          ? "bg-white/10 text-white border-white/15 hover:bg-white/15"
                          : "bg-white/[0.02] text-slate-500 border-white/5 hover:border-white/10"
                      }`}
                    >
                      <span>#{les.id}</span>
                      <div className="text-[10px] mt-0.5 leading-none">
                        {isCompleted ? (
                          <span className={isCurrent ? "text-black" : "text-amber-400"}>
                            {"★".repeat(Math.min(4, stars))}
                          </span>
                        ) : (
                          <span className="text-slate-600 font-mono text-[9px]">-</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default LessonSelectModal;
