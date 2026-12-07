import React, { useState, useEffect, useRef, useMemo } from "react";
import { Lesson, LessonResult } from "../types/lessonTypes";
import { calculateNetWpm, calculateGrossWpm, calculateAccuracy, calculateStars } from "../engine/scoringEngine";
import { playKeyClick, playErrorSound } from "../services/soundService";
import { VirtualKeyboard } from "./VirtualKeyboard";

interface InteractiveLessonPlayerProps {
  lesson: Lesson;
  soundEnabled?: boolean;
  onComplete: (result: LessonResult) => void;
  onRestart?: () => void;
  onSelectLessonRequest?: () => void;
}

type TabMode = "learn" | "demo" | "guided" | "independent" | "challenge";

export const InteractiveLessonPlayer: React.FC<InteractiveLessonPlayerProps> = ({
  lesson,
  soundEnabled = true,
  onComplete,
  onRestart,
  onSelectLessonRequest,
}) => {
  const [activeTab, setActiveTab] = useState<TabMode>("learn");

  const [guidedIndex, setGuidedIndex] = useState(0);
  const [independentIndex, setIndependentIndex] = useState(0);

  const [userInput, setUserInput] = useState("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [errorsByChar, setErrorsByChar] = useState<Record<string, number>>({});
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [wrongKey, setWrongKey] = useState<string | null>(null);
  const [drillSuccess, setDrillSuccess] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const wrongKeyTimeoutRef = useRef<number | null>(null);

  const currentTargetText = useMemo(() => {
    if (activeTab === "guided") {
      return lesson.guidedDrills?.[guidedIndex]?.text || lesson.text;
    }
    if (activeTab === "independent") {
      return lesson.independentDrills?.[independentIndex]?.text || lesson.text;
    }
    if (activeTab === "challenge") {
      return lesson.finalChallenge?.text || lesson.text;
    }
    return "";
  }, [activeTab, guidedIndex, independentIndex, lesson]);

  const targetWpm = lesson.finalChallenge?.targetWpm ?? lesson.targetWpm ?? 15;
  const minAccuracy = lesson.finalChallenge?.minAccuracy ?? lesson.minAccuracy ?? 95;

  const resetTypingState = (target: string) => {
    setUserInput("");
    setStartTime(null);
    setElapsedSeconds(0);
    setErrorsByChar({});
    setDrillSuccess(false);
    setActiveKey(target[0] || null);
    setWrongKey(null);
    requestAnimationFrame(() => containerRef.current?.focus());
  };

  const handleTabChange = (nextTab: TabMode) => {
    setActiveTab(nextTab);
    if (nextTab === "guided") {
      const text = lesson.guidedDrills?.[guidedIndex]?.text || lesson.text;
      resetTypingState(text);
    } else if (nextTab === "independent") {
      const text = lesson.independentDrills?.[independentIndex]?.text || lesson.text;
      resetTypingState(text);
    } else if (nextTab === "challenge") {
      resetTypingState(lesson.finalChallenge?.text || lesson.text);
    }
  };

  useEffect(() => {
    setActiveTab("learn");
    setGuidedIndex(0);
    setIndependentIndex(0);
    setUserInput("");
    setStartTime(null);
    setElapsedSeconds(0);
    setErrorsByChar({});
    setDrillSuccess(false);
  }, [lesson.id]);

  useEffect(() => {
    if (!startTime || drillSuccess) return;
    const interval = setInterval(() => {
      setElapsedSeconds(Math.max(1, Math.round((Date.now() - startTime) / 1000)));
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime, drillSuccess]);

  useEffect(() => {
    return () => {
      if (wrongKeyTimeoutRef.current) clearTimeout(wrongKeyTimeoutRef.current);
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (activeTab === "learn" || activeTab === "demo") return;

    if (e.key === "Tab") {
      e.preventDefault();
      resetTypingState(currentTargetText);
      return;
    }

    if (drillSuccess || e.ctrlKey || e.metaKey || e.altKey) return;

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
      const isWrong = currentIndex < currentTargetText.length && e.key !== currentTargetText[currentIndex];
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
        setDrillSuccess(true);
        const endTime = Date.now();
        const durationSec = Math.max(1, Math.round((endTime - effectiveStart) / 1000));
        const totalErrors = Object.values(updatedErrors).reduce((a, b) => a + b, 0);

        if (activeTab === "challenge") {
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

  return (
    <div className="w-full flex flex-col gap-4">
      {/* 5-Step Mode Navigation */}
      <div className="bg-white rounded-2xl p-2 border border-purple-100 shadow-sm flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => handleTabChange("learn")}
            className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === "learn"
                ? "bg-[#6d28d9] text-white shadow-sm shadow-purple-500/20"
                : "bg-purple-50/70 text-slate-600 hover:bg-purple-100/70"
            }`}
          >
            1. Learn
          </button>
          <button
            type="button"
            onClick={() => handleTabChange("demo")}
            className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === "demo"
                ? "bg-[#6d28d9] text-white shadow-sm shadow-purple-500/20"
                : "bg-purple-50/70 text-slate-600 hover:bg-purple-100/70"
            }`}
          >
            2. Demonstration
          </button>
          <button
            type="button"
            onClick={() => handleTabChange("guided")}
            className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === "guided"
                ? "bg-[#6d28d9] text-white shadow-sm shadow-purple-500/20"
                : "bg-purple-50/70 text-slate-600 hover:bg-purple-100/70"
            }`}
          >
            3. Guided Practice
          </button>
          <button
            type="button"
            onClick={() => handleTabChange("independent")}
            className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === "independent"
                ? "bg-[#6d28d9] text-white shadow-sm shadow-purple-500/20"
                : "bg-purple-50/70 text-slate-600 hover:bg-purple-100/70"
            }`}
          >
            4. Independent
          </button>
          <button
            type="button"
            onClick={() => handleTabChange("challenge")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === "challenge"
                ? "bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-sm shadow-amber-500/30"
                : "bg-amber-50 text-amber-700 border border-amber-200/80 hover:bg-amber-100/70"
            }`}
          >
            5. Final Challenge 🏆
          </button>
        </div>

        {onSelectLessonRequest && (
          <button
            type="button"
            onClick={onSelectLessonRequest}
            className="text-xs font-bold text-[#6d28d9] hover:underline px-2 py-1 cursor-pointer"
          >
            Map View ↗
          </button>
        )}
      </div>

      {/* SECTION 1: LEARN */}
      {activeTab === "learn" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm animate-fade-in">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#6d28d9] bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
              LEARN
            </span>
            <h3 className="text-xl font-black text-slate-900">
              {lesson.learn?.concept || lesson.title}
            </h3>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mt-2 mb-6 max-w-3xl">
            {lesson.learn?.explanation || lesson.instructions}
          </p>

          <div className="bg-purple-50/60 rounded-2xl p-4 sm:p-5 border border-purple-100 mb-6">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#6d28d9] mb-2.5">
              Teacher Posture &amp; Execution Tips
            </h4>
            <ul className="space-y-2 text-xs font-medium text-slate-700">
              {(lesson.learn?.tips || [
                "Sit upright with both feet flat on the floor.",
                "Keep wrists hovering slightly; do not rest them on the desk edge.",
                "Strike the center of each key with light, springy fingertip taps."
              ]).map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#6d28d9] font-bold">✓</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => handleTabChange("demo")}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white text-xs font-black shadow-md shadow-purple-500/20 hover:scale-[1.02] transition-all cursor-pointer"
            >
              Next: View Key Demonstration →
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: DEMONSTRATION */}
      {activeTab === "demo" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm animate-fade-in flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-purple-100">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#6d28d9] bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                DEMONSTRATION
              </span>
              <h3 className="text-xl font-black text-slate-900 mt-1">Finger Alignment &amp; Key Map</h3>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-50 border border-purple-200 text-xs font-bold text-slate-700">
              <span>Primary Finger:</span>
              <span className="text-[#6d28d9] font-black">{lesson.demonstration?.primaryFinger || "Index"}</span>
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            {lesson.demonstration?.postureTip ||
              "Observe the highlighted keys below. Return your fingers to the home row after each strike."}
          </p>

          <div className="p-4 bg-slate-50/70 rounded-2xl border border-slate-200/80">
            <VirtualKeyboard
              activeKey={lesson.demonstration?.activeKeys?.[0] || lesson.allowedKeys[0] || "f"}
              wrongKey={null}
            />
          </div>

          <div className="flex justify-between items-center pt-2">
            <button
              type="button"
              onClick={() => handleTabChange("learn")}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              ← Back to Explanation
            </button>
            <button
              type="button"
              onClick={() => handleTabChange("guided")}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white text-xs font-black shadow-md shadow-purple-500/20 hover:scale-[1.02] transition-all cursor-pointer"
            >
              Start Guided Practice →
            </button>
          </div>
        </div>
      )}

      {/* SECTIONS 3, 4, 5: INTERACTIVE PRACTICE & CHALLENGE */}
      {(activeTab === "guided" || activeTab === "independent" || activeTab === "challenge") && (
        <div className="flex flex-col gap-4">
          {activeTab === "guided" && lesson.guidedDrills && lesson.guidedDrills.length > 1 && (
            <div className="flex items-center justify-between bg-white px-5 py-3 rounded-2xl border border-purple-100">
              <span className="text-xs font-bold text-slate-600">
                Exercise {guidedIndex + 1} of {lesson.guidedDrills.length}:{" "}
                <span className="text-[#6d28d9] font-black">{lesson.guidedDrills[guidedIndex].title}</span>
              </span>
              <div className="flex gap-1.5">
                {lesson.guidedDrills.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setGuidedIndex(i);
                      resetTypingState(lesson.guidedDrills![i].text);
                    }}
                    className={`w-7 h-7 rounded-lg text-xs font-black transition-all ${
                      guidedIndex === i ? "bg-[#6d28d9] text-white" : "bg-purple-50 text-slate-600 hover:bg-purple-100"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === "independent" && lesson.independentDrills && lesson.independentDrills.length > 1 && (
            <div className="flex items-center justify-between bg-white px-5 py-3 rounded-2xl border border-purple-100">
              <span className="text-xs font-bold text-slate-600">
                Exercise {independentIndex + 1} of {lesson.independentDrills.length}:{" "}
                <span className="text-[#6d28d9] font-black">{lesson.independentDrills[independentIndex].title}</span>
              </span>
              <div className="flex gap-1.5">
                {lesson.independentDrills.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setIndependentIndex(i);
                      resetTypingState(lesson.independentDrills![i].text);
                    }}
                    className={`w-7 h-7 rounded-lg text-xs font-black transition-all ${
                      independentIndex === i ? "bg-[#6d28d9] text-white" : "bg-purple-50 text-slate-600 hover:bg-purple-100"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Interactive Typing Surface */}
          <div className="relative flex flex-col bg-white rounded-3xl border border-purple-100 shadow-sm overflow-hidden">
            <div className="w-full h-1.5 bg-purple-50">
              <div
                className="h-full bg-gradient-to-r from-[#6d28d9] to-[#8b5cf6] transition-all duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div
              ref={containerRef}
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onClick={() => containerRef.current?.focus()}
              className="relative flex flex-col items-center justify-center min-h-[190px] px-6 py-8 md:px-10 md:py-9 cursor-text select-none outline-none"
            >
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
                    resetTypingState(currentTargetText);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-[#6d28d9] border border-purple-200/70 transition-colors cursor-pointer normal-case tracking-normal font-bold text-xs"
                >
                  ↻ Restart (Tab)
                </button>
              </div>

              {drillSuccess && activeTab !== "challenge" && (
                <div className="mt-6 flex flex-col items-center gap-2 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 animate-fade-in">
                  <span className="text-xs font-black text-emerald-700">Exercise Complete! Clean keystrokes.</span>
                  {activeTab === "guided" ? (
                    guidedIndex < (lesson.guidedDrills?.length || 1) - 1 ? (
                      <button
                        type="button"
                        onClick={() => {
                          const nextIdx = guidedIndex + 1;
                          setGuidedIndex(nextIdx);
                          resetTypingState(lesson.guidedDrills![nextIdx].text);
                        }}
                        className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-black hover:bg-emerald-700 cursor-pointer"
                      >
                        Next Exercise →
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleTabChange("independent")}
                        className="px-4 py-2 rounded-xl bg-[#6d28d9] text-white text-xs font-black hover:bg-[#5b21b6] cursor-pointer"
                      >
                        Proceed to Independent Practice →
                      </button>
                    )
                  ) : independentIndex < (lesson.independentDrills?.length || 1) - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        const nextIdx = independentIndex + 1;
                        setIndependentIndex(nextIdx);
                        resetTypingState(lesson.independentDrills![nextIdx].text);
                      }}
                      className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-black hover:bg-emerald-700 cursor-pointer"
                    >
                      Next Exercise →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleTabChange("challenge")}
                      className="px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-black hover:bg-amber-700 cursor-pointer"
                    >
                      Take the Final Challenge 🏆
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-sm">
            <VirtualKeyboard activeKey={activeKey} wrongKey={wrongKey} />
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractiveLessonPlayer;
