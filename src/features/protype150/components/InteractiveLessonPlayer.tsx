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
  { id: "learn", stepNumber: 1, label: "learn" },
  { id: "demo", stepNumber: 2, label: "demo" },
  { id: "guided", stepNumber: 3, label: "guided" },
  { id: "independent", stepNumber: 4, label: "independent" },
  { id: "challenge", stepNumber: 5, label: "challenge" },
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
      : "Stage Challenge";

  const totalDrillsInPhase =
    currentStep === "guided"
      ? lesson.guidedDrills?.length || 1
      : currentStep === "independent"
      ? lesson.independentDrills?.length || 1
      : 1;

  const activeDrillIndex =
    currentStep === "guided" ? guidedIndex : currentStep === "independent" ? independentIndex : 0;

  // Split target text into word tokens so words wrap naturally as whole units
  const wordsList = useMemo(() => {
    return currentTargetText.split(" ");
  }, [currentTargetText]);

  return (
    <div className="w-full flex flex-col gap-3">
      {/* ============================================================ */}
      {/* 1. MONKEYTYPE-INSPIRED QUIET STUDIO CARD                    */}
      {/* ============================================================ */}
      <div className="relative flex flex-col bg-white rounded-2xl border border-slate-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] overflow-hidden">
        
        {/* Subtle Top Control Bar (Monkeytype style) */}
        <div className="px-5 py-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Step Pills */}
          <div className="flex items-center gap-1">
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
                  className={`px-3 py-1 rounded-md font-mono text-xs transition-colors cursor-pointer ${
                    isCurrent
                      ? "text-[#6d28d9] font-bold bg-purple-50"
                      : isDone
                      ? "text-slate-600 hover:text-slate-900"
                      : "text-slate-300 hover:text-slate-400"
                  }`}
                >
                  {isDone ? "✓ " : ""}{s.label}
                </button>
              );
            })}
          </div>

          {/* Right Sub-info / Fast Skip */}
          <div className="flex items-center gap-3 font-mono text-slate-400 text-xs">
            {(currentStep === "guided" || currentStep === "independent") && (
              <>
                <span>
                  {currentDrillTitle} ({activeDrillIndex + 1}/{totalDrillsInPhase})
                </span>
                <span className="text-slate-200">•</span>
                <button
                  type="button"
                  onClick={() => navigateToStep("challenge")}
                  className="text-slate-500 hover:text-[#6d28d9] transition-colors cursor-pointer"
                >
                  skip to challenge →
                </button>
              </>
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
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                ← back
              </button>
            )}
          </div>
        </div>

        {/* ============================================================ */}
        {/* STEP 1: LEARN (Clean Minimal Prose)                          */}
        {/* ============================================================ */}
        {currentStep === "learn" && (
          <div className="p-8 sm:p-10 flex flex-col justify-between min-h-[300px]">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                01 / concept
              </span>
              <h2 className="text-2xl font-bold text-slate-800 tracking-tight mt-1.5 font-sans">
                {lesson.learn?.concept || lesson.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mt-3 mb-6 max-w-2xl font-sans">
                {lesson.learn?.explanation || lesson.instructions}
              </p>

              <div className="rounded-xl p-4 bg-slate-50 border border-slate-100 max-w-xl">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 block mb-2 font-semibold">
                  technique checklist
                </span>
                <ul className="space-y-1.5 text-xs text-slate-600 font-sans">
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

            <div className="flex items-center justify-between pt-6 border-t border-slate-100 mt-6 font-mono text-xs">
              <span className="text-slate-400 hidden sm:inline">
                press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border text-slate-600">enter</kbd> to continue
              </span>
              <button
                type="button"
                onClick={handleNextAction}
                className="px-5 py-2.5 rounded-lg bg-[#6d28d9] hover:bg-[#5b21b6] text-white text-xs font-sans font-semibold transition-all cursor-pointer"
              >
                Next: Demonstration →
              </button>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* STEP 2: DEMONSTRATION (Natural Clean Layout)                  */}
        {/* ============================================================ */}
        {currentStep === "demo" && (
          <div className="p-8 sm:p-10 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                  02 / placement
                </span>
                <h2 className="text-2xl font-bold text-slate-800 tracking-tight mt-1 font-sans">
                  Finger Alignment
                </h2>
              </div>
              <span className="text-xs font-mono text-[#6d28d9] bg-purple-50 px-2.5 py-1 rounded-md border border-purple-100">
                assigned: {lesson.demonstration?.primaryFinger || "Index"}
              </span>
            </div>

            <p className="text-xs text-slate-600 font-sans leading-relaxed max-w-2xl">
              {lesson.demonstration?.postureTip ||
                "Observe the active keys on the keyboard below. Rest your index fingers gently on the F and J bumps."}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100 font-mono text-xs">
              <button
                type="button"
                onClick={() => navigateToStep("learn")}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                ← back
              </button>
              <div className="flex items-center gap-3">
                <span className="text-slate-400 hidden sm:inline">
                  press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border text-slate-600">enter</kbd> to type
                </span>
                <button
                  type="button"
                  onClick={handleNextAction}
                  className="px-5 py-2.5 rounded-lg bg-[#6d28d9] hover:bg-[#5b21b6] text-white text-xs font-sans font-semibold transition-all cursor-pointer"
                >
                  Start Practice →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* STEPS 3, 4, 5: MONKEYTYPE-STYLE NATURAL FLOW ARENA           */}
        {/* ============================================================ */}
        {(currentStep === "guided" || currentStep === "independent" || currentStep === "challenge") && (
          <div
            ref={containerRef}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onClick={focusTypingInput}
            className="relative flex flex-col items-center justify-center min-h-[200px] px-8 py-12 md:px-14 md:py-14 cursor-text select-none outline-none"
          >
            {/* Natural Monkeytype Word-by-Word Flow */}
            <div className="w-full max-w-3xl flex flex-wrap gap-x-5 gap-y-3 font-mono text-2xl sm:text-3xl tracking-normal leading-relaxed justify-start text-left select-none">
              {(() => {
                let cumulativeCharIndex = 0;

                return wordsList.map((word, wordIndex) => {
                  const wordChars = word.split("");
                  const wordStart = cumulativeCharIndex;
                  const wordLength = wordChars.length;
                  cumulativeCharIndex += wordLength + 1; // +1 for the space

                  return (
                    <span key={wordIndex} className="inline-flex items-baseline relative">
                      {wordChars.map((char, charIdx) => {
                        const globalCharIndex = wordStart + charIdx;
                        const isCurrent = globalCharIndex === userInput.length;
                        const isTyped = globalCharIndex < userInput.length;
                        const isCorrect = isTyped && userInput[globalCharIndex] === char;
                        const isWrong = isTyped && userInput[globalCharIndex] !== char;

                        let colorClass = "text-slate-400";
                        if (isCorrect) colorClass = "text-slate-800 font-medium";
                        if (isWrong) colorClass = "text-red-500 font-medium underline";

                        return (
                          <span key={charIdx} className={`relative ${colorClass}`}>
                            {/* Monkeytype Smooth 2px Vertical Caret */}
                            {isCurrent && (
                              <span className="absolute -left-[1px] top-[10%] bottom-[10%] w-[2px] bg-[#6d28d9] rounded-sm animate-pulse" />
                            )}
                            {char}
                          </span>
                        );
                      })}

                      {/* Render space character at the end of word */}
                      {wordIndex < wordsList.length - 1 && (() => {
                        const spaceIndex = wordStart + wordLength;
                        const isSpaceCurrent = spaceIndex === userInput.length;
                        const isSpaceTyped = spaceIndex < userInput.length;
                        const isSpaceWrong = isSpaceTyped && userInput[spaceIndex] !== " ";

                        return (
                          <span className="relative inline-block w-2 text-transparent">
                            {isSpaceCurrent && (
                              <span className="absolute -left-[1px] top-[10%] bottom-[10%] w-[2px] bg-[#6d28d9] rounded-sm animate-pulse" />
                            )}
                            {isSpaceWrong && (
                              <span className="absolute inset-0 bg-red-200/80 rounded-xs" />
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

            {/* Minimalist Monkeytype Bottom Action Bar */}
            <div className="mt-10 flex items-center gap-6 font-mono text-xs text-slate-400">
              <div className="flex items-center gap-5">
                <span>
                  <strong className="text-slate-700 font-semibold">{liveWpm}</strong> wpm
                </span>
                <span>
                  <strong className="text-slate-700 font-semibold">{liveAccuracy}%</strong> acc
                </span>
                <span>
                  <strong className="text-slate-700 font-semibold">{elapsedSeconds}s</strong>
                </span>
              </div>

              <span className="text-slate-200">|</span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  resetSession(currentTargetText);
                }}
                className="hover:text-slate-700 transition-colors cursor-pointer flex items-center gap-1.5"
                title="Restart exercise"
              >
                <span>restart</span>
                <kbd className="px-1 py-0.2 bg-slate-100 rounded text-[10px] text-slate-500 border border-slate-200">
                  tab
                </kbd>
              </button>
            </div>

            {/* Sub-Drill Advance Action (When drill finishes) */}
            {isDrillComplete && currentStep !== "challenge" && (
              <div className="mt-6 flex items-center gap-3 p-3 px-5 rounded-xl bg-slate-50 border border-slate-200 animate-fade-in font-mono text-xs">
                <span className="text-emerald-600 font-bold">✓ completed</span>
                <span className="text-slate-300">•</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNextAction();
                  }}
                  className="text-[#6d28d9] font-bold hover:underline flex items-center gap-1.5 cursor-pointer"
                >
                  <span>continue next</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-purple-50 text-[#6d28d9] border border-purple-200 text-[10px]">
                    enter ↵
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
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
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
