import React, { useState, useMemo } from "react";
import { Lesson, LessonResult } from "./types/lessonTypes";
import { generate150Curriculum } from "./engine/curriculumEngine";
import { loadUserProgress, saveLessonResult, UserProgress } from "./services/storageService";
import { TypingsSurface } from "./components/TypingsSurface";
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
    <div className="max-w-5xl mx-auto px-4 mt-6">
      {/* Bento Grid Header */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
        {/* Stage Card */}
        <div className="md:col-span-2 bg-[#0d1527] border border-white/10 rounded-3xl p-5 flex flex-col justify-between shadow-xl relative overflow-hidden">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#ccff00] bg-[#ccff00]/10 border border-[#ccff00]/20 px-2.5 py-1 rounded-full">
              STAGE {currentLesson.stage} / 10
            </span>
            <span className="text-xs text-slate-400 font-medium">Lesson #{currentLesson.id}</span>
          </div>
          <div className="mt-3">
            <h1 className="text-2xl font-black text-white tracking-tight">{currentLesson.title}</h1>
            <p className="text-xs text-slate-400 mt-1 line-clamp-1">{currentLesson.description}</p>
          </div>
        </div>

        {/* Target Speed Card */}
        <div className="bg-[#0d1527] border border-white/10 rounded-3xl p-5 flex flex-col justify-between shadow-xl">
          <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Target Speed</span>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-3xl font-black text-white">{currentLesson.targetWPM}</span>
            <span className="text-xs font-bold text-[#ccff00]">WPM</span>
          </div>
          <span className="text-[11px] text-slate-500 font-medium">Min Accuracy: {currentLesson.minAccuracy}%</span>
        </div>

        {/* Curriculum Map Card */}
        <div className="bg-[#0d1527] border border-white/10 rounded-3xl p-5 flex flex-col justify-between shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Curriculum</span>
            <div className="flex items-center gap-1 text-amber-400 font-bold text-xs bg-amber-400/10 px-2 py-0.5 rounded-full">
              ★ {totalStars}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsMapOpen(true)}
            className="mt-3 w-full bg-white hover:bg-[#ccff00] text-black font-extrabold text-xs py-2.5 px-4 rounded-xl transition duration-200 flex items-center justify-center gap-2 shadow-lg cursor-pointer"
          >
            <span>150 Lessons Map</span>
            <span className="text-sm">→</span>
          </button>
        </div>
      </div>

      {/* Typing Surface */}
      <div className="bg-[#0d1527] border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden backdrop-blur-sm">
        <TypingsSurface
          key={currentLesson.id}
          lesson={currentLesson}
          onComplete={handleLessonComplete}
          onActiveKeyChange={setActiveKey}
        />
      </div>

      {/* Virtual Keyboard */}
      <div className="mt-6 bg-[#0d1527]/80 border border-white/5 rounded-3xl p-5 shadow-2xl backdrop-blur-sm">
        <VirtualKeyboard activeKey={activeKey} />
      </div>

      {/* Lessons Map Modal */}
      {isMapOpen && (
        <LessonSelectModal
          isOpen={isMapOpen}
          lessons={curriculum}
          progress={progress}
          currentLessonId={currentLesson.id}
          onSelectLesson={(lessonId: number) => {
            setCurrentLessonId(lessonId);
            setIsMapOpen(false);
          }}
          onClose={() => setIsMapOpen(false)}
        />
      )}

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
  );
};

export default ProType150App; 
// trigger build
