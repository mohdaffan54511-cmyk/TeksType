import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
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

const STAGES = [
  { stage: 1, title: "Stage 1 — Keyboard & Finger Placement", start: 1, end: 15 },
  { stage: 2, title: "Stage 2 — Home Row Mastery", start: 16, end: 30 },
  { stage: 3, title: "Stage 3 — Top Row Mastery", start: 31, end: 45 },
  { stage: 4, title: "Stage 4 — Bottom Row Mastery", start: 46, end: 60 },
  { stage: 5, title: "Stage 5 — Complete Alphabet & Basic Punctuation", start: 61, end: 75 },
  { stage: 6, title: "Stage 6 — Numbers & Special Characters", start: 76, end: 90 },
  { stage: 7, title: "Stage 7 — Words, Sentences & Paragraphs", start: 91, end: 105 },
  { stage: 8, title: "Stage 8 — Intermediate Typing", start: 106, end: 120 },
  { stage: 9, title: "Stage 9 — Advanced & Professional Typing", start: 121, end: 135 },
  { stage: 10, title: "Stage 10 — Expert-Level Typing Mastery", start: 136, end: 150 },
];

const PURPLE_TINT_FILTER =
  "invert(19%) sepia(88%) saturate(4680%) hue-rotate(259deg) brightness(86%) contrast(98%)";

// Strips "Lesson L-1: ", "L-2 - ", "12. " without breaking titles like "150 Words"
const cleanLessonTitle = (title?: string) => {
  if (!title) return "";
  return (
    title
      .replace(/^(?:lesson\s+(?:l[-\s]*)?\d+|l[-\s]*\d+|\d+\s*[:\-—.])\s*[:\-—.]?\s*/i, "")
      .trim() || title
  );
};

// Maps each lesson to a matching icon from public/
const getLessonIconSrc = (les: Lesson, stage: number): string => {
  const t = (les.title || "").toLowerCase();

  if (/(exam|certification|final|championship|test|boss|grand)/.test(t)) {
    return "/trophy.png";
  }
  if (/(symmetry|synergy|first real|real words|milestone|complete|mastery|bonus|badge)/.test(t)) {
    return "/star.png";
  }
  if (/(anchor|precision|accuracy|control|focus|balance|pinky|ring|error|clean)/.test(t)) {
    return "/accuracy.png";
  }
  if (/(time|timed|endurance|stamina|marathon|tempo|rhythm|cadence|drill)/.test(t)) {
    return "/time.png";
  }
  if (/(flow|continuous|reach|reac|boost|sprint|rapid|velocity|launch|combo|burst)/.test(t)) {
    return "/rocket.png";
  }
  if (/(speed|wpm|fast|quick|high-|pace|power|turbo)/.test(t)) {
    return "/speed.png";
  }
  if (/(intro|concept|learn|study|guide|sentence|phrase|paragraph|placement|basic|finger)/.test(t)) {
    return "/study.png";
  }

  const pools = [
    ["/study.png", "/rocket.png", "/accuracy.png", "/star.png"],
    ["/course.png", "/time.png", "/speed.png", "/star.png"],
    ["/speed.png", "/rocket.png", "/time.png", "/trophy.png"],
  ];
  const pool = stage <= 3 ? pools[0] : stage <= 7 ? pools[1] : pools[2];
  return pool[(les.id - 1) % pool.length];
};

