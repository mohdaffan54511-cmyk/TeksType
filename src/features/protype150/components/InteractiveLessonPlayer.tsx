import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";
import { Lesson, LessonResult } from "../types/lessonTypes";

interface InteractiveLessonPlayerProps {
  lesson: Lesson;
  soundEnabled: boolean;
  onComplete: (result: LessonResult) => void;
  onRestart?: () => void;
  onSelectLessonRequest?: () => void;
}

type StepType = "learn" | "demonstration" | "guided" | "independent" | "challenge";
type HealthTone = "ok" | "warn" | "err";

const STEPS: { key: StepType; label: string; number: number }[] = [
  { key: "learn", label: "Learn", number: 1 },
  { key: "demonstration", label: "Demonstration", number: 2 },
  { key: "guided", label: "Guided", number: 3 },
  { key: "independent", label: "Independent", number: 4 },
  { key: "challenge", label: "Challenge", number: 5 },
];

const FINGER_LABEL: Record<string, string> = {
  "1": "Left Pinky", q: "Left Pinky", a: "Left Pinky", z: "Left Pinky",
  "2": "Left Ring", w: "Left Ring", s: "Left Ring", x: "Left Ring",
  "3": "Left Middle", e: "Left Middle", d: "Left Middle", c: "Left Middle",
  "4": "Left Index", "5": "Left Index",
  r: "Left Index", f: "Left Index", v: "Left Index",
  t: "Left Index", g: "Left Index", b: "Left Index",
  "6": "Right Index", "7": "Right Index",
  y: "Right Index", h: "Right Index", n: "Right Index",
  u: "Right Index", j: "Right Index", m: "Right Index",
  "8": "Right Middle", i: "Right Middle", k: "Right Middle", ",": "Right Middle",
  "9": "Right Ring", o: "Right Ring", l: "Right Ring", ".": "Right Ring",
  "0": "Right Pinky", "-": "Right Pinky", "=": "Right Pinky",
  p: "Right Pinky", ";": "Right Pinky", "'": "Right Pinky", "/": "Right Pinky",
  " ": "Thumbs (Space)",
};

const RIGHT_HAND_KEYS = new Set([
  "6", "7", "8", "9", "0", "-", "=",
  "y", "u", "i", "o", "p",
  "h", "j", "k", "l", ";", "'",
  "n", "m", ",", ".", "/",
]);

const KB_ROWS = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";"],
  ["z", "x", "c", "v", "b", "n", "m", ",", ".", "/"],
];

const NUM_ROW = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

const TONE_CLASSES: Record<HealthTone, string> = {
  ok: "text-emerald-700 bg-emerald-50 border-emerald-200",
  warn: "text-amber-700 bg-amber-50 border-amber-200",
  err: "text-rose-700 bg-rose-50 border-rose-200",
};

// Shared Web Audio API context (avoids hitting browser AudioContext limits on fast typing)
let sharedAudioCtx: AudioContext | null = null;

function getAudioCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtor();
  }
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playFeedbackSound(enabled: boolean, kind: "click" | "error" | "done") {
  if (!enabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;

  const now = ctx.currentTime;

  if (kind === "done") {
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = now + i * 0.045;
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.04, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.26);
    });
    return;
  }

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  if (kind === "error") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(68, now + 0.08);
    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.095);
  } else {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(92, now + 0.028);
    gain.gain.setValueAtTime(0.042, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.034);
  }
}

function getAccuracyTone(accuracy: number, targetAccuracy: number): HealthTone {
  if (accuracy >= targetAccuracy) return "ok";
  if (accuracy >= targetAccuracy - 6) return "warn";
  return "err";
}

function countCurrentWrong(typed: string, target: string): number {
  let wrong = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] !== target[i]) wrong += 1;
  }
  return wrong;
}

