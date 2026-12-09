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
  const unlockedLessonId = progress?.unlockedLessonId || 1;
  const totalPossibleStars = curriculum.length * 4;

  const totalEarnedStars = Object.values(completedMap).reduce((acc: number, val: any) => {
    const rawStars = typeof val === "number" ? val : val?.stars || 0;
    const safeStars = Math.max(0, Math.min(4, Number(rawStars) || 0));
    return acc + safeStars;
  }, 0);

  const stages = [
    { stage: 1, title: "Stage 1 — Keyboard & Finger Placement (Lessons 1 to 15)", start: 1, end: 15 },
    { stage: 2, title: "Stage 2 — Home Row Mastery (Lessons 16 to 30)", start: 16, end: 30 },
    { stage: 3, title: "Stage 3 — Top Row Mastery (Lessons 31 to 45)", start: 31, end: 45 },
    { stage: 4, title: "Stage 4 — Bottom Row Mastery (Lessons 46 to 60)", start: 46, end: 60 },
    { stage: 5, title: "Stage 5 — Complete Alphabet & Basic Punctuation (Lessons 61 to 75)", start: 61, end: 75 },
    { stage: 6, title: "Stage 6 — Numbers & Special Characters (Lessons 76 to 90)", start: 76, end: 90 },
    { stage: 7, title: "Stage 7 — Words, Sentences & Paragraphs (Lessons 91 to 105)", start: 91, end: 105 },
    { stage: 8, title: "Stage 8 — Intermediate Typing (Lessons 106 to 120)", start: 106, end: 120 },
    { stage: 9, title: "Stage 9 — Advanced & Professional Typing (Lessons 121 to 135)", start: 121, end: 135 },
    { stage: 10, title: "Stage 10 — Expert-Level Typing Mastery (Lessons 136 to 150)", start: 136, end: 150 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-5xl max-h-[88vh] bg-white border border-purple-100 rounded-[32px] p-6 sm:p-8 shadow-[0_30px_90px_rgba(109,40,217,0.2)] flex flex-col">
        
        {/* Header with Custom Course & Trophy PNGs */}
        <div className="flex items-center justify-between pb-6 border-b border-purple-100">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-[#6d28d9] bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
                <img
                  src="/course.png"
                  alt=""
                  className="w-3.5 h-3.5 object-contain"
                  style={{
                    filter: "invert(19%) sepia(88%) saturate(4680%) hue-rotate(259deg) brightness(86%) contrast(98%)",
                  }}
                />
                <span>COURSE MAP</span>
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">150 Lessons Curriculum</h2>
            </div>
            <div className="text-xs text-slate-500 font-semibold flex items-center gap-1.5">
              <img src="/trophy.png" alt="" className="w-4 h-4 object-contain" />
              <span>Total Stars:</span>
              <span className="text-amber-500 font-black">★ {totalEarnedStars}</span>
              <span className="text-slate-400">/ {totalPossibleStars}</span>
              <span className="text-slate-300">•</span>
              <span className="text-emerald-600 font-bold">Unlocked up to Lesson {unlockedLessonId}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center text-sm font-bold transition-colors cursor-pointer border border-slate-200/60"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Stage Grid */}
        <div className="overflow-y-auto pr-2 mt-6 space-y-7 scrollbar-thin scrollbar-thumb-purple-200">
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
                  const isLocked = les.id > unlockedLessonId;
                  const rawStars = typeof lessonResult === "number" ? lessonResult : lessonResult?.stars || 0;
                  const stars = Math.max(0, Math.min(4, Number(rawStars) || 0));

                  return (
                    <button
                      key={les.id}
                      type="button"
                      disabled={isLocked}
                      onClick={() => !isLocked && onSelectLesson(les.id)}
                      className={`h-14 rounded-2xl flex flex-col items-center justify-center text-xs font-bold transition-all border ${
                        isCurrent
                          ? "bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white border-[#6d28d9] shadow-[0_6px_18px_rgba(109,40,217,0.35)] scale-105 cursor-pointer"
                          : isLocked
                          ? "bg-slate-100/70 text-slate-400 border-slate-200/50 cursor-not-allowed opacity-70"
                          : isCompleted
                          ? "bg-purple-50/70 text-slate-800 border-purple-200/80 hover:bg-purple-100/70 cursor-pointer"
                          : "bg-white text-slate-700 border-purple-200 hover:border-purple-300 hover:bg-purple-50/30 cursor-pointer shadow-sm"
                      }`}
                    >
                      <span className="font-extrabold flex items-center gap-1">
                        <span>L-{les.id}</span>
                        {isLocked && (
                          <img
                            src="/lock.png"
                            alt=""
                            className="w-3 h-3 object-contain opacity-45"
                          />
                        )}
                      </span>
                      <div className="text-[10px] mt-0.5 leading-none">
                        {isLocked ? (
                          <span className="text-slate-400 text-[9px] font-medium">Locked</span>
                        ) : isCompleted ? (
                          <span className={isCurrent ? "text-white" : "text-amber-500"}>
                            {"★".repeat(stars)}
                          </span>
                        ) : (
                          <span className="text-emerald-500 font-bold text-[9px]">Open</span>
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
