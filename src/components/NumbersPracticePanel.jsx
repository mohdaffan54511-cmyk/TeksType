// src/components/NumbersPracticePanel.jsx
import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";
import {
  NUMBER_MODES,
  FINGER_PILLS,
  getFingerGuidance,
  generateNumberTokens,
} from "../data/numbersModes";
import {
  playKeyClick,
  playErrorThud,
  playCompletionChime,
} from "../lib/numbersAudio";

const SOUND_STORAGE_KEY = "tp_numbers_sound_enabled";

const LEFT_FINGER_SHAPES = [
  "h-4 w-2.5", // Pinky
  "h-6 w-2.5", // Ring
  "h-7 w-2.5", // Middle
  "h-6 w-2.5", // Index
  "h-2.5 w-6", // Thumb
];

const RIGHT_FINGER_SHAPES = [
  "h-2.5 w-6", // Thumb
  "h-6 w-2.5", // Index
  "h-7 w-2.5", // Middle
  "h-6 w-2.5", // Ring
  "h-4 w-2.5", // Pinky
];

const SpeakerOnIcon = () => (
  <svg
    className="w-3.5 h-3.5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </svg>
);

const SpeakerOffIcon = () => (
  <svg
    className="w-3.5 h-3.5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <line x1="23" y1="9" x2="17" y2="15" />
    <line x1="17" y1="9" x2="23" y2="15" />
  </svg>
);

function getStreakTierClasses(streak) {
  if (streak >= 50) {
    return "bg-gradient-to-r from-amber-400 to-orange-500 text-white border-amber-300 shadow-[0_4px_16px_rgba(245,158,11,0.38)]";
  }
  if (streak >= 25) {
    return "bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] text-white border-[#6d28d9] shadow-[0_4px_14px_rgba(109,40,217,0.32)]";
  }
  if (streak >= 10) {
    return "bg-[#6d28d9]/12 text-[#5b21b6] border-[#6d28d9]/35";
  }
  return "bg-slate-50 text-slate-500 border-purple-100";
}

function formatTimeHeader(seconds) {
  if (seconds === 300) return "5 MIN";
  return `${seconds}S`;
}

