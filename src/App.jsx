import React, { useState } from "react";
import "./App.css";
import OriginalApp from "./AppNoAuth.jsx";
import ProType150App from "./features/protype150";

export default function App() {
  const [currentView, setCurrentView] = useState("protype");

  return (
    <div className="min-h-screen w-full bg-[#1868e8] text-white flex flex-col font-sans selection:bg-white selection:text-[#1868e8]">
      {/* Dentelle Studio Floating Frosted Header */}
      <header className="sticky top-4 z-50 px-4 max-w-5xl mx-auto w-full">
        <nav className="backdrop-blur-xl bg-white/15 border border-white/25 rounded-full px-5 py-2.5 flex items-center justify-between shadow-[0_12px_36px_rgba(0,0,0,0.15)]">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white text-[#1868e8] flex items-center justify-center font-black text-sm shadow-sm">
              P
            </div>
            <span className="font-black text-sm tracking-tight text-white uppercase">
              Type<span className="text-white/90 font-medium">Perfect</span>
            </span>
          </div>

          {/* Switcher Pills */}
          <div className="flex items-center gap-1 bg-black/15 p-1 rounded-full border border-white/20">
            <button
              type="button"
              onClick={() => setCurrentView("classic")}
              className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all duration-200 cursor-pointer ${
                currentView === "classic"
                  ? "bg-white text-[#1868e8] shadow-md shadow-black/10 scale-100"
                  : "text-white/80 hover:text-white"
              }`}
            >
              Classic Test
            </button>
            <button
              type="button"
              onClick={() => setCurrentView("protype")}
              className={`px-4 py-1.5 text-xs font-black rounded-full transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                currentView === "protype"
                  ? "bg-white text-[#1868e8] shadow-md shadow-black/10 scale-100"
                  : "text-white/80 hover:text-white"
              }`}
            >
              <span>150 Lessons Course</span>
              <span className="bg-[#1868e8] text-white text-[9px] px-1.5 py-0.5 rounded-full uppercase tracking-wider font-extrabold">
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
