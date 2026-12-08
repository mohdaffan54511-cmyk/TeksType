import React, { useState, useMemo } from "react";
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

// Inline zero-dependency header SVGs
const LightningIcon = () => (
  <svg className="w-4 h-4 text-purple-600" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const TrophyIcon = () => (
  <svg className="w-4 h-4 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.45 1-1 1H7" />
    <path d="M14 14.66V17c0 .55.45 1 1 1h2" />
    <path d="M12 2v20" />
    <path d="M12 2a8 8 0 0 0-8 8v1a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-1a8 8 0 0 0-8-8Z" />
  </svg>
);

const FadedBarChart = () => (
  <svg className="w-16 h-12 fill-purple-100/70" viewBox="0 0 60 40">
    <rect x="5" y="22" width="9" height="18" rx="2" />
    <rect x="18" y="14" width="9" height="26" rx="2" />
    <rect x="31" y="6" width="9" height="34" rx="2" />
    <rect x="44" y="0" width="9" height="40" rx="2" />
  </svg>
);

const MapIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
    <line x1="9" x2="9" y1="3" y2="18" />
    <line x1="15" x2="15" y1="6" y2="21" />
  </svg>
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

  const [currentLessonId, setCurrentLessonId] = useState<number>(() => {
    const saved = loadUserProgress();
    return saved.unlockedLessonId ? Math.min(150, Math.max(1, saved.unlockedLessonId)) : 1;
  });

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

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SOUND_STORAGE_KEY, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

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

  const totalStars = useMemo(() => {
    if (!progress) return 0;
    if (typeof (progress as any).totalStars === "number") return (progress as any).totalStars;
    if (progress.completedLessons) {
      if (Array.isArray(progress.completedLessons)) {
        return progress.completedLessons.length * 4;
      }
      return Object.values(progress.completedLessons).reduce((acc: number, val: any) => {
        const stars = typeof val === "number" ? val : val?.stars || 0;
        return acc + stars;
      }, 0);
    }
    return 0;
  }, [progress]);

  const handleLessonComplete = (result: LessonResult) => {
    saveLessonResult(result);
    setProgress(loadUserProgress());
    setActiveResult(result);
  };

  const handleNextLesson = () => {
    setActiveResult(null);
    if (currentLessonId < curriculum.length) {
      setCurrentLessonId((prev) => prev + 1);
    }
  };

  const handleRetry = () => {
    setActiveResult(null);
    setRestartCounter((c) => c + 1);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pt-4 pb-10">
      {/* Mobile Notice */}
      <div className="md:hidden bg-white rounded-3xl p-7 border border-purple-100 shadow-[0_12px_36px_rgba(109,40,217,0.06)] text-center my-6">
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-purple-50 border border-purple-200/70 flex items-center justify-center text-2xl">
          ⌨️
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest text-[#6d28d9] bg-purple-50 px-3 py-1 rounded-full border border-purple-200/60">
          Desktop Required
        </span>
        <h2 className="text-xl font-black text-slate-900 mt-3 mb-2">Physical Keyboard Recommended</h2>
        <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
          The 150 Lessons Course works best on a <span className="font-bold text-slate-700">Laptop/Desktop</span> with a physical keyboard for accurate touch typing finger placement.
        </p>
        <button
          type="button"
          onClick={() => setIsMapOpen(true)}
          className="mt-5 w-full bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white text-xs font-black py-3.5 px-5 rounded-2xl shadow-[0_8px_20px_rgba(109,40,217,0.25)] cursor-pointer"
        >
          Browse 150 Lessons Map →
        </button>
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:block">
        {/* Bento Grid Header */}
        <div className="grid grid-cols-12 gap-4 mb-5">
          {/* Card 1: Lesson Information & Sound Toggle */}
          <div className="col-span-6 bg-white rounded-3xl p-6 md:p-7 border border-purple-100 shadow-[0_4px_24px_rgba(109,40,217,0.04)] flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-[#6d28d9] bg-purple-50 px-3.5 py-1 rounded-full border border-purple-200/70 shadow-sm">
                  STAGE {stageNumber} / 10
                </span>
                <span className="text-xs font-bold text-slate-400">Lesson L-{currentLesson.id}</span>
              </div>

              <button
                type="button"
                onClick={toggleSound}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider border transition-all cursor-pointer ${
                  soundEnabled
                    ? "bg-[#6d28d9] text-white border-[#6d28d9] shadow-sm shadow-purple-500/20"
                    : "bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200"
                }`}
              >
                {soundEnabled ? (
                  <>
                    <SoundOnIcon />
                    <span>SOUND ON</span>
                  </>
                ) : (
                  <>
                    <SoundMutedIcon />
                    <span>MUTED</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-3">
              <div className="border-l-[4px] border-[#6d28d9] pl-3.5 py-0.5">
                <h1 className="text-2xl md:text-[26px] font-black text-slate-900 tracking-tight leading-snug">
                  {currentLesson.title}
                </h1>
              </div>
              {currentLesson.instructions && (
                <p className="text-xs md:text-sm text-slate-400 font-medium mt-1.5 pl-4 line-clamp-1">
                  {currentLesson.instructions}
                </p>
              )}
            </div>
          </div>

          {/* Card 2: Target Speed (with Lightning icon & Faded Chart Watermark) */}
          <div className="col-span-3 bg-white rounded-3xl p-6 md:p-7 border border-purple-100 shadow-[0_4px_24px_rgba(109,40,217,0.04)] flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center gap-1.5 text-slate-400">
              <LightningIcon />
              <span className="text-[11px] font-black uppercase tracking-widest">TARGET SPEED</span>
            </div>
            
            <div className="relative my-1">
              <div className="flex items-baseline gap-1.5">
                <span className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight font-mono">
                  {targetWpmValue}
                </span>
                <span className="text-xs font-black text-[#6d28d9] uppercase tracking-wider">WPM</span>
              </div>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
                <FadedBarChart />
              </div>
            </div>

            <div className="text-xs font-bold text-slate-400">
              Min Accuracy: <span className="text-slate-800 font-black">{minAccuracyValue}%</span>
            </div>
          </div>

          {/* Card 3: Curriculum (Clean - No watermark icon above) */}
          <div className="col-span-3 bg-white rounded-3xl p-6 md:p-7 border border-purple-100 shadow-[0_4px_24px_rgba(109,40,217,0.04)] flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-slate-400">
                <TrophyIcon />
                <span className="text-[11px] font-black uppercase tracking-widest">CURRICULUM</span>
              </div>
              <span className="text-xs font-black text-amber-500 flex items-center gap-1 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200/70 shadow-sm">
                ★ {totalStars}
              </span>
            </div>

            <div className="my-1">
              <span className="text-xs font-bold text-slate-400 block">Course Progress</span>
              <span className="text-sm font-black text-slate-800">150 Skill Lessons</span>
            </div>

            <button
              type="button"
              onClick={() => setIsMapOpen(true)}
              className="w-full bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] hover:from-[#5b21b6] hover:to-[#6d28d9] text-white text-xs md:text-sm font-black py-3 px-4 rounded-2xl shadow-[0_6px_20px_rgba(109,40,217,0.22)] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99]"
            >
              <MapIcon />
              <span>150 Lessons Map</span>
              <span>→</span>
            </button>
          </div>
        </div>

        {/* 5-Step Interactive Lesson Player */}
        <div className="mb-4">
          <InteractiveLessonPlayer
            key={`${currentLesson.id}-${restartCounter}`}
            lesson={currentLesson}
            soundEnabled={soundEnabled}
            onComplete={handleLessonComplete}
            onRestart={handleRetry}
            onSelectLessonRequest={() => setIsMapOpen(true)}
          />
        </div>

        {/* Lesson Select Modal */}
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
      <div className="mt-8 border-t border-purple-100/70 pt-6">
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
