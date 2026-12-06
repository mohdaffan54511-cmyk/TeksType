import React from "react";
import { Lesson } from "../types/lessonTypes";
import { UserProgress } from "../services/storageService";

interface LessonSelectModalProps {
  lessons: Lesson[];
  progress: UserProgress;
  currentLessonId: number;
  isOpen: boolean;
  onClose: () => void;
  onSelectLesson: (lessonId: number) => void;
}

export const LessonSelectModal: React.FC<LessonSelectModalProps> = ({
  lessons,
  progress,
  currentLessonId,
  isOpen,
  onClose,
  onSelectLesson
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-4xl max-h-[85vh] bg-slate-900 border border-slate-800 rounded-2xl flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-950/40">
          <div>
            <h2 className="text-xl font-bold text-white">150 Lessons Curriculum</h2>
            <p className="text-xs text-slate-400 mt-0.5">Total Stars: ⭐ {progress.totalStars} / 450</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Lesson Grid */}
        <div className="p-6 overflow-y-auto space-y-6">
          {Array.from({ length: 10 }, (_, i) => i + 1).map((stageNum) => {
            const stageLessons = lessons.filter((l) => l.stageId === stageNum);
            return (
              <div key={stageNum} className="space-y-3">
                <h3 className="text-sm font-semibold text-amber-400 tracking-wide uppercase">
                  Stage {stageNum} (Lessons {stageLessons[0]?.id} - {stageLessons[stageLessons.length - 1]?.id})
                </h3>
                <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 gap-2">
                  {stageLessons.map((l) => {
                    const isUnlocked = l.id <= progress.unlockedLessonId;
                    const isCurrent = l.id === currentLessonId;
                    const result = progress.completedLessons[l.id];
                    const stars = result ? result.stars : 0;

                    return (
                      <button
                        key={l.id}
                        disabled={!isUnlocked}
                        onClick={() => {
                          onSelectLesson(l.id);
                          onClose();
                        }}
                        className={`flex flex-col items-center justify-center p-2 rounded-xl text-xs font-mono transition-all border ${
                          isCurrent
                            ? "bg-amber-500/20 border-amber-400 text-amber-200"
                            : isUnlocked
                            ? "bg-slate-800/80 border-slate-700 hover:bg-slate-700 text-slate-200"
                            : "bg-slate-950/50 border-slate-900 text-slate-600 cursor-not-allowed opacity-60"
                        }`}
                      >
                        <span className="font-bold">{l.lessonNumber === 15 ? "EXAM" : `#${l.id}`}</span>
                        {isUnlocked ? (
                          <span className="text-[10px] text-amber-400 mt-1">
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
