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
  const [isFinished, setIsFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(durationSeconds);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [lastPulse, setLastPulse] = useState({ key: "", kind: "", seq: 0 });
  const [caretStyle, setCaretStyle] = useState({ x: 0, y: 0, h: 36, ready: false });

  // High-frequency refs for zero-lag scoring & timer accuracy
  const inputRef = useRef(null);
  const stageRef = useRef(null);
  const charRefs = useRef(new Map());
  const startTimeRef = useRef(null);
  const timerRef = useRef(null);
  const pulseTimerRef = useRef(null);
  const totalKeystrokesRef = useRef(0);
  const correctKeystrokesRef = useRef(0);
  const tokenErrorSetRef = useRef(new Set());
  const cleanTokensRef = useRef(0);
  const streakRef = useRef(0);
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

  const emitStats = useCallback(
    (overrideTimeLeft = timeLeft, done = false) => {
      const elapsedSec = startTimeRef.current
        ? Math.max((Date.now() - startTimeRef.current) / 1000, 0.25)
        : 0;
      const total = totalKeystrokesRef.current;
      const correct = correctKeystrokesRef.current;
      const wpm =
        elapsedSec >= 0.4
          ? Math.round((correct / 5) / (Math.max(elapsedSec, 1) / 60))
          : 0;
      const accuracy = total > 0 ? Math.round((correct / total) * 100) : 100;

      const payload = {
        timeLeft: overrideTimeLeft,
        wpm,
        accuracy,
        streak: streakRef.current,
        bestStreak: bestStreak,
        isRunning: Boolean(startTimeRef.current) && !done,
        isFinished: done,
      };
      onStatsChange?.(payload);
      return payload;
    },
    [onStatsChange, timeLeft, bestStreak]
  );

  const resetSession = useCallback(
    (nextMode = mode, nextDuration = durationSeconds) => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);

      startTimeRef.current = null;
      totalKeystrokesRef.current = 0;
      correctKeystrokesRef.current = 0;
      tokenErrorSetRef.current = new Set();
      cleanTokensRef.current = 0;
      streakRef.current = 0;
      finishedStatsRef.current = null;

      setTokens(generateNumberTokens(nextMode, nextMode === "beast" ? 12 : 20, true));
      setWindowStart(0);
      setCursorTokenIdx(0);
      setCursorCharIdx(0);
      setTypedMap({});
      setIsRunning(false);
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

  // Countdown timer synced to wall clock so stats never drift
  useEffect(() => {
    if (!isRunning || isFinished) return;

    timerRef.current = window.setInterval(() => {
      if (!startTimeRef.current) return;
      const elapsed = (Date.now() - startTimeRef.current) / 1000;
      const remaining = Math.max(0, Math.ceil(durationSeconds - elapsed));
      setTimeLeft(remaining);

      if (remaining <= 0) {
        clearInterval(timerRef.current);
        setIsRunning(false);
        setIsFinished(true);
        const finalStats = emitStats(0, true);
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
        emitStats(remaining, false);
      }
    }, 200);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, isFinished, durationSeconds, emitStats, onComplete, mode, soundEnabled]);

  // Smooth magnetic caret measurement
  const updateCaret = useCallback(() => {
    const stageEl = stageRef.current;
    if (!stageEl || !activeToken) return;

    const targetKey =
      cursorCharIdx < activeToken.text.length
        ? `${activeToken.id}:${cursorCharIdx}`
        : `${activeToken.id}:space`;

    const el = charRefs.current.get(targetKey);
    if (!el) return;

    const stageRect = stageEl.getBoundingClientRect();
    const charRect = el.getBoundingClientRect();
    setCaretStyle({
      x: Math.round(charRect.left - stageRect.left),
      y: Math.round(charRect.top - stageRect.top + 3),
      h: Math.max(24, Math.round(charRect.height - 6)),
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

  const processChar = useCallback(
    (key) => {
      if (isFinished || !activeToken) return;

      if (!startTimeRef.current) {
        startTimeRef.current = Date.now();
        setIsRunning(true);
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
        setBestStreak((b) => (nextStreak > b ? nextStreak : b));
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

      emitStats(timeLeft, false);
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
      className="relative flex flex-col justify-between bg-white rounded-[28px] border border-purple-100/90 shadow-[0_12px_40px_rgba(109,40,217,0.06)] p-6 sm:p-8 min-h-[310px] cursor-text select-none transition-colors focus-within:border-purple-300"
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

      {/* Top Header Row: Left Info + Streak + Speaker | Right 4-Step Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-purple-50">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-black uppercase tracking-[0.12em] text-[#5b21b6]">
            {formatTimeHeader(durationSeconds)} {language.toUpperCase()} / NUMBERS
          </span>

          {/* Subtle Tiered Streak Badge */}
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider tabular-nums transition-all duration-200 ${getStreakTierClasses(
              streak
            )} ${streak >= 10 && lastPulse.kind === "ok" ? "scale-105" : ""}`}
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
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={active}
                title={m.hint}
                onClick={() => handleModeSwitch(m.id)}
                className={`whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-extrabold transition cursor-pointer ${
                  active
                    ? "bg-[#6d28d9] text-white shadow-[0_3px_10px_rgba(109,40,217,0.3)]"
                    : "text-slate-600 hover:text-[#5b21b6] hover:bg-white/70"
                }`}
              >
                {m.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Number Canvas with Magnetic Caret & Visual Chunk Grouping */}
      <div className="relative my-6 sm:my-8 flex-1 flex flex-col justify-center">
        <div
          ref={stageRef}
          className={`relative font-mono tracking-[0.06em] leading-[1.95] text-2xl sm:text-[32px] md:text-[34px] text-slate-400 flex flex-wrap items-baseline gap-y-2 transition-opacity duration-200 ${
            isFinished ? "opacity-25 blur-[1px]" : "opacity-100"
          }`}
        >
          {/* Smooth Magnetic Gliding Caret */}
          {!isFinished && caretStyle.ready && (
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-0 top-0 w-[3px] rounded-full bg-[#6d28d9] shadow-[0_0_10px_rgba(109,40,217,0.55)] tp-num-caret ${
                !isRunning && isFocused ? "tp-num-caret-idle" : ""
              } ${!isFocused && !isRunning ? "opacity-60" : "opacity-100"}`}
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

                          let toneClass = "text-slate-400";
                          if (isHit) {
                            toneClass = isPast
                              ? "text-[#4c1d95]/85 font-semibold"
                              : "text-emerald-600 font-bold";
                          } else if (isMiss) {
                            toneClass =
                              "text-rose-600 bg-rose-100/90 rounded px-[1px] underline font-bold";
                          } else if (isActiveToken && i === cursorCharIdx) {
                            toneClass = "text-[#17112c]";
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
              error-free hits · Press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[11px]">Enter</kbd> or{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[11px]">Tab</kbd>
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

      {/* Zero-Look Minimal 10-Dot / Pill Mini Finger Bar */}
      <div className="pt-4 border-t border-purple-50 flex flex-col items-center gap-2.5">
        <div
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 opacity-90"
          aria-label="Touch-typing finger guide"
        >
          {/* Left Hand (5 pills) */}
          <div className="flex items-center gap-1.5">
            {FINGER_PILLS.slice(0, 5).map((fp) => {
              const isPrimary = fingerGuide.fingers.includes(fp.id);
              const isShift = fingerGuide.shiftFinger === fp.id;
              return (
                <div
                  key={fp.id}
                  title={fp.label}
                  className={`flex h-6 min-w-[26px] items-center justify-center rounded-full px-1.5 text-[9px] font-black tracking-wide border transition-all duration-150 ${
                    isPrimary
                      ? "bg-[#6d28d9] text-white border-[#6d28d9] scale-105 shadow-[0_0_12px_rgba(109,40,217,0.4)]"
                      : isShift
                        ? "bg-purple-100 text-[#6d28d9] border-[#6d28d9]/60"
                        : "bg-purple-50/70 text-slate-400 border-purple-100/80"
                  }`}
                >
                  {fp.short}
                </div>
              );
            })}
          </div>

          <span className="h-3 w-px bg-purple-200/80 hidden sm:inline-block" />

          {/* Right Hand (5 pills) */}
          <div className="flex items-center gap-1.5">
            {FINGER_PILLS.slice(5).map((fp) => {
              const isPrimary = fingerGuide.fingers.includes(fp.id);
              const isShift = fingerGuide.shiftFinger === fp.id;
              return (
                <div
                  key={fp.id}
                  title={fp.label}
                  className={`flex h-6 min-w-[26px] items-center justify-center rounded-full px-1.5 text-[9px] font-black tracking-wide border transition-all duration-150 ${
                    isPrimary
                      ? "bg-[#6d28d9] text-white border-[#6d28d9] scale-105 shadow-[0_0_12px_rgba(109,40,217,0.4)]"
                      : isShift
                        ? "bg-purple-100 text-[#6d28d9] border-[#6d28d9]/60"
                        : "bg-purple-50/70 text-slate-400 border-purple-100/80"
                  }`}
                >
                  {fp.short}
                </div>
              );
            })}
          </div>
        </div>

        {/* Minimal Footer Status Line */}
        <div className="flex w-full flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-slate-400">
          <span>
            {fingerGuide.label ? (
              <>
                Next:{" "}
                <strong className="font-mono text-[#5b21b6]">
                  {nextExpectedChar === " " ? "Space" : nextExpectedChar}
                </strong>{" "}
                · {fingerGuide.label}
              </>
            ) : (
              activeModeMeta.hint
            )}
          </span>

          <div className="flex items-center gap-3">
            {!isFocused && !isRunning && !isFinished && (
              <span className="rounded-full border border-purple-200 bg-purple-50/60 px-2.5 py-0.5 text-[10px] font-bold text-[#6d28d9]">
                Click or start typing...
              </span>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                resetSession(mode, durationSeconds);
              }}
              className="hover:text-[#5b21b6] transition-colors cursor-pointer"
            >
              Tab · Restart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
