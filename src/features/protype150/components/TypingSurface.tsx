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
  const [totalKeysPressed, setTotalKeysPressed] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const targetText = lesson.text || "";
  const isFinished = userInput.length >= targetText.length;

  useEffect(() => {
    setUserInput("");
    setStartTime(null);
    setElapsedSeconds(0);
    setErrorsByChar({});
    setTotalKeysPressed(0);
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (isFinished) return;

    if (!startTime && value.length > 0) {
      setStartTime(Date.now());
    }

    setTotalKeysPressed((prev) => prev + 1);

    const currentIndex = value.length - 1;
    if (currentIndex >= 0 && currentIndex < targetText.length) {
      const typedChar = value[currentIndex];
      const expectedChar = targetText[currentIndex];

      if (typedChar !== expectedChar) {
        setErrorsByChar((prev) => ({
          ...prev,
          [expectedChar]: (prev[expectedChar] || 0) + 1,
        }));
      }
    }

    setUserInput(value);

    if (onActiveKeyChange) {
      const nextChar = targetText[value.length] || null;
      onActiveKeyChange(nextChar);
    }

    if (value.length >= targetText.length) {
      const endTime = Date.now();
      const timeTakenSec = Math.max(1, Math.round((endTime - (startTime || endTime)) / 1000));
      const totalErrors = Object.values(errorsByChar).reduce((a, b) => a + b, 0);
      const grossWpm = calculateGrossWpm(value.length, timeTakenSec);
      const netWpm = calculateNetWpm(value.length, totalErrors, timeTakenSec);
      const accuracy = calculateAccuracy(value.length, totalErrors);
      const stars = calculateStars(netWpm, accuracy, lesson.targetWPM, lesson.minAccuracy);

      const result: LessonResult = {
        lessonId: lesson.id,
        wpm: netWpm,
        netWpm,
        grossWpm,
        accuracy,
        stars,
        timeTakenSeconds: timeTakenSec,
        completedAt: new Date().toISOString(),
        errorsByChar,
      };

      onComplete(result);
    }
  };

  return (
    <div
      className="relative flex flex-col items-center justify-center min-h-[200px] cursor-text select-none"
      onClick={() => inputRef.current?.focus()}
    >
      <input
        ref={inputRef}
        type="text"
        value={userInput}
        onChange={handleInputChange}
        className="opacity-0 absolute inset-0 w-full h-full cursor-default"
        autoFocus
      />

      <div className="text-2xl md:text-3xl font-medium tracking-wide leading-relaxed text-center max-w-3xl">
        {targetText.split("").map((char, index) => {
          let colorClass = "text-slate-400";
          let bgClass = "";

          if (index < userInput.length) {
            if (userInput[index] === char) {
              colorClass = "text-[#6d28d9] font-semibold";
            } else {
              colorClass = "text-red-500 bg-red-50 underline";
            }
          } else if (index === userInput.length) {
            bgClass = "border-l-2 border-[#6d28d9] animate-pulse";
            colorClass = "text-slate-800 font-semibold";
          }

          return (
            <span key={index} className={`${colorClass} ${bgClass} transition-colors duration-75`}>
              {char}
            </span>
          );
        })}
      </div>

      <div className="mt-8 flex items-center gap-6 text-xs text-slate-500 font-medium">
        <div>Time: <span className="text-purple-700 font-bold">{elapsedSeconds}s</span></div>
        <div>Progress: <span className="text-purple-700 font-bold">{Math.min(100, Math.round((userInput.length / targetText.length) * 100))}%</span></div>
      </div>
    </div>
  );
};

export const TypingsSurface = TypingSurface;
export default TypingSurface;
