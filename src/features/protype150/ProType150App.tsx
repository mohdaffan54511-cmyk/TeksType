import React, { useState, useMemo } from "react";
import { Lesson, LessonResult } from "./types/lessonTypes";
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

  const currentLesson = useMemo(() => {
    return curriculum.find((l) => l.id === currentLessonId) || curriculum[0];
  }, [curriculum, currentLessonId]);

  const targetWpmValue = (currentLesson as any)?.targetWPM ?? (currentLesson as any)?.targetWpm ?? 25;
  const minAccuracyValue = (currentLesson as any)?.minAccuracy ?? 95;

  const totalStars = useMemo(() => {
    if (!progress) return 0;
    if (typeof (progress as any).totalStars === "number") return (progress as any).totalStars;
    if (progress.completedLessons) {
      if (Array.isArray(progress.completedLessons)) {
        return progress.completedLessons.length * 3;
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
    const updated = loadUserProgress();
    setProgress(updated);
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
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-2 sm:px-4 py-4 md:py-6">
      {/* Master Lavender Container - Exact TypePerfectly Canvas */}
      <div className="bg-gradient-to-b from-[#eeedf9] via-[#e4e2f6] to-[#dedbf3] rounded-[32px] md:rounded-[40px] p-4 sm:p-8 md:p-10 shadow-[0_20px_70px_rgba(0,0,0,0.25)] border border-white/80">
        
        {/* Top Header Bento Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6">
          {/* Stage Info Card */}
          <div className="md:col-span-6 bg-white/90 backdrop-blur-md rounded-2xl md:rounded-3xl p-6 border border-white/90 shadow-[0_4px_20px_rgba(109,40,217,0.04)] flex flex-col justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#6d28d9] bg-purple-100/70 px-3 py-1 rounded-full border border-purple-200/50">
                STAGE {currentLesson.stage} / 10
              </span>
              <span className="text-xs font-bold text-slate-400">Lesson #{currentLesson.id}</span>
            </div>
            <div className="mt-4">
              <h1 className="text-2xl md:text-3xl font-black text-[#1e1b4b] tracking-tight">
                {currentLesson.title}
              </h1>
              <p className="text-xs md:text-sm font-medium text-slate-500 mt-1 line-clamp-1">
                {currentLesson.description}
              </p>
            </div>
          </div>

          {/* Target Speed Card */}
          <div className="md:col-span-3 bg-white/90 backdrop-blur-md rounded-2xl md:rounded-3xl p-6 border border-white/90 shadow-[0_4px_20px_rgba(109,40,217,0.04)] flex flex-col justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Target Speed</span>
            <div className="my-2 flex items-baseline gap-2">
              <span className="text-4xl font-black text-[#1e1b4b] tracking-tight">{targetWpmValue}</span>
              <span className="text-sm font-extrabold text-[#6d28d9]">WPM</span>
            </div>
            <span className="text-xs font-semibold text-slate-500">Min Accuracy: {minAccuracyValue}%</span>
          </div>

          {/* Curriculum Map Card */}
          <div className="md:col-span-3 bg-white/90 backdrop-blur-md rounded-2xl md:rounded-3xl p-6 border border-white/90 shadow-[0_4px_20px_rgba(109,40,217,0.04)] flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Curriculum</span>
              <div className="flex items-center gap-1 text-amber-600 font-extrabold text-xs bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                ★ {totalStars}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsMapOpen(true)}
              className="mt-4 w-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] hover:from-[#6d28d9] hover:to-[#5b21b6] text-white text-xs font-extrabold py-3.5 px-4 rounded-xl shadow-[0_8px_20px_rgba(109,40,217,0.25)] transition duration-200 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>150 Lessons Map</span>
              <span className="text-sm">→</span>
            </button>
          </div>
        </div>

        {/* Typing Surface Card */}
        <div className="bg-white/95 backdrop-blur-md rounded-2xl md:rounded-3xl p-6 md:p-12 border border-white/90 shadow-[0_8px_30px_rgba(109,40,217,0.05)] mb-6">
          <TypingSurface
            key={currentLesson.id}
            lesson={currentLesson}
            onComplete={handleLessonComplete}
            onActiveKeyChange={setActiveKey}
          />
        </div>

        {/* Keyboard Frame */}
        <div className="bg-white/60 backdrop-blur-md rounded-2xl md:rounded-3xl p-4 md:p-6 border border-white/80 shadow-[0_4px_20px_rgba(109,40,217,0.03)]">
          <VirtualKeyboard activeKey={activeKey} />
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
