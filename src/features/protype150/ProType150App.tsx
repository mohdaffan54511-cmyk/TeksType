import React, { useState, useMemo } from "react";
import { LessonResult } from "./types/lessonTypes";
import { generate150Curriculum } from "./engine/curriculumEngine";
import { loadUserProgress, saveLessonResult, UserProgress } from "./services/storageService";
import { TypingSurface } from "./components/TypingSurface";
import { VirtualKeyboard } from "./components/VirtualKeyboard";
import { LessonSelectModal } from "./components/LessonSelectModal";
import { ResultModal } from "./components/ResultModal";

export const ProType150App: React.FC = () => {
  const curriculum = useMemo(() => generate150Curriculum(), []);
  const [progress, setProgress] = useState<UserProgress>(() => loadUserProgress());
  const [currentLessonId, setCurrentLessonId] = useState<number>(1);
  const [isMapOpen, setIsMapOpen] = useState<boolean>(false);
  const [activeResult, setActiveResult] = useState<LessonResult | null>(null);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [restartCounter, setRestartCounter] = useState<number>(0);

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
      {/* Compact Bento Grid Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-3.5">
        {/* Stage Card */}
        <div className="md:col-span-6 bg-white rounded-2xl p-4 border border-purple-100 shadow-[0_6px_24px_rgba(109,40,217,0.04)] flex flex-col justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#6d28d9] bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200/60">
              STAGE {stageNumber} / 10
            </span>
            <span className="text-xs font-bold text-slate-400">Lesson #{currentLesson.id}</span>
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
        <div className="md:col-span-3 bg-white rounded-2xl p-4 border border-purple-100 shadow-[0_6px_24px_rgba(109,40,217,0.04)] flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Target Speed</span>
          <div className="my-1 flex items-baseline gap-1.5">
            <span className="text-3xl font-black text-slate-900 tracking-tight">{targetWpmValue}</span>
            <span className="text-xs font-black text-[#6d28d9]">WPM</span>
          </div>
          <span className="text-xs font-bold text-slate-500">Min Accuracy: {minAccuracyValue}%</span>
        </div>

        {/* Curriculum Map Card */}
        <div className="md:col-span-3 bg-white rounded-2xl p-4 border border-purple-100 shadow-[0_6px_24px_rgba(109,40,217,0.04)] flex flex-col justify-between">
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
          onComplete={handleLessonComplete}
          onRestart={handleRetry}
          onActiveKeyChange={setActiveKey}
        />
      </div>

      {/* Keyboard Card */}
      <div className="bg-white/75 backdrop-blur-md rounded-2xl p-3 md:p-4 border border-purple-100/80 shadow-[0_6px_24px_rgba(109,40,217,0.04)]">
        <VirtualKeyboard activeKey={activeKey} />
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
