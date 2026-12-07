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
  { id: "demo", stepNumber: 2, label: "Demo" },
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

  // Active target text based on current step and drill index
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

  // Immediate input focus helper
  const focusTypingInput = useCallback(() => {
    requestAnimationFrame(() => {
      containerRef.current?.focus();
    });
  }, []);

  // Reset live typing session state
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

  // Transition to a specific step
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

  // Reset whenever a new lesson is loaded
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

  // Keep typing container focused when on interactive steps
  useEffect(() => {
    if (currentStep === "guided" || currentStep === "independent" || currentStep === "challenge") {
      focusTypingInput();
    }
  }, [currentStep, guidedIndex, independentIndex, focusTypingInput]);

  // Real-time second counter
  useEffect(() => {
    if (!startTime || isDrillComplete) return;
    const timer = setInterval(() => {
      setElapsedSeconds(Math.max(1, Math.round((Date.now() - startTime) / 1000)));
    }, 1000);
    return () => clearInterval(timer);
  }, [startTime, isDrillComplete]);

  // Clear visual error flash
  useEffect(() => {
    return () => {
      if (wrongKeyTimeoutRef.current) clearTimeout(wrongKeyTimeoutRef.current);
    };
  }, []);

  // Advance to next exercise or next phase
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

  // Global keyboard shortcuts (Enter to advance between non-typing states)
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

  // Keystroke handler for active typing surface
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

      // Exercise completion check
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

  return (
    <div className="w-full flex flex-col gap-3.5">
      {/* ============================================================ */}
      {/* 1. SEAMLESS PROGRESS STEPPER BAR                             */}
      {/* ============================================================ */}
      <div className="bg-white rounded-2xl px-4 py-3 border border-purple-100 shadow-[0_4px_20px_rgba(109,40,217,0.03)] flex flex-wrap items-center justify-between gap-3">
        {/* Step Indicator Pills */}
        <div className="flex items-center gap-2">
          {LESSON_STEPS.map((step) => {
            const isCurrent = step.id === currentStep;
            const isCompleted = step.stepNumber < currentStepConfig.stepNumber;

            return (
              <div key={step.id} className="flex items-center gap-1.5">
                <div
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black transition-all ${
                    isCurrent
                      ? "bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white shadow-sm shadow-purple-500/25 scale-105"
                      : isCompleted
                      ? "bg-purple-50 text-purple-700 border border-purple-200/70"
                      : "bg-slate-50 text-slate-400 border border-slate-200/60"
                  }`}
                >
                  <span className="text-[10px] opacity-80">
                    {isCompleted ? "✓" : step.stepNumber}
                  </span>
                  <span>{step.label}</span>
                </div>
                {step.stepNumber < 5 && (
                  <div
                    className={`w-3 sm:w-5 h-0.5 rounded-full ${
                      isCompleted ? "bg-purple-300" : "bg-slate-200"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Global Controls: Back, Skip Drills, Map */}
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
              className="text-slate-500 hover:text-slate-900 px-2 py-1 transition-colors cursor-pointer"
            >
              ← Back
            </button>
          )}

          {(currentStep === "guided" || currentStep === "independent") && (
            <button
              type="button"
              onClick={() => navigateToStep("challenge")}
              className="text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200/80 px-2.5 py-1 rounded-lg transition-all cursor-pointer font-extrabold flex items-center gap-1"
              title="Skip warmup drills and test directly"
            >
              <span>Skip to Challenge</span>
              <span>⏭️</span>
            </button>
          )}

          {onSelectLessonRequest && (
            <button
              type="button"
              onClick={onSelectLessonRequest}
              className="text-[#6d28d9] hover:text-[#5b21b6] px-2 py-1 transition-colors cursor-pointer"
            >
              Course Map ↗
            </button>
          )}
        </div>
      </div>

      {/* ============================================================ */}
      {/* 2. STAGE 1: LEARN (Concept Explanation)                      */}
      {/* ============================================================ */}
      {currentStep === "learn" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-[0_8px_30px_rgba(109,40,217,0.04)] animate-fade-in flex flex-col justify-between min-h-[360px]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#6d28d9] bg-purple-50 px-3 py-0.5 rounded-full border border-purple-200">
                STEP 1 OF 5 • LEARN
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
              {lesson.learn?.concept || lesson.title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mt-2.5 mb-6 max-w-3xl">
              {lesson.learn?.explanation || lesson.instructions}
            </p>

            <div className="bg-purple-50/60 rounded-2xl p-4 sm:p-5 border border-purple-100">
              <h4 className="text-xs font-black uppercase tracking-wider text-[#6d28d9] mb-3">
                Teacher Posture &amp; Finger Rules
              </h4>
              <ul className="space-y-2.5 text-xs font-semibold text-slate-700">
                {(
                  lesson.learn?.tips || [
                    "Sit upright with both feet flat on the floor.",
                    "Float your wrists gently above the keyboard; do not rest them on the desk.",
                    "Strike the center of each key with light, springy fingertip taps.",
                  ]
                ).map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#6d28d9] text-white flex items-center justify-center text-[10px] shrink-0 font-black">
                      ✓
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-between pt-6 border-t border-purple-50 mt-6">
            <span className="text-xs text-slate-400 font-semibold hidden sm:inline">
              Press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border text-slate-700 font-mono text-[11px]">Enter</kbd> to continue
            </span>
            <button
              type="button"
              onClick={handleNextAction}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] hover:from-[#5b21b6] hover:to-[#6d28d9] text-white text-xs font-black shadow-md shadow-purple-500/25 transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01]"
            >
              <span>Next: Finger Demonstration</span>
              <span className="text-sm font-black">→</span>
            </button>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 3. STAGE 2: DEMONSTRATION (Visual Placement)                 */}
      {/* ============================================================ */}
      {currentStep === "demo" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-[0_8px_30px_rgba(109,40,217,0.04)] animate-fade-in flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-purple-100/80">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#6d28d9] bg-purple-50 px-3 py-0.5 rounded-full border border-purple-200">
                STEP 2 OF 5 • DEMONSTRATION
              </span>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
                Finger Placement &amp; Active Column
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-50 border border-purple-200 text-xs font-bold text-slate-700">
              <span>Assigned Finger:</span>
              <span className="text-[#6d28d9] font-black">
                {lesson.demonstration?.primaryFinger || "Index Finger"}
              </span>
            </div>
          </div>

          <p className="text-xs font-medium text-slate-600 leading-relaxed -mt-2">
            {lesson.demonstration?.postureTip ||
              "Observe the highlighted keys on the virtual keyboard below. Rest your index fingers on the F and J bumps."}
          </p>

          <div className="p-4 bg-slate-50/70 rounded-2xl border border-slate-200/80">
            <VirtualKeyboard
              activeKey={lesson.demonstration?.activeKeys?.[0] || lesson.allowedKeys[0] || "f"}
              wrongKey={null}
            />
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => navigateToStep("learn")}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              ← Back to Explanation
            </button>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400 font-semibold hidden sm:inline">
                Press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border text-slate-700 font-mono text-[11px]">Enter</kbd> to type
              </span>
              <button
                type="button"
                onClick={handleNextAction}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] hover:from-[#5b21b6] hover:to-[#6d28d9] text-white text-xs font-black shadow-md shadow-purple-500/25 transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01]"
              >
                <span>Start Guided Practice</span>
                <span className="text-sm font-black">→</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 4. STAGES 3, 4, 5: INTERACTIVE TYPING MODES                   */}
      {/* ============================================================ */}
      {(currentStep === "guided" || currentStep === "independent" || currentStep === "challenge") && (
        <div className="flex flex-col gap-3.5">
          {/* Sub-Exercise Banner (Guided & Independent only) */}
          {currentStep === "guided" && lesson.guidedDrills && (
            <div className="flex items-center justify-between bg-white px-5 py-2.5 rounded-2xl border border-purple-100 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-black text-[#6d28d9] uppercase tracking-wider text-[11px]">
                  Guided Drill {guidedIndex + 1} of {lesson.guidedDrills.length}:
                </span>
                <span className="font-bold text-slate-800">
                  {lesson.guidedDrills[guidedIndex].title}
                </span>
              </div>
              <div className="flex items-center gap-1">
                {lesson.guidedDrills.map((_, i) => (
                  <span
                    key={i}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === guidedIndex
                        ? "bg-[#6d28d9] w-4"
                        : i < guidedIndex
                        ? "bg-purple-300"
                        : "bg-slate-200"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {currentStep === "independent" && lesson.independentDrills && (
            <div className="flex items-center justify-between bg-white px-5 py-2.5 rounded-2xl border border-purple-100 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-black text-[#6d28d9] uppercase tracking-wider text-[11px]">
                  Independent Drill {independentIndex + 1} of {lesson.independentDrills.length}:
                </span>
                <span className="font-bold text-slate-800">
                  {lesson.independentDrills[independentIndex].title}
                </span>
              </div>
              <div className="flex items-center gap-1">
                {lesson.independentDrills.map((_, i) => (
                  <span
                    key={i}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === independentIndex
                        ? "bg-[#6d28d9] w-4"
                        : i < independentIndex
                        ? "bg-purple-300"
                        : "bg-slate-200"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {currentStep === "challenge" && (
            <div className="flex items-center justify-between bg-amber-50/80 px-5 py-2.5 rounded-2xl border border-amber-200 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-black text-amber-800 uppercase tracking-wider text-[11px]">
                  🏆 Final Stage Challenge:
                </span>
                <span className="font-bold text-slate-800">
                  Target {targetWpm} WPM • Min {minAccuracy}% Accuracy
                </span>
              </div>
              <span className="text-[10px] font-extrabold text-amber-800 bg-amber-100/90 px-2 py-0.5 rounded-md">
                Graded Test
              </span>
            </div>
          )}

          {/* Interactive Typing Surface */}
          <div className="relative flex flex-col bg-white rounded-3xl border border-purple-100 shadow-[0_8px_30px_rgba(109,40,217,0.04)] overflow-hidden">
            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-purple-50">
              <div
                className="h-full bg-gradient-to-r from-[#6d28d9] to-[#8b5cf6] transition-all duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Click-to-focus Typing Container */}
            <div
              ref={containerRef}
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onClick={focusTypingInput}
              className="relative flex flex-col items-center justify-center min-h-[190px] px-6 py-8 md:px-10 md:py-9 cursor-text select-none outline-none"
            >
              {/* Target Text Render */}
              <div className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-wide leading-relaxed text-center max-w-4xl font-mono">
                {currentTargetText.split("").map((char, index) => {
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

              {/* Live Telemetry Bar */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-black text-slate-400 uppercase tracking-widest">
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
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    resetSession(currentTargetText);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-[#6d28d9] border border-purple-200/70 transition-colors cursor-pointer normal-case tracking-normal font-bold text-xs"
                >
                  ↻ Restart (Tab)
                </button>
              </div>

              {/* Seamless Continue Overlay on Drill Completion */}
              {isDrillComplete && currentStep !== "challenge" && (
                <div className="mt-6 flex flex-col items-center gap-2 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 animate-fade-in w-full max-w-md">
                  <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-sm">
                    <span>✓</span>
                    <span>Exercise Complete! Excellent precision.</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextAction();
                    }}
                    className="w-full mt-1 py-3 px-5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-black shadow-md shadow-emerald-600/20 cursor-pointer flex items-center justify-center gap-2"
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

          {/* Dynamic Virtual Keyboard Visualizer */}
          <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-[0_8px_30px_rgba(109,40,217,0.04)]">
            <VirtualKeyboard activeKey={activeKey} wrongKey={wrongKey} />
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractiveLessonPlayer;
