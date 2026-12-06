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
    containerRef.current?.focus();
    if (onRestart) onRestart();
  };

  useEffect(() => {
    setUserInput("");
    setStartTime(null);
    setElapsedSeconds(0);
    setErrorsByChar({});
    if (onActiveKeyChange) {
      onActiveKeyChange(targetText[0] || null);
    }
    containerRef.current?.focus();
  }, [lesson.id]);

  useEffect(() => {
    let timer: any;
    if (startTime && !isFinished) {
      timer = setInterval(() => {
        setElapsedSeconds(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
    }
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
    <div className="relative flex flex-col">
      {/* Top Progress Bar */}
      <div className="w-full h-1.5 bg-purple-100">
        <div
          className="h-full bg-gradient-to-r from-[#6d28d9] to-[#8b5cf6] transition-all duration-150"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Focusable Typing Area */}
      <div
        ref={containerRef}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onClick={() => containerRef.current?.focus()}
        className="relative flex flex-col items-center justify-center min-h-[180px] px-6 py-7 md:px-10 md:py-8 cursor-text select-none outline-none"
      >
        {/* Text Display */}
        <div className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-wide leading-relaxed text-center max-w-4xl">
          {targetText.split("").map((char, index) => {
            let styleClass = "text-slate-400";

            if (index < userInput.length) {
              styleClass =
                userInput[index] === char
                  ? "text-[#6d28d9] font-bold"
                  : "text-rose-600 bg-rose-100/80 font-bold rounded-sm";
            } else if (index === userInput.length) {
              styleClass =
                "text-[#4c1d95] bg-purple-200/85 font-bold rounded-sm shadow-[inset_0_-2px_0_#6d28d9]";
            }

            return (
              <span key={index} className={`${styleClass} transition-colors duration-75`}>
                {char}
              </span>
            );
          })}
        </div>

        {/* Live Metrics & Restart Bar */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs font-black text-slate-400 uppercase tracking-widest">
          <div className="flex items-center gap-1.5">
            <span>WPM:</span>
            <span className="text-[#6d28d9] text-sm">{liveWpm}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>ACC:</span>
            <span className="text-[#6d28d9] text-sm">{liveAccuracy}%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>TIME:</span>
            <span className="text-[#6d28d9] text-sm">{elapsedSeconds}s</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>PROGRESS:</span>
            <span className="text-[#6d28d9] text-sm">{progressPct}%</span>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              resetSession();
            }}
            className="relative z-10 px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-[#6d28d9] border border-purple-200/70 transition-colors cursor-pointer normal-case tracking-normal font-bold text-xs"
          >
            ↻ Restart (Tab)
          </button>
        </div>
      </div>
    </div>
  );
};

export const TypingsSurface = TypingSurface;
export default TypingSurface;
