import React, { useState, useMemo } from "react";
import { Gauge, CheckCircle2, Volume2, VolumeX, Sparkles, Map as MapIcon, ArrowRight } from "lucide-react";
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

const SOUND_STORAGE_KEY = "typeperfectly_150_sound";

export const ProType150App: React.FC = () => {
  // Combine base generated curriculum with all 10 authored interactive stages (150 complete lessons)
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

  // Auto-resume from last unlocked lesson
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
    <div className="w-full max-w-5xl mx-auto px-4 pt-4 pb-4">
      {/* Mobile Notice */}
      <div className="md:hidden bg-white rounded-3xl p-7 border border-purple-100/90 shadow-[0_12px_36px_rgba(109,40,217,0.06)] text-center my-6">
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
        <div className="grid grid-cols-12 gap-3.5 mb-4">
          {/* Card 1: Lesson Information & Sound Toggle */}
          <div className="col-span-6 bg-white rounded-3xl p-5 border border-purple-100/90 shadow-[0_4px_24px_rgba(109,40,217,0.04)] hover:shadow-[0_8px_30px_rgba(109,40,217,0.07)] transition-all duration-300 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#6d28d9] bg-purple-50 px-3 py-1 rounded-full border border-purple-200/70 flex items-center gap-1.5 shadow-sm">
                  <Sparkles className="w-3 h-3 text-[#6d28d9]" /> STAGE {stageNumber} / 10
                </span>
                <span className="text-xs font-bold text-slate-400">Lesson L-{currentLesson.id}</span>
              </div>

              <button
                type="button"
                onClick={toggleSound}
                title={soundEnabled ? "Mute keyboard sound" : "Enable Blue Switch mechanical sound"}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider border transition-all cursor-pointer ${
                  soundEnabled
                    ? "bg-[#6d28d9] text-white border-[#6d28d9] shadow-sm shadow-purple-500/20 hover:bg-[#5b21b6]"
                    : "bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200"
                }`}
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Sound On</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span>Muted</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-3">
              <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-snug">
                {currentLesson.title}
              </h1>
              {currentLesson.instructions && (
                <p className="text-xs font-medium text-slate-500 mt-1 line-clamp-1">
                  {currentLesson.instructions}
                </p>
              )}
            </div>
          </div>

          {/* Card 2: Target Speed & Min Accuracy */}
          <div className="col-span-3 bg-white rounded-3xl p-5 border border-purple-100/90 shadow-[0_4px_24px_rgba(109,40,217,0.04)] hover:shadow-[0_8px_30px_rgba(109,40,217,0.07)] transition-all duration-300 flex flex-col justify-between">
            <div className="flex items-center gap-1.5 text-slate-400">
              <Gauge className="w-3.5 h-3.5 text-purple-600" />
              <span className="text-[10px] font-black uppercase tracking-widest">Target Speed</span>
            </div>
            <div className="flex items-baseline gap-1 my-1">
              <span className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight font-mono">
                {targetWpmValue}
              </span>
              <span className="text-xs font-black text-[#6d28d9] uppercase tracking-wide">WPM</span>
            </div>
            <div className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Min Accuracy: <span className="text-slate-800 font-extrabold">{minAccuracyValue}%</span></span>
            </div>
          </div>

          {/* Card 3: Curriculum Stars & Map Button */}
          <div className="col-span-3 bg-white rounded-3xl p-5 border border-purple-100/90 shadow-[0_4px_24px_rgba(109,40,217,0.04)] hover:shadow-[0_8px_30px_rgba(109,40,217,0.07)] transition-all duration-300 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                Curriculum
              </span>
              <span className="text-xs font-black text-amber-500 flex items-center gap-1 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200/70 shadow-sm">
                ★ {totalStars}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsMapOpen(true)}
              className="mt-3 w-full bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] hover:from-[#5b21b6] hover:to-[#6d28d9] text-white text-xs font-black py-3 px-4 rounded-2xl shadow-[0_6px_20px_rgba(109,40,217,0.22)] hover:shadow-[0_8px_25px_rgba(109,40,217,0.32)] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99]"
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>150 Lessons Map</span>
              <ArrowRight className="w-3.5 h-3.5" />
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
    </div>
  );
};

export default ProType150App;