export default function NumbersPracticePanel({
  language = "English",
  durationSeconds = 60,
  onStatsChange,
  onComplete,
}) {
  const [mode, setMode] = useState("warmup");
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem(SOUND_STORAGE_KEY);
      return saved === null ? true : saved === "true";
    } catch {
      return true;
    }
  });

  // Token stream + rolling visible window (keeps DOM tiny during 5-min sessions)
  const [tokens, setTokens] = useState(() => generateNumberTokens("warmup", 18, true));
  const [windowStart, setWindowStart] = useState(0);
  const [cursorTokenIdx, setCursorTokenIdx] = useState(0);
  const [cursorCharIdx, setCursorCharIdx] = useState(0);
  const [typedMap, setTypedMap] = useState(() => ({})); // { [tokenId]: string }

  const [isFocused, setIsFocused] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(durationSeconds);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [lastPulse, setLastPulse] = useState({ key: "", kind: "", seq: 0 });
  const [caretStyle, setCaretStyle] = useState({ x: 0, y: 0, h: 34, ready: false });

  // High-frequency refs for low-lag scoring & accurate pause/resume timer
  const inputRef = useRef(null);
  const stageRef = useRef(null);
  const charRefs = useRef(new Map());
  const startTimeRef = useRef(null);
  const pausedElapsedMsRef = useRef(0);
  const timerRef = useRef(null);
  const pulseTimerRef = useRef(null);
  const totalKeystrokesRef = useRef(0);
  const correctKeystrokesRef = useRef(0);
  const tokenErrorSetRef = useRef(new Set());
  const cleanTokensRef = useRef(0);
  const streakRef = useRef(0);
  const bestStreakRef = useRef(0);
  const finishedStatsRef = useRef(null);

  const visibleCount = mode === "beast" ? 6 : mode === "real" ? 9 : 14;
  const visibleTokens = useMemo(
    () => tokens.slice(windowStart, windowStart + visibleCount),
    [tokens, windowStart, visibleCount]
  );

  const activeToken = tokens[cursorTokenIdx] || null;
  const activeModeMeta = NUMBER_MODES.find((m) => m.id === mode) || NUMBER_MODES[0];

  // Current expected character (digits/symbols, or " " at the end of a token)
  const nextExpectedChar = useMemo(() => {
    if (!activeToken) return "";
    if (cursorCharIdx < activeToken.text.length) {
      return activeToken.text[cursorCharIdx];
    }
    return " ";
  }, [activeToken, cursorCharIdx]);

  const fingerGuide = useMemo(
    () => getFingerGuidance(nextExpectedChar),
    [nextExpectedChar]
  );

  // Persist speaker toggle
  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SOUND_STORAGE_KEY, String(next));
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  const getElapsedMs = useCallback(() => {
    if (startTimeRef.current) {
      return Math.max(0, Date.now() - startTimeRef.current);
    }
    return pausedElapsedMsRef.current;
  }, []);

  const emitStats = useCallback(
    (overrideTimeLeft = timeLeft, done = false, runningFlag = null) => {
      const elapsedSec = getElapsedMs() / 1000;
      const total = totalKeystrokesRef.current;
      const correct = correctKeystrokesRef.current;
      const errors = Math.max(0, total - correct);
      const wpm =
        elapsedSec >= 0.4
          ? Math.round((correct / 5) / (Math.max(elapsedSec, 1) / 60))
          : 0;
      const accuracy = total > 0 ? Math.round((correct / total) * 100) : 100;
      const activeRun =
        runningFlag !== null ? runningFlag : Boolean(startTimeRef.current) && !done;

      const payload = {
        timeLeft: overrideTimeLeft,
        wpm,
        accuracy,
        errors,
        streak: streakRef.current,
        bestStreak: bestStreakRef.current,
        isRunning: activeRun,
        isFinished: done,
      };
      onStatsChange?.(payload);
      return payload;
    },
    [getElapsedMs, onStatsChange, timeLeft]
  );

  const resetSession = useCallback(
    (nextMode = mode, nextDuration = durationSeconds) => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);

      startTimeRef.current = null;
      pausedElapsedMsRef.current = 0;
      totalKeystrokesRef.current = 0;
      correctKeystrokesRef.current = 0;
      tokenErrorSetRef.current = new Set();
      cleanTokensRef.current = 0;
      streakRef.current = 0;
      bestStreakRef.current = 0;
      finishedStatsRef.current = null;

      setTokens(generateNumberTokens(nextMode, nextMode === "beast" ? 12 : 20, true));
      setWindowStart(0);
      setCursorTokenIdx(0);
      setCursorCharIdx(0);
      setTypedMap({});
      setIsRunning(false);
      setIsPaused(false);
      setIsFinished(false);
      setTimeLeft(nextDuration);
      setStreak(0);
      setBestStreak(0);
      setLastPulse({ key: "", kind: "", seq: 0 });
      setCaretStyle((prev) => ({ ...prev, ready: false }));

      onStatsChange?.({
        timeLeft: nextDuration,
        wpm: 0,
        accuracy: 100,
        errors: 0,
        streak: 0,
        bestStreak: 0,
        isRunning: false,
        isFinished: false,
      });

      setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 20);
    },
    [mode, durationSeconds, onStatsChange]
  );

  // Sync reset when TIME pill changes in top bar
  useEffect(() => {
    resetSession(mode, durationSeconds);
  }, [durationSeconds]); // eslint-disable-line react-hooks/exhaustive-deps

  // Countdown timer synced to wall clock (pause-aware)
  useEffect(() => {
    if (!isRunning || isFinished) return;

    timerRef.current = window.setInterval(() => {
      if (!startTimeRef.current) return;
      const elapsedSec = (Date.now() - startTimeRef.current) / 1000;
      const remaining = Math.max(0, Math.ceil(durationSeconds - elapsedSec));
      setTimeLeft(remaining);

      if (remaining <= 0) {
        clearInterval(timerRef.current);
        pausedElapsedMsRef.current = durationSeconds * 1000;
        startTimeRef.current = null;
        setIsRunning(false);
        setIsPaused(false);
        setIsFinished(true);
        const finalStats = emitStats(0, true, false);
        finishedStatsRef.current = finalStats;
        playCompletionChime(soundEnabled, "long");
        onComplete?.({
          ...finalStats,
          mode,
          content: "NUMBERS",
          durationSeconds,
          completedAt: new Date().toISOString(),
        });
      } else {
        emitStats(remaining, false, true);
      }
    }, 200);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, isFinished, durationSeconds, emitStats, onComplete, mode, soundEnabled]);

  // Smooth proportional magnetic caret measurement
  const updateCaret = useCallback(() => {
    const stageEl = stageRef.current;
    if (!stageEl || !activeToken) return;

    const isOnDigit = cursorCharIdx < activeToken.text.length;
    const targetKey = isOnDigit
      ? `${activeToken.id}:${cursorCharIdx}`
      : `${activeToken.id}:space`;

    const el = charRefs.current.get(targetKey);
    if (!el) return;

    const stageRect = stageEl.getBoundingClientRect();
    const charRect = el.getBoundingClientRect();
    const fontSize = parseFloat(window.getComputedStyle(el).fontSize) || 32;
    const caretHeight = Math.round(fontSize * 1.12);
    const xOffset = isOnDigit ? -3 : 1;

    setCaretStyle({
      x: Math.round(charRect.left - stageRect.left + xOffset),
      y: Math.round(charRect.top - stageRect.top + (charRect.height - caretHeight) / 2),
      h: caretHeight,
      ready: true,
    });
  }, [activeToken, cursorCharIdx]);

  useLayoutEffect(() => {
    updateCaret();
  }, [updateCaret, visibleTokens, mode, isFinished]);

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => updateCaret());
    ro.observe(stageEl);
    return () => ro.disconnect();
  }, [updateCaret]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
    };
  }, []);

  const triggerPulse = useCallback((key, kind) => {
    if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
    setLastPulse((prev) => ({ key, kind, seq: prev.seq + 1 }));
    pulseTimerRef.current = window.setTimeout(() => {
      setLastPulse({ key: "", kind: "", seq: 0 });
    }, 240);
  }, []);

  const ensureMoreTokens = useCallback(
    (nextTokenIdx) => {
      setTokens((prev) => {
        if (prev.length - nextTokenIdx > 10) return prev;
        return [...prev, ...generateNumberTokens(mode, 12, false)];
      });
    },
    [mode]
  );

  const handleModeSwitch = (nextModeId) => {
    if (nextModeId === mode) {
      inputRef.current?.focus({ preventScroll: true });
      return;
    }
    setMode(nextModeId);
    resetSession(nextModeId, durationSeconds);
  };

  const pauseSession = useCallback(() => {
    if (!startTimeRef.current || isFinished) {
      inputRef.current?.blur();
      return;
    }
    if (timerRef.current) clearInterval(timerRef.current);
    pausedElapsedMsRef.current = Math.max(0, Date.now() - startTimeRef.current);
    startTimeRef.current = null;
    const remaining = Math.max(
      0,
      Math.ceil(durationSeconds - pausedElapsedMsRef.current / 1000)
    );
    setTimeLeft(remaining);
    setIsRunning(false);
    setIsPaused(true);
    emitStats(remaining, false, false);
    inputRef.current?.blur();
  }, [durationSeconds, emitStats, isFinished]);

  const processChar = useCallback(
    (key) => {
      if (isFinished || !activeToken) return;

      if (!startTimeRef.current) {
        startTimeRef.current = Date.now() - pausedElapsedMsRef.current;
        setIsRunning(true);
        setIsPaused(false);
      }

      const expected =
        cursorCharIdx < activeToken.text.length ? activeToken.text[cursorCharIdx] : " ";
      const isCorrect = key === expected;

      totalKeystrokesRef.current += 1;

      if (isCorrect) {
        correctKeystrokesRef.current += 1;
        const nextStreak = streakRef.current + 1;
        streakRef.current = nextStreak;
        setStreak(nextStreak);
        if (nextStreak > bestStreakRef.current) {
          bestStreakRef.current = nextStreak;
          setBestStreak(nextStreak);
        }
        playKeyClick(soundEnabled, nextStreak);
        triggerPulse(
          expected === " "
            ? `${activeToken.id}:space`
            : `${activeToken.id}:${cursorCharIdx}`,
          "ok"
        );
      } else {
        tokenErrorSetRef.current.add(activeToken.id);
        streakRef.current = 0;
        setStreak(0);
        playErrorThud(soundEnabled);
        triggerPulse(
          expected === " "
            ? `${activeToken.id}:space`
            : `${activeToken.id}:${cursorCharIdx}`,
          "err"
        );
      }

      // Advance position
      if (cursorCharIdx < activeToken.text.length) {
        setTypedMap((prev) => ({
          ...prev,
          [activeToken.id]: (prev[activeToken.id] || "") + key,
        }));
        setCursorCharIdx((c) => c + 1);
      } else if (key === " ") {
        // Completing token on Space
        const hadError = tokenErrorSetRef.current.has(activeToken.id);
        if (!hadError) {
          cleanTokensRef.current += 1;
          const isLong = activeToken.text.length >= 8;
          if (
            isLong ||
            cleanTokensRef.current % activeModeMeta.chimeEveryClean === 0
          ) {
            playCompletionChime(soundEnabled, isLong ? "long" : "short");
          }
        }

        const nextIdx = cursorTokenIdx + 1;
        setCursorTokenIdx(nextIdx);
        setCursorCharIdx(0);
        ensureMoreTokens(nextIdx);

        // Slide visible window smoothly so typed lines stay lean
        const shiftAt = mode === "beast" ? 3 : 6;
        const shiftBy = mode === "beast" ? 2 : 3;
        if (nextIdx - windowStart >= shiftAt) {
          setWindowStart((ws) => ws + shiftBy);
        }
      }

      emitStats(timeLeft, false, true);
    },
    [
      isFinished,
      activeToken,
      cursorCharIdx,
      cursorTokenIdx,
      windowStart,
      mode,
      soundEnabled,
      activeModeMeta.chimeEveryClean,
      triggerPulse,
      ensureMoreTokens,
      emitStats,
      timeLeft,
    ]
  );

  const handleKeyDown = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === "Tab") {
      e.preventDefault();
      resetSession(mode, durationSeconds);
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      pauseSession();
      return;
    }

    if (e.key === " ") {
      e.preventDefault();
    }

    if (isFinished) {
      if (e.key === "Enter") {
        e.preventDefault();
        resetSession(mode, durationSeconds);
      }
      return;
    }

    if (e.key === "Backspace") {
      e.preventDefault();
      if (!activeToken) return;

      if (cursorCharIdx > 0) {
        playKeyClick(soundEnabled, 0);
        setTypedMap((prev) => ({
          ...prev,
          [activeToken.id]: (prev[activeToken.id] || "").slice(0, -1),
        }));
        setCursorCharIdx((c) => c - 1);
      } else if (cursorTokenIdx > windowStart) {
        const prevToken = tokens[cursorTokenIdx - 1];
        if (prevToken) {
          playKeyClick(soundEnabled, 0);
          setCursorTokenIdx((idx) => idx - 1);
          setCursorCharIdx(prevToken.text.length);
        }
      }
      return;
    }

    if (e.key.length === 1) {
      e.preventDefault();
      processChar(e.key);
    }
  };

  // Mobile soft-keyboard fallback
  const handleMobileInput = (e) => {
    const val = e.target.value;
    if (!val) return;
    const ch = val[val.length - 1];
    e.target.value = "";
    processChar(ch);
  };

  // Determine active visual chunk inside Beast Mode token
  const getActiveGroupStart = (token) => {
    if (!token || token.id !== activeToken?.id) return -1;
    for (let i = token.groups.length - 1; i >= 0; i--) {
      if (cursorCharIdx >= token.groups[i].start) return token.groups[i].start;
    }
    return 0;
  };

  return (
    <section
      onClick={() => inputRef.current?.focus({ preventScroll: true })}
      className="relative flex flex-col justify-between bg-white rounded-[28px] border border-purple-100/90 shadow-[0_12px_40px_rgba(109,40,217,0.06)] p-6 sm:p-8 min-h-[320px] cursor-text select-none transition-colors focus-within:border-purple-300"
    >
      {/* Hidden input keeps desktop & mobile numeric keyboards seamlessly responsive */}
      <input
        ref={inputRef}
        type="text"
        inputMode={mode === "real" ? "text" : "numeric"}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label="Numbers typing input"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onKeyDown={handleKeyDown}
        onChange={handleMobileInput}
        className="absolute opacity-0 pointer-events-none w-px h-px -left-10"
      />

      {/* Top Header Row: Left Info + Streak + Speaker | Right Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-purple-50">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-black uppercase tracking-[0.12em] text-[#5b21b6]">
            {formatTimeHeader(durationSeconds)} {language.toUpperCase()} / NUMBERS
          </span>

          {/* Subtle Tiered Streak Badge (stays muted while 0) */}
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider tabular-nums transition-all duration-200 ${getStreakTierClasses(
              streak
            )} ${streak === 0 ? "opacity-60" : "opacity-100"} ${
              streak >= 10 && lastPulse.kind === "ok" ? "scale-105" : ""
            }`}
            title="Consecutive error-free digits"
          >
            <span>{streak >= 50 ? "★" : streak >= 10 ? "✦" : "•"}</span>
            <span>STREAK {streak}</span>
          </span>

          {/* Compact Web Audio Toggle */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleSound();
            }}
            aria-label={soundEnabled ? "Mute typing sound" : "Enable typing sound"}
            title={soundEnabled ? "Sound On (Web Audio)" : "Sound Off"}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-full border transition cursor-pointer ${
              soundEnabled
                ? "border-purple-200 bg-purple-50 text-[#6d28d9] hover:bg-purple-100"
                : "border-slate-200 bg-slate-50 text-slate-400 hover:text-slate-600"
            }`}
          >
            {soundEnabled ? <SpeakerOnIcon /> : <SpeakerOffIcon />}
          </button>
        </div>

        {/* 4-Step Progressive Mode Segmented Selector */}
        <div
          role="tablist"
          aria-label="Number flow modes"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-1 rounded-full bg-[#f4f0ff] p-1 border border-purple-100 overflow-x-auto max-w-full"
        >
          {NUMBER_MODES.map((m) => {
            const active = m.id === mode;
            const cleanLabel = m.label || m.shortLabel.replace(/^\d+\.\s*/, "");
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={active}
                title={m.hint}
                onClick={() => handleModeSwitch(m.id)}
                className={`whitespace-nowrap rounded-full px-3.5 py-1 text-[11px] font-extrabold transition cursor-pointer ${
                  active
                    ? "bg-[#6d28d9] text-white shadow-[0_3px_10px_rgba(109,40,217,0.3)]"
                    : "text-slate-600 hover:text-[#5b21b6] hover:bg-white/70"
                }`}
              >
                {cleanLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Number Canvas — Balanced Centered Flow & Soft Focus Hierarchy */}
      <div className="relative my-5 sm:my-7 flex-1 flex flex-col justify-center">
        <div
          ref={stageRef}
          className={`relative mx-auto w-full max-w-[780px] font-mono tabular-nums tracking-[0.04em] leading-[1.35] text-2xl sm:text-[32px] md:text-[34px] text-slate-400 flex flex-wrap items-baseline justify-center gap-y-4 transition-opacity duration-200 ${
            isFinished ? "opacity-25 blur-[1px]" : "opacity-100"
          }`}
        >
          {/* Smooth Magnetic Gliding Caret */}
          {!isFinished && caretStyle.ready && (
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-0 top-0 w-[3px] rounded-full bg-[#6d28d9] shadow-[0_0_10px_rgba(109,40,217,0.5)] tp-num-caret ${
                !isRunning && isFocused ? "tp-num-caret-idle" : ""
              } ${!isFocused && !isRunning ? "opacity-55" : "opacity-100"}`}
              style={{
                height: `${caretStyle.h}px`,
                transform: `translate3d(${caretStyle.x}px, ${caretStyle.y}px, 0)`,
              }}
            />
          )}

          {visibleTokens.map((tok, localIdx) => {
            const absIdx = windowStart + localIdx;
            const isPast = absIdx < cursorTokenIdx;
            const isActiveToken = absIdx === cursorTokenIdx;
            const typedStr = typedMap[tok.id] || "";
            const activeGroupStart = getActiveGroupStart(tok);

            return (
              <React.Fragment key={tok.id}>
                <span className="inline-flex items-baseline whitespace-nowrap">
                  {tok.groups.map((grp, gIdx) => {
                    const isActiveGroup =
                      mode === "beast" &&
                      isActiveToken &&
                      grp.start === activeGroupStart;

                    return (
                      <span
                        key={`${tok.id}-g-${gIdx}`}
                        className={`inline-flex items-baseline rounded-md transition-colors duration-150 ${
                          gIdx > 0 ? "ml-[0.38em]" : ""
                        } ${
                          isActiveGroup
                            ? "bg-[#6d28d9]/[0.08] ring-1 ring-[#6d28d9]/20 px-1 -mx-1"
                            : ""
                        }`}
                      >
                        {grp.text.split("").map((ch, offset) => {
                          const i = grp.start + offset;
                          const cellKey = `${tok.id}:${i}`;
                          const typedChar = typedStr[i];
                          const isTyped = i < typedStr.length;
                          const isHit = isTyped && typedChar === ch;
                          const isMiss = isTyped && typedChar !== ch;
                          const isPulsingOk =
                            lastPulse.key === cellKey && lastPulse.kind === "ok";
                          const isPulsingErr =
                            lastPulse.key === cellKey && lastPulse.kind === "err";

                          let toneClass = isActiveToken
                            ? "text-slate-600"
                            : "text-slate-400/75";
                          if (isHit) {
                            toneClass = isPast
                              ? "text-[#5b21b6]/70 font-medium"
                              : "text-emerald-600 font-semibold";
                          } else if (isMiss) {
                            toneClass =
                              "text-rose-600 bg-rose-100/90 rounded px-[1px] underline font-bold";
                          } else if (isActiveToken && i === cursorCharIdx) {
                            toneClass = "text-[#3b1c8c] font-semibold";
                          }

                          return (
                            <span
                              key={cellKey}
                              ref={(node) => {
                                if (node) charRefs.current.set(cellKey, node);
                                else charRefs.current.delete(cellKey);
                              }}
                              className={`inline-block transition-colors duration-100 ${toneClass} ${
                                isPulsingOk ? "tp-digit-pop" : ""
                              } ${isPulsingErr ? "tp-digit-shake" : ""}`}
                            >
                              {ch}
                            </span>
                          );
                        })}
                      </span>
                    );
                  })}
                </span>

                {/* Measurable Space separator after each token */}
                <span
                  ref={(node) => {
                    const sKey = `${tok.id}:space`;
                    if (node) charRefs.current.set(sKey, node);
                    else charRefs.current.delete(sKey);
                  }}
                  className="inline-block w-[0.58em] text-center"
                >
                  {"\u00A0"}
                </span>
              </React.Fragment>
            );
          })}
        </div>

        {/* Finished Overlay */}
        {isFinished && (
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-white/85 backdrop-blur-[2px] text-center p-4">
            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-emerald-700">
              Session Complete
            </span>
            <p className="mt-2.5 text-xl sm:text-2xl font-black text-slate-900">
              {finishedStatsRef.current?.wpm ?? 0} WPM ·{" "}
              {finishedStatsRef.current?.accuracy ?? 100}% Accuracy
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-500">
              Best streak: <span className="text-[#6d28d9] font-black">{bestStreak}</span>{" "}
              error-free hits · Press{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[11px]">
                Enter
              </kbd>{" "}
              or{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[11px]">
                Tab
              </kbd>
            </p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                resetSession(mode, durationSeconds);
              }}
              className="mt-4 rounded-full bg-[#6d28d9] hover:bg-[#5b21b6] px-6 py-2 text-xs font-black uppercase tracking-wider text-white shadow-[0_6px_18px_rgba(109,40,217,0.3)] cursor-pointer"
            >
              Run Again
            </button>
          </div>
        )}
      </div>

      {/* Minimal Hand-Contour Finger Bar & Balanced Footer */}
      <div className="pt-4 border-t border-purple-50 flex flex-col gap-3">
        <div className="flex flex-col items-center gap-1.5">
          <div
            className="flex items-end justify-center gap-5 sm:gap-7"
            aria-label="Touch-typing finger guide"
          >
            {/* Left Hand: Pinky -> Thumb */}
            <div className="flex items-end gap-1.5">
              {FINGER_PILLS.slice(0, 5).map((fp, idx) => {
                const isPrimary = fingerGuide.fingers.includes(fp.id);
                const isShift = fingerGuide.shiftFinger === fp.id;
                return (
                  <div
                    key={fp.id}
                    title={fp.label}
                    aria-label={fp.label}
                    className={`rounded-full border transition-all duration-150 ${LEFT_FINGER_SHAPES[idx]} ${
                      isPrimary
                        ? "bg-[#6d28d9] border-[#6d28d9] -translate-y-0.5 shadow-[0_0_12px_rgba(109,40,217,0.45)]"
                        : isShift
                          ? "bg-purple-200 border-[#6d28d9]/60"
                          : "bg-purple-100/90 border-purple-200/70"
                    }`}
                  />
                );
              })}
            </div>

            <span className="h-5 w-px bg-purple-200/70" aria-hidden="true" />

            {/* Right Hand: Thumb -> Pinky */}
            <div className="flex items-end gap-1.5">
              {FINGER_PILLS.slice(5).map((fp, idx) => {
                const isPrimary = fingerGuide.fingers.includes(fp.id);
                const isShift = fingerGuide.shiftFinger === fp.id;
                return (
                  <div
                    key={fp.id}
                    title={fp.label}
                    aria-label={fp.label}
                    className={`rounded-full border transition-all duration-150 ${RIGHT_FINGER_SHAPES[idx]} ${
                      isPrimary
                        ? "bg-[#6d28d9] border-[#6d28d9] -translate-y-0.5 shadow-[0_0_12px_rgba(109,40,217,0.45)]"
                        : isShift
                          ? "bg-purple-200 border-[#6d28d9]/60"
                          : "bg-purple-100/90 border-purple-200/70"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Single Centered High-Contrast Finger Cue */}
          <div className="text-xs font-semibold text-slate-600 h-5 flex items-center gap-1.5">
            {fingerGuide.label ? (
              <>
                <span className="inline-flex min-w-[1.3rem] items-center justify-center rounded border border-purple-200 bg-purple-50 px-1.5 py-[1px] font-mono text-[11px] font-bold text-[#5b21b6]">
                  {nextExpectedChar === " " ? "Space" : nextExpectedChar}
                </span>
                <span className="text-slate-400">·</span>
                <span>{fingerGuide.label}</span>
              </>
            ) : (
              <span className="text-slate-500">{activeModeMeta.hint}</span>
            )}
          </div>
        </div>

        {/* Clean Balanced Bottom Bar */}
        <div className="flex w-full flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
          <span>
            {isPaused
              ? "Paused — type next key to resume"
              : isRunning
                ? "Focus on rhythm — avoid looking down"
                : activeModeMeta.hint}
          </span>

          <div className="flex items-center gap-3">
            {!isFocused && !isRunning && !isFinished && (
              <span className="rounded-full border border-purple-200 bg-purple-50/70 px-2.5 py-0.5 text-[11px] font-semibold text-[#6d28d9]">
                {isPaused ? "Click to resume…" : "Click or start typing…"}
              </span>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                resetSession(mode, durationSeconds);
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-slate-600 hover:text-[#5b21b6] transition-colors cursor-pointer"
            >
              <span>↻ Restart</span>
              <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-600 shadow-2xs">
                Tab
              </kbd>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
