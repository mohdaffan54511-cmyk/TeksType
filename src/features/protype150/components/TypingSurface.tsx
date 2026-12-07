import React, { useState, useEffect, useRef } from "react";
import { Lesson, LessonResult } from "../types/lessonTypes";
import { calculateNetWpm, calculateGrossWpm, calculateAccuracy, calculateStars } from "../engine/scoringEngine";
import { playKeyClick, playErrorSound } from "../services/soundService";

interface TypingSurfaceProps {
  lesson: Lesson;
  soundEnabled?: boolean;
  onComplete: (result: LessonResult) => void;
  onRestart?: () => void;
  onActiveKeyChange?: (key: string | null) => void;
  onWrongKey?: (key: string) => void;
}

export const TypingSurface: React.FC<TypingSurfaceProps> = ({
  lesson,
  soundEnabled = true,
  onComplete,
  onRestart,
  onActiveKeyChange,
  onWrongKey,
}) => {
  const [userInput, setUserInput] = useState("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [errorsByChar, setErrorsByChar] = useState<Record<string, number>>({});
  const containerRef = useRef<HTMLDivElement>(null);

  const targetText = lesson.text || "";
  const isFinished = targetText.length > 0 && userInput.length >= targetText.length;

  const targetWpm = (lesson as any)?.targetWPM ?? (lesson as any)?.targetWpm ?? 25;
  const minAccuracy = (lesson as any)?.minAccuracy ?? 95;

  const resetSession = () => {
    setUserInput("");
    setStartTime(null);
    setElapsedSeconds(0);
    setErrorsByChar({});
    if (onActiveKeyChange) {
      onActiveKeyChange(targetText[0] || null);
    }
    if (onRestart) onRestart();
    requestAnimationFrame(() => {
      containerRef.current?.focus();
    });
  };

  useEffect(() => {
    resetSession();
  }, [lesson.id, lesson.text]);

  useEffect(() => {
    containerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!startTime || isFinished) return;

    const timer = setInterval(() => {
      setElapsedSeconds(Math.max(1, Math.round((Date.now() - startTime) / 1000)));
    }, 1000);

    return () => clearInterval(timer);
  }, [startTime, isFinished]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      resetSession();
      return;
    }

    if (isFinished || e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === "Backspace") {
      e.preventDefault();
      if (soundEnabled) playKeyClick();
      const nextVal = userInput.slice(0, -1);
      setUserInput(nextVal);
      if (onActiveKeyChange) {
        onActiveKeyChange(targetText[nextVal.length] || null);
      }
      return;
    }

    if (e.key.length === 1) {
      if (e.key === " ") {
        e.preventDefault();
      }

      const now = Date.now();
      const effectiveStart = startTime ?? now;
      if (!startTime) {
        setStartTime(now);
      }

      const currentIndex = userInput.length;
      const updatedErrors = { ...errorsByChar };
      const isWrong = currentIndex < targetText.length && e.key !== targetText[currentIndex];

      if (isWrong) {
        const expectedChar = targetText[currentIndex];
        updatedErrors[expectedChar] = (updatedErrors[expectedChar] || 0) + 1;
        setErrorsByChar(updatedErrors);
        if (soundEnabled) playErrorSound();
        if (onWrongKey) onWrongKey(e.key);
      } else {
        if (soundEnabled) playKeyClick();
      }

      const nextVal = userInput + e.key;
      setUserInput(nextVal);

      if (onActiveKeyChange) {
        onActiveKeyChange(targetText[nextVal.length] || null);
      }

      if (nextVal.length >= targetText.length) {
        const endTime = Date.now();
        const timeTakenSec = Math.max(1, Math.round((endTime - effectiveStart) / 1000));
        const totalErrors = Object.values(updatedErrors).reduce((a, b) => a + b, 0);
        const grossWpm = calculateGrossWpm(nextVal.length, timeTakenSec);
        const netWpm = calculateNetWpm(nextVal.length, totalErrors, timeTakenSec);
        const accuracy = calculateAccuracy(nextVal.length, totalErrors);
        const stars = calculateStars(netWpm, accuracy, targetWpm, minAccuracy);

        onComplete({
          lessonId: lesson.id,
          wpm: netWpm,
          netWpm,
          grossWpm,
          accuracy,
          stars,
          timeTakenSeconds: timeTakenSec,
          completedAt: new Date().toISOString(),
          errorsByChar: updatedErrors,
        });
      }
    }
  };

  const totalErrors = Object.values(errorsByChar).reduce((a, b) => a + b, 0);
  const progressPct = targetText.length
    ? Math.min(100, Math.round((userInput.length / targetText.length) * 100))
    : 0;
  const liveWpm =
    startTime && elapsedSeconds > 0
      ? calculateNetWpm(userInput.length, totalErrors, elapsedSeconds)
      : 0;
  const liveAccuracy =
    userInput.length > 0 ? calculateAccuracy(userInput.length, totalErrors) : 100;

  return (
    <div className="relative flex flex-col bg-white rounded-3xl border border-purple-100/90 shadow-[0_10px_30px_rgba(109,40,217,0.04)] overflow-hidden">
      {/* Sleek Gradient Progress Track */}
      <div className="w-full h-1 bg-purple-50">
        <div
          className="h-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] transition-all duration-150"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Focusable Interactive Text Area */}
      <div
        ref={containerRef}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onClick={() => containerRef.current?.focus()}
        className="relative flex flex-col justify-between min-h-[220px] p-6 sm:p-8 md:p-10 cursor-text select-none outline-none"
      >
        {/* Human-Crafted Monospace Typography (Left-aligned & Glide Caret) */}
        <div 
          className="text-2xl sm:text-3xl md:text-[32px] tracking-wide leading-[2.1] text-left select-none"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          {targetText.split("").map((char, index) => {
            const isCurrent = index === userInput.length;
            const isTyped = index < userInput.length;
            const isCorrect = isTyped && userInput[index] === char;
            const isWrong = isTyped && userInput[index] !== char;

            let charColor = "text-slate-400";
            if (isCorrect) charColor = "text-[#1e1b4b] font-medium";
            if (isWrong) charColor = "text-rose-500 bg-rose-50 rounded px-0.5 font-bold";

            return (
              <span key={index} className={`relative inline-block ${charColor}`}>
                {/* Modern Vertical Caret */}
                {isCurrent && (
                  <span className="absolute -left-[1.5px] top-[12%] bottom-[12%] w-[2.5px] bg-[#7c3aed] rounded-full animate-pulse shadow-[0_0_8px_rgba(124,58,237,0.6)]" />
                )}
                {char === " " ? "\u00A0" : char}
              </span>
            );
          })}
        </div>

        {/* Minimal Telemetry Footer Bar */}
        <div 
          className="mt-8 pt-4 border-t border-purple-50/80 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-slate-400 tracking-wider"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          <div className="flex items-center gap-6 sm:gap-8">
            <div className="flex items-center gap-2">
              <span className="uppercase text-[11px] font-bold text-slate-400">WPM:</span>
              <span className="text-base font-bold text-[#6d28d9]">{liveWpm}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="uppercase text-[11px] font-bold text-slate-400">ACC:</span>
              <span className="text-base font-bold text-slate-700">{liveAccuracy}%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="uppercase text-[11px] font-bold text-slate-400">TIME:</span>
              <span className="text-base font-bold text-slate-700">{elapsedSeconds}s</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <span className="uppercase text-[11px] font-bold text-slate-400">PROGRESS:</span>
              <span className="text-base font-bold text-purple-700">{progressPct}%</span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              resetSession();
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-[#6d28d9] border border-purple-200/60 font-semibold text-xs transition-all cursor-pointer"
          >
            <span>↺ Restart</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white text-[10px] text-purple-600 border border-purple-200 shadow-2xs">
              Tab
            </kbd>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TypingSurface;
