import React, { useState, useMemo, useRef, useEffect } from "react";
import { LessonResult } from "./types/lessonTypes";
import { generate150Curriculum } from "./engine/curriculumEngine";
import { loadUserProgress, saveLessonResult, UserProgress } from "./services/storageService";
import { TypingSurface } from "./components/TypingSurface";
import { VirtualKeyboard } from "./components/VirtualKeyboard";
import { LessonSelectModal } from "./components/LessonSelectModal";
import { ResultModal } from "./components/ResultModal";

const SOUND_STORAGE_KEY = "typeperfectly_150_sound";

export const ProType150App: React.FC = () => {
  const curriculum = useMemo(() => generate150Curriculum(), []);
  const [progress, setProgress] = useState<UserProgress>(() => loadUserProgress());
  const [currentLessonId, setCurrentLessonId] = useState<number>(1);
  const [isMapOpen, setIsMapOpen] = useState<boolean>(false);
  const [activeResult, setActiveResult] = useState<LessonResult | null>(null);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [wrongKey, setWrongKey] = useState<string | null>(null);
  const [restartCounter, setRestartCounter] = useState<number>(0);

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(SOUND_STORAGE_KEY);
      return saved === null ? true : saved === "true";
    } catch {
      return true;
    }
  });

  const wrongKeyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (wrongKeyTimeoutRef.current) {
        window.clearTimeout(wrongKeyTimeoutRef.current);
      }
    };
  }, []);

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

  const handleWrongKey = (key: string) => {
    setWrongKey(key);
    if (wrongKeyTimeoutRef.current) {
      window.clearTimeout(wrongKeyTimeoutRef.current);
    }
    wrongKeyTimeoutRef.current = window.setTimeout(() => {
      setWrongKey(null);
    }, 150);
  };

  const currentLesson = useMemo(() => {
    return curriculum.find((l) => l.id === currentLessonId) || curriculum[0];
  }, [curriculum, currentLessonId]);

  const stageNumber =
    (currentLesson as any)?.stage ??
    (currentLesson as any)?.stageId ??
    Math.ceil(currentLesson.id / 15);

  const targetWpmValue =
    (currentLesson as any)?.targetWPM ?? (currentLesson as any)?.targetWpm ?? 25;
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
    <div className="w-full max-w-5xl mx-auto px-4 pt-4 pb-2">
      {/* Mobile Screen Notice (< 768px) */}
      <div className="md:hidden bg-white rounded-3xl p-7 border border-purple-100 shadow-[0_12px_36px_rgba(109,40,217,0.08)] text-center my-6">
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-purple-50 border border-purple-200/70 flex items-center justify-center text-2xl">
          ⌨️
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest text-[#6d28d9] bg-purple-50 px-3 py-1 rounded-full border border-purple-200/60">
          Desktop Recommended
        </span>
        <h2 className="text-xl font-black text-slate-900 mt-3 tracking-tight">
          Physical Keyboard Required
        </h2>
        <p className="text-sm text-slate-500 mt-2 leading-relaxed">
          150 Lessons Course works best on a <span className="font-bold text-slate-700">Laptop/Desktop</span> with a physical keyboard for accurate finger placement and WPM tracking.
        </p>
        <button
          type="button"
          onClick={() => setIsMapOpen(true)}
          className="mt-5 w-full bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white text-xs font-black py-3.5 px-5 rounded-2xl shadow-[0_8px_20px_rgba(109,40,217,0.25)] cursor-pointer"
        >
          Browse 150 Lessons Map →
        </button>
      </div>

      {/* Desktop Experience (>= 768px) */}
      <div className="hidden md:block">
        {/* Compact Bento Grid Header */}
        <div className="grid grid-cols-12 gap-3 mb-3.5">
          {/* Stage Card */}
          <div className="col-span-6 bg-white rounded-2xl p-4 border border-purple-100 shadow-[0_6px_24px_rgba(109,40,217,0.04)] flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#6d28d9] bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200/60">
                  STAGE {stageNumber} / 10
                </span>
                <span className="text-xs font-bold text-slate-400">Lesson #{currentLesson.id}</span>
              </div>

              {/* Mechanical Sound Toggle */}
              <button
                type="button"
                onClick={toggleSound}
                title={soundEnabled ? "Mute keyboard sound" : "Enable Blue Switch sound"}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border transition-all cursor-pointer ${
                  soundEnabled
                    ? "bg-[#6d28d9] text-white border-[#6d28d9] shadow-sm shadow-purple-500/20"
                    : "bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200"
                }`}
              >
                <span>{soundEnabled ? "🔊" : "🔇"}</span>
                <span>{soundEnabled ? "Sound On" : "Muted"}</span>
              </button>
            </div>

            <div className="mt-2">
              <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-snug">
                {currentLesson.title}
              </h1>
              {currentLesson.description && (
                <p className="text-xs font-medium text-slate-500 mt-0.5 line-clamp-1">
                  {currentLesson.description}
                </p>
              )}
            </div>
          </div>

          {/* Target Speed Card */}
          <div className="col-span-3 bg-white rounded-2xl p-4 border border-purple-100 shadow-[0_6px_24px_rgba(109,40,217,0.04)] flex flex-col justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Target Speed</span>
            <div className="my-1 flex items-baseline gap-1.5">
              <span className="text-3xl font-black text-slate-900 tracking-tight">{targetWpmValue}</span>
              <span className="text-xs font-black text-[#6d28d9]">WPM</span>
            </div>
            <span className="text-xs font-bold text-slate-500">Min Accuracy: {minAccuracyValue}%</span>
          </div>

          {/* Curriculum Map Card */}
          <div className="col-span-3 bg-white rounded-2xl p-4 border border-purple-100 shadow-[0_6px_24px_rgba(109,40,217,0.04)] flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Curriculum</span>
              <div className="flex items-center gap-1 text-amber-600 font-extrabold text-xs bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                ★ {totalStars}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsMapOpen(true)}
              className="mt-2.5 w-full bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] hover:from-[#5b21b6] hover:to-[#6d28d9] text-white text-xs font-black py-2.5 px-4 rounded-xl shadow-[0_6px_16px_rgba(109,40,217,0.22)] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01]"
            >
              <span>150 Lessons Map</span>
              <span className="text-sm font-black">→</span>
            </button>
          </div>
        </div>

        {/* Typing Surface Card */}
        <div className="bg-white rounded-2xl border border-purple-100 shadow-[0_10px_32px_rgba(109,40,217,0.05)] mb-3.5 overflow-hidden">
          <TypingSurface
            key={`${currentLesson.id}-${restartCounter}`}
            lesson={currentLesson}
            soundEnabled={soundEnabled}
            onComplete={handleLessonComplete}
            onRestart={handleRetry}
            onActiveKeyChange={setActiveKey}
            onWrongKey={handleWrongKey}
          />
        </div>

        {/* Keyboard Card */}
        <div className="bg-white/75 backdrop-blur-md rounded-2xl p-3 md:p-4 border border-purple-100/80 shadow-[0_6px_24px_rgba(109,40,217,0.04)]">
          <VirtualKeyboard activeKey={activeKey} wrongKey={wrongKey} />
        </div>
      </div>

      {/* Modals */}
      {isMapOpen && (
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
      )}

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
  );
};

export default ProType150App;
