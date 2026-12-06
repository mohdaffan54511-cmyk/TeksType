import React, { useState } from "react";
import "./App.css";
import OriginalApp from "./AppNoAuth.jsx";
import ProType150App from "./features/protype150";

export default function App() {
  const [currentView, setCurrentView] = useState("classic"); // "classic" = original site, "protype" = 150 lessons

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Feature Switcher Header */}
      <nav className="bg-slate-900 border-b border-slate-800 px-4 py-2.5 flex items-center justify-between z-50">
        <div className="flex items-center gap-2">
          <span className="font-bold text-sm tracking-wide text-white">TypePerfectly</span>
        </div>

        <div className="flex items-center bg-slate-800/90 p-1 rounded-lg border border-slate-700/60">
          <button
            onClick={() => setCurrentView("classic")}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
              currentView === "classic"
                ? "bg-amber-400 text-slate-950 shadow"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Speed Test (Classic)
          </button>
          <button
            onClick={() => setCurrentView("protype")}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition flex items-center gap-1.5 ${
              currentView === "protype"
                ? "bg-amber-400 text-slate-950 shadow"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <span>150 Lessons Course</span>
            <span className="bg-emerald-500/20 text-emerald-400 text-[10px] px-1.5 py-0.2 rounded border border-emerald-500/30">
              NEW
            </span>
          </button>
        </div>
      </nav>

      {/* Main View Area */}
      <div className="flex-1">
        {currentView === "classic" ? <OriginalApp /> : <ProType150App />}
      </div>
    </div>
  );
}
