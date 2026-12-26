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
    <div className="fixed inset-0 z-50 flex overflow-hidden bg-[#f6f1ff] text-[#17112c]">
      {/* Subtle Lavender Grid Background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(124,77,255,0.045) 1px, transparent 1px), linear-gradient(rgba(124,77,255,0.045) 1px, transparent 1px), radial-gradient(circle at 18% 0%, rgba(183,150,255,0.22), transparent 36%)",
          backgroundSize: "72px 72px, 72px 72px, auto",
        }}
      />

      {/* Slim Left Icon Sidebar (Desktop) */}
      <aside className="relative z-10 hidden w-16 shrink-0 flex-col items-center justify-between border-r border-purple-200/80 bg-white/85 py-5 backdrop-blur-md md:flex">
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            title="Back to Practice"
            aria-label="Back to Practice"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-200/80 bg-purple-50 text-sm font-bold text-[#6d28d9] transition hover:bg-[#6d28d9] hover:text-white cursor-pointer"
          >
            ←
          </button>

          <div
            title="Course Map"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6d28d9] text-sm font-bold text-white shadow-sm"
          >
            <img
              src="/course.png"
              alt=""
              className="w-4 h-4 object-contain brightness-0 invert"
            />
          </div>
        </div>

        <div className="flex flex-col items-center gap-0.5 text-center">
          <span className="text-[11px] font-black text-amber-500">★ {totalEarnedStars}</span>
          <span className="text-[10px] font-semibold text-slate-400">/{totalPossibleStars}</span>
        </div>
      </aside>

      {/* Main Scrollable Course Canvas */}
      <div className="tp-map-scroll relative z-10 flex-1 overflow-y-auto px-4 py-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-purple-200/70 pb-5">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-white/90 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#6d28d9] shadow-2xs">
                  <img
                    src="/course.png"
                    alt=""
                    className="w-3.5 h-3.5 object-contain"
                    style={{
                      filter:
                        "invert(19%) sepia(88%) saturate(4680%) hue-rotate(259deg) brightness(86%) contrast(98%)",
                    }}
                  />
                  <span>COURSE MAP</span>
                </span>
                <h2 className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
                  150 Lessons Curriculum
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                <img src="/trophy.png" alt="" className="w-4 h-4 object-contain" />
                <span>Total Stars:</span>
                <span className="font-black text-amber-500">★ {totalEarnedStars}</span>
                <span className="text-slate-400">/ {totalPossibleStars}</span>
                <span className="text-slate-300">•</span>
                <span className="font-bold text-emerald-600">
                  Unlocked up to Lesson {unlockedLessonId}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Course Map"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-purple-200/80 bg-white text-sm font-bold text-slate-500 shadow-xs transition hover:border-[#6d28d9] hover:text-[#6d28d9] cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* Stages & Full Square Lesson Tiles */}
          <div className="space-y-10 pb-20">
            {stages.map((st) => (
              <section key={st.stage}>
                <h3 className="mb-4 text-xs font-black uppercase tracking-wider text-slate-500">
                  {st.title}
                </h3>

                <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
                  {curriculum.slice(st.start - 1, st.end).map((les) => {
                    const isCurrent = les.id === currentLessonId;
                    const lessonResult = completedMap[les.id];
                    const isCompleted = Boolean(lessonResult);
                    const isLocked = les.id > unlockedLessonId;
                    const rawStars =
                      typeof lessonResult === "number" ? lessonResult : lessonResult?.stars || 0;
                    const stars = Math.max(0, Math.min(4, Number(rawStars) || 0));
                    const padNum = String(les.id).padStart(2, "0");

                    return (
                      <button
                        key={les.id}
                        type="button"
                        disabled={isLocked}
                        onClick={() => !isLocked && onSelectLesson(les.id)}
                        className={`group relative flex aspect-square flex-col items-center justify-between rounded-2xl border p-3 text-center transition-all duration-150 ${
                          isCurrent
                            ? "border-[#6d28d9] bg-gradient-to-br from-[#6d28d9] to-[#7c3aed] text-white shadow-[0_12px_26px_rgba(109,40,217,0.3)] ring-2 ring-[#6d28d9]/25 cursor-pointer"
                            : isLocked
                              ? "border-slate-200/60 bg-white/55 text-slate-400 opacity-65 cursor-not-allowed"
                              : isCompleted
                                ? "border-purple-200/90 bg-purple-50/80 text-slate-800 hover:-translate-y-0.5 hover:border-[#6d28d9]/50 hover:bg-purple-100/70 cursor-pointer"
                                : "border-purple-200/80 bg-white/95 text-slate-700 shadow-2xs hover:-translate-y-0.5 hover:border-[#6d28d9]/60 cursor-pointer"
                        }`}
                      >
                        {/* Floating Tooltip on Current Lesson */}
                        {isCurrent && (
                          <span className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#17112c] px-2.5 py-1 text-[10px] font-bold text-white shadow-md after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-4 after:border-transparent after:border-t-[#17112c]">
                            {isCompleted ? "Continue" : "Get started"}
                          </span>
                        )}

                        {/* Top Row: Number + Lock/Play */}
                        <div className="flex w-full items-center justify-between text-[10px] font-bold">
                          <span className={isCurrent ? "text-purple-100" : "text-slate-400"}>
                            {padNum}
                          </span>
                          {isLocked ? (
                            <img
                              src="/lock.png"
                              alt=""
                              className="h-3 w-3 object-contain opacity-45"
                            />
                          ) : isCurrent ? (
                            <span className="text-[9px] text-purple-100">▶</span>
                          ) : null}
                        </div>

                        {/* Center Label */}
                        <div className="flex flex-1 flex-col items-center justify-center">
                          <span className="text-base font-extrabold tracking-tight">
                            L-{les.id}
                          </span>
                        </div>

                        {/* Bottom Status */}
                        <div className="text-[10px] font-bold leading-none">
                          {isLocked ? (
                            <span className="text-[9px] font-medium text-slate-400">Locked</span>
                          ) : isCompleted ? (
                            <span className={isCurrent ? "text-amber-200" : "text-amber-500"}>
                              {"★".repeat(stars)}
                            </span>
                          ) : (
                            <span
                              className={`text-[9px] font-bold ${
                                isCurrent ? "text-purple-100" : "text-emerald-600"
                              }`}
                            >
                              Open
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonSelectModal;
