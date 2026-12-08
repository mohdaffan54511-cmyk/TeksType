import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { Lesson, LessonResult } from "../types/lessonTypes";

// Zero-Dependency Modern SVG Icons
const GaugeIcon = ({ className = "w-6 h-6 text-purple-600" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 14 4-4" />
    <path d="M3.34 19a10 10 0 1 1 17.32 0" />
  </svg>
);

const CircleCheckIcon = ({ className = "w-6 h-6 text-emerald-600" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const TimerIcon = ({ className = "w-6 h-6 text-amber-600" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="10" x2="14" y1="2" y2="2" />
    <line x1="12" x2="15" y1="14" y2="11" />
    <circle cx="12" cy="14" r="8" />
  </svg>
);

const ArrowRightIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const RotateCcwIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </svg>
);

interface InteractiveLessonPlayerProps {
  lesson: Lesson;
  soundEnabled: boolean;
  onComplete: (result: LessonResult) => void;
  onRestart?: () => void;
  onSelectLessonRequest?: () => void;
}

type StepType = "learn" | "demonstration" | "guided" | "independent" | "challenge";

const STEPS: { key: StepType; label: string; number: number }[] = [
  { key: "learn", label: "Learn", number: 1 },
  { key: "demonstration", label: "Demonstration", number: 2 },
  { key: "guided", label: "Guided", number: 3 },
  { key: "independent", label: "Independent", number: 4 },
  { key: "challenge", label: "Challenge", number: 5 }
];

export const InteractiveLessonPlayer: React.FC<InteractiveLessonPlayerProps> = ({
  lesson,
  soundEnabled,
  onComplete,
  onRestart,
  onSelectLessonRequest
}) => {
  const [currentStep, setCurrentStep] = useState<StepType>("learn");
  const [drillIndex, setDrillIndex] = useState<number>(0);

  const [userInput, setUserInput] = useState<string>("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [errorCount, setErrorCount] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  const playClickSound = useCallback(
    (isError: boolean = false) => {
      if (!soundEnabled) return;
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = isError ? "sawtooth" : "sine";
        osc.frequency.setValueAtTime(isError ? 180 : 820, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.05);
      } catch {
        // audio fallback
      }
    },
    [soundEnabled]
  );

  const activeTargetText = useMemo(() => {
    if (currentStep === "guided") {
      const drills = lesson.guidedDrills;
      if (drills && drills.length > 0) {
        return drills[Math.min(drillIndex, drills.length - 1)].text;
      }
      return lesson.text;
    }
    if (currentStep === "independent") {
      const indep = lesson.independentDrills;
      if (indep && indep.length > 0) {
        return indep[Math.min(drillIndex, indep.length - 1)].text;
      }
      return lesson.text;
    }
    if (currentStep === "challenge") {
      return lesson.finalChallenge?.text || lesson.text;
    }
    return lesson.text;
  }, [lesson, currentStep, drillIndex]);

  const formattedTargetText = useMemo(() => {
    const raw = activeTargetText.trim();
    if (raw.length < 50) {
      return `${raw} ${raw} ${raw}`;
    }
    return raw;
  }, [activeTargetText]);

  const resetTypingState = useCallback(() => {
    setUserInput("");
    setStartTime(null);
    setElapsedSeconds(0);
    setErrorCount(0);
    setIsCompleted(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setTimeout(() => containerRef.current?.focus(), 50);
  }, []);

  const handleStepChange = (step: StepType) => {
    setCurrentStep(step);
    setDrillIndex(0);
    resetTypingState();
  };

  useEffect(() => {
    if (startTime && !isCompleted) {
      timerRef.current = window.setInterval(() => {
        setElapsedSeconds(Math.floor((Date.now() - startTime) / 1000));
      }, 200);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTime, isCompleted]);

  useEffect(() => {
    if (["guided", "independent", "challenge"].includes(currentStep)) {
      containerRef.current?.focus();
    }
  }, [currentStep, drillIndex]);

  const stats = useMemo(() => {
    const timeInMinutes = Math.max(elapsedSeconds / 60, 0.016);
    const typedWords = userInput.length / 5;
    const grossWpm = Math.round(typedWords / timeInMinutes) || 0;
    const accuracy =
      userInput.length > 0
        ? Math.max(0, Math.round(((userInput.length - errorCount) / userInput.length) * 100))
        : 100;

    return {
      wpm: grossWpm,
      accuracy,
      timeElapsed: elapsedSeconds
    };
  }, [userInput.length, errorCount, elapsedSeconds]);

  // Clean Direct Keystroke Handler (Zero Browser Autocomplete / Popups)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.altKey || e.metaKey) return;

    if (e.key === "Tab") {
      e.preventDefault();
      resetTypingState();
      return;
    }

    if (e.key === "Enter") {
      if (currentStep === "learn") {
        e.preventDefault();
        handleStepChange("demonstration");
        return;
      }
      if (currentStep === "demonstration") {
        e.preventDefault();
        handleStepChange("guided");
        return;
      }
      if (isCompleted) {
        e.preventDefault();
        if (currentStep === "guided") {
          const drills = lesson.guidedDrills || [];
          if (drillIndex < drills.length - 1) {
            setDrillIndex((prev) => prev + 1);
            resetTypingState();
          } else {
            handleStepChange("independent");
          }
        } else if (currentStep === "independent") {
          const indep = lesson.independentDrills || [];
          if (drillIndex < indep.length - 1) {
            setDrillIndex((prev) => prev + 1);
            resetTypingState();
          } else {
            handleStepChange("challenge");
          }
        }
        return;
      }
    }

    if (isCompleted) return;

    // Handle Backspace
    if (e.key === "Backspace") {
      e.preventDefault();
      if (userInput.length > 0) {
        playClickSound(false);
        setUserInput((prev) => prev.slice(0, -1));
      }
      return;
    }

    // Handle Single Printable Keystrokes (Letters, Numbers, Symbols, Space)
    if (e.key.length === 1) {
      if (e.key === " ") {
        e.preventDefault(); // Prevents page scrolling down on Space
      }

      const now = Date.now();
      if (!startTime) {
        setStartTime(now);
      }

      const currentIndex = userInput.length;
      if (currentIndex < formattedTargetText.length) {
        const expected = formattedTargetText[currentIndex];
        if (e.key !== expected) {
          setErrorCount((c) => c + 1);
          playClickSound(true);
        } else {
          playClickSound(false);
        }

        const nextVal = userInput + e.key;
        setUserInput(nextVal);

        if (nextVal.length >= formattedTargetText.length) {
          setIsCompleted(true);
          if (timerRef.current) clearInterval(timerRef.current);

          const finalWpm = stats.wpm;
          const finalAcc = stats.accuracy;
          const targetWpm = lesson.targetWpm || 15;
          const minAcc = lesson.minAccuracy || 95;
          const passed = finalWpm >= targetWpm && finalAcc >= minAcc;

          if (currentStep === "challenge") {
            onComplete({
              lessonId: lesson.id,
              netWpm: finalWpm,
              grossWpm: finalWpm,
              wpm: finalWpm,
              accuracy: finalAcc,
              passed,
              stars: passed ? 4 : 2,
              timeSpentSeconds: elapsedSeconds,
              errorsByChar: {},
              completedAt: new Date().toISOString()
            } as any);
          }
        }
      }
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="w-full bg-white rounded-3xl border border-purple-100 shadow-[0_10px_35px_rgba(109,40,217,0.06)] overflow-hidden transition-all duration-300">
      {/* Step Header & Segmented Pill Switcher */}
      <div className="px-6 md:px-8 py-5 border-b border-purple-50 flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-purple-50/50 via-white to-purple-50/30">
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-black uppercase tracking-widest text-[#6d28d9] bg-purple-100/80 px-4 py-1.5 rounded-full border border-purple-200/70 shadow-sm">
            STEP {STEPS.find((s) => s.key === currentStep)?.number}:{" "}
            {STEPS.find((s) => s.key === currentStep)?.label}
          </span>
        </div>

        {/* Larger & Modern Pill Segmented Control */}
        <div className="flex items-center bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200/70 shadow-inner">
          {STEPS.map((step) => {
            const isActive = currentStep === step.key;
            return (
              <button
                key={step.key}
                type="button"
                onClick={() => handleStepChange(step.key)}
                className={`text-xs md:text-sm font-extrabold px-4 md:px-5 py-2 rounded-xl transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white shadow-[0_4px_14px_rgba(109,40,217,0.35)] scale-[1.02]"
                    : "text-slate-500 hover:text-slate-900 hover:bg-white/70"
                }`}
              >
                {step.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 1: Learn View */}
      {currentStep === "learn" && (
        <div className="p-7 md:p-10 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#6d28d9] bg-purple-50 px-3.5 py-1.5 rounded-full border border-purple-200/70 mb-3 shadow-sm">
              ✦ Core Lesson Concept
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-snug">
              {lesson.learn?.concept || lesson.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mt-3 max-w-3xl">
              {lesson.learn?.explanation || lesson.instructions}
            </p>
          </div>

          {lesson.learn?.tips && lesson.learn.tips.length > 0 && (
            <div className="bg-purple-50/60 rounded-3xl p-6 md:p-7 border border-purple-100">
              <h3 className="text-xs font-black uppercase tracking-widest text-[#6d28d9] mb-4 flex items-center gap-2">
                ✓ Technique & Posture Checklist
              </h3>
              <ul className="space-y-3">
                {lesson.learn.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="w-2 h-2 rounded-full bg-[#6d28d9] mt-2 flex-shrink-0" />
                    <span className="leading-relaxed font-medium">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-4 flex items-center justify-between border-t border-slate-100">
            <span className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
              Press <kbd className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md border border-slate-200 font-mono text-[11px] shadow-sm">Enter</kbd> to continue
            </span>
            <button
              type="button"
              onClick={() => handleStepChange("demonstration")}
              className="bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white text-xs md:text-sm font-black py-3.5 px-7 rounded-2xl shadow-[0_8px_25px_rgba(109,40,217,0.28)] hover:shadow-[0_10px_30px_rgba(109,40,217,0.38)] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Next: Demonstration</span>
              <ArrowRightIcon />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Demonstration View */}
      {currentStep === "demonstration" && (
        <div className="p-7 md:p-10 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#6d28d9] bg-purple-50 px-3.5 py-1.5 rounded-full border border-purple-200/70 mb-3 shadow-sm">
              ⌨️ Finger Assignment & Placement
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
              {lesson.demonstration?.primaryFinger || "Home Row Anchors"}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mt-2.5">
              {lesson.demonstration?.postureTip || "Maintain home row stationing while fingers articulate to their target keys."}
            </p>
          </div>

          <div className="bg-slate-50/80 rounded-3xl p-7 border border-slate-200/80">
            <span className="text-xs font-black uppercase tracking-widest text-slate-400 block mb-4">
              Target Key Targets for this Lesson
            </span>
            <div className="flex flex-wrap gap-3">
              {lesson.allowedKeys?.map((k, i) => (
                <span
                  key={i}
                  className="w-12 h-12 rounded-2xl bg-white border border-purple-200 text-slate-900 font-mono font-black text-base flex items-center justify-center shadow-sm"
                >
                  {k === " " ? "␣" : k}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between border-t border-slate-100">
            <span className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
              Press <kbd className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md border border-slate-200 font-mono text-[11px] shadow-sm">Enter</kbd> to start guided drills
            </span>
            <button
              type="button"
              onClick={() => handleStepChange("guided")}
              className="bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white text-xs md:text-sm font-black py-3.5 px-7 rounded-2xl shadow-[0_8px_25px_rgba(109,40,217,0.28)] hover:shadow-[0_10px_30px_rgba(109,40,217,0.38)] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Begin Guided Drills</span>
              <ArrowRightIcon />
            </button>
          </div>
        </div>
      )}

      {/* Steps 3, 4, 5: Interactive Typing Practice (WPM, ACC, TIME) */}
      {["guided", "independent", "challenge"].includes(currentStep) && (
        <div className="p-6 md:p-8 space-y-6">
          {/* Proportional & Prominent Stats Cards */}
          <div className="grid grid-cols-3 gap-4 md:gap-5">
            {/* WPM Stat Card */}
            <div className="bg-white rounded-2xl p-4 md:p-5 border border-purple-100 shadow-[0_4px_16px_rgba(109,40,217,0.04)] flex items-center gap-4 transition-all hover:border-purple-200">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-purple-50 border border-purple-200/80 flex items-center justify-center text-[#6d28d9] flex-shrink-0 shadow-sm">
                <GaugeIcon />
              </div>
              <div className="min-w-0">
                <span className="block text-[11px] font-black uppercase tracking-widest text-slate-400 truncate">
                  WPM SPEED
                </span>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <span className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight font-mono">
                    {stats.wpm}
                  </span>
                  <span className="text-xs font-black text-[#6d28d9] uppercase tracking-wide">WPM</span>
                </div>
              </div>
            </div>

            {/* Accuracy Stat Card */}
            <div className="bg-white rounded-2xl p-4 md:p-5 border border-emerald-100 shadow-[0_4px_16px_rgba(16,185,129,0.04)] flex items-center gap-4 transition-all hover:border-emerald-200">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-emerald-600 flex-shrink-0 shadow-sm">
                <CircleCheckIcon />
              </div>
              <div className="min-w-0">
                <span className="block text-[11px] font-black uppercase tracking-widest text-slate-400 truncate">
                  ACCURACY
                </span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight font-mono">
                    {stats.accuracy}
                  </span>
                  <span className="text-sm font-black text-emerald-600">%</span>
                </div>
              </div>
            </div>

            {/* Time Stat Card */}
            <div className="bg-white rounded-2xl p-4 md:p-5 border border-amber-100 shadow-[0_4px_16px_rgba(245,158,11,0.04)] flex items-center gap-4 transition-all hover:border-amber-200">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-amber-600 flex-shrink-0 shadow-sm">
                <TimerIcon />
              </div>
              <div className="min-w-0">
                <span className="block text-[11px] font-black uppercase tracking-widest text-slate-400 truncate">
                  ELAPSED TIME
                </span>
                <div className="flex items-baseline mt-0.5">
                  <span className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight font-mono">
                    {formatTime(stats.timeElapsed)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Focusable Typing Studio (NO INPUT TAG = NO POPUPS) */}
          <div
            ref={containerRef}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onClick={() => containerRef.current?.focus()}
            className="relative bg-slate-50/70 rounded-3xl p-8 md:p-12 border-2 border-purple-100/90 focus:border-purple-400 focus:outline-none min-h-[200px] md:min-h-[230px] flex items-center justify-start cursor-text select-none overflow-hidden transition-all shadow-inner"
          >
            {/* High Readability Typography with Glowing Caret Bar */}
            <div className="text-2xl sm:text-3xl md:text-[32px] font-mono leading-[2.1] tracking-wider break-words max-w-4xl">
              {formattedTargetText.split("").map((char, index) => {
                let colorClass = "text-slate-400"; // high visibility pending text
                const userChar = userInput[index];

                if (index < userInput.length) {
                  if (userChar === char) {
                    colorClass = "text-[#6d28d9] font-black"; // correct typed text
                  } else {
                    colorClass = "text-rose-600 bg-rose-100/90 rounded px-1 underline font-black"; // error
                  }
                }

                const isCurrent = index === userInput.length;

                return (
                  <span key={index} className={`${colorClass} relative transition-colors duration-75`}>
                    {isCurrent && (
                      <span className="absolute -left-[2px] top-1 bottom-1 w-[3px] bg-[#6d28d9] rounded-full shadow-[0_0_10px_rgba(109,40,217,0.8)] animate-pulse" />
                    )}
                    {char}
                  </span>
                );
              })}
            </div>
          </div>

          {isCompleted ? (
            <div className="bg-purple-50/80 border border-purple-200 rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center font-black text-lg shadow-md">
                  ✓
                </div>
                <div>
                  <h4 className="text-base font-black text-slate-900">Drill Completed Successfully!</h4>
                  <p className="text-xs md:text-sm text-slate-500 mt-0.5">
                    Speed: <span className="font-extrabold text-[#6d28d9]">{stats.wpm} WPM</span> | Accuracy:{" "}
                    <span className="font-extrabold text-emerald-600">{stats.accuracy}%</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={resetTypingState}
                  className="bg-white hover:bg-slate-50 text-slate-700 text-xs md:text-sm font-bold py-3 px-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcwIcon /> Retry
                </button>

                {currentStep === "guided" && (
                  <button
                    type="button"
                    onClick={() => {
                      const drills = lesson.guidedDrills || [];
                      if (drillIndex < drills.length - 1) {
                        setDrillIndex((prev) => prev + 1);
                        resetTypingState();
                      } else {
                        handleStepChange("independent");
                      }
                    }}
                    className="bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white text-xs md:text-sm font-black py-3 px-6 rounded-2xl shadow-md flex items-center gap-2 cursor-pointer hover:scale-[1.01]"
                  >
                    <span>Next Drill</span>
                    <ArrowRightIcon />
                  </button>
                )}

                {currentStep === "independent" && (
                  <button
                    type="button"
                    onClick={() => {
                      const indep = lesson.independentDrills || [];
                      if (drillIndex < indep.length - 1) {
                        setDrillIndex((prev) => prev + 1);
                        resetTypingState();
                      } else {
                        handleStepChange("challenge");
                      }
                    }}
                    className="bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white text-xs md:text-sm font-black py-3 px-6 rounded-2xl shadow-md flex items-center gap-2 cursor-pointer hover:scale-[1.01]"
                  >
                    <span>Take Final Challenge</span>
                    <ArrowRightIcon />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between text-xs md:text-sm text-slate-400 pt-1">
              <span>Click canvas or press any key to start typing</span>
              <button
                type="button"
                onClick={resetTypingState}
                className="hover:text-slate-700 flex items-center gap-1.5 font-bold cursor-pointer"
              >
                <RotateCcwIcon /> Reset Drill
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
