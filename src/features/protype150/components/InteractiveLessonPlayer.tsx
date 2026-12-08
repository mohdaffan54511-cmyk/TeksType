import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import {
  Gauge,
  CircleCheck,
  Timer,
  Volume2,
  VolumeX,
  RotateCcw,
  ArrowRight,
  BookOpen,
  Keyboard,
  Sparkles,
  Trophy,
  CheckCircle2
} from "lucide-react";
import { Lesson, LessonResult } from "../types/lessonTypes";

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

  // Typing engine states
  const [userInput, setUserInput] = useState<string>("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [errorCount, setErrorCount] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);

  // Audio synthesize click sound (Mechanical Blue Switch)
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

  // Get active text based on current step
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

  // Rhythm expansion to ensure full lines on short drills
  const formattedTargetText = useMemo(() => {
    const raw = activeTargetText.trim();
    if (raw.length < 50) {
      return `${raw} ${raw} ${raw}`;
    }
    return raw;
  }, [activeTargetText]);

  // Reset state on step switch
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

  // Timer runner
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

  // Auto focus input on typing steps
  useEffect(() => {
    if (["guided", "independent", "challenge"].includes(currentStep)) {
      inputRef.current?.focus();
    }
  }, [currentStep, drillIndex]);

  // Live Statistics Calculations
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

  // Handle Keystrokes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isCompleted) return;

    const val = e.target.value;
    if (!startTime) {
      setStartTime(Date.now());
    }

    // Error detection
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

    // Completion Check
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

  // Keyboard Navigation (Enter to advance steps)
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

  // Format seconds to mm:ss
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

        {/* Modern Segmented Control Pills */}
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
              <Sparkles className="w-3.5 h-3.5" /> Core Lesson Concept
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-snug">
              {lesson.learn?.concept || lesson.title}
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed mt-3 max-w-3xl">
              {lesson.learn?.explanation || lesson.instructions}
            </p>
          </div>

          {/* Technique & Posture Checklist Card */}
          {lesson.learn?.tips && lesson.learn.tips.length > 0 && (
            <div className="bg-purple-50/50 rounded-2xl p-5 md:p-6 border border-purple-100/80">
              <h3 className="text-xs font-black uppercase tracking-widest text-[#6d28d9] mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#6d28d9]" /> Technique & Posture Checklist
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

          {/* Footer Action */}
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
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Demonstration View */}
      {currentStep === "demonstration" && (
        <div className="p-6 md:p-9 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#6d28d9] bg-purple-50 px-3 py-1 rounded-full border border-purple-200/70 mb-3">
              <Keyboard className="w-3.5 h-3.5" /> Finger Assignment & Placement
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
              {lesson.demonstration?.primaryFinger || "Home Row Anchors"}
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed mt-2.5">
              {lesson.demonstration?.postureTip || "Maintain home row stationing while fingers articulate to their target keys."}
            </p>
          </div>

          {/* Active Keys Showcase Badges */}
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

          {/* Footer Action */}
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
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Steps 3, 4, 5: Interactive Typing Practice (Guided, Independent, Challenge) */}
      {["guided", "independent", "challenge"].includes(currentStep) && (
        <div className="p-6 md:p-8 space-y-6">
          {/* =========================================================================
              CLEAN MODERN STATISTICS STRIP WITH LUCIDE ICONS (WPM, ACC, TIME)
             ========================================================================= */}
          <div className="grid grid-cols-3 gap-3 md:gap-4">
            {/* WPM Stat Card (Gauge Icon in Purple) */}
            <div className="bg-white rounded-2xl p-3 md:p-4 border border-purple-100/90 shadow-[0_2px_12px_rgba(109,40,217,0.03)] flex items-center gap-3 md:gap-3.5 transition-all hover:border-purple-200">
              <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200/70 flex items-center justify-center text-[#6d28d9] flex-shrink-0 shadow-sm">
                <Gauge className="w-5 h-5 text-[#6d28d9]" />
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

            {/* Accuracy Stat Card (CircleCheck Icon in Green) */}
            <div className="bg-white rounded-2xl p-3 md:p-4 border border-emerald-100/90 shadow-[0_2px_12px_rgba(16,185,129,0.03)] flex items-center gap-3 md:gap-3.5 transition-all hover:border-emerald-200">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-emerald-600 flex-shrink-0 shadow-sm">
                <CircleCheck className="w-5 h-5 text-emerald-600" />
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

            {/* Time Stat Card (Timer Icon in Orange) */}
            <div className="bg-white rounded-2xl p-3 md:p-4 border border-amber-100/90 shadow-[0_2px_12px_rgba(245,158,11,0.03)] flex items-center gap-3 md:gap-3.5 transition-all hover:border-amber-200">
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/70 flex items-center justify-center text-amber-600 flex-shrink-0 shadow-sm">
                <Timer className="w-5 h-5 text-amber-600" />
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

          {/* Typing Display Studio Canvas */}
          <div
            onClick={() => inputRef.current?.focus()}
            className="relative bg-slate-50/50 rounded-2xl md:rounded-3xl p-6 md:p-8 border border-purple-100/80 min-h-[140px] flex items-center justify-start cursor-text select-none overflow-hidden"
          >
            {/* Hidden Input for Mobile and Physical Keyboard Interception */}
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

            {/* Rendered Text with High-Contrast Typography */}
            <div className="text-lg md:text-xl font-mono leading-relaxed tracking-wide break-words max-w-4xl">
              {formattedTargetText.split("").map((char, index) => {
                let colorClass = "text-slate-300"; // pending
                const userChar = userInput[index];

                if (index < userInput.length) {
                  if (userChar === char) {
                    colorClass = "text-[#6d28d9] font-bold"; // correct
                  } else {
                    colorClass = "text-rose-500 bg-rose-50 rounded px-0.5 underline font-bold"; // error
                  }
                }

                const isCurrent = index === userInput.length;

                return (
                  <span
                    key={index}
                    className={`${colorClass} relative transition-colors duration-75`}
                  >
                    {isCurrent && (
                      <span className="absolute -left-[1px] top-1 bottom-1 w-[2.5px] bg-[#6d28d9] rounded animate-pulse" />
                    )}
                    {char}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Completion State Card & Actions */}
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
                  <RotateCcw className="w-3.5 h-3.5" /> Retry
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
                    <ArrowRight className="w-3.5 h-3.5" />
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
                    <ArrowRight className="w-3.5 h-3.5" />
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
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
