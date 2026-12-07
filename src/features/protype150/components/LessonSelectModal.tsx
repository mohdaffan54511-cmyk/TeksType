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
    { stage: 1, title: "Stage 1 — Home Row Mastery (L-1 to L-15)", start: 1, end: 15 },
    { stage: 2, title: "Stage 2 — Top Row Expansion (L-16 to L-30)", start: 16, end: 30 },
    { stage: 3, title: "Stage 3 — Bottom Row Foundation (L-31 to L-45)", start: 31, end: 45 },
    { stage: 4, title: "Stage 4 — Number Row & Symbols (L-46 to L-60)", start: 46, end: 60 },
    { stage: 5, title: "Stage 5 — Shift & Capitalization (L-61 to L-75)", start: 61, end: 75 },
    { stage: 6, title: "Stage 6 — Common N-Grams & Bigrams (L-76 to L-90)", start: 76, end: 90 },
    { stage: 7, title: "Stage 7 — Punctuation & Speed Flow (L-91 to L-105)", start: 91, end: 105 },
    { stage: 8, title: "Stage 8 — Extended Vocabulary (L-106 to L-120)", start: 106, end: 120 },
    { stage: 9, title: "Stage 9 — High-Velocity Endurance (L-121 to L-135)", start: 121, end: 135 },
    { stage: 10, title: "Stage 10 — Master Certification (L-136 to L-150)", start: 136, end: 150 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl max-h-[85vh] bg-white border border-purple-100 rounded-3xl p-6 sm:p-8 shadow-[0_25px_70px_rgba(109,40,217,0.16)] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-purple-100/80">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#6d28d9] bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                COURSE MAP
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                150 Lessons Curriculum
              </h2>
            </div>
            <div className="text-xs text-slate-500 font-semibold flex items-center gap-1.5">
              <span>Total Mastery:</span>
              <span className="text-amber-500 font-black">★ {totalEarnedStars}</span>
              <span className="text-slate-400">/ {totalPossibleStars} Stars</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center text-sm font-bold transition-all cursor-pointer border border-slate-200"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Stage Grid */}
        <div className="overflow-y-auto pr-1.5 mt-5 space-y-6 scrollbar-thin scrollbar-thumb-purple-200">
          {stages.map((st) => (
            <div key={st.stage}>
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                <span>{st.title}</span>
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
                      className={`h-14 rounded-2xl flex flex-col items-center justify-center text-xs transition-all cursor-pointer border ${
                        isCurrent
                          ? "bg-gradient-to-tr from-[#6d28d9] to-[#8b5cf6] text-white border-[#6d28d9] shadow-[0_8px_20px_rgba(109,40,217,0.35)] scale-105 z-10"
                          : isCompleted
                          ? "bg-purple-50/60 text-slate-800 border-purple-200/90 hover:bg-purple-100/70 hover:scale-[1.02]"
                          : "bg-slate-50/80 text-slate-400 border-slate-200/60 hover:border-purple-200 hover:bg-white hover:text-slate-700"
                      }`}
                    >
                      {/* Clean L-1, L-2 format (No # symbol) */}
                      <span className={`text-[13px] tracking-tight ${isCurrent ? "font-black" : "font-extrabold"}`}>
                        L-{les.id}
                      </span>
                      <div className="text-[10px] mt-0.5 leading-none">
                        {isCompleted ? (
                          <span className={isCurrent ? "text-amber-200" : "text-amber-500"}>
                            {"★".repeat(Math.min(4, stars))}
                          </span>
                        ) : (
                          <span className="text-slate-300 text-[10px]">•</span>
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
