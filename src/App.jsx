import React, { useState } from "react";
import "./App.css";
import OriginalApp from "./AppNoAuth.jsx";
import ProType150App from "./features/protype150";
import SkyLandingPage from "./components/SkyLandingPage.jsx";

export default function App() {
  const [currentView, setCurrentView] = useState("protype");

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#f8f6fd] via-[#f1eefa] to-[#eae5f7] text-slate-800 flex flex-col font-sans selection:bg-purple-200 selection:text-purple-900">
      {/* Floating Frosted Pill Nav - Hidden on Overview so sky hero sits edge-to-edge */}
      {currentView !== "sky" && (
        <header className="sticky top-2.5 z-50 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto w-full">
          <nav className="backdrop-blur-xl bg-white/95 border border-purple-100/90 rounded-full px-6 py-2.5 flex items-center justify-between shadow-[0_8px_25px_rgba(109,40,217,0.06)]">
            {/* Clean Gradient Wordmark (P Circle Icon Removed, Color-Matched to Nav Theme) */}
            <button
              type="button"
              onClick={() => setCurrentView("sky")}
              className="flex items-center cursor-pointer group focus:outline-none"
              title="Back to Overview"
            >
              <span
                className="font-extrabold text-[22px] sm:text-[24px] tracking-[-0.04em] leading-none bg-gradient-to-r from-[#1e1b4b] via-[#4c1d95] to-[#7c3aed] bg-clip-text text-transparent group-hover:opacity-90 transition-opacity"
                style={{ fontFamily: "'Geist', 'Plus Jakarta Sans', sans-serif" }}
              >
                TypePerfectly
              </span>
            </button>

            {/* View Switcher */}
            <div className="flex items-center gap-1.5 bg-purple-100/70 p-1.5 rounded-full border border-purple-200/60">
              <button
                type="button"
                onClick={() => setCurrentView("sky")}
                className="px-3.5 py-1.5 text-xs font-bold rounded-full transition-all duration-200 cursor-pointer text-slate-600 hover:text-slate-900"
              >
                Overview
              </button>

              <button
                type="button"
                onClick={() => setCurrentView("classic")}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all duration-200 cursor-pointer ${
                  currentView === "classic"
                    ? "bg-white text-[#6d28d9] shadow-sm font-extrabold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Classic Test
              </button>

              <button
                type="button"
                onClick={() => setCurrentView("protype")}
                className={`px-4 py-1.5 text-xs font-black rounded-full transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                  currentView === "protype"
                    ? "bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white shadow-md shadow-purple-600/25"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span>150 Lessons Course</span>
                <span className="bg-white/20 text-white text-[9px] px-1.5 py-0.5 rounded-full uppercase tracking-wider font-extrabold">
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
            onStartPractice={() => setCurrentView("protype")}
            onStartClassic={() => setCurrentView("classic")}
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
