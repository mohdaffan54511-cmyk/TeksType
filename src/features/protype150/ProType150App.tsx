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
      {/* Dentelle Studio Cobalt Blue Canvas */}
      <div className="bg-gradient-to-b from-[#1868e8] via-[#165fd8] to-[#114eb8] rounded-[36px] md:rounded-[44px] p-4 sm:p-8 md:p-10 shadow-[0_25px_80px_rgba(20,95,225,0.35)] border border-white/20 text-white">
        
        {/* Top Header Bento Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6">
          {/* Stage Info Card */}
          <div className="md:col-span-6 bg-white rounded-3xl p-6 md:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.1)] flex flex-col justify-between text-slate-900 border border-white">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-black uppercase tracking-widest text-[#1868e8] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-100">
                STAGE {currentLesson.stage} / 10
              </span>
              <span className="text-xs font-bold text-slate-400">Lesson #{currentLesson.id}</span>
            </div>
            <div className="mt-4">
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                {currentLesson.title}
              </h1>
              <p className="text-xs md:text-sm font-medium text-slate-500 mt-1 line-clamp-1">
                {currentLesson.description}
              </p>
            </div>
          </div>

          {/* Target Speed Card */}
          <div className="md:col-span-3 bg-white rounded-3xl p-6 md:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.1)] flex flex-col justify-between text-slate-900 border border-white">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Target Speed</span>
            <div className="my-2 flex items-baseline gap-2">
              <span className="text-4xl font-black text-slate-900 tracking-tight">{targetWpmValue}</span>
              <span className="text-sm font-black text-[#1868e8]">WPM</span>
            </div>
            <span className="text-xs font-bold text-slate-500">Min Accuracy: {minAccuracyValue}%</span>
          </div>

          {/* Curriculum Map Card */}
          <div className="md:col-span-3 bg-white rounded-3xl p-6 md:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.1)] flex flex-col justify-between text-slate-900 border border-white">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Curriculum</span>
              <div className="flex items-center gap-1 text-amber-600 font-black text-xs bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                ★ {totalStars}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsMapOpen(true)}
              className="mt-4 w-full bg-[#1868e8] hover:bg-[#1354c2] text-white text-xs font-black py-4 px-4 rounded-full shadow-[0_8px_25px_rgba(24,104,232,0.35)] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.02]"
            >
              <span>150 Lessons Map</span>
              <span className="text-sm">→</span>
            </button>
          </div>
        </div>

        {/* Typing Surface Card */}
        <div className="bg-white rounded-3xl md:rounded-[36px] p-6 md:p-14 shadow-[0_15px_45px_rgba(0,0,0,0.12)] border border-white mb-6">
          <TypingSurface
            key={currentLesson.id}
            lesson={currentLesson}
            onComplete={handleLessonComplete}
            onActiveKeyChange={setActiveKey}
          />
        </div>

        {/* Keyboard Frame */}
        <div className="bg-white/15 backdrop-blur-xl rounded-3xl md:rounded-[36px] p-4 md:p-6 border border-white/30 shadow-[0_10px_35px_rgba(0,0,0,0.1)]">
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
