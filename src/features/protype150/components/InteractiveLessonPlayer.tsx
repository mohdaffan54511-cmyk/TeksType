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

// Helper: Repeats drill patterns until they fill 2-3 full lines (~75 characters)
const ensureFullLineText = (rawText: string, minLength = 70): string => {
  if (!rawText) return "";
  const trimmed = rawText.trim();
  if (trimmed.length >= minLength) return trimmed;
  let filled = trimmed;
  while (filled.length < minLength) {
    filled += " " + trimmed;
  }
  return filled;
};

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

  // Derive target text and ensure full line width
  const currentTargetText = useMemo(() => {
    let baseText = "";
    if (currentStep === "guided") {
      baseText = lesson.guidedDrills?.[guidedIndex]?.text || lesson.text;
    } else if (currentStep === "independent") {
      baseText = lesson.independentDrills?.[independentIndex]?.text || lesson.text;
    } else if (currentStep === "challenge") {
      baseText = lesson.finalChallenge?.text || lesson.text;
    }
    // Ensures text fills the container line from left to right
    return ensureFullLineText(baseText, 70);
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

      let text = "";
      if (step === "guided") {
        text = lesson.guidedDrills?.[guidedIndex]?.text || lesson.text;
      } else if (step === "independent") {
        text = lesson.independentDrills?.[independentIndex]?.text || lesson.text;
      } else if (step === "challenge") {
        text = lesson.finalChallenge?.text || lesson.text;
      }
      resetSession(ensureFullLineText(text, 70));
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
        resetSession(ensureFullLineText(lesson.guidedDrills![nextIdx].text, 70));
      } else {
        navigateToStep("independent");
      }
    } else if (currentStep === "independent") {
      const maxIndep = lesson.independentDrills?.length || 1;
      if (independentIndex < maxIndep - 1) {
        const nextIdx = independentIndex + 1;
        setIndependentIndex(nextIdx);
        resetSession(ensureFullLineText(lesson.independentDrills![nextIdx].text, 70));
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
  const liveWpm =
    startTime && elapsedSeconds > 0
      ? calculateNetWpm(userInput.length, totalErrors, elapsedSeconds)
      : 0;
  const liveAccuracy =
    userInput.length > 0 ? calculateAccuracy(userInput.length, totalErrors) : 100;

  const currentStepConfig = LESSON_STEPS.find((s) => s.id === currentStep) || LESSON_STEPS[0];

  const currentDrillTitle =
    currentStep === "guided"
      ? lesson.guidedDrills?.[guidedIndex]?.title || "Guided Practice"
      : currentStep === "independent"
      ? lesson.independentDrills?.[independentIndex]?.title || "Independent Practice"
      : "Stage Certification Challenge";

  const totalDrillsInPhase =
    currentStep === "guided"
      ? lesson.guidedDrills?.length || 1
      : currentStep === "independent"
      ? lesson.independentDrills?.length || 1
      : 1;

  const activeDrillIndex =
    currentStep === "guided" ? guidedIndex : currentStep === "independent" ? independentIndex : 0;

  // Split words for natural word-by-word wrapping
  const wordsList = useMemo(() => {
    return currentTargetText.split(" ");
  }, [currentTargetText]);

  return (
    <div className="w-full flex flex-col gap-3.5">
      {/* ============================================================ */}
      {/* 1. TYPEPERFECTLY UNIFIED CARD                                */}
      {/* ============================================================ */}
      <div className="relative flex flex-col bg-white rounded-3xl border border-purple-100 shadow-[0_8px_30px_rgba(109,40,217,0.04)] overflow-hidden">
        
        {/* Top Header Strip */}
        <div className="px-6 py-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          {/* Mode Tag */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-[#6d28d9]">
              STEP {currentStepConfig.stepNumber}: {currentStepConfig.label.toUpperCase()}
            </span>
            {(currentStep === "guided" || currentStep === "independent") && (
              <>
                <span className="text-slate-300">•</span>
                <span className="text-xs font-bold text-slate-700">{currentDrillTitle}</span>
                {totalDrillsInPhase > 1 && (
                  <span className="text-[10px] font-bold text-[#6d28d9] bg-purple-50 px-2 py-0.5 rounded-full border border-purple-100">
                    {activeDrillIndex + 1}/{totalDrillsInPhase}
                  </span>
                )}
              </>
            )}
          </div>

          {/* Quick Steps & Controls */}
          <div className="flex items-center gap-2 text-xs font-bold">
            <div className="hidden sm:flex items-center gap-1 bg-slate-50 p-1 rounded-xl border border-slate-200/60">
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
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                      isCurrent
                        ? "bg-[#6d28d9] text-white shadow-xs"
                        : isDone
                        ? "text-[#6d28d9] hover:bg-purple-100/60 cursor-pointer"
                        : "text-slate-400 cursor-default"
                    }`}
                  >
                    {isDone ? "✓ " : ""}{s.label}
                  </button>
                );
              })}
            </div>

            {(currentStep === "guided" || currentStep === "independent") && (
              <button
                type="button"
                onClick={() => navigateToStep("challenge")}
                className="text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-3 py-1 rounded-xl transition-all cursor-pointer font-bold text-xs"
              >
                Skip to Challenge →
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
                className="text-slate-400 hover:text-slate-700 px-2 py-1 text-xs font-semibold cursor-pointer"
              >
                ← Back
              </button>
            )}
          </div>
        </div>

        {/* ============================================================ */}
        {/* STEP 1: LEARN                                                */}
        {/* ============================================================ */}
        {currentStep === "learn" && (
          <div className="p-8 sm:p-10 flex flex-col justify-between min-h-[300px]">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#6d28d9] bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                Core Lesson Concept
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-2.5">
                {lesson.learn?.concept || lesson.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mt-3 mb-6 max-w-3xl">
                {lesson.learn?.explanation || lesson.instructions}
              </p>

              <div className="bg-purple-50/60 rounded-2xl p-5 border border-purple-100 max-w-2xl">
                <h4 className="text-[11px] font-black uppercase tracking-wider text-[#6d28d9] mb-2.5">
                  Technique &amp; Posture Checklist
                </h4>
                <ul className="space-y-2 text-xs font-medium text-slate-700">
                  {(
                    lesson.learn?.tips || [
                      "Sit upright with both feet flat on the floor.",
                      "Keep wrists hovering gently above the keyboard deck.",
                      "Strike each key lightly with springy fingertip taps.",
                    ]
                  ).map((tip, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-[#6d28d9] font-bold">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-slate-100 mt-6 text-xs">
              <span className="text-slate-400 font-semibold hidden sm:inline">
                Press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border text-slate-600 font-mono text-[10px]">Enter</kbd> to continue
              </span>
              <button
                type="button"
                onClick={handleNextAction}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white text-xs font-black shadow-md shadow-purple-500/20 transition-all cursor-pointer flex items-center gap-2 hover:scale-[1.01]"
              >
                <span>Next: Demonstration</span>
                <span>→</span>
              </button>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* STEP 2: DEMONSTRATION                                        */}
        {/* ============================================================ */}
        {currentStep === "demo" && (
          <div className="p-8 sm:p-10 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#6d28d9] bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                  Finger Placement
                </span>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">
                  Keyboard Alignment
                </h2>
              </div>
              <span className="text-xs font-bold text-[#6d28d9] bg-purple-50 px-3 py-1 rounded-xl border border-purple-200">
                Assigned: {lesson.demonstration?.primaryFinger || "Index Finger"}
              </span>
            </div>

            <p className="text-xs text-slate-600 font-medium leading-relaxed max-w-2xl">
              {lesson.demonstration?.postureTip ||
                "Observe the active keys on the keyboard below. Rest your index fingers gently on the F and J bumps."}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs">
              <button
                type="button"
                onClick={() => navigateToStep("learn")}
                className="text-slate-400 hover:text-slate-700 cursor-pointer font-semibold"
              >
                ← Back
              </button>
              <div className="flex items-center gap-3">
                <span className="text-slate-400 font-semibold hidden sm:inline">
                  Press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border text-slate-600 font-mono text-[10px]">Enter</kbd> to type
                </span>
                <button
                  type="button"
                  onClick={handleNextAction}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white text-xs font-black shadow-md shadow-purple-500/20 transition-all cursor-pointer flex items-center gap-2 hover:scale-[1.01]"
                >
                  <span>Start Practice</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* STEPS 3, 4, 5: FULL-WIDTH CONTINUOUS TYPING FLOW             */}
        {/* ============================================================ */}
        {(currentStep === "guided" || currentStep === "independent" || currentStep === "challenge") && (
          <div
            ref={containerRef}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onClick={focusTypingInput}
            className="relative flex flex-col items-center justify-center min-h-[180px] px-8 py-8 md:px-12 md:py-9 cursor-text select-none outline-none"
          >
            {/* Live Metrics Header Bar */}
            <div className="w-full max-w-4xl flex items-center justify-between mb-5 pb-3 border-b border-slate-100/90 text-xs font-semibold">
              <div className="flex items-center gap-6">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">WPM:</span>
                  <span className="text-base font-black text-[#6d28d9]">{liveWpm}</span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">ACC:</span>
                  <span className="text-base font-black text-emerald-600">{liveAccuracy}%</span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">TIME:</span>
                  <span className="text-base font-black text-amber-500">{elapsedSeconds}s</span>
                </div>
              </div>

              <div className="text-xs font-bold text-slate-400">
                Target: <span className="text-slate-700">{targetWpm} WPM</span> • Min: <span className="text-slate-700">{minAccuracy}%</span>
              </div>
            </div>

            {/* FULL-LINE TYPOGRAPHY: Fills width across multiple continuous lines */}
            <div className="w-full max-w-4xl flex flex-wrap items-baseline gap-x-3 gap-y-3 text-2xl sm:text-3xl md:text-[34px] font-bold tracking-normal leading-[1.8] text-left select-none font-sans">
              {(() => {
                let cumulativeCharIndex = 0;

                return wordsList.map((word, wordIndex) => {
                  const wordChars = word.split("");
                  const wordStart = cumulativeCharIndex;
                  const wordLength = wordChars.length;
                  cumulativeCharIndex += wordLength + 1; // +1 for trailing space

                  return (
                    <span key={wordIndex} className="inline-flex items-baseline whitespace-nowrap">
                      {wordChars.map((char, charIdx) => {
                        const globalCharIndex = wordStart + charIdx;
                        const isCurrent = globalCharIndex === userInput.length;
                        const isTyped = globalCharIndex < userInput.length;
                        const isCorrect = isTyped && userInput[globalCharIndex] === char;
                        const isWrong = isTyped && userInput[globalCharIndex] !== char;

                        // TypePerfectly True Palette:
                        // Correct: Electric Purple #6d28d9
                        // Wrong: Crimson Red #dc2626
                        // Upcoming: Crisp Slate-Grey #50617a
                        let colorClass = "text-[#50617a]";
                        if (isCorrect) colorClass = "text-[#6d28d9]";
                        if (isWrong) colorClass = "text-rose-600 bg-rose-100 rounded px-0.5";

                        return (
                          <span key={charIdx} className={`relative ${colorClass}`}>
                            {isCurrent && (
                              <span className="absolute -left-[2px] top-[10%] bottom-[10%] w-[3px] bg-[#6d28d9] rounded-full animate-pulse shadow-[0_0_8px_rgba(109,40,217,0.7)]" />
                            )}
                            {char}
                          </span>
                        );
                      })}

                      {/* Space between words */}
                      {wordIndex < wordsList.length - 1 && (() => {
                        const spaceIndex = wordStart + wordLength;
                        const isSpaceCurrent = spaceIndex === userInput.length;
                        const isSpaceWrong = spaceIndex < userInput.length && userInput[spaceIndex] !== " ";

                        return (
                          <span className="relative inline-block w-2 sm:w-2.5 text-transparent">
                            {isSpaceCurrent && (
                              <span className="absolute left-0 top-[10%] bottom-[10%] w-[3px] bg-[#6d28d9] rounded-full animate-pulse" />
                            )}
                            {isSpaceWrong && (
                              <span className="absolute inset-0 bg-rose-200 rounded" />
                            )}
                            &nbsp;
                          </span>
                        );
                      })()}
                    </span>
                  );
                });
              })()}
            </div>

            {/* Bottom Footer: Legend + Restart Session Button */}
            <div className="w-full max-w-4xl mt-8 pt-4 border-t border-slate-100/90 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#6d28d9]" />
                  <span>Correct</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span>Wrong</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#50617a]" />
                  <span>Upcoming</span>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  resetSession(currentTargetText);
                }}
                className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] hover:from-[#5b21b6] hover:to-[#6d28d9] text-white text-xs font-black uppercase tracking-wider shadow-[0_6px_16px_rgba(109,40,217,0.22)] transition-all cursor-pointer flex items-center gap-2 hover:scale-[1.02]"
              >
                <span>RESTART SESSION</span>
                <kbd className="px-1.5 py-0.5 rounded bg-white/20 text-white font-mono text-[10px]">
                  Tab
                </kbd>
              </button>
            </div>

            {/* Drill Complete Notification Banner */}
            {isDrillComplete && currentStep !== "challenge" && (
              <div className="mt-5 flex items-center justify-between gap-4 p-3.5 px-5 rounded-2xl bg-emerald-50 border border-emerald-200/80 w-full max-w-4xl animate-fade-in">
                <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-xs">
                  <span className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px]">
                    ✓
                  </span>
                  <span>Exercise Complete! Keystrokes clean and accurate.</span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNextAction();
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-sm cursor-pointer flex items-center gap-1.5"
                >
                  <span>Continue Next</span>
                  <kbd className="px-1 py-0.2 rounded bg-white/20 text-white font-mono text-[10px]">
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
      <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-[0_8px_30px_rgba(109,40,217,0.03)]">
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
