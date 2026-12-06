import React, { useState, useEffect, useRef } from "react";
import { Lesson, LessonResult } from "../types/lessonTypes";
import { calculateNetWpm, calculateGrossWpm, calculateAccuracy, calculateStars } from "../engine/scoringEngine";
import { VirtualKeyboard } from "./VirtualKeyboard";

interface TypingSurfaceProps {
  lesson: Lesson;
  onComplete: (result: LessonResult) => void;
  onRestart: () => void;
}

export const TypingSurface: React.FC<TypingSurfaceProps> = ({ lesson, onComplete, onRestart }) => {
  const [userInput, setUserInput] = useState("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [errorsByChar, setErrorsByChar] = useState<Record<string, number>>({});
  const [totalKeysPressed, setTotalKeysPressed] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const targetText = lesson.text;
  const isFinished = userInput.length >= targetText.length;

  useEffect(() => {
    setUserInput("");
    setStartTime(null);
    setElapsedSeconds(0);
    setErrorsByChar({});
    setTotalKeysPressed(0);
    if (inputRef.current) inputRef.current.focus();
  }, [lesson.id]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (startTime && !isFinished) {
      timer = setInterval(() => {
        setElapsedSeconds(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [startTime, isFinished]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (isFinished) return;

    if (e.key === "Backspace" && !lesson.allowBackspace) {
      e.preventDefault();
      return;
    }

    if (!startTime && e.key.length === 1) {
      setStartTime(Date.now());
    }

    if (e.key.length === 1) {
      setTotalKeysPressed((prev) => prev + 1);
      const expectedChar = targetText[userInput.length];
      if (expectedChar && e.key !== expectedChar) {
        setErrorsByChar((prev) => ({
          ...prev,
          [expectedChar]: (prev[expectedChar] || 0) + 1
        }));
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isFinished) return;
    const value = e.target.value;
    setUserInput(value);

    if (value.length >= targetText.length) {
      const finishTime = startTime ? Math.max(1, (Date.now() - startTime) / 1000) : 1;
      
      let correctChars = 0;
      let uncorrectedErrors = 0;
      for (let i = 0; i < targetText.length; i++) {
        if (value[i] === targetText[i]) correctChars++;
        else uncorrectedErrors++;
      }

      const netWpm = calculateNetWpm(correctChars, uncorrectedErrors, finishTime);
      const grossWpm = calculateGrossWpm(value.length, finishTime);
      const accuracy = calculateAccuracy(correctChars, totalKeysPressed || value.length);
      const stars = calculateStars(netWpm, accuracy, lesson.stageId);

      onComplete({
        lessonId: lesson.id,
        stageId: lesson.stageId,
        grossWpm,
        netWpm,
        accuracy,
        stars,
        errorsByChar,
        timestamp: Date.now()
      });
    }
  };

  const currentChar = targetText[userInput.length] || "";

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-4xl mx-auto p-6" onClick={() => inputRef.current?.focus()}>
      <div className="flex justify-between w-full text-slate-400 font-mono text-sm px-2">
        <span>Target: <strong className="text-amber-400">{lesson.targetWpm} WPM</strong></span>
        <span>Min Accuracy: <strong className="text-amber-400">{lesson.minAccuracy}%</strong></span>
        <span>Time: <strong className="text-white">{elapsedSeconds}s</strong></span>
      </div>

      <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 min-h-[160px] font-mono text-xl leading-relaxed tracking-wide select-none cursor-text shadow-inner">
        {targetText.split("").map((char, index) => {
          let color = "text-slate-500";
          let bg = "";
          const isCurrent = index === userInput.length;

          if (index < userInput.length) {
            color = userInput[index] === char ? "text-emerald-400" : "text-rose-500 bg-rose-500/20 rounded";
          }

          return (
            <span
              key={index}
              className={`${color} ${bg} ${isCurrent ? "border-b-2 border-amber-400 animate-pulse text-amber-200" : ""}`}
            >
              {char}
            </span>
          );
        })}
      </div>

      <input
        ref={inputRef}
        type="text"
        value={userInput}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="opacity-0 absolute pointer-events-none"
        autoFocus
      />

      <VirtualKeyboard activeKey={currentChar} />

      <div className="flex gap-4">
        <button
          onClick={onRestart}
          className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-medium text-sm transition-all shadow-md"
        >
          Restart (Esc)
        </button>
      </div>
    </div>
  );
};