const FallbackStageSvg: React.FC<{ stage: number; active: boolean; locked: boolean }> = ({
  stage,
  active,
  locked,
}) => {
  const tone = active ? "text-white" : locked ? "text-slate-300" : "text-[#6d28d9]";

  if (stage <= 4) {
    return (
      <svg className={`h-5 w-5 ${tone}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="3" />
        <path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M7 14h10" />
      </svg>
    );
  }
  if (stage <= 7) {
    return (
      <svg className={`h-5 w-5 ${tone}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    );
  }
  return (
    <svg className={`h-5 w-5 ${tone}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
};

const LessonIcon: React.FC<{
  src: string;
  stage: number;
  active: boolean;
  locked: boolean;
}> = ({ src, stage, active, locked }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <FallbackStageSvg stage={stage} active={active} locked={locked} />;
  }

  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className={`h-5 w-5 object-contain select-none pointer-events-none ${
        active ? "brightness-0 invert" : locked ? "grayscale opacity-40" : ""
      }`}
      style={!active && !locked ? { filter: PURPLE_TINT_FILTER } : undefined}
    />
  );
};

export const LessonSelectModal: React.FC<LessonSelectModalProps> = ({
  isOpen,
  curriculum,
  progress,
  currentLessonId,
  onSelectLesson,
  onClose,
}) => {
  const activeCardRef = useRef<HTMLButtonElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Route mouse wheel & keyboard scrolling directly to the map container
    scrollRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || currentLessonId <= 8) return;
    const timer = window.setTimeout(() => {
      activeCardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [isOpen, currentLessonId]);

  if (!isOpen || typeof document === "undefined") return null;

  const completedMap = (progress as any)?.completedLessons || {};
  const unlockedLessonId = progress?.unlockedLessonId || 1;
  const totalLessons = curriculum.length;
  const totalPossibleStars = totalLessons * 4;

  const totalEarnedStars = Object.values(completedMap).reduce((acc: number, val: any) => {
    const rawStars = typeof val === "number" ? val : val?.stars || 0;
    const safeStars = Math.max(0, Math.min(4, Number(rawStars) || 0));
    return acc + safeStars;
  }, 0);

  const completedCount = curriculum.filter((les) => Boolean(completedMap[les.id])).length;
  const completionPercent = totalLessons
    ? Math.round((completedCount / totalLessons) * 100)
    : 0;

  const scrollToActive = () => {
    activeCardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  // Forward wheel events from the left sidebar so scrolling works anywhere on the overlay
  const handleOverlayWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el || el.contains(e.target as Node)) return;
    el.scrollTop += e.deltaY;
  };

  return createPortal(
    <div
      onWheel={handleOverlayWheel}
      className="fixed inset-0 z-[9999] flex h-[100dvh] w-full overflow-hidden bg-[#f6f1ff] text-[#17112c]"
      role="dialog"
      aria-modal="true"
      aria-label="150 Lessons Curriculum Course Map"
    >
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
      <aside className="relative z-20 hidden w-16 shrink-0 flex-col items-center justify-between border-r border-purple-200/80 bg-white/85 py-5 backdrop-blur-md md:flex">
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            title="Back to Practice (Esc)"
            aria-label="Back to Practice"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-200/80 bg-purple-50 text-sm font-bold text-[#6d28d9] transition hover:bg-[#6d28d9] hover:text-white cursor-pointer"
          >
            ←
          </button>

          <button
            type="button"
            onClick={scrollToActive}
            title={`Jump to Lesson ${currentLessonId}`}
            aria-label={`Jump to Lesson ${currentLessonId}`}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6d28d9] text-white shadow-[0_6px_16px_rgba(109,40,217,0.3)] transition hover:bg-[#5b21b6] cursor-pointer"
          >
            <img
              src="/course.png"
              alt=""
              className="h-4 w-4 object-contain brightness-0 invert"
            />
          </button>
        </div>

        <div
          className="flex flex-col items-center gap-2"
          title={`${completedCount} of ${totalLessons} lessons completed`}
        >
          <div className="relative h-20 w-2 overflow-hidden rounded-full bg-purple-100">
            <div
              className="absolute bottom-0 left-0 right-0 rounded-full bg-gradient-to-t from-[#6d28d9] to-[#a78bfa] transition-all duration-500"
              style={{ height: `${Math.max(completionPercent, 4)}%` }}
            />
          </div>
          <span className="text-[11px] font-black tabular-nums text-[#6d28d9]">
            {completionPercent}%
          </span>
        </div>
      </aside>

      {/* Main Single Scroll Container */}
      <div
        ref={scrollRef}
        tabIndex={-1}
        className="tp-map-scroll relative z-10 h-full min-h-0 flex-1 overflow-y-scroll overflow-x-hidden focus:outline-none"
      >
        {/* Compact Sticky Header */}
        <header className="sticky top-0 z-30 border-b border-purple-200/70 bg-[#f6f1ff]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8 lg:px-10">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-white/95 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest text-[#6d28d9] shadow-2xs">
                  <img
                    src="/course.png"
                    alt=""
                    className="h-3.5 w-3.5 object-contain"
                    style={{ filter: PURPLE_TINT_FILTER }}
                  />
                  <span>COURSE MAP</span>
                </span>
                <h2 className="text-lg font-black tracking-tight text-slate-900 sm:text-2xl">
                  150 Lessons Curriculum
                </h2>
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <img src="/trophy.png" alt="" className="h-3.5 w-3.5 object-contain" />
                  <span className="font-black text-amber-500">★ {totalEarnedStars}</span>
                  <span className="text-slate-400">/ {totalPossibleStars}</span>
                </span>
                <span className="text-slate-300">•</span>
                <span className="font-bold text-emerald-600">
                  Unlocked up to Lesson {unlockedLessonId}
                </span>
                <span className="hidden text-slate-300 sm:inline">•</span>
                <span className="hidden font-semibold text-slate-600 sm:inline">
                  {completedCount}/{totalLessons} completed
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="hidden flex-col items-end gap-1 lg:flex">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Overall Progress · {completionPercent}%
                </span>
                <div className="h-2 w-36 overflow-hidden rounded-full bg-purple-200/70">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#6d28d9] to-[#8b5cf6] transition-all duration-500"
                    style={{ width: `${completionPercent}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={scrollToActive}
                className="rounded-xl border border-purple-200 bg-white px-3 py-2 text-xs font-bold text-[#6d28d9] shadow-2xs transition hover:border-[#6d28d9] hover:bg-purple-50 cursor-pointer"
              >
                Go to L-{currentLessonId}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Course Map"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-purple-200/80 bg-white text-sm font-bold text-slate-500 shadow-2xs transition hover:border-[#6d28d9] hover:text-[#6d28d9] cursor-pointer"
              >
                ✕
              </button>
            </div>
          </div>
        </header>

        {/* Stages & Icon-Enhanced Lesson Tiles */}
        <div className="mx-auto max-w-6xl space-y-11 px-4 py-8 pb-20 sm:px-8 lg:px-10">
          {STAGES.map((st) => {
            const stageLessons = curriculum.slice(st.start - 1, st.end);
            const stageCompleted = stageLessons.filter((l) => Boolean(completedMap[l.id])).length;
            const stagePercent = stageLessons.length
              ? Math.round((stageCompleted / stageLessons.length) * 100)
              : 0;
            const hasActiveInStage =
              currentLessonId >= st.start && currentLessonId <= st.end;

            return (
              <section key={st.stage}>
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 border-b border-purple-200/60 pb-2.5 ${
                    hasActiveInStage ? "mb-10" : "mb-4"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-600 sm:text-[13px]">
                      {st.title}
                    </h3>
                    <span className="text-[11px] font-semibold text-slate-400">
                      Lessons {st.start}–{st.end}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-16 overflow-hidden rounded-full bg-purple-100">
                      <div
                        className="h-full rounded-full bg-[#6d28d9] transition-all duration-300"
                        style={{ width: `${stagePercent}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-bold tabular-nums text-slate-500">
                      {stageCompleted}/{stageLessons.length}
                    </span>
                  </div>
                </div>

                <div
                  className={`grid grid-cols-2 gap-x-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 ${
                    hasActiveInStage ? "gap-y-10" : "gap-y-3.5"
                  }`}
                >
                  {stageLessons.map((les) => {
                    const isCurrent = les.id === currentLessonId;
                    const lessonResult = completedMap[les.id];
                    const isCompleted = Boolean(lessonResult);
                    const isLocked = les.id > unlockedLessonId;
                    const rawStars =
                      typeof lessonResult === "number"
                        ? lessonResult
                        : lessonResult?.stars || 0;
                    const stars = Math.max(0, Math.min(4, Number(rawStars) || 0));
                    const padNum = String(les.id).padStart(2, "0");

                    const shortKeys = Array.isArray(les.allowedKeys)
                      ? les.allowedKeys
                          .filter((k) => k === " " || (typeof k === "string" && k.trim().length === 1))
                          .slice(0, 4)
                      : [];
                    const showKeycaps =
                      Array.isArray(les.allowedKeys) &&
                      les.allowedKeys.length > 0 &&
                      les.allowedKeys.length <= 4 &&
                      shortKeys.length > 0;

                    const labelTitle = cleanLessonTitle(les.title) || `Lesson ${les.id}`;
                    const iconSrc = getLessonIconSrc(les, st.stage);

                    return (
                      <button
                        key={les.id}
                        ref={isCurrent ? activeCardRef : undefined}
                        type="button"
                        disabled={isLocked}
                        onClick={() => !isLocked && onSelectLesson(les.id)}
                        title={les.title || `Lesson ${les.id}`}
                        className={`group relative flex aspect-square flex-col items-center justify-between rounded-2xl border p-2.5 text-center transition-all duration-150 ${
                          isCurrent
                            ? "z-20 border-[#6d28d9] bg-gradient-to-br from-[#6d28d9] to-[#7c3aed] text-white shadow-[0_14px_30px_rgba(109,40,217,0.32)] ring-2 ring-[#6d28d9]/25 cursor-pointer"
                            : isLocked
                              ? "border-slate-200/70 bg-white/55 text-slate-400 opacity-65 cursor-not-allowed"
                              : isCompleted
                                ? "border-purple-200/90 bg-white text-slate-800 shadow-2xs hover:z-10 hover:-translate-y-0.5 hover:border-[#6d28d9]/60 hover:bg-purple-50/70 cursor-pointer"
                                : "border-purple-200/80 bg-white/95 text-slate-700 shadow-2xs hover:z-10 hover:-translate-y-0.5 hover:border-[#6d28d9]/60 cursor-pointer"
                        }`}
                      >
                        {/* Floating Tooltip */}
                        {isCurrent && (
                          <span className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#17112c] px-2.5 py-1 text-[10px] font-bold tracking-wide text-white shadow-md after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-4 after:border-transparent after:border-t-[#17112c]">
                            {isCompleted ? "Continue" : "Get started"}
                          </span>
                        )}

                        {/* Top Row (play icon removed from active card) */}
                        <div className="flex w-full items-center justify-between text-[11px] font-extrabold tabular-nums leading-none">
                          <span className={isCurrent ? "text-purple-100" : "text-slate-400"}>
                            {padNum}
                          </span>
                          {isLocked ? (
                            <img
                              src="/lock.png"
                              alt=""
                              className="h-3 w-3 object-contain opacity-45"
                            />
                          ) : !isCurrent && isCompleted && stars === 4 ? (
                            <span className="text-[10px] font-black text-emerald-500">✓</span>
                          ) : null}
                        </div>

                        {/* Center: Aligned Single-Row Keycaps OR Matched PNG Icon */}
                        <div className="flex w-full flex-1 flex-col items-center justify-center gap-1.5 overflow-hidden px-0.5">
                          {showKeycaps ? (
                            <div className="flex max-w-full flex-nowrap items-center justify-center gap-1">
                              {shortKeys.map((k, idx) => {
                                const isSpace = k === " ";
                                return (
                                  <span
                                    key={`${les.id}-k-${idx}`}
                                    className={`inline-flex h-[22px] shrink-0 items-center justify-center rounded-md border font-mono text-[10px] font-extrabold uppercase ${
                                      isSpace ? "w-5" : "min-w-[1.25rem] px-0.5"
                                    } ${
                                      isCurrent
                                        ? "border-white/30 bg-white/20 text-white"
                                        : isLocked
                                          ? "border-slate-200 bg-slate-100/80 text-slate-400"
                                          : "border-purple-200/90 bg-purple-50/90 text-[#5b21b6]"
                                    }`}
                                  >
                                    {isSpace ? "␣" : k}
                                  </span>
                                );
                              })}
                            </div>
                          ) : (
                            <div
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105 ${
                                isCurrent
                                  ? "bg-white/15"
                                  : isLocked
                                    ? "bg-slate-100"
                                    : "bg-purple-50/90"
                              }`}
                            >
                              <LessonIcon
                                key={iconSrc}
                                src={iconSrc}
                                stage={st.stage}
                                active={isCurrent}
                                locked={isLocked}
                              />
                            </div>
                          )}

                          <span
                            className={`line-clamp-2 w-full text-[10px] font-semibold leading-tight ${
                              isCurrent
                                ? "text-purple-50"
                                : isLocked
                                  ? "text-slate-400"
                                  : "text-slate-600"
                            }`}
                          >
                            {labelTitle}
                          </span>
                        </div>

                        {/* Bottom Status */}
                        <div className="text-[10px] font-bold leading-none">
                          {isLocked ? (
                            <span className="text-[9px] font-medium text-slate-400">Locked</span>
                          ) : isCompleted ? (
                            <span
                              className={`inline-flex items-center gap-0.5 ${
                                isCurrent ? "text-amber-200" : "text-amber-400"
                              }`}
                              aria-label={`${stars} out of 4 stars`}
                            >
                              {[1, 2, 3, 4].map((n) => (
                                <span
                                  key={n}
                                  className={
                                    n <= stars
                                      ? "opacity-100"
                                      : isCurrent
                                        ? "text-white/30"
                                        : "text-slate-300"
                                  }
                                >
                                  ★
                                </span>
                              ))}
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
            );
          })}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default LessonSelectModal;
