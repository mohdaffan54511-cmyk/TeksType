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

export default function CommunitySection({ onStartPractice }) {
  return (
    <section
      className="w-full max-w-[1400px] mx-auto select-none antialiased pt-2"
      style={{
        fontFamily: "'Inter', 'Geist', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Section Title — Heading 1 (28px - 34px, clean editorial weight) */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h2 className="text-[28px] sm:text-[34px] font-medium text-slate-900 tracking-[-0.025em] leading-[1.2]">
          The TypePerfectly <span className="text-[#6d28d9] font-semibold">Community</span>
        </h2>
        <p className="text-[14.5px] sm:text-[15px] text-slate-500 mt-2.5 font-normal leading-[1.65]">
          Built for learners who take keyboard speed seriously. Explore our core features designed for daily improvement and workplace fluency.
        </p>
      </div>

      {/* 4 Pillars — Heading 2 (22px, Weight 400) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-12">
        <div className="bg-white rounded-3xl p-7 border border-purple-100 shadow-[0_4px_20px_rgba(109,40,217,0.03)] flex items-start gap-4 hover:shadow-[0_8px_30px_rgba(109,40,217,0.08)] transition-all">
          <div className="w-13 h-13 rounded-2xl bg-[#6d28d9] flex items-center justify-center flex-shrink-0 shadow-md shadow-purple-600/30">
            <UsersIcon />
          </div>
          <div>
            <h3 className="text-[20px] sm:text-[22px] font-normal text-slate-900 tracking-[-0.015em] leading-[1.3]">
              Build Daily Consistency
            </h3>
            <p className="text-[14px] sm:text-[14.5px] font-normal text-slate-500 mt-1.5 leading-[1.65]">
              Track active daily streaks and personal bests locally without needing forced registrations or invasive tracking.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-7 border border-purple-100 shadow-[0_4px_20px_rgba(109,40,217,0.03)] flex items-start gap-4 hover:shadow-[0_8px_30px_rgba(109,40,217,0.08)] transition-all">
          <div className="w-13 h-13 rounded-2xl bg-[#6d28d9] flex items-center justify-center flex-shrink-0 shadow-md shadow-purple-600/30">
            <CalendarIcon />
          </div>
          <div>
            <h3 className="text-[20px] sm:text-[22px] font-normal text-slate-900 tracking-[-0.015em] leading-[1.3]">
              Acoustic Rhythm Feedback
            </h3>
            <p className="text-[14px] sm:text-[14.5px] font-normal text-slate-500 mt-1.5 leading-[1.65]">
              Synthesized mechanical switch sounds (Blue, Brown, and Red) that train key-release cadence and auditory rhythm.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-7 border border-purple-100 shadow-[0_4px_20px_rgba(109,40,217,0.03)] flex items-start gap-4 hover:shadow-[0_8px_30px_rgba(109,40,217,0.08)] transition-all">
          <div className="w-13 h-13 rounded-2xl bg-[#6d28d9] flex items-center justify-center flex-shrink-0 shadow-md shadow-purple-600/30">
            <TrophyBadgeIcon />
          </div>
          <div>
            <h3 className="text-[20px] sm:text-[22px] font-normal text-slate-900 tracking-[-0.015em] leading-[1.3]">
              150-Lesson Master Curriculum
            </h3>
            <p className="text-[14px] sm:text-[14.5px] font-normal text-slate-500 mt-1.5 leading-[1.65]">
              Systematic 10-stage progression from F and J homing bumps all the way to 60 WPM Grandmaster certification.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-7 border border-purple-100 shadow-[0_4px_20px_rgba(109,40,217,0.03)] flex items-start gap-4 hover:shadow-[0_8px_30px_rgba(109,40,217,0.08)] transition-all">
          <div className="w-13 h-13 rounded-2xl bg-[#6d28d9] flex items-center justify-center flex-shrink-0 shadow-md shadow-purple-600/30">
            <CodeTerminalIcon />
          </div>
          <div>
            <h3 className="text-[20px] sm:text-[22px] font-normal text-slate-900 tracking-[-0.015em] leading-[1.3]">
              Developer Code Arena
            </h3>
            <p className="text-[14px] sm:text-[14.5px] font-normal text-slate-500 mt-1.5 leading-[1.65]">
              Real syntax workouts across JavaScript, Python, C++, TypeScript, and SQL to eliminate symbol hesitation.
            </p>
          </div>
        </div>
      </div>

      {/* Real Learner Tracks — Heading 3 (18px, Weight 400) */}
      <div className="mb-10">
        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400 block text-center mb-4">
          HOW LEARNERS USE TYPEPERFECTLY
        </span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-purple-50/50 rounded-2xl p-6 border border-purple-100">
            <span className="text-[18px] font-normal text-[#6d28d9] tracking-[-0.01em] leading-[1.35] block mb-1.5">
              Govt. &amp; SSC Exam Aspirants
            </span>
            <p className="text-[13.5px] font-normal text-slate-600 leading-[1.65]">
              Using the 15-minute daily test and Backspace-Off mode to hit strict 35 WPM / 96% accuracy benchmarks for SSC CGL, RRB, and high court typist tests.
            </p>
          </div>

          <div className="bg-purple-50/50 rounded-2xl p-6 border border-purple-100">
            <span className="text-[18px] font-normal text-[#6d28d9] tracking-[-0.01em] leading-[1.35] block mb-1.5">
              Data &amp; Excel Specialists
            </span>
            <p className="text-[13.5px] font-normal text-slate-600 leading-[1.65]">
              Practicing numeric row extensions (Stages 6–7) to enter formulas, numbers, and dates into spreadsheets without looking down at the keyboard.
            </p>
          </div>

          <div className="bg-purple-50/50 rounded-2xl p-6 border border-purple-100">
            <span className="text-[18px] font-normal text-[#6d28d9] tracking-[-0.01em] leading-[1.35] block mb-1.5">
              Software Developers
            </span>
            <p className="text-[13.5px] font-normal text-slate-600 leading-[1.65]">
              Developing reflex muscle memory for brackets, curly braces, and template literals in JavaScript, Python, and SQL code syntax modes.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Floating Banner */}
      <div className="bg-gradient-to-r from-purple-100/90 via-white to-purple-100/90 rounded-2xl p-5 sm:p-6 border border-purple-200/80 shadow-[0_8px_30px_rgba(109,40,217,0.12)] flex flex-wrap items-center justify-between gap-4">
        <div>
          <h4 className="text-[18px] font-normal text-slate-900 leading-snug">
            Get instant access to 150 Lessons, Code Arena &amp; Telemetry
          </h4>
          <p className="text-[12.5px] sm:text-[13px] text-slate-500 font-normal mt-0.5">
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
          className="bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] hover:from-[#5b21b6] hover:to-[#6d28d9] text-white text-xs sm:text-sm font-medium py-3 px-6 rounded-xl shadow-[0_6px_20px_rgba(109,40,217,0.35)] hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap"
        >
          Start Practicing Free →
        </button>
      </div>
    </section>
  );
}
