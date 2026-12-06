import React, { useState, useEffect, useRef } from "react";
import { Lesson, LessonResult } from "../types/lessonTypes";
import { calculateNetWpm, calculateGrossWpm, calculateAccuracy, calculateStars } from "../engine/scoringEngine";

interface TypingSurfaceProps {
  lesson: Lesson;
  onComplete: (result: LessonResult) => void;
  onRestart?: () => void;
  onActiveKeyChange?: (key: string | null) => void;
}

export const TypingSurface: React.FC<TypingSurfaceProps> = ({
  lesson,
  onComplete,
  onRestart,
  onActiveKeyChange,
}) => {
  const [userInput, setUserInput] = useState("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [errorsByChar, setErrorsByChar] = useState<Record<string, number>>({});
  const inputRef = useRef<HTMLInputElement>(null);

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
    inputRef.current?.focus();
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
    inputRef.current?.focus();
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      resetSession();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (isFinished) return;

    if (!startTime && value.length > 0) {
      setStartTime(Date.now());
    }

    const updatedErrors = { ...errorsByChar };
    const currentIndex = value.length - 1;
    if (value.length > userInput.length && currentIndex >= 0 && currentIndex < targetText.length) {
      const typedChar = value[currentIndex];
      const expectedChar = targetText[currentIndex];
      if (typedChar !== expectedChar) {
        updatedErrors[expectedChar] = (updatedErrors[expectedChar] || 0) + 1;
        setErrorsByChar(updatedErrors);
      }
    }

    setUserInput(value);

    if (onActiveKeyChange) {
      onActiveKeyChange(targetText[value.length] || null);
    }

    if (value.length >= targetText.length) {
      const endTime = Date.now();
      const timeTakenSec = Math.max(1, Math.round((endTime - (startTime || endTime)) / 1000));
      const totalErrors = Object.values(updatedErrors).reduce((a, b) => a + b, 0);
      const grossWpm = calculateGrossWpm(value.length, timeTakenSec);
      const netWpm = calculateNetWpm(value.length, totalErrors, timeTakenSec);
      const accuracy = calculateAccuracy(value.length, totalErrors);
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
      {/* Thin Top Progress Bar */}
      <div className="w-full h-1 bg-purple-100">
        <div
          className="h-full bg-gradient-to-r from-[#6d28d9] to-[#8b5cf6] transition-all duration-150"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Clickable Typing Area */}
      <div
        className="relative flex flex-col items-center justify-center min-h-[155px] px-5 py-6 md:px-10 md:py-7 cursor-text select-none"
        onClick={() => inputRef.current?.focus()}
      >
        <input
          ref={inputRef}
          type="text"
          value={userInput}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className="opacity-0 absolute inset-0 w-full h-full cursor-default"
          autoFocus
        />

        {/* Jitter-Free Text Display */}
        <div className="text-2xl sm:text-3xl font-semibold tracking-wide leading-relaxed text-center max-w-4xl">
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
        <div className="mt-6 flex flex-wrap items-center justify-center gap-5 sm:gap-7 text-[11px] font-black text-slate-400 uppercase tracking-widest">
          <div className="flex items-center gap-1.5">
            <span>WPM:</span>
            <span className="text-[#6d28d9] text-xs">{liveWpm}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>ACC:</span>
            <span className="text-[#6d28d9] text-xs">{liveAccuracy}%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>TIME:</span>
            <span className="text-[#6d28d9] text-xs">{elapsedSeconds}s</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>PROGRESS:</span>
            <span className="text-[#6d28d9] text-xs">{progressPct}%</span>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              resetSession();
            }}
            className="relative z-10 px-2.5 py-1 rounded-lg bg-purple-50 hover:bg-purple-100 text-[#6d28d9] border border-purple-200/70 transition-colors cursor-pointer normal-case tracking-normal font-bold"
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
