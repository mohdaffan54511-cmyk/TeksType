import React, { useState } from "react";
import "./App.css";
import OriginalApp from "./AppNoAuth.jsx";
import ProType150App from "./features/protype150";

export default function App() {
  const [currentView, setCurrentView] = useState("protype");

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col font-sans selection:bg-[#ccff00] selection:text-black">
      {/* Floating Glassmorphism Nav */}
      <header className="sticky top-4 z-50 px-4 max-w-6xl mx-auto w-full">
        <nav className="backdrop-blur-xl bg-white/[0.06] border border-white/10 rounded-full px-5 py-2.5 flex items-center justify-between shadow-2xl shadow-black/40">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#ccff00] flex items-center justify-center font-black text-black text-base shadow-[0_0_15px_rgba(204,255,0,0.4)]">
              P
            </div>
            <span className="font-extrabold text-sm tracking-tight text-white uppercase">
              Type<span className="text-[#ccff00]">Perfect</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-full border border-white/10">
            <button
              onClick={() => setCurrentView("classic")}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 ${
                currentView === "classic"
                  ? "bg-white text-black shadow-md font-bold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Classic Test
            </button>
            <button
              onClick={() => setCurrentView("protype")}
              className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all duration-200 flex items-center gap-1.5 ${
                currentView === "protype"
                  ? "bg-[#ccff00] text-black shadow-[0_0_20px_rgba(204,255,0,0.35)]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <span>150 Lessons Course</span>
              <span className="bg-black/80 text-[#ccff00] text-[9px] px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                PRO
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Main Container */}
      <main className="flex-1 pb-12">
        {currentView === "classic" ? <OriginalApp /> : <ProType150App />}
      </main>
    </div>
  );
}
