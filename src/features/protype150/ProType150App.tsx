import React, { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { Lesson, LessonResult } from "./types/lessonTypes";
import { generate150Curriculum } from "./engine/curriculumEngine";
import { loadUserProgress, saveLessonResult, UserProgress } from "./services/storageService";
import { STAGE_1_LESSONS } from "./data/stage1Lessons";
import { STAGE_2_LESSONS } from "./data/stage2Lessons";
import { STAGE_3_LESSONS } from "./data/stage3Lessons";
import { STAGE_4_LESSONS } from "./data/stage4Lessons";
import { STAGE_5_LESSONS } from "./data/stage5Lessons";
import { STAGE_6_LESSONS } from "./data/stage6Lessons";
import { STAGE_7_LESSONS } from "./data/stage7Lessons";
import { STAGE_8_LESSONS } from "./data/stage8Lessons";
import { STAGE_9_LESSONS } from "./data/stage9Lessons";
import { STAGE_10_LESSONS } from "./data/stage10Lessons";
import { InteractiveLessonPlayer } from "./components/InteractiveLessonPlayer";
import { LessonSelectModal } from "./components/LessonSelectModal";
import { ResultModal } from "./components/ResultModal";
import CommunitySection from "../../components/CommunitySection";

const SOUND_STORAGE_KEY = "typeperfectly_150_sound";

// Inline zero-dependency icons & custom PNGs
const CourseMapIcon = () => (
  <img
    src="/course.png"
    alt=""
    className="w-4 h-4 object-contain brightness-0 invert select-none pointer-events-none"
  />
);

const SoundOnIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </svg>
);

const SoundMutedIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <line x1="1" x2="23" y1="1" y2="23" />
    <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6" />
    <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23" />
  </svg>
);

function cleanLessonHeading(title: string | undefined): string {
  if (!title) return "";
  return title.replace(/^lesson\s+l[-\s]*\d+\s*[:\-—.]?\s*/i, "").trim() || title;
}

