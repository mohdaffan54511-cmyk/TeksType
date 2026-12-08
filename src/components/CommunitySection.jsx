import React from "react";

// Zero-dependency crisp inline SVGs
const UsersIcon = () => (
  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const CalendarIcon = () => (
  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
    <path d="m9 16 2 2 4-4" />
  </svg>
);

const TrophyBadgeIcon = () => (
  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.45 1-1 1H7" />
    <path d="M14 14.66V17c0 .55.45 1 1 1h2" />
    <path d="M12 2v20" />
    <path d="M12 2a8 8 0 0 0-8 8v1a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-1a8 8 0 0 0-8-8Z" />
  </svg>
);

const CodeTerminalIcon = () => (
  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" x2="20" y1="19" y2="19" />
  </svg>
);

const BriefcaseIcon = () => (
  <svg className="w-4 h-4 text-purple-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const GraduationCapIcon = () => (
  <svg className="w-4 h-4 text-purple-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

const RocketIcon = () => (
  <svg className="w-4 h-4 text-purple-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
  </svg>
);

export default function CommunitySection({ onStartPractice }) {
  return (
    <section className="w-full max-w-5xl mx-auto px-4 my-14 select-none">
      {/* =========================================================================
          TOP BENTO DEMOGRAPHIC CARD (WebVeda Radial Arcs Style)
         ========================================================================= */}
      <div className="bg-white rounded-[32px] p-6 sm:p-8 md:p-10 border border-purple-100 shadow-[0_12px_40px_rgba(109,40,217,0.05)] mb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Summary */}
          <div className="lg:col-span-5 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-mono">
                18-35
              </span>
              <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                Age Group
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm">
              A diverse ecosystem where working professionals, competitive exam aspirants, and software engineers master keyboard velocity together.
            </p>
          </div>

          {/* Right Radial Percentage Donut Charts */}
          <div className="lg:col-span-7 grid grid-cols-3 gap-3 sm:gap-6">
            {/* Donut 1: 52% Working Professionals */}
            <div className="flex flex-col items-center text-center">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-100"
                    strokeWidth="3.2"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-[#6d28d9]"
                    strokeDasharray="52, 100"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <BriefcaseIcon />
                  <span className="text-xs sm:text-sm font-black text-slate-900 font-mono mt-0.5">
                    52<span className="text-[10px] text-[#6d28d9]">%</span>
                  </span>
                </div>
              </div>
              <span className="text-[11px] font-bold text-slate-600 mt-2 leading-tight">
                Working<br />Professionals
              </span>
            </div>

            {/* Donut 2: 28% Students & Aspirants */}
            <div className="flex flex-col items-center text-center">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-100"
                    strokeWidth="3.2"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-[#7c3aed]"
                    strokeDasharray="28, 100"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <GraduationCapIcon />
                  <span className="text-xs sm:text-sm font-black text-slate-900 font-mono mt-0.5">
                    28<span className="text-[10px] text-[#7c3aed]">%</span>
                  </span>
                </div>
              </div>
              <span className="text-[11px] font-bold text-slate-600 mt-2 leading-tight">
                Exam Aspirants<br />& Students
              </span>
            </div>

            {/* Donut 3: 20% Developers & Founders */}
            <div className="flex flex-col items-center text-center">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-100"
                    strokeWidth="3.2"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-[#8b5cf6]"
                    strokeDasharray="20, 100"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <RocketIcon />
                  <span className="text-xs sm:text-sm font-black text-slate-900 font-mono mt-0.5">
                    20<span className="text-[10px] text-[#8b5cf6]">%</span>
                  </span>
                </div>
              </div>
              <span className="text-[11px] font-bold text-slate-600 mt-2 leading-tight">
                Coders &<br />Founders
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          SECTION TITLE & SUBTITLE
         ========================================================================= */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
          The TypePerfectly <span className="text-[#6d28d9]">Community</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-2.5 font-medium leading-relaxed">
          Built for learners who take keyboard speed seriously. Explore our core features designed for daily improvement and workplace fluency.
        </p>
      </div>

      {/* =========================================================================
          4 COMMUNITY PILLARS (Modern Tiles Matching Reference Layout)
         ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-12">
        {/* Tile 1: Build Speed Habits */}
        <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-[0_4px_20px_rgba(109,40,217,0.03)] flex items-start gap-4 hover:shadow-[0_8px_30px_rgba(109,40,217,0.08)] transition-all">
          <div className="w-13 h-13 rounded-2xl bg-[#6d28d9] flex items-center justify-center flex-shrink-0 shadow-md shadow-purple-600/30">
            <UsersIcon />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              Build Daily Consistency
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
              Track active daily streaks and personal bests locally without needing forced registrations or invasive tracking.
            </p>
          </div>
        </div>

        {/* Tile 2: Zero-Lag Switch Acoustics */}
        <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-[0_4px_20px_rgba(109,40,217,0.03)] flex items-start gap-4 hover:shadow-[0_8px_30px_rgba(109,40,217,0.08)] transition-all">
          <div className="w-13 h-13 rounded-2xl bg-[#6d28d9] flex items-center justify-center flex-shrink-0 shadow-md shadow-purple-600/30">
            <CalendarIcon />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              Acoustic Rhythm Feedback
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
              Synthesized mechanical switch sounds (Blue, Brown, and Red) that train key-release cadence and auditory rhythm.
            </p>
          </div>
        </div>

        {/* Tile 3: 150-Lesson Progression */}
        <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-[0_4px_20px_rgba(109,40,217,0.03)] flex items-start gap-4 hover:shadow-[0_8px_30px_rgba(109,40,217,0.08)] transition-all">
          <div className="w-13 h-13 rounded-2xl bg-[#6d28d9] flex items-center justify-center flex-shrink-0 shadow-md shadow-purple-600/30">
            <TrophyBadgeIcon />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              150-Lesson Master Curriculum
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
              Systematic 10-stage progression from F and J homing bumps all the way to 60 WPM Grandmaster certification.
            </p>
          </div>
        </div>

        {/* Tile 4: Developer Syntax Arena */}
        <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-[0_4px_20px_rgba(109,40,217,0.03)] flex items-start gap-4 hover:shadow-[0_8px_30px_rgba(109,40,217,0.08)] transition-all">
          <div className="w-13 h-13 rounded-2xl bg-[#6d28d9] flex items-center justify-center flex-shrink-0 shadow-md shadow-purple-600/30">
            <CodeTerminalIcon />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              Developer Code Arena
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
              Real syntax workouts across JavaScript, Python, C++, TypeScript, and SQL to eliminate symbol hesitation.
            </p>
          </div>
        </div>
      </div>

      {/* =========================================================================
          REAL LEARNER TRACKS (Honest, Concrete, Zero Fake Testimonials)
         ========================================================================= */}
      <div className="mb-10">
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block text-center mb-3">
          HOW LEARNERS USE TYPEPERFECTLY
        </span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-purple-50/50 rounded-2xl p-5 border border-purple-100">
            <span className="text-xs font-black text-[#6d28d9] uppercase tracking-wide block mb-1">
              Govt. & SSC Exam Aspirants
            </span>
            <p className="text-xs text-slate-600 leading-relaxed">
              Using the 15-minute daily test and Backspace-Off mode to hit strict 35 WPM / 96% accuracy benchmarks for SSC CGL, RRB, and high court typist tests.
            </p>
          </div>

          <div className="bg-purple-50/50 rounded-2xl p-5 border border-purple-100">
            <span className="text-xs font-black text-[#6d28d9] uppercase tracking-wide block mb-1">
              Data & Excel Specialists
            </span>
            <p className="text-xs text-slate-600 leading-relaxed">
              Practicing numeric row extensions (Stages 6–7) to enter formulas, numbers, and dates into spreadsheets without looking down at the keyboard.
            </p>
          </div>

          <div className="bg-purple-50/50 rounded-2xl p-5 border border-purple-100">
            <span className="text-xs font-black text-[#6d28d9] uppercase tracking-wide block mb-1">
              Software Developers
            </span>
            <p className="text-xs text-slate-600 leading-relaxed">
              Developing reflex muscle memory for brackets, curly braces, and template literals in JavaScript, Python, and SQL code syntax modes.
            </p>
          </div>
        </div>
      </div>

      {/* =========================================================================
          BOTTOM STICKY/FLOATING BANNER (WebVeda Bottom CTA Bar Match)
         ========================================================================= */}
      <div className="bg-gradient-to-r from-purple-100/90 via-white to-purple-100/90 rounded-2xl p-4 sm:p-5 border border-purple-200/80 shadow-[0_8px_30px_rgba(109,40,217,0.12)] flex flex-wrap items-center justify-between gap-4">
        <div>
          <h4 className="text-sm sm:text-base font-black text-slate-900">
            Get instant access to 150 Lessons, Code Arena &amp; Telemetry
          </h4>
          <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
            100% Free to use · No credit card · Privacy-friendly guest storage
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (onStartPractice) {
              onStartPractice();
            } else {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] hover:from-[#5b21b6] hover:to-[#6d28d9] text-white text-xs sm:text-sm font-black py-3 px-6 rounded-xl shadow-[0_6px_20px_rgba(109,40,217,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
        >
          Start Practicing Free →
        </button>
      </div>
    </section>
  );
}
