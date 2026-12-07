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
}

const LESSON_STEPS: StepConfig[] = [
  { id: "learn", stepNumber: 1, label: "Learn" },
  { id: "demo", stepNumber: 2, label: "Demonstration" },
  { id: "guided", stepNumber: 3, label: "Guided" },
  { id: "independent", stepNumber: 4, label: "Independent" },
  { id: "challenge", stepNumber: 5, label: "Challenge" },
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

  // Target text calculation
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

  // Drill active metadata
  const currentDrillTitle =
    currentStep === "guided"
      ? lesson.guidedDrills?.[guidedIndex]?.title || "Precision Practice"
      : currentStep === "independent"
      ? lesson.independentDrills?.[independentIndex]?.title || "Fluency Practice"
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
    <div className="w-full flex flex-col gap-3">
      {/* ============================================================ */}
      {/* 1. MINIMALIST APPLE-STYLE STEPPER NAVIGATION                */}
      {/* ============================================================ */}
      <div className="bg-white/95 backdrop-blur-md rounded-2xl px-4 py-2.5 border border-purple-100/90 shadow-[0_4px_20px_rgba(109,40,217,0.03)] flex flex-wrap items-center justify-between gap-3">
        {/* Step Progression Pills */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {LESSON_STEPS.map((step) => {
            const isCurrent = step.id === currentStep;
            const isCompleted = step.stepNumber < currentStepConfig.stepNumber;

            return (
              <div
                key={step.id}
                onClick={() => {
                  if (isCompleted || isCurrent) navigateToStep(step.id);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  isCurrent
                    ? "bg-[#6d28d9] text-white shadow-sm shadow-purple-500/25 ring-2 ring-purple-300/40"
                    : isCompleted
                    ? "bg-purple-50/80 text-purple-700 hover:bg-purple-100/70 cursor-pointer"
                    : "text-slate-400 bg-slate-50/60"
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-black ${
                    isCurrent
                      ? "bg-white/25 text-white"
                      : isCompleted
                      ? "bg-purple-200/80 text-[#6d28d9]"
                      : "bg-slate-200/80 text-slate-500"
                  }`}
                >
                  {isCompleted ? "✓" : step.stepNumber}
                </span>
                <span className="hidden sm:inline font-semibold">{step.label}</span>
              </div>
            );
          })}
        </div>

        {/* Minimal Controls */}
        <div className="flex items-center gap-2 text-xs font-bold">
          {currentStepConfig.stepNumber > 1 && (
            <button
              type="button"
              onClick={() => {
                const prev = LESSON_STEPS.find(
                  (s) => s.stepNumber === currentStepConfig.stepNumber - 1
                );
                if (prev) navigateToStep(prev.id);
              }}
              className="text-slate-400 hover:text-slate-800 px-2.5 py-1 rounded-lg hover:bg-slate-50 transition-all cursor-pointer font-semibold"
            >
              ← Back
            </button>
          )}

          {(currentStep === "guided" || currentStep === "independent") && (
            <button
              type="button"
              onClick={() => navigateToStep("challenge")}
              className="text-amber-800 bg-amber-50/90 hover:bg-amber-100/90 border border-amber-200/70 px-3 py-1 rounded-xl transition-all cursor-pointer font-bold flex items-center gap-1.5"
            >
              <span>Skip to Challenge</span>
              <span className="text-xs">→</span>
            </button>
          )}

          {onSelectLessonRequest && (
            <button
              type="button"
              onClick={onSelectLessonRequest}
              className="text-[#6d28d9] hover:bg-purple-50 px-2.5 py-1 rounded-xl transition-all cursor-pointer font-bold"
            >
              Map ↗
            </button>
          )}
        </div>
      </div>

      {/* ============================================================ */}
      {/* 2. STEP 1: LEARN CARD                                        */}
      {/* ============================================================ */}
      {currentStep === "learn" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-[0_10px_35px_rgba(109,40,217,0.04)] animate-fade-in flex flex-col justify-between min-h-[350px]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#6d28d9] bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200/70">
                Lesson Concept
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              {lesson.learn?.concept || lesson.title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mt-3 mb-6 max-w-3xl font-normal">
              {lesson.learn?.explanation || lesson.instructions}
            </p>

            <div className="bg-gradient-to-br from-purple-50/60 to-slate-50/60 rounded-2xl p-5 border border-purple-100/80">
              <h4 className="text-[11px] font-black uppercase tracking-widest text-[#6d28d9] mb-3">
                Key Posture Rules
              </h4>
              <ul className="space-y-2 text-xs font-medium text-slate-700">
                {(
                  lesson.learn?.tips || [
                    "Sit upright with both feet flat on the floor.",
                    "Float your wrists gently above the keyboard deck.",
                    "Strike the center of each key with light, springy fingertip taps.",
                  ]
                ).map((tip, idx) => (
                  <li key={idx} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6d28d9]" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-purple-50 mt-6">
            <span className="text-xs text-slate-400 font-medium hidden sm:inline">
              Tip: Press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[10px] border border-slate-200">Enter</kbd> to advance
            </span>
            <button
              type="button"
              onClick={handleNextAction}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] hover:from-[#5b21b6] hover:to-[#6d28d9] text-white text-xs font-black shadow-md shadow-purple-500/20 transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01]"
            >
              <span>Next: See Finger Placement</span>
              <span>→</span>
            </button>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 3. STEP 2: DEMONSTRATION CARD                                */}
      {/* ============================================================ */}
      {currentStep === "demo" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-[0_10px_35px_rgba(109,40,217,0.04)] animate-fade-in flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-purple-100/80">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#6d28d9] bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200/70">
                Finger Map
              </span>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
                Visual Finger Guidance
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-50 border border-purple-200/70 text-xs font-semibold text-slate-700">
              <span className="text-slate-400">Assigned:</span>
              <span className="text-[#6d28d9] font-bold">
                {lesson.demonstration?.primaryFinger || "Index Finger"}
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-600 font-medium leading-relaxed">
            {lesson.demonstration?.postureTip ||
              "Observe the highlighted target keys below. Return your fingers to their home keys after every stroke."}
          </p>

          <div className="p-4 bg-slate-50/60 rounded-2xl border border-slate-200/70">
            <VirtualKeyboard
              activeKey={lesson.demonstration?.activeKeys?.[0] || lesson.allowedKeys[0] || "f"}
              wrongKey={null}
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => navigateToStep("learn")}
              className="text-xs font-bold text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              ← Back
            </button>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400 font-medium hidden sm:inline">
                Press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[10px] border border-slate-200">Enter</kbd> to type
              </span>
              <button
                type="button"
                onClick={handleNextAction}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] hover:from-[#5b21b6] hover:to-[#6d28d9] text-white text-xs font-black shadow-md shadow-purple-500/20 transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01]"
              >
                <span>Start Typing Practice</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 4. STEPS 3, 4, 5: HIGH-END SEAMLESS TYPING SURFACE           */}
      {/* ============================================================ */}
      {(currentStep === "guided" || currentStep === "independent" || currentStep === "challenge") && (
        <div className="flex flex-col gap-3">
          {/* Unified All-in-One Typing Card */}
          <div className="relative flex flex-col bg-white rounded-3xl border border-purple-100/90 shadow-[0_12px_40px_rgba(109,40,217,0.05)] overflow-hidden">
            
            {/* Ultra-sleek Integrated Header Strip */}
            <div className="px-6 py-3.5 border-b border-purple-50 bg-slate-50/40 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#6d28d9] animate-pulse" />
                <span className="text-[11px] font-black uppercase tracking-wider text-[#6d28d9]">
                  {currentStep === "challenge" ? "Final Challenge" : currentStep.toUpperCase()}
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-xs font-bold text-slate-700">{currentDrillTitle}</span>
              </div>

              {totalDrillsInPhase > 1 && (
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-slate-400 mr-1">
                    {activeDrillIndex + 1} of {totalDrillsInPhase}
                  </span>
                  {Array.from({ length: totalDrillsInPhase }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === activeDrillIndex
                          ? "w-5 bg-[#6d28d9]"
                          : i < activeDrillIndex
                          ? "w-2 bg-purple-300"
                          : "w-2 bg-slate-200"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Seamless Top Progress Line */}
            <div className="w-full h-1 bg-purple-50/60">
              <div
                className="h-full bg-gradient-to-r from-[#6d28d9] to-[#9333ea] transition-all duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Primary Interactive Typing Canvas */}
            <div
              ref={containerRef}
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onClick={focusTypingInput}
              className="relative flex flex-col items-center justify-center min-h-[190px] px-6 py-8 md:px-12 md:py-10 cursor-text select-none outline-none"
            >
              {/* Monospace Glyph Stream with Sleek Modern Caret */}
              <div
                className="text-3xl sm:text-4xl md:text-[40px] font-medium tracking-wider leading-[2.2] text-center max-w-4xl select-none"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {currentTargetText.split("").map((char, index) => {
                  const isCurrent = index === userInput.length;
                  const isTyped = index < userInput.length;
                  const isCorrect = isTyped && userInput[index] === char;
                  const isWrong = isTyped && userInput[index] !== char;

                  let charClass = "text-slate-300";
                  if (isCorrect) charClass = "text-[#1e1b4b] font-semibold";
                  if (isWrong) charClass = "text-rose-500 bg-rose-50 rounded px-0.5 font-bold";

                  return (
                    <span key={index} className={`relative inline-block ${charClass}`}>
                      {/* Premium Soft Pulsing Caret Indicator */}
                      {isCurrent && (
                        <span className="absolute -left-[1.5px] top-[14%] bottom-[14%] w-[2.5px] bg-[#6d28d9] rounded-full animate-pulse shadow-[0_0_8px_rgba(109,40,217,0.7)]" />
                      )}
                      {char === " " ? "\u00A0" : char}
                    </span>
                  );
                })}
              </div>

              {/* Minimalist Dashboard Telemetry Strip */}
              <div className="mt-8 flex items-center justify-between gap-6 w-full max-w-lg px-5 py-2.5 rounded-2xl bg-slate-50/80 border border-slate-100/90 text-xs font-semibold">
                <div className="flex items-center gap-6 sm:gap-8">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      WPM
                    </span>
                    <span className="text-base font-black text-[#6d28d9]">{liveWpm}</span>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      ACC
                    </span>
                    <span className="text-base font-black text-slate-700">{liveAccuracy}%</span>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      TIME
                    </span>
                    <span className="text-base font-black text-slate-700">{elapsedSeconds}s</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    resetSession(currentTargetText);
                  }}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white hover:bg-purple-50 text-[#6d28d9] border border-purple-200/60 text-xs font-bold transition-all cursor-pointer shadow-2xs"
                >
                  <span>↺ Restart</span>
                  <kbd className="px-1 py-0.2 bg-purple-50 rounded text-[9px] text-purple-600 font-mono">
                    Tab
                  </kbd>
                </button>
              </div>

              {/* Seamless Continue Overlay */}
              {isDrillComplete && currentStep !== "challenge" && (
                <div className="mt-6 flex flex-col items-center gap-2 p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200/90 animate-fade-in w-full max-w-sm shadow-sm">
                  <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-xs">
                    <span className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px]">
                      ✓
                    </span>
                    <span>Exercise Complete! Clean rhythm.</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextAction();
                    }}
                    className="w-full mt-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 text-white text-xs font-black shadow-md shadow-emerald-600/20 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Continue Next</span>
                    <kbd className="px-1.5 py-0.5 rounded bg-white/20 text-white font-mono text-[10px]">
                      ↵ Enter
                    </kbd>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Virtual Keyboard */}
          <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-[0_8px_30px_rgba(109,40,217,0.03)]">
            <VirtualKeyboard activeKey={activeKey} wrongKey={wrongKey} />
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractiveLessonPlayer;
