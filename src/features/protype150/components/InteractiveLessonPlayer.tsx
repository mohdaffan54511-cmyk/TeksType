import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { Lesson, LessonResult } from "../types/lessonTypes";

// Zero-Dependency Modern SVG Icons (Matches Lucide Design)
const GaugeIcon = ({ className = "w-5 h-5 text-purple-600" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 14 4-4" />
    <path d="M3.34 19a10 10 0 1 1 17.32 0" />
  </svg>
);

const CircleCheckIcon = ({ className = "w-5 h-5 text-emerald-600" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const TimerIcon = ({ className = "w-5 h-5 text-amber-600" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="10" x2="14" y1="2" y2="2" />
    <line x1="12" x2="15" y1="14" y2="11" />
    <circle cx="12" cy="14" r="8" />
  </svg>
);

const ArrowRightIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const RotateCcwIcon = ({ className = "w-3.5 h-3.5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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

  const inputRef = useRef<HTMLInputElement>(null);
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
        // audio context fallback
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
      inputRef.current?.focus();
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isCompleted) return;

    const val = e.target.value;
    if (!startTime) {
      setStartTime(Date.now());
    }

    const charIndex = val.length - 1;
    if (charIndex >= 0 && charIndex < formattedTargetText.length) {
      if (val[charIndex] !== formattedTargetText[charIndex]) {
        setErrorCount((prev) => prev + 1);
        playClickSound(true);
      } else {
        playClickSound(false);
      }
    }

    setUserInput(val);

    if (val.length >= formattedTargetText.length) {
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
          wpm: finalWpm,
          accuracy: finalAcc,
          passed,
          starsEarned: passed ? 4 : 2,
          completedAt: new Date().toISOString()
        });
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        if (currentStep === "learn") {
          e.preventDefault();
          handleStepChange("demonstration");
        } else if (currentStep === "demonstration") {
          e.preventDefault();
          handleStepChange("guided");
        } else if (isCompleted) {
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
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentStep, isCompleted, drillIndex, lesson, resetTypingState]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="w-full bg-white rounded-3xl border border-purple-100/90 shadow-[0_8px_32px_rgba(109,40,217,0.05)] overflow-hidden transition-all duration-300">
      {/* Step Header & Segmented Pill Switcher */}
      <div className="px-6 py-4 border-b border-purple-50 flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-purple-50/40 via-white to-purple-50/20">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-black uppercase tracking-widest text-[#6d28d9] bg-purple-100/70 px-3 py-1 rounded-full border border-purple-200/60">
            STEP {STEPS.find((s) => s.key === currentStep)?.number}:{" "}
            {STEPS.find((s) => s.key === currentStep)?.label}
          </span>
        </div>

        <div className="flex items-center bg-slate-100/80 p-1 rounded-2xl border border-slate-200/60">
          {STEPS.map((step) => {
            const isActive = currentStep === step.key;
            return (
              <button
                key={step.key}
                type="button"
                onClick={() => handleStepChange(step.key)}
                className={`text-xs font-bold px-3.5 py-1.5 rounded-xl transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#6d28d9] text-white shadow-[0_2px_10px_rgba(109,40,217,0.3)] scale-[1.02]"
                    : "text-slate-500 hover:text-slate-900 hover:bg-white/60"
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
        <div className="p-6 md:p-9 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#6d28d9] bg-purple-50 px-3 py-1 rounded-full border border-purple-200/70 mb-3">
              ✦ Core Lesson Concept
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-snug">
              {lesson.learn?.concept || lesson.title}
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed mt-3 max-w-3xl">
              {lesson.learn?.explanation || lesson.instructions}
            </p>
          </div>

          {lesson.learn?.tips && lesson.learn.tips.length > 0 && (
            <div className="bg-purple-50/50 rounded-2xl p-5 md:p-6 border border-purple-100/80">
              <h3 className="text-xs font-black uppercase tracking-widest text-[#6d28d9] mb-3 flex items-center gap-2">
                ✓ Technique & Posture Checklist
              </h3>
              <ul className="space-y-2.5">
                {lesson.learn.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6d28d9] mt-2 flex-shrink-0" />
                    <span className="leading-relaxed">{tip}</span>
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
              className="bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white text-xs font-black py-3 px-6 rounded-2xl shadow-[0_6px_20px_rgba(109,40,217,0.25)] hover:shadow-[0_8px_25px_rgba(109,40,217,0.35)] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Next: Demonstration</span>
              <ArrowRightIcon />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Demonstration View */}
      {currentStep === "demonstration" && (
        <div className="p-6 md:p-9 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#6d28d9] bg-purple-50 px-3 py-1 rounded-full border border-purple-200/70 mb-3">
              ⌨️ Finger Assignment & Placement
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
              {lesson.demonstration?.primaryFinger || "Home Row Anchors"}
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed mt-2.5">
              {lesson.demonstration?.postureTip || "Maintain home row stationing while fingers articulate to their target keys."}
            </p>
          </div>

          <div className="bg-slate-50/70 rounded-2xl p-6 border border-slate-200/70">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-3">
              Target Key Targets for this Lesson
            </span>
            <div className="flex flex-wrap gap-2.5">
              {lesson.allowedKeys?.map((k, i) => (
                <span
                  key={i}
                  className="w-10 h-10 rounded-xl bg-white border border-purple-200 text-slate-900 font-mono font-bold text-sm flex items-center justify-center shadow-sm"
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
              className="bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white text-xs font-black py-3 px-6 rounded-2xl shadow-[0_6px_20px_rgba(109,40,217,0.25)] hover:shadow-[0_8px_25px_rgba(109,40,217,0.35)] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center gap-2 cursor-pointer"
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
          <div className="grid grid-cols-3 gap-3 md:gap-4">
            {/* WPM Stat Card */}
            <div className="bg-white rounded-2xl p-3 md:p-4 border border-purple-100/90 shadow-[0_2px_12px_rgba(109,40,217,0.03)] flex items-center gap-3 transition-all hover:border-purple-200">
              <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200/70 flex items-center justify-center text-[#6d28d9] flex-shrink-0 shadow-sm">
                <GaugeIcon />
              </div>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">
                  WPM
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl md:text-2xl font-black text-slate-900 tracking-tight font-mono">
                    {stats.wpm}
                  </span>
                  <span className="text-[10px] font-extrabold text-[#6d28d9] uppercase">Speed</span>
                </div>
              </div>
            </div>

            {/* Accuracy Stat Card */}
            <div className="bg-white rounded-2xl p-3 md:p-4 border border-emerald-100/90 shadow-[0_2px_12px_rgba(16,185,129,0.03)] flex items-center gap-3 transition-all hover:border-emerald-200">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-emerald-600 flex-shrink-0 shadow-sm">
                <CircleCheckIcon />
              </div>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">
                  ACC
                </span>
                <div className="flex items-baseline gap-0.5">
                  <span className="text-xl md:text-2xl font-black text-slate-900 tracking-tight font-mono">
                    {stats.accuracy}
                  </span>
                  <span className="text-xs font-bold text-emerald-600">%</span>
                </div>
              </div>
            </div>

            {/* Time Stat Card */}
            <div className="bg-white rounded-2xl p-3 md:p-4 border border-amber-100/90 shadow-[0_2px_12px_rgba(245,158,11,0.03)] flex items-center gap-3 transition-all hover:border-amber-200">
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/70 flex items-center justify-center text-amber-600 flex-shrink-0 shadow-sm">
                <TimerIcon />
              </div>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">
                  TIME
                </span>
                <div className="flex items-baseline">
                  <span className="text-xl md:text-2xl font-black text-slate-900 tracking-tight font-mono">
                    {formatTime(stats.timeElapsed)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Typing Display Canvas */}
          <div
            onClick={() => inputRef.current?.focus()}
            className="relative bg-slate-50/50 rounded-2xl md:rounded-3xl p-6 md:p-8 border border-purple-100/80 min-h-[140px] flex items-center justify-start cursor-text select-none overflow-hidden"
          >
            <input
              ref={inputRef}
              type="text"
              value={userInput}
              onChange={handleInputChange}
              className="absolute inset-0 opacity-0 cursor-default"
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              spellCheck="false"
            />

            <div className="text-lg md:text-xl font-mono leading-relaxed tracking-wide break-words max-w-4xl">
              {formattedTargetText.split("").map((char, index) => {
                let colorClass = "text-slate-300";
                const userChar = userInput[index];

                if (index < userInput.length) {
                  if (userChar === char) {
                    colorClass = "text-[#6d28d9] font-bold";
                  } else {
                    colorClass = "text-rose-500 bg-rose-50 rounded px-0.5 underline font-bold";
                  }
                }

                const isCurrent = index === userInput.length;

                return (
                  <span key={index} className={`${colorClass} relative transition-colors duration-75`}>
                    {isCurrent && (
                      <span className="absolute -left-[1px] top-1 bottom-1 w-[2.5px] bg-[#6d28d9] rounded animate-pulse" />
                    )}
                    {char}
                  </span>
                );
              })}
            </div>
          </div>

          {isCompleted ? (
            <div className="bg-purple-50/70 border border-purple-200/80 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold">
                  ✓
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-900">Drill Completed!</h4>
                  <p className="text-xs text-slate-500">
                    Speed: <span className="font-bold text-[#6d28d9]">{stats.wpm} WPM</span> | Accuracy:{" "}
                    <span className="font-bold text-emerald-600">{stats.accuracy}%</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={resetTypingState}
                  className="bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold py-2.5 px-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-1.5 cursor-pointer"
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
                    className="bg-[#6d28d9] hover:bg-[#5b21b6] text-white text-xs font-black py-2.5 px-5 rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer"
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
                    className="bg-[#6d28d9] hover:bg-[#5b21b6] text-white text-xs font-black py-2.5 px-5 rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Take Final Challenge</span>
                    <ArrowRightIcon />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between text-xs text-slate-400 pt-2">
              <span>Click text canvas or start typing anytime</span>
              <button
                type="button"
                onClick={resetTypingState}
                className="hover:text-slate-600 flex items-center gap-1 cursor-pointer"
              >
                <RotateCcwIcon /> Reset
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
