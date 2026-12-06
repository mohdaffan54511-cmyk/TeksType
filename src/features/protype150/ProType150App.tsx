import React, { useState, useEffect, useMemo } from "react";
import { Lesson, LessonResult } from "./types/lessonTypes";
import { generate150Curriculum } from "./engine/curriculumEngine";
import { loadUserProgress, saveLessonResult, UserProgress } from "./services/storageService";
import { TypingSurface } from "./components/TypingSurface";
import { ResultModal } from "./components/ResultModal";
import { LessonSelectModal } from "./components/LessonSelectModal";

export const ProType150App: React.FC = () => {
  const allLessons = useMemo(() => generate150Curriculum(), []);
  const [progress, setProgress] = useState<UserProgress>(loadUserProgress());
  const [currentLessonId, setCurrentLessonId] = useState<number>(1);
  const [customDrillText, setCustomDrillText] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<LessonResult | null>(null);
  const [isLessonSelectOpen, setIsLessonSelectOpen] = useState(false);

  useEffect(() => {
    setCurrentLessonId(progress.unlockedLessonId);
  }, []);

  const baseLesson = allLessons.find((l) => l.id === currentLessonId) || allLessons[0];

  const activeLesson: Lesson = useMemo(() => {
    if (!customDrillText) return baseLesson;
    return {
      ...baseLesson,
      title: `${baseLesson.title} (Weak Key Recovery)`,
      text: customDrillText,
      instructions: "Targeted drill to reinforce keys with frequent mis-strikes."
    };
  }, [baseLesson, customDrillText]);

  const handleLessonComplete = (result: LessonResult) => {
    setLastResult(result);
    const updated = saveLessonResult(result);
    setProgress(updated);
  };

  const handleNextLesson = () => {
    setLastResult(null);
    setCustomDrillText(null);
    if (currentLessonId < 150) {
      setCurrentLessonId((prev) => prev + 1);
    }
  };

  const handleRetry = () => {
    setLastResult(null);
  };

  const handleCustomDrill = (drillText: string) => {
    setLastResult(null);
    setCustomDrillText(drillText);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between select-none">
      {/* Top Bar */}
      <header className="border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-extrabold text-lg tracking-wider text-amber-400">PROTYPE 150</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
              Stage {activeLesson.stageId} / 10
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-xs font-mono text-slate-400">
              Total Stars: <span className="text-amber-400 font-bold">⭐ {progress.totalStars}</span>
            </div>
            <button
              onClick={() => setIsLessonSelectOpen(true)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg border border-slate-700 transition"
            >
              Lessons Map (1-150)
            </button>
          </div>
        </div>
      </header>

      {/* Main Typing Workspace */}
      <main className="flex-1 flex flex-col justify-center py-8">
        <div className="max-w-4xl mx-auto w-full px-4 mb-2 text-center">
          <h1 className="text-2xl font-bold text-white mb-1">{activeLesson.title}</h1>
          <p className="text-sm text-slate-400">{activeLesson.instructions}</p>
        </div>

        <TypingSurface
          key={`${activeLesson.id}-${customDrillText ? "drill" : "normal"}`}
          lesson={activeLesson}
          onComplete={handleLessonComplete}
          onRestart={() => setLastResult(null)}
        />
      </main>

      {/* Result Modal */}
      {lastResult && (
        <ResultModal
          result={lastResult}
          targetWpm={activeLesson.targetWpm}
          minAccuracy={activeLesson.minAccuracy}
          onNextLesson={handleNextLesson}
          onRetry={handleRetry}
          onCustomDrill={handleCustomDrill}
        />
      )}

      {/* Lesson Selector Drawer */}
      <LessonSelectModal
        lessons={allLessons}
        progress={progress}
        currentLessonId={currentLessonId}
        isOpen={isLessonSelectOpen}
        onClose={() => setIsLessonSelectOpen(false)}
        onSelectLesson={(id) => {
          setCustomDrillText(null);
          setCurrentLessonId(id);
          setLastResult(null);
        }}
      />

      {/* Footer */}
      <footer className="border-t border-slate-900 py-3 text-center text-xs text-slate-600">
        Engineered for zero latency & muscle memory calibration
      </footer>
    </div>
  );
};

export default ProType150App;
