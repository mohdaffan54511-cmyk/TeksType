import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { Lesson, LessonResult } from "../types/lessonTypes";
import {
  calculateNetWpm,
  calculateGrossWpm,
  calculateAccuracy,
  calculateStars,
} from "../engine/scoringEngine";
import { playKeyClick, playErrorSound } from "../services/soundService";
import { VirtualKeyboard } from "./VirtualKeyboard";

interface InteractiveLessonPlayerProps {
  lesson: Lesson;
  soundEnabled?: boolean;
  onComplete: (result: LessonResult) => void;
  onRestart?: () => void;
  onSelectLessonRequest?: () => void;
}

type StepType = "learn" | "demo" | "guided" | "independent" | "challenge";

interface StepConfig {
  id: StepType;
  stepNumber: number;
  label: string;
  gradient: string;
  badgeBg: string;
}

const LESSON_STEPS: StepConfig[] = [
  { id: "learn", stepNumber: 1, label: "Learn", gradient: "from-blue-600 to-indigo-600", badgeBg: "bg-blue-50 text-blue-700 border-blue-200" },
  { id: "demo", stepNumber: 2, label: "Demonstration", gradient: "from-indigo-600 to-purple-600", badgeBg: "bg-indigo-50 text-indigo-700 border-indigo-200" },
  { id: "guided", stepNumber: 3, label: "Guided", gradient: "from-purple-600 to-fuchsia-600", badgeBg: "bg-purple-50 text-purple-700 border-purple-200" },
  { id: "independent", stepNumber: 4, label: "Independent", gradient: "from-fuchsia-600 to-pink-600", badgeBg: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200" },
  { id: "challenge", stepNumber: 5, label: "Challenge", gradient: "from-amber-500 to-orange-500", badgeBg: "bg-amber-50 text-amber-700 border-amber-200" },
];

export const InteractiveLessonPlayer: React.FC<InteractiveLessonPlayerProps> = ({
  lesson,
  soundEnabled = true,
  onComplete,
  onRestart,
  onSelectLessonRequest,
}) => {
  const [currentStep, setCurrentStep] = useState<StepType>("learn");
  const [guidedIndex, setGuidedIndex] = useState(0);
  const [independentIndex, setIndependentIndex] = useState(0);

  // Live Typing Engine State
  const [userInput, setUserInput] = useState("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [errorsByChar, setErrorsByChar] = useState<Record<string, number>>({});
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [wrongKey, setWrongKey] = useState<string | null>(null);
  const [isDrillComplete, setIsDrillComplete] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const wrongKeyTimeoutRef = useRef<number | null>(null);

  // Derive target text for active step
  const currentTargetText = useMemo(() => {
    if (currentStep === "guided") {
      return lesson.guidedDrills?.[guidedIndex]?.text || lesson.text;
    }
    if (currentStep === "independent") {
      return lesson.independentDrills?.[independentIndex]?.text || lesson.text;
    }
    if (currentStep === "challenge") {
      return lesson.finalChallenge?.text || lesson.text;
    }
    return "";
  }, [currentStep, guidedIndex, independentIndex, lesson]);

  const targetWpm = lesson.finalChallenge?.targetWpm ?? lesson.targetWpm ?? 15;
  const minAccuracy = lesson.finalChallenge?.minAccuracy ?? lesson.minAccuracy ?? 95;

  const focusTypingInput = useCallback(() => {
    requestAnimationFrame(() => {
      containerRef.current?.focus();
    });
  }, []);

  const resetSession = useCallback(
    (targetText: string) => {
      setUserInput("");
      setStartTime(null);
      setElapsedSeconds(0);
      setErrorsByChar({});
      setIsDrillComplete(false);
      setActiveKey(targetText[0] || null);
      setWrongKey(null);
      focusTypingInput();
    },
    [focusTypingInput]
  );

  const navigateToStep = useCallback(
    (step: StepType) => {
      setCurrentStep(step);
      setIsDrillComplete(false);

      if (step === "guided") {
        const text = lesson.guidedDrills?.[guidedIndex]?.text || lesson.text;
        resetSession(text);
      } else if (step === "independent") {
        const text = lesson.independentDrills?.[independentIndex]?.text || lesson.text;
        resetSession(text);
      } else if (step === "challenge") {
        resetSession(lesson.finalChallenge?.text || lesson.text);
      }
    },
    [guidedIndex, independentIndex, lesson, resetSession]
  );

  useEffect(() => {
    setCurrentStep("learn");
    setGuidedIndex(0);
    setIndependentIndex(0);
    setUserInput("");
    setStartTime(null);
    setElapsedSeconds(0);
    setErrorsByChar({});
    setIsDrillComplete(false);
  }, [lesson.id]);

  useEffect(() => {
    if (currentStep === "guided" || currentStep === "independent" || currentStep === "challenge") {
      focusTypingInput();
    }
  }, [currentStep, guidedIndex, independentIndex, focusTypingInput]);

  useEffect(() => {
    if (!startTime || isDrillComplete) return;
    const timer = setInterval(() => {
      setElapsedSeconds(Math.max(1, Math.round((Date.now() - startTime) / 1000)));
    }, 1000);
    return () => clearInterval(timer);
  }, [startTime, isDrillComplete]);

  useEffect(() => {
    return () => {
      if (wrongKeyTimeoutRef.current) clearTimeout(wrongKeyTimeoutRef.current);
    };
  }, []);

  const handleNextAction = useCallback(() => {
    if (currentStep === "learn") {
      navigateToStep("demo");
    } else if (currentStep === "demo") {
      navigateToStep("guided");
    } else if (currentStep === "guided") {
      const maxGuided = lesson.guidedDrills?.length || 1;
      if (guidedIndex < maxGuided - 1) {
        const nextIdx = guidedIndex + 1;
        setGuidedIndex(nextIdx);
        resetSession(lesson.guidedDrills![nextIdx].text);
      } else {
        navigateToStep("independent");
      }
    } else if (currentStep === "independent") {
      const maxIndep = lesson.independentDrills?.length || 1;
      if (independentIndex < maxIndep - 1) {
        const nextIdx = independentIndex + 1;
        setIndependentIndex(nextIdx);
        resetSession(lesson.independentDrills![nextIdx].text);
      } else {
        navigateToStep("challenge");
      }
    }
  }, [currentStep, guidedIndex, independentIndex, lesson, navigateToStep, resetSession]);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (currentStep === "learn" || currentStep === "demo") {
        if (e.key === "Enter") {
          e.preventDefault();
          handleNextAction();
        }
      } else if (isDrillComplete && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        handleNextAction();
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [currentStep, isDrillComplete, handleNextAction]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (currentStep === "learn" || currentStep === "demo") return;

    if (e.key === "Tab") {
      e.preventDefault();
      resetSession(currentTargetText);
      return;
    }

    if (isDrillComplete || e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === "Backspace") {
      e.preventDefault();
      if (soundEnabled) playKeyClick();
      const nextVal = userInput.slice(0, -1);
      setUserInput(nextVal);
      setActiveKey(currentTargetText[nextVal.length] || null);
      return;
    }

    if (e.key.length === 1) {
      if (e.key === " ") e.preventDefault();

      const now = Date.now();
      const effectiveStart = startTime ?? now;
      if (!startTime) setStartTime(now);

      const currentIndex = userInput.length;
      const isWrong =
        currentIndex < currentTargetText.length && e.key !== currentTargetText[currentIndex];
      const updatedErrors = { ...errorsByChar };

      if (isWrong) {
        const expected = currentTargetText[currentIndex];
        updatedErrors[expected] = (updatedErrors[expected] || 0) + 1;
        setErrorsByChar(updatedErrors);
        if (soundEnabled) playErrorSound();

        setWrongKey(e.key);
        if (wrongKeyTimeoutRef.current) clearTimeout(wrongKeyTimeoutRef.current);
        wrongKeyTimeoutRef.current = window.setTimeout(() => setWrongKey(null), 150);
      } else {
        if (soundEnabled) playKeyClick();
      }

      const nextVal = userInput + e.key;
      setUserInput(nextVal);
      setActiveKey(currentTargetText[nextVal.length] || null);

      if (nextVal.length >= currentTargetText.length) {
        setIsDrillComplete(true);
        const endTime = Date.now();
        const durationSec = Math.max(1, Math.round((endTime - effectiveStart) / 1000));
        const totalErrors = Object.values(updatedErrors).reduce((a, b) => a + b, 0);

        if (currentStep === "challenge") {
          const grossWpm = calculateGrossWpm(nextVal.length, durationSec);
          const netWpm = calculateNetWpm(nextVal.length, totalErrors, durationSec);
          const accuracy = calculateAccuracy(nextVal.length, totalErrors);
          const stars = calculateStars(netWpm, accuracy, targetWpm, minAccuracy);

          onComplete({
            lessonId: lesson.id,
            wpm: netWpm,
            netWpm,
            grossWpm,
            accuracy,
            stars,
            timeSpentSeconds: durationSec,
            completedAt: new Date().toISOString(),
            errorsByChar: updatedErrors,
          });
        }
      }
    }
  };

  const totalErrors = Object.values(errorsByChar).reduce((a, b) => a + b, 0);
  const progressPct = currentTargetText.length
    ? Math.min(100, Math.round((userInput.length / currentTargetText.length) * 100))
    : 0;
  const liveWpm =
    startTime && elapsedSeconds > 0
      ? calculateNetWpm(userInput.length, totalErrors, elapsedSeconds)
      : 0;
  const liveAccuracy =
    userInput.length > 0 ? calculateAccuracy(userInput.length, totalErrors) : 100;

  const currentStepConfig = LESSON_STEPS.find((s) => s.id === currentStep) || LESSON_STEPS[0];

  const currentDrillTitle =
    currentStep === "guided"
      ? lesson.guidedDrills?.[guidedIndex]?.title || "Guided Precision Drill"
      : currentStep === "independent"
      ? lesson.independentDrills?.[independentIndex]?.title || "Independent Fluency Drill"
      : "Stage Certification Test";

  const totalDrillsInPhase =
    currentStep === "guided"
      ? lesson.guidedDrills?.length || 1
      : currentStep === "independent"
      ? lesson.independentDrills?.length || 1
      : 1;

  const activeDrillIndex =
    currentStep === "guided" ? guidedIndex : currentStep === "independent" ? independentIndex : 0;

  return (
    <div className="w-full flex flex-col gap-3.5">
      {/* ============================================================ */}
      {/* 1. VIBRANT STUDIO CARD (WARM GRADIENTS + GLOWING ACCENTS)    */}
      {/* ============================================================ */}
      <div className="relative flex flex-col bg-gradient-to-b from-white via-[#fcfbfe] to-[#faf7fd] rounded-[32px] border border-purple-200/80 shadow-[0_20px_60px_rgba(109,40,217,0.07)] overflow-hidden">
        
        {/* Dynamic Rainbow/Vibrant Progress Line */}
        <div className="w-full h-1.5 bg-purple-100/60 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#6d28d9] via-[#ec4899] to-[#f59e0b] transition-all duration-200 shadow-[0_0_12px_rgba(236,72,153,0.8)]"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Integrated Studio Header Bar */}
        <div className="px-6 py-3.5 border-b border-purple-100/70 bg-gradient-to-r from-purple-50/60 via-fuchsia-50/20 to-purple-50/40 flex flex-wrap items-center justify-between gap-3">
          {/* Left: Step Badge & Drill Breadcrumb */}
          <div className="flex items-center gap-3">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black shadow-xs ${currentStepConfig.badgeBg}`}>
              <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
              <span>Step {currentStepConfig.stepNumber}: {currentStepConfig.label}</span>
            </div>

            {(currentStep === "guided" || currentStep === "independent") && (
              <div className="flex items-center gap-2 text-xs font-extrabold text-slate-700">
                <span className="text-purple-300 font-normal">•</span>
                <span className="text-slate-800">{currentDrillTitle}</span>
                {totalDrillsInPhase > 1 && (
                  <span className="text-[10px] font-black text-purple-700 bg-purple-100 px-2 py-0.5 rounded-full border border-purple-200/80">
                    {activeDrillIndex + 1}/{totalDrillsInPhase}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Right: Step Navigator & Controls */}
          <div className="flex items-center gap-2 text-xs font-bold">
            <div className="hidden sm:flex items-center gap-1 bg-white/90 p-1 rounded-xl border border-purple-100 shadow-2xs">
              {LESSON_STEPS.map((s) => {
                const isCurrent = s.id === currentStep;
                const isDone = s.stepNumber < currentStepConfig.stepNumber;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      if (isDone || isCurrent) navigateToStep(s.id);
                    }}
                    className={`px-3 py-1 rounded-lg text-[11px] font-black transition-all ${
                      isCurrent
                        ? `bg-gradient-to-r ${s.gradient} text-white shadow-xs scale-102`
                        : isDone
                        ? "text-purple-700 hover:bg-purple-100/70 cursor-pointer"
                        : "text-slate-400 cursor-default"
                    }`}
                  >
                    {isDone ? "✓" : s.stepNumber} {s.label}
                  </button>
                );
              })}
            </div>

            {(currentStep === "guided" || currentStep === "independent") && (
              <button
                type="button"
                onClick={() => navigateToStep("challenge")}
                className="text-amber-900 bg-amber-100 hover:bg-amber-200 border border-amber-300/80 px-3 py-1 rounded-xl transition-all cursor-pointer font-black text-[11px] flex items-center gap-1 shadow-2xs"
              >
                <span>Skip to Challenge</span>
                <span>⚡</span>
              </button>
            )}

            {currentStepConfig.stepNumber > 1 && (
              <button
                type="button"
                onClick={() => {
                  const prev = LESSON_STEPS.find(
                    (s) => s.stepNumber === currentStepConfig.stepNumber - 1
                  );
                  if (prev) navigateToStep(prev.id);
                }}
                className="text-slate-400 hover:text-slate-800 px-2.5 py-1 text-xs font-bold cursor-pointer"
              >
                ← Back
              </button>
            )}
          </div>
        </div>

        {/* ============================================================ */}
        {/* STEP 1: LEARN (Colorful Concept Card)                        */}
        {/* ============================================================ */}
        {currentStep === "learn" && (
          <div className="p-7 sm:p-10 flex flex-col justify-between min-h-[350px] animate-fade-in">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#6d28d9] bg-purple-100 px-3 py-1 rounded-full border border-purple-200">
                Core Lesson Concept
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3">
                {lesson.learn?.concept || lesson.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mt-3 mb-6 max-w-3xl font-medium">
                {lesson.learn?.explanation || lesson.instructions}
              </p>

              <div className="bg-gradient-to-r from-purple-50 via-indigo-50/50 to-pink-50/40 rounded-2xl p-5 border border-purple-200/70">
                <h4 className="text-[11px] font-black uppercase tracking-wider text-[#6d28d9] mb-3">
                  Ergonomic &amp; Technique Guidelines
                </h4>
                <ul className="space-y-2.5 text-xs font-bold text-slate-700">
                  {(
                    lesson.learn?.tips || [
                      "Sit upright with your feet flat on the floor.",
                      "Keep wrists relaxed and hovering slightly above the keyboard.",
                      "Strike the center of each key with light, springy fingertip taps.",
                    ]
                  ).map((tip, idx) => (
                    <li key={idx} className="flex items-center gap-2.5">
                      <span className="w-4 h-4 rounded-full bg-[#6d28d9] text-white flex items-center justify-center text-[10px] shrink-0 font-black">
                        ✓
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-purple-100 mt-6">
              <span className="text-xs text-slate-400 font-bold hidden sm:inline">
                Press <kbd className="px-2 py-0.5 rounded-lg bg-purple-50 text-purple-700 font-mono text-[11px] border border-purple-200">Enter</kbd> to continue
              </span>
              <button
                type="button"
                onClick={handleNextAction}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] hover:from-[#5b21b6] text-white text-xs font-black shadow-md shadow-purple-500/25 transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.02]"
              >
                <span>Next: Finger Demonstration</span>
                <span>→</span>
              </button>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* STEP 2: DEMONSTRATION (Visual Placement)                     */}
        {/* ============================================================ */}
        {currentStep === "demo" && (
          <div className="p-7 sm:p-10 flex flex-col gap-5 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-purple-100">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#6d28d9] bg-purple-100 px-3 py-1 rounded-full border border-purple-200">
                  Key Mapping
                </span>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-2">
                  Tactile Finger Alignment
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-purple-50 border border-purple-200 text-xs font-bold text-slate-700">
                <span className="text-slate-400">Assigned:</span>
                <span className="text-[#6d28d9] font-black">
                  {lesson.demonstration?.primaryFinger || "Index Finger"}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-600 font-semibold leading-relaxed">
              {lesson.demonstration?.postureTip ||
                "Observe the active keys on the keyboard below. Feel the tactile ridges on F and J before pressing."}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-purple-100">
              <button
                type="button"
                onClick={() => navigateToStep("learn")}
                className="text-xs font-bold text-slate-400 hover:text-slate-800 cursor-pointer"
              >
                ← Back
              </button>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-400 font-bold hidden sm:inline">
                  Press <kbd className="px-2 py-0.5 rounded-lg bg-purple-50 text-purple-700 font-mono text-[11px] border border-purple-200">Enter</kbd> to type
                </span>
                <button
                  type="button"
                  onClick={handleNextAction}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] hover:from-[#5b21b6] text-white text-xs font-black shadow-md shadow-purple-500/25 transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.02]"
                >
                  <span>Start Typing Practice</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* STEPS 3, 4, 5: MONKEYTYPE-INSPIRED COLORFUL TYPING ARENA     */}
        {/* ============================================================ */}
        {(currentStep === "guided" || currentStep === "independent" || currentStep === "challenge") && (
          <div
            ref={containerRef}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onClick={focusTypingInput}
            className="relative flex flex-col items-center justify-center min-h-[220px] px-6 py-10 md:px-12 md:py-12 cursor-text select-none outline-none"
          >
            {/* Soft Ambient Colorful Radial Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-100/40 via-transparent to-transparent pointer-events-none" />

            {/* Monkeytype-Style Glyphs Stream */}
            <div
              className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[0.16em] leading-[2.2] text-center max-w-4xl select-none z-10"
              style={{ fontFamily: "'JetBrains Mono', 'Fira Code', monospace" }}
            >
              {currentTargetText.split("").map((char, index) => {
                const isCurrent = index === userInput.length;
                const isTyped = index < userInput.length;
                const isCorrect = isTyped && userInput[index] === char;
                const isWrong = isTyped && userInput[index] !== char;

                // Color mapping:
                // Correct -> Rich Deep Indigo/Purple
                // Wrong   -> Vibrant Coral/Red with soft background
                // Untyped -> Soft, vibrant pastel lavender (not washed-out grey!)
                let charClass = "text-purple-300 font-medium";
                if (isCorrect) charClass = "text-[#1e1b4b] font-black";
                if (isWrong) charClass = "text-rose-500 bg-rose-100/90 rounded px-1 font-black shadow-xs";

                return (
                  <span key={index} className={`relative inline-block ${charClass}`}>
                    {/* Glowing Monkeytype Vertical Caret */}
                    {isCurrent && (
                      <span className="absolute -left-[3px] top-[12%] bottom-[12%] w-[3.5px] bg-gradient-to-b from-[#6d28d9] via-[#ec4899] to-[#7c3aed] rounded-full animate-pulse shadow-[0_0_12px_rgba(236,72,153,0.9)]" />
                    )}
                    {char === " " ? "\u00A0" : char}
                  </span>
                );
              })}
            </div>

            {/* Colorful HUD Telemetry Dock */}
            <div className="mt-9 flex items-center justify-between gap-6 w-full max-w-lg px-6 py-3 rounded-2xl bg-white/90 border border-purple-100 shadow-[0_8px_30px_rgba(109,40,217,0.06)] z-10">
              <div className="flex items-center gap-6 sm:gap-8">
                {/* WPM - Electric Violet */}
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wider text-purple-400">
                    WPM
                  </span>
                  <span className="text-lg font-black text-[#6d28d9] drop-shadow-xs">{liveWpm}</span>
                </div>

                {/* ACC - Vivid Emerald */}
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400">
                    ACC
                  </span>
                  <span className="text-lg font-black text-emerald-600 drop-shadow-xs">{liveAccuracy}%</span>
                </div>

                {/* TIME - Warm Amber */}
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-400">
                    TIME
                  </span>
                  <span className="text-lg font-black text-amber-600 drop-shadow-xs">{elapsedSeconds}s</span>
                </div>
              </div>

              {/* Colorful Restart Action */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  resetSession(currentTargetText);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-[#6d28d9] border border-purple-200 text-xs font-black transition-all cursor-pointer shadow-2xs hover:scale-105"
              >
                <span>↺ Restart</span>
                <kbd className="px-1.5 py-0.5 bg-white rounded text-[10px] text-purple-700 font-mono border border-purple-200">
                  Tab
                </kbd>
              </button>
            </div>

            {/* Completion Modal/Banner */}
            {isDrillComplete && currentStep !== "challenge" && (
              <div className="mt-6 flex flex-col items-center gap-2 p-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white animate-fade-in w-full max-w-sm shadow-[0_12px_30px_rgba(16,185,129,0.3)] z-10">
                <div className="flex items-center gap-2 font-black text-sm">
                  <span className="w-5 h-5 rounded-full bg-white text-emerald-600 flex items-center justify-center text-xs font-black">
                    ✓
                  </span>
                  <span>Exercise Complete! Perfect Rhythm.</span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNextAction();
                  }}
                  className="w-full mt-1.5 py-2.5 px-4 rounded-xl bg-white text-emerald-800 text-xs font-black shadow-md cursor-pointer flex items-center justify-center gap-2 hover:bg-emerald-50 transition-all hover:scale-102"
                >
                  <span>Continue Next</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900 font-mono text-[10px]">
                    ↵ Enter
                  </kbd>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ============================================================ */}
      {/* 2. DOCKED VIRTUAL KEYBOARD                                   */}
      {/* ============================================================ */}
      <div className="bg-white rounded-[32px] p-5 border border-purple-100 shadow-[0_12px_40px_rgba(109,40,217,0.04)]">
        <VirtualKeyboard
          activeKey={
            currentStep === "demo"
              ? lesson.demonstration?.activeKeys?.[0] || lesson.allowedKeys[0] || "f"
              : activeKey
          }
          wrongKey={wrongKey}
        />
      </div>
    </div>
  );
};

export default InteractiveLessonPlayer;
