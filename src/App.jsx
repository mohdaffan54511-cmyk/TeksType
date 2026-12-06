import React, { useState } from "react";
import "./App.css";
import OriginalApp from "./AppNoAuth.jsx";
import ProType150App from "./features/protype150";

export default function App() {
  const [currentView, setCurrentView] = useState("classic");

  return (
    <div className="min-h-screen bg-[#faf8ff] text-slate-800">
      {/* Lavender Theme Matched Top Bar */}
      <header className="bg-white/80 backdrop-blur-md border-b border-purple-100 px-4 py-2 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
            TypePerfectly Mode
          </span>
        </div>

        <div className="inline-flex p-1 bg-purple-50/80 rounded-full border border-purple-200/80">
          <button
            onClick={() => setCurrentView("classic")}
            className={`px-4 py-1 text-xs font-semibold rounded-full transition-all ${
              currentView === "classic"
                ? "bg-[#6c5ce7] text-white shadow-sm"
                : "text-slate-600 hover:text-purple-700"
            }`}
          >
            Speed Test (Original)
          </button>
          <button
            onClick={() => setCurrentView("protype")}
            className={`px-4 py-1 text-xs font-semibold rounded-full transition-all flex items-center gap-1.5 ${
              currentView === "protype"
                ? "bg-[#6c5ce7] text-white shadow-sm"
                : "text-slate-600 hover:text-purple-700"
            }`}
          >
            <span>150 Lessons Course</span>
            <span className="bg-amber-400 text-slate-900 text-[10px] px-1.5 py-0.2 rounded-full font-bold">
              PRO
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {currentView === "classic" ? <OriginalApp /> : <ProType150App />}
      </main>
    </div>
  );
}
