import React, { useState, useEffect } from "react";
import "./App.css";
import OriginalApp from "./AppNoAuth.jsx";
import ProType150App from "./features/protype150";
import SkyLandingPage from "./components/SkyLandingPage.jsx";

export default function App() {
  const [currentView, setCurrentView] = useState("sky");

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const timer = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, 60);
    return () => clearTimeout(timer);
  }, [currentView]);

  const switchView = (view) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };

  return (
    <div
      className={`relative min-h-screen w-full text-slate-800 flex flex-col font-sans selection:bg-purple-200 selection:text-purple-900 overflow-x-hidden ${
        currentView === "sky" ? "bg-[#f6f8fa]" : "bg-[#f5f2fc]"
      }`}
    >
      {/* GPU-Accelerated Fixed Background Layer (Zero Scroll Repaint Lag) */}
      {currentView !== "sky" && (
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-10 pointer-events-none transform-gpu bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(248, 246, 253, 0.58) 0%, rgba(241, 238, 250, 0.68) 100%), url('/course-bg.png')",
          }}
        />
      )}

      {/* Responsive Floating Nav - Hidden on Overview so sky hero sits edge-to-edge */}
      {currentView !== "sky" && (
        <header className="sticky top-2.5 z-50 px-3 sm:px-6 lg:px-8 max-w-[1400px] mx-auto w-full">
          <nav className="backdrop-blur-md bg-white/95 border border-purple-100/90 rounded-3xl sm:rounded-full px-3.5 py-2.5 sm:px-6 sm:py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 shadow-[0_8px_25px_rgba(109,40,217,0.06)]">
            {/* Top Row on Mobile / Left on Desktop: Gradient Wordmark */}
            <div className="w-full sm:w-auto flex items-center justify-between">
              <button
                type="button"
                onClick={() => switchView("sky")}
                className="flex items-center cursor-pointer group focus:outline-none"
                title="Back to Overview"
              >
                <span
                  className="font-extrabold text-[20px] sm:text-[24px] tracking-[-0.04em] leading-none bg-gradient-to-r from-[#1e1b4b] via-[#4c1d95] to-[#7c3aed] bg-clip-text text-transparent group-hover:opacity-90 transition-opacity"
                  style={{ fontFamily: "'Geist', 'Plus Jakarta Sans', sans-serif" }}
                >
                  TypePerfectly
                </span>
              </button>

              <button
                type="button"
                onClick={() => switchView("sky")}
                className="sm:hidden text-[11px] font-bold text-[#6d28d9] bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200/70 cursor-pointer"
              >
                ← Home
              </button>
            </div>

            {/* Bottom Full-Width Segmented Pill on Mobile / Right on Desktop */}
            <div className="mobile-tab-list w-full sm:w-auto grid grid-cols-3 sm:flex items-center gap-1 sm:gap-1.5 bg-purple-100/70 p-1 sm:p-1.5 rounded-2xl sm:rounded-full border border-purple-200/60">
              <button
                type="button"
                onClick={() => switchView("sky")}
                className="px-2 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-bold rounded-xl sm:rounded-full transition-colors duration-150 cursor-pointer text-slate-600 hover:text-slate-900 text-center whitespace-nowrap"
              >
                Overview
              </button>

              <button
                type="button"
                onClick={() => switchView("classic")}
                className={`px-2 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-bold rounded-xl sm:rounded-full transition-colors duration-150 cursor-pointer text-center whitespace-nowrap ${
                  currentView === "classic"
                    ? "bg-white text-[#6d28d9] shadow-sm font-extrabold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Classic Test
              </button>

              <button
                type="button"
                onClick={() => switchView("protype")}
                className={`px-2 sm:px-4 py-1.5 text-[11px] sm:text-xs font-black rounded-xl sm:rounded-full transition-colors duration-150 flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer whitespace-nowrap ${
                  currentView === "protype"
                    ? "bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white shadow-md shadow-purple-600/25"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span className="sm:hidden">150 Lessons</span>
                <span className="hidden sm:inline">150 Lessons Course</span>
                <span className="bg-white/20 text-white text-[8px] sm:text-[9px] px-1.5 py-0.5 rounded-full uppercase tracking-wider font-extrabold">
                  PRO
                </span>
              </button>
            </div>
          </nav>
        </header>
      )}

      {/* Main Container */}
      <main className="flex-1 w-full">
        {currentView === "sky" ? (
          <SkyLandingPage
            onStartPractice={() => switchView("protype")}
            onStartClassic={() => switchView("classic")}
          />
        ) : currentView === "classic" ? (
          <div className="pb-10">
            <OriginalApp />
          </div>
        ) : (
          <div className="pb-10">
            <ProType150App />
          </div>
        )}
      </main>
    </div>
  );
}
