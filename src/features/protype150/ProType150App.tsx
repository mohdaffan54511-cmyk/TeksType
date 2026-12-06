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
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Bento Grid Header - TypePerfect Classic White Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {/* Stage Card */}
        <div className="md:col-span-2 bg-white border border-purple-100/80 rounded-3xl p-6 flex flex-col justify-between shadow-xl shadow-purple-500/5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase tracking-wider font-extrabold text-purple-700 bg-purple-50 border border-purple-200 px-3 py-1 rounded-full">
              STAGE {currentLesson.stage} / 10
            </span>
            <span className="text-xs text-slate-400 font-semibold">Lesson #{currentLesson.id}</span>
          </div>
          <div className="mt-4">
            <h1 className="text-2xl font-black text-slate-800 tracking-tight">{currentLesson.title}</h1>
            <p className="text-xs text-slate-500 mt-1 line-clamp-1">{currentLesson.description}</p>
          </div>
        </div>

        {/* Target Speed Card */}
        <div className="bg-white border border-purple-100/80 rounded-3xl p-6 flex flex-col justify-between shadow-xl shadow-purple-500/5">
          <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400">Target Speed</span>
          <div className="flex items-baseline gap-1.5 my-2">
            <span className="text-3xl font-black text-slate-800">{currentLesson.targetWPM}</span>
            <span className="text-xs font-bold text-purple-600">WPM</span>
          </div>
          <span className="text-xs text-slate-500 font-medium">Min Accuracy: {currentLesson.minAccuracy}%</span>
        </div>

        {/* Curriculum Map Card */}
        <div className="bg-white border border-purple-100/80 rounded-3xl p-6 flex flex-col justify-between shadow-xl shadow-purple-500/5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400">Curriculum</span>
            <div className="flex items-center gap-1 text-amber-500 font-bold text-xs bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200/60">
              ★ {totalStars}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsMapOpen(true)}
            className="mt-4 w-full bg-[#6d28d9] hover:bg-[#5b21b6] text-white font-bold text-xs py-3 px-4 rounded-2xl transition duration-200 flex items-center justify-center gap-2 shadow-lg shadow-purple-600/20 cursor-pointer"
          >
            <span>150 Lessons Map</span>
            <span className="text-sm">→</span>
          </button>
        </div>
      </div>

      {/* Typing Surface Card */}
      <div className="bg-white border border-purple-100/80 rounded-3xl p-6 md:p-10 shadow-2xl shadow-purple-500/5">
        <TypingSurface
          key={currentLesson.id}
          lesson={currentLesson}
          onComplete={handleLessonComplete}
          onActiveKeyChange={setActiveKey}
        />
      </div>

      {/* Virtual Keyboard Card */}
      <div className="mt-6 bg-white/70 backdrop-blur-md border border-purple-100/80 rounded-3xl p-6 shadow-xl shadow-purple-500/5">
        <VirtualKeyboard activeKey={activeKey} />
      </div>

      {/* Lessons Map Modal */}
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