export const ProType150App: React.FC = () => {
  const curriculum = useMemo(() => {
    const baseCurriculum = generate150Curriculum();
    const authoredMap = new Map<number, Lesson>();
    STAGE_1_LESSONS.forEach((l) => authoredMap.set(l.id, l));
    STAGE_2_LESSONS.forEach((l) => authoredMap.set(l.id, l));
    STAGE_3_LESSONS.forEach((l) => authoredMap.set(l.id, l));
    STAGE_4_LESSONS.forEach((l) => authoredMap.set(l.id, l));
    STAGE_5_LESSONS.forEach((l) => authoredMap.set(l.id, l));
    STAGE_6_LESSONS.forEach((l) => authoredMap.set(l.id, l));
    STAGE_7_LESSONS.forEach((l) => authoredMap.set(l.id, l));
    STAGE_8_LESSONS.forEach((l) => authoredMap.set(l.id, l));
    STAGE_9_LESSONS.forEach((l) => authoredMap.set(l.id, l));
    STAGE_10_LESSONS.forEach((l) => authoredMap.set(l.id, l));

    return baseCurriculum.map((base) => {
      const authored = authoredMap.get(base.id);
      return authored ? { ...base, ...authored } : base;
    });
  }, []);

  const [progress, setProgress] = useState<UserProgress>(() => loadUserProgress());
  const [currentLessonId, setCurrentLessonId] = useState<number>(1);
  const [isMapOpen, setIsMapOpen] = useState<boolean>(false);
  const [activeResult, setActiveResult] = useState<LessonResult | null>(null);
  const [restartCounter, setRestartCounter] = useState<number>(0);

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(SOUND_STORAGE_KEY);
      return saved === null ? true : saved === "true";
    } catch {
      return true;
    }
  });

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SOUND_STORAGE_KEY, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const currentLesson = useMemo(() => {
    return curriculum.find((l) => l.id === currentLessonId) || curriculum[0];
  }, [curriculum, currentLessonId]);

  const stageNumber =
    (currentLesson as any)?.stage ??
    (currentLesson as any)?.stageId ??
    Math.ceil(currentLesson.id / 15);

  const targetWpmValue =
    (currentLesson as any)?.targetWPM ?? (currentLesson as any)?.targetWpm ?? 15;
  const minAccuracyValue = (currentLesson as any)?.minAccuracy ?? 95;
  const displayTitle = useMemo(
    () => cleanLessonHeading(currentLesson.title),
    [currentLesson.title]
  );

  const totalLessons = curriculum.length;

  const completedCount = useMemo(() => {
    const completed = progress?.completedLessons as Record<string, unknown> | unknown[] | undefined;
    if (!completed) return 0;
    if (Array.isArray(completed)) return completed.length;
    return Object.keys(completed).filter((key) => Boolean(completed[key])).length;
  }, [progress]);

  const completionPercent = totalLessons
    ? Math.round((completedCount / totalLessons) * 100)
    : 0;

  const totalStars = useMemo(() => {
    if (!progress) return 0;
    if (typeof (progress as any).totalStars === "number") return (progress as any).totalStars;
    const completed = progress.completedLessons as Record<string, any> | unknown[] | undefined;
    if (!completed) return 0;
    if (Array.isArray(completed)) return completed.length * 4;
    return Object.values(completed).reduce((acc: number, val: any) => {
      const raw = typeof val === "number" ? val : val?.stars || 0;
      const safe = Math.max(0, Math.min(4, Number(raw) || 0));
      return acc + safe;
    }, 0);
  }, [progress]);

  const handleLessonComplete = useCallback((result: LessonResult) => {
    saveLessonResult(result);
    setProgress(loadUserProgress());
    setActiveResult(result);
  }, []);

  const handleNextLesson = useCallback(() => {
    setActiveResult(null);
    setCurrentLessonId((prev) => (prev < totalLessons ? prev + 1 : prev));
  }, [totalLessons]);

  const handleRetry = useCallback(() => {
    setActiveResult(null);
    setRestartCounter((c) => c + 1);
  }, []);

  // Keep latest handlers in refs so the modal listener never attaches stale closures
  const handleNextRef = useRef(handleNextLesson);
  handleNextRef.current = handleNextLesson;

  const handleRetryRef = useRef(handleRetry);
  handleRetryRef.current = handleRetry;

  const isResultOpen = Boolean(activeResult);

  // Global keyboard shortcuts when ResultModal is open:
  // Enter -> Next Lesson (respects Tab focus on Try Again / Close)
  // R     -> Try Again
  // Esc   -> Close modal
  useEffect(() => {
    if (!isResultOpen) return;

    const openedAt = Date.now();
    const prevActive = document.activeElement;
    if (prevActive instanceof HTMLElement && prevActive !== document.body) {
      prevActive.blur();
    }

    const handleResultKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;

      const target = event.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement
      ) {
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        setActiveResult(null);
        return;
      }

      if (event.key === "r" || event.key === "R") {
        event.preventDefault();
        event.stopPropagation();
        handleRetryRef.current();
        return;
      }

      if (event.key === "Enter" && !event.shiftKey) {
        // Short guard prevents accidental instant skip on the final keypress
        if (Date.now() - openedAt < 250) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }

        // If the user explicitly Tabbed onto Try Again / Close / Map, let that button fire
        const activeEl = document.activeElement;
        if (activeEl instanceof HTMLButtonElement) {
          const label = `${activeEl.textContent || ""} ${activeEl.getAttribute("aria-label") || ""}`;
          if (/try again|retry|close|dismiss|cancel|map/i.test(label)) {
            return;
          }
        }

        event.preventDefault();
        event.stopPropagation();
        handleNextRef.current();
      }
    };

    window.addEventListener("keydown", handleResultKeyDown, true);
    return () => {
      window.removeEventListener("keydown", handleResultKeyDown, true);
    };
  }, [isResultOpen]);

  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12">
      {/* Mobile Notice */}
      <div className="md:hidden bg-white rounded-3xl p-7 border border-[var(--tp-border,#e5dcfa)] shadow-[0_12px_36px_rgba(109,40,217,0.06)] text-center my-6">
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-purple-50 border border-purple-200/70 flex items-center justify-center text-2xl">
          ⌨️
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest text-[var(--tp-primary,#6d28d9)] bg-purple-50 px-3 py-1 rounded-full border border-purple-200/60">
          Desktop Recommended
        </span>
        <h2 className="text-xl font-black text-[var(--tp-ink,#17112c)] mt-3 mb-2">
          Physical Keyboard Recommended
        </h2>
        <p className="text-xs text-[var(--tp-ink-muted,#4b4464)] leading-relaxed max-w-md mx-auto">
          The 150 Lessons Course works best on a{" "}
          <span className="font-bold text-[var(--tp-ink,#17112c)]">Laptop or Desktop</span> with
          a physical keyboard for accurate touch typing finger placement.
        </p>
        <button
          type="button"
          onClick={() => setIsMapOpen(true)}
          className="mt-5 w-full bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white text-xs font-black py-3.5 px-5 rounded-2xl shadow-[0_8px_20px_rgba(109,40,217,0.25)] cursor-pointer flex items-center justify-center gap-2"
        >
          <CourseMapIcon />
          <span>Browse 150 Lessons Map →</span>
        </button>
      </div>

      {/* Desktop Layout — Slim Single-Row Lesson Header + Spacious Workspace */}
      <div className="hidden md:block">
        <header className="mb-4 rounded-3xl border border-[var(--tp-border,#e5dcfa)] bg-white px-6 py-4 shadow-[0_4px_24px_rgba(109,40,217,0.04)]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Left: Stage, Lesson ID & Clean Heading */}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-purple-200/80 bg-purple-50 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-[var(--tp-primary,#6d28d9)]">
                  Stage {stageNumber} / 10
                </span>
                <span className="text-xs font-bold tabular-nums text-[var(--tp-ink-subtle,#645c7d)]">
                  L-{currentLesson.id}
                </span>
                <span className="text-slate-300" aria-hidden="true">•</span>
                <span className="text-xs font-semibold tabular-nums text-[var(--tp-ink-muted,#4b4464)]">
                  Target: <strong className="text-[var(--tp-ink,#17112c)]">{targetWpmValue} WPM</strong> ·{" "}
                  <strong className="text-[var(--tp-ink,#17112c)]">{minAccuracyValue}% acc</strong>
                </span>
              </div>

              <div className="mt-1.5 flex items-baseline gap-3 border-l-[3px] border-[var(--tp-primary,#6d28d9)] pl-3">
                <h1 className="truncate text-xl font-black tracking-tight text-[var(--tp-ink,#17112c)] lg:text-2xl">
                  {displayTitle}
                </h1>
              </div>

              {currentLesson.instructions && (
                <p className="mt-1 truncate pl-3.5 text-xs font-medium text-[var(--tp-ink-muted,#4b4464)]">
                  {currentLesson.instructions}
                </p>
              )}
            </div>

            {/* Right: Real Progress, Secondary Sound Toggle & Single Primary CTA */}
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <div
                className="hidden sm:flex flex-col items-end gap-1 pr-2 border-r border-purple-100"
                title={`${completedCount} of ${totalLessons} lessons completed`}
              >
                <div className="flex items-center gap-2 text-[11px] font-bold tabular-nums text-[var(--tp-ink-muted,#4b4464)]">
                  <span>
                    {completedCount}/{totalLessons} done
                  </span>
                  <span className="inline-flex items-center gap-0.5 rounded-full border border-amber-200/80 bg-amber-50 px-1.5 py-[1px] text-[10px] font-black text-amber-600">
                    ★ {totalStars}
                  </span>
                </div>
                <div className="h-1.5 w-28 overflow-hidden rounded-full bg-purple-100">
                  <div
                    className="h-full rounded-full bg-[var(--tp-primary,#6d28d9)] transition-all duration-300"
                    style={{ width: `${completionPercent}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={toggleSound}
                aria-label={soundEnabled ? "Mute typing sound" : "Enable typing sound"}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  soundEnabled
                    ? "border-purple-200 bg-purple-50 text-[var(--tp-primary,#6d28d9)] hover:bg-purple-100"
                    : "border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100"
                }`}
              >
                {soundEnabled ? (
                  <>
                    <SoundOnIcon />
                    <span>Sound On</span>
                  </>
                ) : (
                  <>
                    <SoundMutedIcon />
                    <span>Muted</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsMapOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--tp-primary,#6d28d9)] px-4 py-2 text-xs font-extrabold text-white shadow-[0_6px_18px_rgba(109,40,217,0.22)] hover:bg-[var(--tp-primary-hover,#5b21b6)] transition-colors cursor-pointer sm:text-[13px]"
              >
                <CourseMapIcon />
                <span>Lessons Map</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </header>

        {/* 5-Step Interactive Lesson Player */}
        <div className="mb-6">
          <InteractiveLessonPlayer
            key={`${currentLesson.id}-${restartCounter}`}
            lesson={currentLesson}
            soundEnabled={soundEnabled}
            onComplete={handleLessonComplete}
            onRestart={handleRetry}
            onSelectLessonRequest={() => setIsMapOpen(true)}
          />
        </div>

        {/* Lesson Select Modal with Lock Logic */}
        <LessonSelectModal
          isOpen={isMapOpen}
          curriculum={curriculum}
          progress={progress}
          currentLessonId={currentLesson.id}
          onSelectLesson={(lessonId: number) => {
            setCurrentLessonId(lessonId);
            setIsMapOpen(false);
          }}
          onClose={() => setIsMapOpen(false)}
        />

        {/* Result Modal */}
        {activeResult && (
          <ResultModal
            result={activeResult}
            lesson={currentLesson}
            onNext={handleNextLesson}
            onRetry={handleRetry}
            onClose={() => setActiveResult(null)}
          />
        )}
      </div>

      {/* Community Section inside 150 Lessons Course View */}
      <div className="mt-10 border-t border-purple-100/70 pt-8">
        <CommunitySection
          onStartPractice={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      </div>
    </div>
  );
};

export default ProType150App;
