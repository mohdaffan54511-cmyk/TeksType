import React from "react";

const STATS = [
  {
    number: "150+",
    title: "Structured Skill Lessons",
    description:
      "Systematic 10-stage progression from F and J homing bumps all the way to 60 WPM Grandmaster certification.",
  },
  {
    number: "99.4%",
    title: "Precision Telemetry",
    description:
      "Real-time WPM speed, keystroke accuracy, and weak-finger feedback without forced sign-ups.",
  },
  {
    number: "5+ Modes",
    title: "Code & Exam Arenas",
    description:
      "Practice JavaScript, Python, SQL, Hinglish, and strict Backspace-Off exam drills.",
  },
];

const PILLARS = [
  {
    title: "Build Daily Consistency",
    description:
      "Track active daily streaks and personal bests locally without needing forced registrations or invasive tracking.",
    icon: "/trophy.png",
  },
  {
    title: "Acoustic Rhythm Feedback",
    description:
      "Synthesized mechanical switch sounds (Blue, Brown, and Red) that train key-release cadence and auditory rhythm.",
    icon: "/speed.png",
  },
  {
    title: "150-Lesson Master Curriculum",
    description:
      "Guided 5-step drills covering Learn, Demonstration, Guided, Independent, and Challenge stages.",
    icon: "/course.png",
  },
  {
    title: "Developer Code Arena",
    description:
      "Real syntax workouts across JavaScript, Python, C++, TypeScript, and SQL to eliminate symbol hesitation.",
    icon: "/accuracy.png",
  },
];

export default function CommunitySection({ onStartPractice }) {
  return (
    <section
      className="w-full max-w-[1400px] mx-auto select-none antialiased pt-4"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* 1. STATS SECTION WITH ICE-BLUE TO LAVENDER CONTAINER */}
      <div
        className="rounded-3xl p-6 sm:p-10 lg:p-12 mb-12 border border-[#1D0C55]/[0.05] shadow-[0_12px_40px_rgba(29,12,85,0.04)]"
        style={{
          background:
            "linear-gradient(180deg, #ECF6FF 0%, #ECEEFF 60%, #FFFFFF 100%)",
        }}
      >
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center bg-[#FFFFFF] text-[#1D0C55] text-sm font-medium px-4 py-1.5 rounded-full shadow-[0_4px_14px_rgba(29,12,85,0.05)] border border-[#1D0C55]/[0.05] mb-4">
            The TypePerfectly Ecosystem
          </span>

          <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-[#1D0C55] leading-[1.15]">
            Built for measurable keyboard fluency.
          </h2>

          <p className="mt-3.5 text-sm md:text-base font-normal text-[#767676] leading-relaxed">
            Built for learners who take keyboard speed seriously. Explore our core features designed for daily improvement and workplace fluency.
          </p>
        </div>

        {/* 3-Column Grid of Clean White Rounded Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STATS.map((stat) => (
            <div
              key={stat.title}
              className="bg-[#FFFFFF] rounded-2xl p-8 shadow-[0_8px_30px_rgba(29,12,85,0.04)] border border-[#1D0C55]/[0.04] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-4xl font-medium text-[#1D0C55] tracking-tight">
                {stat.number}
              </div>
              <h3 className="mt-3 text-xl font-medium text-[#1D0C55]">
                {stat.title}
              </h3>
              <p className="mt-2 text-sm md:text-base font-normal text-[#767676] leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. 4 CORE PILLAR CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {PILLARS.map((item) => (
          <div
            key={item.title}
            className="bg-[#FFFFFF] rounded-2xl p-8 border border-[#1D0C55]/[0.05] shadow-[0_6px_26px_rgba(29,12,85,0.03)] hover:border-[#6366F1]/30 transition-all flex items-start gap-5"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#ECEEFF] flex items-center justify-center shrink-0">
              <img
                src={item.icon}
                alt=""
                className="w-6 h-6 object-contain"
                style={{
                  filter:
                    "invert(12%) sepia(68%) saturate(3800%) hue-rotate(248deg) brightness(72%) contrast(105%)",
                }}
              />
            </div>
            <div>
              <h3 className="text-xl font-medium text-[#1D0C55]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm md:text-base font-normal text-[#767676] leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* 3. HOW LEARNERS USE TYPEPERFECTLY */}
      <div className="mb-12">
        <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#767676] block text-center mb-5">
          HOW LEARNERS USE TYPEPERFECTLY
        </span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#FFFFFF]/85 backdrop-blur-sm rounded-2xl p-7 border border-[#1D0C55]/[0.05] shadow-[0_4px_20px_rgba(29,12,85,0.03)]">
            <h4 className="text-xl font-medium text-[#1D0C55] mb-2">
              Govt. &amp; SSC Exam Aspirants
            </h4>
            <p className="text-sm md:text-base font-normal text-[#767676] leading-relaxed">
              Using the 15-minute daily test and Backspace-Off mode to hit strict 35 WPM / 96% accuracy benchmarks for SSC CGL, RRB, and high court typist tests.
            </p>
          </div>

          <div className="bg-[#FFFFFF]/85 backdrop-blur-sm rounded-2xl p-7 border border-[#1D0C55]/[0.05] shadow-[0_4px_20px_rgba(29,12,85,0.03)]">
            <h4 className="text-xl font-medium text-[#1D0C55] mb-2">
              Data &amp; Excel Specialists
            </h4>
            <p className="text-sm md:text-base font-normal text-[#767676] leading-relaxed">
              Practicing numeric row extensions (Stages 6–7) to enter formulas, numbers, and dates into spreadsheets without looking down at the keyboard.
            </p>
          </div>

          <div className="bg-[#FFFFFF]/85 backdrop-blur-sm rounded-2xl p-7 border border-[#1D0C55]/[0.05] shadow-[0_4px_20px_rgba(29,12,85,0.03)]">
            <h4 className="text-xl font-medium text-[#1D0C55] mb-2">
              Software Developers
            </h4>
            <p className="text-sm md:text-base font-normal text-[#767676] leading-relaxed">
              Developing reflex muscle memory for brackets, curly braces, and template literals in JavaScript, Python, and SQL code syntax modes.
            </p>
          </div>
        </div>
      </div>

      {/* 4. BOTTOM SKY CTA BANNER */}
      <div
        className="rounded-3xl bg-cover bg-center bg-no-repeat overflow-hidden border border-[#1D0C55]/[0.06] shadow-[0_12px_36px_rgba(29,12,85,0.06)]"
        style={{ backgroundImage: "url('/course-bg.png')" }}
      >
        <div
          className="p-7 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.92) 0%, rgba(236,246,255,0.82) 60%, rgba(236,238,255,0.75) 100%)",
          }}
        >
          <div className="text-center sm:text-left">
            <h4 className="text-xl sm:text-2xl font-medium text-[#1D0C55] tracking-tight">
              Get instant access to 150 Lessons, Code Arena &amp; Telemetry
            </h4>
            <p className="text-sm md:text-base font-normal text-[#767676] mt-1">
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
            className="text-sm font-medium text-[#FFFFFF] py-3.5 px-7 rounded-full bg-gradient-to-r from-[#6366F1] to-[#5B4DF0] shadow-[0_8px_24px_rgba(91,77,240,0.3)] hover:opacity-95 hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
          >
            Start Practicing Free →
          </button>
        </div>
      </div>
    </section>
  );
}
