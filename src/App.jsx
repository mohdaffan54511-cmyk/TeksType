import React, { useState } from "react";
import "./App.css";
import OriginalApp from "./AppNoAuth.jsx";
import ProType150App from "./features/protype150";

export default function App() {
  const [currentView, setCurrentView] = useState("protype");

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#f8f6fd] via-[#f1eefa] to-[#eae5f7] text-slate-800 flex flex-col font-sans selection:bg-purple-200 selection:text-purple-900">
      {/* Floating Frosted Pill Nav */}
      <header className="sticky top-4 z-50 px-4 max-w-5xl mx-auto w-full">
        <nav className="backdrop-blur-xl bg-white/80 border border-purple-100/80 rounded-full px-5 py-2.5 flex items-center justify-between shadow-[0_10px_30px_rgba(109,40,217,0.06)]">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#6d28d9] to-[#8b5cf6] text-white flex items-center justify-center font-black text-sm shadow-sm">
              P
            </div>
            <span className="font-black text-sm tracking-tight text-slate-900 uppercase">
              Type<span className="text-[#6d28d9]">Perfect</span>
            </span>
          </div>

          {/* View Switcher */}
          <div className="flex items-center gap-1 bg-purple-100/60 p-1 rounded-full border border-purple-200/50">
            <button
              type="button"
              onClick={() => setCurrentView("classic")}
              className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all duration-200 cursor-pointer ${
                currentView === "classic"
                  ? "bg-white text-[#6d28d9] shadow-sm font-extrabold scale-100"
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
                  ? "bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] text-white shadow-md shadow-purple-600/25 scale-100"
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

      {/* Main Container */}
      <main className="flex-1 pb-12 w-full">
        {currentView === "classic" ? <OriginalApp /> : <ProType150App />}
      </main>
    </div>
  );
}