function formatTime(secs: number): string {
  const safe = Math.max(0, Math.floor(secs));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function describeFinger(char: string): string {
  if (!char) return "";
  const lower = char.toLowerCase();
  const base = FINGER_LABEL[lower] || "";
  if (!base) return "";
  const needsShift = char !== lower && char === char.toUpperCase();
  if (!needsShift) return base;
  const shiftSide = RIGHT_HAND_KEYS.has(lower) ? "Left Shift" : "Right Shift";
  return `${base} + ${shiftSide}`;
}

const ArrowRightIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const KeyboardToggleIcon = () => (
  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="5" rx="2.5" />
    <path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M7 13h10" />
  </svg>
);

interface MiniKeyboardProps {
  highlightKeys: string[];
  showNumberRow?: boolean;
  compact?: boolean;
}

const MiniKeyboard: React.FC<MiniKeyboardProps> = ({
  highlightKeys,
  showNumberRow = false,
  compact = false,
}) => {
  const normalized = useMemo(
    () => highlightKeys.map((k) => k.toLowerCase()),
    [highlightKeys]
  );
  const rows = showNumberRow ? [NUM_ROW, ...KB_ROWS] : KB_ROWS;
  const keyClass = compact
    ? "h-7 w-7 sm:h-8 sm:w-9 text-[11px] rounded-md"
    : "h-9 w-8 sm:h-11 sm:w-11 text-xs sm:text-sm rounded-lg";
  const spaceClass = compact
    ? "h-6 w-36 sm:w-48 text-[10px] rounded-md"
    : "h-9 w-48 sm:h-10 sm:w-64 text-[11px] rounded-lg";

  return (
    <div className={`flex flex-col ${compact ? "gap-1.5" : "gap-2"}`}>
      {rows.map((row, rIdx) => {
        const homeRowIndex = showNumberRow ? 2 : 1;
        const isHomeRow = rIdx === homeRowIndex;
        return (
          <div
            key={rIdx}
            className={`flex justify-center ${compact ? "gap-1" : "gap-1.5 sm:gap-2"}`}
            style={{ paddingLeft: `${rIdx * (compact ? 8 : 12)}px` }}
          >
            {row.map((k) => {
              const isTarget = normalized.includes(k);
              const isHomingBump = k === "f" || k === "j";
              return (
                <div
                  key={k}
                  className={`relative flex items-center justify-center border font-bold uppercase select-none transition-all duration-150 ${keyClass} ${
                    isTarget
                      ? "border-[var(--tp-primary,#6d28d9)] bg-[var(--tp-primary,#6d28d9)] text-white shadow-[0_0_0_3px_rgba(109,40,217,0.18)] -translate-y-[1px]"
                      : isHomeRow
                        ? "border-purple-200 bg-purple-50/90 text-[#4c1d95]"
                        : "border-slate-200 bg-white text-slate-400"
                  }`}
                >
                  {k}
                  {isHomingBump && (
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-[3px] h-[2px] w-2.5 rounded-full ${
                        isTarget ? "bg-white/90" : "bg-[#6d28d9]/45"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        );
      })}

      <div className="mt-0.5 flex justify-center">
        <div
          className={`flex items-center justify-center border font-bold uppercase tracking-wider select-none transition-all duration-150 ${spaceClass} ${
            normalized.includes(" ")
              ? "border-[var(--tp-primary,#6d28d9)] bg-[var(--tp-primary,#6d28d9)] text-white shadow-[0_0_0_3px_rgba(109,40,217,0.18)]"
              : "border-slate-200 bg-white text-slate-400"
          }`}
        >
          Space
        </div>
      </div>
    </div>
  );
};

export const InteractiveLessonPlayer: React.FC<InteractiveLessonPlayerProps> = ({
  lesson,
  soundEnabled,
  onComplete,
}) => {
  const [currentStep, setCurrentStep] = useState<StepType>("guided");
  const [drillIndex, setDrillIndex] = useState<number>(0);

  const [userInput, setUserInput] = useState<string>("");
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [totalMistakes, setTotalMistakes] = useState<number>(0);
  const [totalKeystrokes, setTotalKeystrokes] = useState<number>(0);
  const [showKeyboard, setShowKeyboard] = useState<boolean>(true);
  const [lastPulse, setLastPulse] = useState<{ idx: number; kind: "ok" | "err" | "" }>({
    idx: -1,
    kind: "",
  });
  const [caretStyle, setCaretStyle] = useState<{ x: number; y: number; h: number; ready: boolean }>({
    x: 0,
    y: 0,
    h: 32,
    ready: false,
  });

  const canvasRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const charRefs = useRef<Record<number, HTMLSpanElement | null>>({});
  const startTimeRef = useRef<number | null>(null);
  const pausedElapsedMsRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);
  const pulseTimerRef = useRef<number | null>(null);
  const mistakesRef = useRef<number>(0);
  const keystrokesRef = useRef<number>(0);
  const errorsByCharRef = useRef<Record<string, number>>({});
  const hasSubmittedRef = useRef<boolean>(false);

  const targetWpm = lesson.targetWpm || 15;
  const minAcc = lesson.minAccuracy || 95;

  const activeStepDrills = useMemo(() => {
    if (currentStep === "guided") return lesson.guidedDrills || [];
    if (currentStep === "independent") return lesson.independentDrills || [];
    return [];
  }, [lesson, currentStep]);

  const activeTargetText = useMemo(() => {
    if (currentStep === "guided" && activeStepDrills.length > 0) {
      return activeStepDrills[Math.min(drillIndex, activeStepDrills.length - 1)].text;
    }
    if (currentStep === "independent" && activeStepDrills.length > 0) {
      return activeStepDrills[Math.min(drillIndex, activeStepDrills.length - 1)].text;
    }
    if (currentStep === "challenge") {
      return lesson.finalChallenge?.text || lesson.text;
    }
    return lesson.text;
  }, [lesson, currentStep, drillIndex, activeStepDrills]);

  // Repeat short drills cleanly to build rhythm without creating awkward 2-char orphan tails
  const formattedTargetText = useMemo(() => {
    const raw = (activeTargetText || "").replace(/\s+/g, " ").trim();
    if (!raw) return "";
    if (raw.length < 34) {
      return `${raw} ${raw}`;
    }
    return raw;
  }, [activeTargetText]);

  const nextExpectedChar = useMemo(() => {
    if (isCompleted || userInput.length >= formattedTargetText.length) return "";
    return formattedTargetText[userInput.length] || "";
  }, [formattedTargetText, userInput.length, isCompleted]);

  const showNumberRow = useMemo(() => {
    const sample = `${formattedTargetText} ${(lesson.allowedKeys || []).join("")}`;
    return /[0-9\-=]/.test(sample);
  }, [formattedTargetText, lesson.allowedKeys]);

  const resetTypingState = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);

    startTimeRef.current = null;
    pausedElapsedMsRef.current = 0;
    mistakesRef.current = 0;
    keystrokesRef.current = 0;
    errorsByCharRef.current = {};
    hasSubmittedRef.current = false;

    setUserInput("");
    setIsRunning(false);
    setIsPaused(false);
    setIsCompleted(false);
    setElapsedSeconds(0);
    setTotalMistakes(0);
    setTotalKeystrokes(0);
    setLastPulse({ idx: -1, kind: "" });
    setCaretStyle((prev) => ({ ...prev, ready: false }));

    window.setTimeout(() => canvasRef.current?.focus({ preventScroll: true }), 40);
  }, []);

  // Reset cleanly whenever the learner switches lessons from the Course Map
  useEffect(() => {
    setCurrentStep("guided");
    setDrillIndex(0);
    resetTypingState();
  }, [lesson.id, resetTypingState]);

  const handleStepChange = useCallback(
    (step: StepType) => {
      setCurrentStep(step);
      setDrillIndex(0);
      resetTypingState();
    },
    [resetTypingState]
  );

  // Elapsed timer (pause-aware, accurate to real wall clock)
  useEffect(() => {
    if (!isRunning || isCompleted) return;
    timerRef.current = window.setInterval(() => {
      if (!startTimeRef.current) return;
      const elapsedMs = Math.max(0, Date.now() - startTimeRef.current);
      setElapsedSeconds(Math.floor(elapsedMs / 1000));
    }, 200);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, isCompleted]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (["guided", "independent", "challenge"].includes(currentStep)) {
      canvasRef.current?.focus({ preventScroll: true });
    }
  }, [currentStep, drillIndex]);

  // Smooth magnetic caret measurement + gentle auto-scroll inside canvas
  const updateCaret = useCallback(() => {
    const stageEl = stageRef.current;
    const containerEl = canvasRef.current;
    if (!stageEl || !formattedTargetText.length) return;

    const targetIdx = Math.min(userInput.length, formattedTargetText.length - 1);
    const el = charRefs.current?.[targetIdx];
    if (!el) return;

    const stageRect = stageEl.getBoundingClientRect();
    const charRect = el.getBoundingClientRect();
    const fontSize = parseFloat(window.getComputedStyle(el).fontSize) || 28;
    const caretHeight = Math.round(fontSize * 1.12);
    const isSpace = formattedTargetText[targetIdx] === " ";

    setCaretStyle({
      x: Math.round(charRect.left - stageRect.left + (isSpace ? 0 : -2)),
      y: Math.round(charRect.top - stageRect.top + (charRect.height - caretHeight) / 2),
      h: caretHeight,
      ready: true,
    });

    if (containerEl) {
      const cRect = containerEl.getBoundingClientRect();
      if (charRect.bottom > cRect.bottom - 16 || charRect.top < cRect.top + 16) {
        const relTop = charRect.top - cRect.top + containerEl.scrollTop;
        containerEl.scrollTo({
          top: Math.max(0, relTop - containerEl.clientHeight * 0.4),
          behavior: "smooth",
        });
      }
    }
  }, [formattedTargetText, userInput.length]);

  useLayoutEffect(() => {
    if (["guided", "independent", "challenge"].includes(currentStep)) {
      updateCaret();
    }
  }, [updateCaret, currentStep, isCompleted]);

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => updateCaret());
    ro.observe(stageEl);
    return () => ro.disconnect();
  }, [updateCaret]);

  const computeStats = useCallback(
    (charsTyped: number, strokes: number, mistakes: number, elapsedMs: number) => {
      const mins = Math.max(elapsedMs / 60000, 1 / 60);
      const netCorrect = Math.max(0, charsTyped - countCurrentWrong(userInput, formattedTargetText));
      const grossWpm = charsTyped > 0 && elapsedMs >= 350 ? Math.round(charsTyped / 5 / mins) : 0;
      const netWpm = charsTyped > 0 && elapsedMs >= 350 ? Math.round(netCorrect / 5 / mins) : 0;
      const accuracy =
        strokes > 0 ? Math.max(0, Math.round(((strokes - mistakes) / strokes) * 100)) : 100;
      return { grossWpm, netWpm, accuracy };
    },
    [userInput, formattedTargetText]
  );

  const stats = useMemo(() => {
    const elapsedMs = startTimeRef.current
      ? Math.max(0, Date.now() - startTimeRef.current)
      : pausedElapsedMsRef.current;
    const currentMistakes = countCurrentWrong(userInput, formattedTargetText);
    const { grossWpm, accuracy } = computeStats(
      userInput.length,
      totalKeystrokes,
      totalMistakes,
      Math.max(elapsedMs, elapsedSeconds * 1000)
    );
    return {
      wpm: grossWpm,
      accuracy,
      currentMistakes,
      timeElapsed: elapsedSeconds,
    };
  }, [
    userInput,
    formattedTargetText,
    totalKeystrokes,
    totalMistakes,
    elapsedSeconds,
    computeStats,
  ]);

  const submitChallengeResult = useCallback(
    (overrideLength?: number, overrideMs?: number) => {
      if (hasSubmittedRef.current) return;
      hasSubmittedRef.current = true;

      const finalLength = overrideLength ?? userInput.length;
      const finalMs =
        overrideMs ??
        (startTimeRef.current
          ? Math.max(Date.now() - startTimeRef.current, 1000)
          : Math.max(pausedElapsedMsRef.current, 1000));
      const finalSeconds = Math.max(1, Math.round(finalMs / 1000));
      const finalStrokes = Math.max(keystrokesRef.current, finalLength);
      const finalMistakes = mistakesRef.current;
      const mins = finalSeconds / 60;
      const grossWpm = Math.round(finalLength / 5 / mins) || 0;
      const finalAcc =
        finalStrokes > 0
          ? Math.max(0, Math.round(((finalStrokes - finalMistakes) / finalStrokes) * 100))
          : 100;

      const passed = grossWpm >= targetWpm && finalAcc >= minAcc;
      const stars =
        passed && finalAcc >= Math.max(minAcc, 98)
          ? 4
          : passed
            ? 3
            : finalAcc >= minAcc - 6
              ? 2
              : 1;

      onComplete({
        lessonId: lesson.id,
        netWpm: grossWpm,
        grossWpm,
        wpm: grossWpm,
        accuracy: finalAcc,
        passed,
        stars,
        timeSpentSeconds: finalSeconds,
        errorsByChar: { ...errorsByCharRef.current },
        completedAt: new Date().toISOString(),
      } as any);
    },
    [lesson.id, minAcc, onComplete, targetWpm, userInput.length]
  );

  const handleAdvanceNext = useCallback(() => {
    if (currentStep === "guided") {
      if (drillIndex < activeStepDrills.length - 1) {
        setDrillIndex((prev) => prev + 1);
        resetTypingState();
      } else {
        handleStepChange("independent");
      }
      return;
    }

    if (currentStep === "independent") {
      if (drillIndex < activeStepDrills.length - 1) {
        setDrillIndex((prev) => prev + 1);
        resetTypingState();
      } else {
        handleStepChange("challenge");
      }
      return;
    }

    if (currentStep === "challenge") {
      submitChallengeResult();
    }
  }, [
    currentStep,
    activeStepDrills.length,
    drillIndex,
    resetTypingState,
    handleStepChange,
    submitChallengeResult,
  ]);

  const nextActionLabel = useMemo(() => {
    if (currentStep === "guided") {
      return drillIndex < activeStepDrills.length - 1
        ? `Next Drill (${drillIndex + 2}/${activeStepDrills.length})`
        : "Next: Independent";
    }
    if (currentStep === "independent") {
      return drillIndex < activeStepDrills.length - 1
        ? `Next Drill (${drillIndex + 2}/${activeStepDrills.length})`
        : "Next: Final Challenge";
    }
    return "Complete Lesson";
  }, [currentStep, activeStepDrills.length, drillIndex]);

  const pauseSession = useCallback(() => {
    if (!startTimeRef.current || isCompleted) {
      canvasRef.current?.blur();
      return;
    }
    if (timerRef.current) clearInterval(timerRef.current);
    const elapsedMs = Math.max(0, Date.now() - startTimeRef.current);
    pausedElapsedMsRef.current = elapsedMs;
    startTimeRef.current = null;
    setElapsedSeconds(Math.floor(elapsedMs / 1000));
    setIsRunning(false);
    setIsPaused(true);
    canvasRef.current?.blur();
  }, [isCompleted]);

  const triggerPulse = useCallback((idx: number, kind: "ok" | "err") => {
    if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
    setLastPulse({ idx, kind });
    pulseTimerRef.current = window.setTimeout(() => {
      setLastPulse({ idx: -1, kind: "" });
    }, 200);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.altKey || e.metaKey) return;

    if (e.key === "Tab") {
      e.preventDefault();
      resetTypingState();
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      pauseSession();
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
        handleAdvanceNext();
        return;
      }
    }

    if (e.key === " ") {
      e.preventDefault();
    }

    if (isCompleted) return;

    if (e.key === "Backspace") {
      e.preventDefault();
      if (userInput.length > 0) {
        playFeedbackSound(soundEnabled, "click");
        setUserInput((prev) => prev.slice(0, -1));
      }
      return;
    }

    if (e.key.length === 1) {
      const now = Date.now();
      if (!startTimeRef.current) {
        startTimeRef.current = now - pausedElapsedMsRef.current;
        setIsRunning(true);
        setIsPaused(false);
      }

      const currentIndex = userInput.length;
      if (currentIndex >= formattedTargetText.length) return;

      const expected = formattedTargetText[currentIndex];
      const isMistake = e.key !== expected;

      keystrokesRef.current += 1;
      setTotalKeystrokes(keystrokesRef.current);

      if (isMistake) {
        mistakesRef.current += 1;
        setTotalMistakes(mistakesRef.current);
        errorsByCharRef.current[expected] = (errorsByCharRef.current[expected] || 0) + 1;
        playFeedbackSound(soundEnabled, "error");
        triggerPulse(currentIndex, "err");
      } else {
        playFeedbackSound(soundEnabled, "click");
        triggerPulse(currentIndex, "ok");
      }

      const nextVal = userInput + e.key;
      setUserInput(nextVal);

      if (nextVal.length >= formattedTargetText.length) {
        const finalMs = Math.max(now - (startTimeRef.current || now), 1000);
        pausedElapsedMsRef.current = finalMs;
        startTimeRef.current = null;
        if (timerRef.current) clearInterval(timerRef.current);
        setElapsedSeconds(Math.floor(finalMs / 1000));
        setIsRunning(false);
        setIsPaused(false);
        setIsCompleted(true);
        playFeedbackSound(soundEnabled, "done");

        if (currentStep === "challenge") {
          submitChallengeResult(nextVal.length, finalMs);
        }
      }
    }
  };

  const accTone = getAccuracyTone(stats.accuracy, minAcc);
  const nextFingerLabel = describeFinger(nextExpectedChar);
  const isTypingStep = ["guided", "independent", "challenge"].includes(currentStep);
  const showInlineGuide =
    showKeyboard && (currentStep === "guided" || currentStep === "independent");

  return (
    <div className="w-full overflow-hidden rounded-[28px] border border-[var(--tp-border,#e5dcfa)] bg-white shadow-[0_14px_42px_rgba(109,40,217,0.06)]">
      {/* Slim Single-Row Step Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-100/80 px-5 py-3 sm:px-6">
        <div
          role="tablist"
          aria-label="Lesson stages"
          className="flex items-center gap-1 overflow-x-auto rounded-2xl border border-purple-100/80 bg-[var(--tp-surface-muted,#f4f0ff)] p-1"
        >
          {STEPS.map((step) => {
            const isActive = currentStep === step.key;
            return (
              <button
                key={step.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleStepChange(step.key)}
                className={`whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer sm:px-4 sm:text-[13px] ${
                  isActive
                    ? "bg-[var(--tp-primary,#6d28d9)] text-white shadow-[0_3px_10px_rgba(109,40,217,0.28)]"
                    : "text-[var(--tp-ink-muted,#4b4464)] hover:bg-white/70 hover:text-[var(--tp-ink,#17112c)]"
                }`}
              >
                {step.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--tp-ink-subtle,#645c7d)]">
          {activeStepDrills.length > 1 && isTypingStep && (
            <span className="rounded-full border border-purple-200 bg-purple-50 px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[var(--tp-primary,#6d28d9)]">
              Drill {drillIndex + 1}/{activeStepDrills.length}
            </span>
          )}
          <span className="hidden sm:inline">
            Step {STEPS.find((s) => s.key === currentStep)?.number} of 5
          </span>
        </div>
      </div>

      {/* Step 1: Learn */}
      {currentStep === "learn" && (
        <div className="space-y-5 p-6 sm:p-8">
          <div>
            <span className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-purple-200/80 bg-purple-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[var(--tp-primary,#6d28d9)]">
              Core Concept
            </span>
            <h2 className="text-2xl font-black tracking-tight text-[var(--tp-ink,#17112c)]">
              {lesson.learn?.concept || lesson.title}
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--tp-ink-muted,#4b4464)] sm:text-base">
              {lesson.learn?.explanation || lesson.instructions}
            </p>
          </div>

          {lesson.learn?.tips && lesson.learn.tips.length > 0 && (
            <div className="rounded-2xl border border-purple-100 bg-purple-50/50 p-5">
              <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-widest text-[var(--tp-primary,#6d28d9)]">
                Posture & Technique Checklist
              </h3>
              <ul className="space-y-2.5">
                {lesson.learn.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--tp-ink-muted,#4b4464)]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--tp-primary,#6d28d9)]" />
                    <span className="font-medium leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-purple-100/70 pt-4">
            <span className="text-xs font-medium text-[var(--tp-ink-subtle,#645c7d)]">
              Press{" "}
              <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-700">
                Enter
              </kbd>{" "}
              to continue
            </span>
            <button
              type="button"
              onClick={() => handleStepChange("demonstration")}
              className="flex items-center gap-2 rounded-xl bg-[var(--tp-primary,#6d28d9)] px-6 py-2.5 text-xs font-extrabold text-white shadow-[0_6px_18px_rgba(109,40,217,0.28)] hover:bg-[var(--tp-primary-hover,#5b21b6)] cursor-pointer sm:text-sm"
            >
              <span>Next: Demonstration</span>
              <ArrowRightIcon />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Demonstration */}
      {currentStep === "demonstration" && (() => {
        const targetKeys = (lesson.allowedKeys || ["f", "j"]).map((k) => k.toLowerCase());
        const primaryKey = targetKeys[0] || "f";
        const fingerText = describeFinger(primaryKey) || "home row finger";

        return (
          <div className="space-y-6 p-6 text-center sm:p-8">
            <div>
              <span className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-purple-200/80 bg-purple-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[var(--tp-primary,#6d28d9)]">
                Key Introduction
              </span>
              <h2 className="flex flex-wrap items-center justify-center gap-2 text-xl font-black tracking-tight text-[var(--tp-ink,#17112c)] sm:text-2xl">
                <span>Type the</span>
                <kbd className="inline-flex min-w-[2.4rem] items-center justify-center rounded-xl border-b-4 border-[#4c1d95] bg-[var(--tp-primary,#6d28d9)] px-2.5 py-0.5 font-mono text-lg font-extrabold text-white">
                  {primaryKey === " " ? "Space" : primaryKey}
                </kbd>
                <span>
                  key with your <span className="text-[var(--tp-primary,#6d28d9)]">{fingerText}</span>
                </span>
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--tp-ink-muted,#4b4464)]">
                {lesson.demonstration?.postureTip ||
                  "Rest left fingers on A S D F and right fingers on J K L ; and return after each reach."}
              </p>
            </div>

            <div className="mx-auto max-w-2xl rounded-2xl border border-purple-100 bg-[#fbf9fe] p-4 sm:p-5">
              <MiniKeyboard highlightKeys={targetKeys} showNumberRow={showNumberRow} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-purple-100/70 pt-4">
              <span className="text-xs font-medium text-[var(--tp-ink-subtle,#645c7d)]">
                Press{" "}
                <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-700">
                  Enter
                </kbd>{" "}
                to start guided drills
              </span>
              <button
                type="button"
                onClick={() => handleStepChange("guided")}
                className="flex items-center gap-2 rounded-xl bg-[var(--tp-primary,#6d28d9)] px-6 py-2.5 text-xs font-extrabold text-white shadow-[0_6px_18px_rgba(109,40,217,0.28)] hover:bg-[var(--tp-primary-hover,#5b21b6)] cursor-pointer sm:text-sm"
              >
                <span>Begin Guided Drills</span>
                <ArrowRightIcon />
              </button>
            </div>
          </div>
        );
      })()}

      {/* Steps 3, 4, 5: Compact Telemetry Strip + Focused Canvas + Inline Key Guide */}
      {isTypingStep && (
        <div>
          {/* 40px Semantic Telemetry Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-100/80 bg-[#fcfaff] px-5 py-2.5 text-xs sm:px-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 tabular-nums">
              <span className="font-semibold text-[var(--tp-ink-muted,#4b4464)]">
                WPM{" "}
                <strong className="ml-1 font-mono text-base font-black text-[var(--tp-ink,#17112c)]">
                  {stats.wpm}
                </strong>
                <span className="ml-1 text-[11px] font-medium text-[var(--tp-ink-subtle,#645c7d)]">
                  / {targetWpm}
                </span>
              </span>

              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-bold ${TONE_CLASSES[accTone]}`}
                title={`Target minimum accuracy: ${minAcc}%`}
              >
                Acc {stats.accuracy}%
              </span>

              <span className="font-semibold text-[var(--tp-ink-muted,#4b4464)]">
                Time{" "}
                <strong className="ml-1 font-mono text-sm font-bold text-[var(--tp-ink,#17112c)]">
                  {formatTime(stats.timeElapsed)}
                </strong>
              </span>

              {totalMistakes > 0 && (
                <span
                  className="font-semibold text-rose-700"
                  title="Total mistyped keystrokes (including corrected ones)"
                >
                  Mistakes <strong className="ml-0.5 font-mono font-bold">{totalMistakes}</strong>
                </span>
              )}
            </div>

            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--tp-ink-subtle,#645c7d)]">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isCompleted
                    ? "bg-emerald-500"
                    : isRunning
                      ? "bg-[var(--tp-primary,#6d28d9)] animate-pulse"
                      : isPaused
                        ? "bg-amber-500"
                        : "bg-slate-300"
                }`}
              />
              {isCompleted
                ? "Complete"
                : isRunning
                  ? "Live · Esc to pause"
                  : isPaused
                    ? "Paused"
                    : "Ready"}
            </span>
          </div>

          {/* Focused Typing Canvas */}
          <div className="space-y-4 p-5 sm:p-6">
            <div
              ref={canvasRef}
              tabIndex={0}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onKeyDown={handleKeyDown}
              onClick={() => canvasRef.current?.focus({ preventScroll: true })}
              className="relative min-h-[138px] max-h-[196px] overflow-y-auto rounded-2xl border border-purple-200/90 bg-white px-5 py-6 text-center focus:border-[var(--tp-primary,#6d28d9)] focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/15 cursor-text select-none sm:px-8"
            >
              <div
                ref={stageRef}
                className={`relative mx-auto max-w-[780px] pl-2 font-mono text-2xl leading-[1.7] tracking-[0.06em] break-words sm:text-[30px] ${
                  isCompleted ? "opacity-20 blur-[1px]" : "opacity-100"
                }`}
              >
                {/* Smooth Proportional Magnetic Caret */}
                {!isCompleted && caretStyle.ready && (
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-0 top-0 w-[3px] rounded-full bg-[var(--tp-primary,#6d28d9)] shadow-[0_0_8px_rgba(109,40,217,0.45)] tp-lesson-caret ${
                      !isRunning && isFocused ? "tp-lesson-caret-idle" : ""
                    } ${!isFocused && !isRunning ? "opacity-55" : "opacity-100"}`}
                    style={{
                      height: `${caretStyle.h}px`,
                      transform: `translate3d(${caretStyle.x}px, ${caretStyle.y}px, 0)`,
                    }}
                  />
                )}

                {formattedTargetText.split("").map((char, index) => {
                  const isTyped = index < userInput.length;
                  const userChar = userInput[index];
                  const isRight = isTyped && userChar === char;
                  const isWrong = isTyped && userChar !== char;
                  const isCurrent = index === userInput.length && !isCompleted;
                  const isSpace = char === " ";

                  let colorClass = "text-slate-400";
                  if (isRight) {
                    colorClass = "text-[var(--tp-primary,#6d28d9)] font-semibold";
                  } else if (isWrong) {
                    colorClass = "text-rose-700 bg-rose-100 rounded-[3px] font-bold underline decoration-rose-500";
                  } else if (isCurrent) {
                    colorClass = "text-[#3b1c8c] font-semibold";
                  }

                  const pulseClass =
                    lastPulse.idx === index
                      ? lastPulse.kind === "ok"
                        ? "tp-lesson-pop"
                        : "tp-lesson-shake"
                      : "";

                  return (
                    <span
                      key={index}
                      ref={(node) => {
                        if (!charRefs.current) charRefs.current = {};
                        if (node) charRefs.current[index] = node;
                        else delete charRefs.current[index];
                      }}
                      className={`inline-block transition-colors duration-75 ${colorClass} ${pulseClass} ${
                        isSpace ? "min-w-[0.48em]" : ""
                      }`}
                    >
                      {isSpace ? (isWrong ? "·" : "\u00A0") : char}
                    </span>
                  );
                })}
              </div>

              {/* Clean Completion Overlay */}
              {isCompleted && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/85 p-5 text-center backdrop-blur-[2px]">
                  <div className="mb-2 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                    <span>Step Complete</span>
                    <span>•</span>
                    <span>{stats.wpm} WPM</span>
                    <span>•</span>
                    <span>{stats.accuracy}% Acc</span>
                  </div>

                  <h3 className="text-lg font-black text-[var(--tp-ink,#17112c)] sm:text-xl">
                    Ready for the next stage?
                  </h3>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        resetTypingState();
                      }}
                      className="rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-200 cursor-pointer"
                    >
                      ↻ Retry Drill
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAdvanceNext();
                      }}
                      className="flex items-center gap-2 rounded-xl bg-[var(--tp-primary,#6d28d9)] px-6 py-2.5 text-xs font-extrabold text-white shadow-[0_6px_18px_rgba(109,40,217,0.3)] hover:bg-[var(--tp-primary-hover,#5b21b6)] cursor-pointer"
                    >
                      <span>{nextActionLabel}</span>
                      <ArrowRightIcon />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Compact Live Keyboard / Finger Guide */}
            {showInlineGuide && !isCompleted && (
              <div className="rounded-2xl border border-purple-100/90 bg-[#fbf9fe] px-3 py-3 sm:px-5">
                <MiniKeyboard
                  highlightKeys={nextExpectedChar ? [nextExpectedChar] : []}
                  showNumberRow={showNumberRow}
                  compact
                />
              </div>
            )}

            {/* Dynamic Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-xs font-medium text-[var(--tp-ink-subtle,#645c7d)]">
              <div className="flex flex-wrap items-center gap-2">
                {isCompleted ? (
                  <span>
                    Press{" "}
                    <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-700">
                      Enter
                    </kbd>{" "}
                    to advance
                  </span>
                ) : isPaused ? (
                  <span className="font-semibold text-amber-700">
                    Paused — type next key to resume
                  </span>
                ) : nextFingerLabel ? (
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--tp-ink-muted,#4b4464)]">
                    <span className="inline-flex min-w-[1.35rem] items-center justify-center rounded border border-purple-200 bg-purple-50 px-1.5 py-[1px] font-mono text-[11px] font-bold text-[var(--tp-primary,#6d28d9)]">
                      {nextExpectedChar === " " ? "Space" : nextExpectedChar}
                    </span>
                    <span className="text-slate-400">·</span>
                    <span>{nextFingerLabel}</span>
                  </span>
                ) : (
                  <span>Click canvas or press any key to begin</span>
                )}
              </div>

              <div className="flex items-center gap-3">
                {(currentStep === "guided" || currentStep === "independent") && (
                  <button
                    type="button"
                    onClick={() => setShowKeyboard((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--tp-ink-muted,#4b4464)] hover:text-[var(--tp-primary,#6d28d9)] cursor-pointer"
                  >
                    <KeyboardToggleIcon />
                    <span>{showKeyboard ? "Hide Keys" : "Show Keys"}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={resetTypingState}
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--tp-ink-muted,#4b4464)] hover:text-[var(--tp-primary,#6d28d9)] cursor-pointer"
                >
                  <span>↻ Restart</span>
                  <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-600">
                    Tab
                  </kbd>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractiveLessonPlayer;
