import React, { useState, useEffect } from "react";
import { LESSONS, Lesson } from "./curriculum";
import { TypingSurface } from "./components/TypingSurface";
import { VirtualKeyboard } from "./components/VirtualKeyboard";
import { LessonsModal } from "./components/LessonsModal";
import { ResultModal } from "./components/ResultModal";

export const ProType150App: React.FC = () => {
  const [currentLessonIndex, setCurrentLessonIndex] = useState<number>(0);
  const [completedLessons, setCompletedLessons] = useState<Record<number, number>>({});
  const [isMapOpen, setIsMapOpen] = useState<boolean>(false);
  const [result, setResult] = useState<any | null>(null);

  const lesson: Lesson = LESSONS[currentLessonIndex] || LESSONS[0];

  useEffect(() => {
    const saved = localStorage.getItem("protype150_progress");
    if (saved) {
      try {
        setCompletedLessons(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const totalStars = Object.values(completedLessons).reduce((a, b) => a + b, 0);

  const handleLessonComplete = (stats: any) => {
    setResult(stats);
    if (stats.passed) {
      const updated = { ...completedLessons, [lesson.id]: Math.max(completedLessons[lesson.id] || 0, stats.stars) };
      setCompletedLessons(updated);
      localStorage.setItem("protype150_progress", JSON.stringify(updated));
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 mt-6">
      {/* Hero Header & Bento Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
        {/* Main Stage Info Card */}
        <div className="md:col-span-2 bg-[#0d1527] border border-white/10 rounded-3xl p-5 flex flex-col justify-between shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#ccff00]/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#ccff00] bg-[#ccff00]/10 border border-[#ccff00]/20 px-2.5 py-1 rounded-full">
              STAGE {lesson.stage} / 10
            </span>
            <span className="text-xs text-slate-400 font-medium">Lesson #{lesson.id}</span>
          </div>

          <div className="mt-3">
            <h1 className="text-2xl font-black text-white tracking-tight">{lesson.title}</h1>
            <p className="text-xs text-slate-400 mt-1 line-clamp-1">{lesson.description}</p>
          </div>
        </div>

        {/* Bento Stat: Target */}
        <div className="bg-[#0d1527] border border-white/10 rounded-3xl p-5 flex flex-col justify-between shadow-xl">
          <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Target Speed</span>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-3xl font-black text-white">{lesson.targetWPM}</span>
            <span className="text-xs font-bold text-[#ccff00]">WPM</span>
          </div>
          <span className="text-[11px] text-slate-500 font-medium">Min Accuracy: {lesson.minAccuracy}%</span>
        </div>

        {/* Bento Stat: Mastery / Map */}
        <div className="bg-[#0d1527] border border-white/10 rounded-3xl p-5 flex flex-col justify-between shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Curriculum</span>
            <div className="flex items-center gap-1 text-amber-400 font-bold text-xs bg-amber-400/10 px-2 py-0.5 rounded-full">
              ★ {totalStars}
            </div>
          </div>
          
          <button
            onClick={() => setIsMapOpen(true)}
            className="mt-3 w-full bg-white hover:bg-[#ccff00] text-black font-extrabold text-xs py-2.5 px-4 rounded-xl transition duration-200 flex items-center justify-center gap-2 shadow-lg"
          >
            <span>150 Lessons Map</span>
            <span className="text-sm">→</span>
          </button>
        </div>
      </div>

      {/* Typing Surface */}
      <div className="bg-[#0d1527] border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden backdrop-blur-sm">
        <TypingSurface
          key={lesson.id}
          lesson={lesson}
          onComplete={handleLessonComplete}
        />
      </div>

      {/* Virtual Keyboard Section */}
      <div className="mt-6 bg-[#0d1527]/80 border border-white/5 rounded-3xl p-5 shadow-2xl backdrop-blur-sm">
        <VirtualKeyboard />
      </div>

      {/* Modals */}
      {isMapOpen && (
        <LessonsModal
          currentLessonId={lesson.id}
          completedLessons={completedLessons}
          onSelectLesson={(idx) => {
            setCurrentLessonIndex(idx);
            setIsMapOpen(false);
          }}
          onClose={() => setIsMapOpen(false)}
        />
      )}

      {result && (
        <ResultModal
          result={result}
          lesson={lesson}
          onNext={() => {
            setResult(null);
            setCurrentLessonIndex((prev) => Math.min(prev + 1, LESSONS.length - 1));
          }}
          onRetry={() => setResult(null)}
          onClose={() => setResult(null)}
        />
      )}
    </div>
  );
};

export default ProType150App;
