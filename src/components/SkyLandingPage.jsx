import React, { useState } from "react";

const FAQS = [
  {
    q: "What is TypePerfectly?",
    a: "TypePerfectly is a zero-distraction typing mastery platform featuring a 150-lesson progressive curriculum, real developer code workouts, and live WPM telemetry.",
  },
  {
    q: "Is TypePerfectly free to use?",
    a: "Yes. All 150 lessons, typing speed tests, and code syntax drills are 100% free with no credit card or mandatory sign-up required.",
  },
  {
    q: "How is my progress saved?",
    a: "Your stars, unlocked lessons, and daily streaks are saved locally in your browser storage so your data stays private on your device.",
  },
  {
    q: "Does it help for competitive typing exams?",
    a: "Yes. You can practice with Backspace-Off mode and strict 95%+ accuracy targets designed for government and corporate typing evaluations.",
  },
];

export default function SkyLandingPage({ onStartPractice, onStartClassic }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="w-full bg-[#f6f8fa] text-[#000000] font-sans antialiased selection:bg-[#0000ee] selection:text-white overflow-x-hidden -mt-16 pt-16">
      {/* 1. HERO SECTION (SKY #1) */}
      <div
        className="relative w-full bg-cover bg-top bg-no-repeat"
        style={{ backgroundImage: "url('/hero-sky.png.png')" }}
      >
        <div
          className="w-full pt-12 pb-28 md:pb-36 px-4 sm:px-6 lg:px-8"
          style={{
            background:
              "linear-gradient(180deg, rgba(246,248,250,0) 0%, rgba(246,248,250,0) 58%, rgba(246,248,250,0.85) 85%, #f6f8fa 100%)",
          }}
        >
          <div className="max-w-3xl mx-auto text-center pt-10 md:pt-16 pb-6 px-2">
            <div className="inline-flex items-center gap-2 bg-white/75 backdrop-blur-sm border border-white rounded-full px-3.5 py-1 mb-6 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0000ee]" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#000000]/80">
                150-Lesson Mastery Curriculum
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-[58px] font-semibold text-[#000000] tracking-[-0.03em] leading-[1.08]">
              Build effortless speed
              <br className="hidden sm:inline" /> and accuracy today.
            </h1>

            <p className="mt-5 text-[15px] sm:text-[17px] text-[#555555] font-normal max-w-xl mx-auto leading-relaxed">
              Master touch typing across 150 structured lessons, real developer code syntax, and instant WPM telemetry—100% free in your browser.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onStartPractice}
                className="bg-[#0000ee] text-[#ffffff] text-[14px] font-medium px-6 py-3 rounded-full shadow-[0_8px_20px_rgba(0,0,238,0.22)] hover:opacity-95 transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Start 150 Lessons Free</span>
                <span>↗</span>
              </button>

              <button
                type="button"
                onClick={onStartClassic}
                className="bg-[#ffffff] text-[#000000] text-[14px] font-medium px-6 py-3 rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.06)] hover:shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span className="text-[10px] text-[#000000]">▶</span>
                <span>Take Quick Typing Test</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. FAQ ACCORDION SECTION */}
      <section id="sky-faq" className="w-full bg-[#f6f8fa] py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-[38px] font-semibold text-[#000000] tracking-[-0.025em]">
              Everything You Need to Know
            </h2>
            <p className="mt-3 text-[14px] sm:text-[15px] text-[#767676] max-w-md mx-auto leading-relaxed">
              Explore everything you need to know about TypePerfectly, from structured lessons to privacy-first progress tracking.
            </p>
          </div>

          <div className="divide-y divide-gray-200/80 border-b border-gray-200/80">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[15px] sm:text-[16px] font-semibold text-[#000000]">{item.q}</span>
                    <span className="w-7 h-7 rounded-full bg-[#0000ee] text-[#ffffff] flex items-center justify-center text-sm font-medium shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pt-3 pr-10 text-[14px] text-[#767676] leading-relaxed">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. BOTTOM CTA BANNER (SKY #2 - Full Edge-to-Edge Seamless Fit) */}
      <section
        className="relative w-full bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{
          backgroundImage: "url('/hero-sky.png.png')",
        }}
      >
        <div
          className="w-full pt-28 md:pt-36 pb-24 px-4 sm:px-6 lg:px-8"
          style={{
            background:
              "linear-gradient(180deg, #f6f8fa 0%, rgba(246,248,250,0.75) 18%, rgba(255,255,255,0) 38%, rgba(255,255,255,0) 65%, rgba(255,255,255,0.88) 88%, #ffffff 100%)",
          }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl md:text-[46px] font-semibold text-[#000000] tracking-[-0.03em] leading-[1.1]">
              Ready to Type Faster Today?
            </h2>

            <p className="mt-4 text-[14px] sm:text-[16px] text-[#555555] max-w-lg mx-auto leading-relaxed">
              Start from Lesson 1, build muscle memory across every key row, and hit 60+ WPM with clean accuracy.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onStartPractice}
                className="bg-[#0000ee] text-[#ffffff] text-[14px] font-medium px-6 py-3 rounded-full shadow-[0_8px_20px_rgba(0,0,238,0.22)] hover:opacity-95 transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Start Practicing Free</span>
                <span>↗</span>
              </button>

              <button
                type="button"
                onClick={onStartClassic}
                className="bg-[#ffffff] text-[#000000] text-[14px] font-medium px-6 py-3 rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.06)] hover:shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span className="text-[10px]">▶</span>
                <span>Classic Speed Test</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. REAL UNIFIED FOOTER WITH REAL LINKS & WORDMARK */}
      <footer className="w-full bg-[#ffffff] pt-14 pb-10 px-4 sm:px-6 lg:px-8 border-t border-gray-100 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          {/* Top Brand + Real Links Row */}
          <div className="grid grid-cols-2 md:grid-cols-12 gap-8 pb-10">
            <div className="col-span-2 md:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-[#0000ee] text-white font-bold text-xs flex items-center justify-center shadow-xs">
                  P
                </span>
                <span className="font-bold text-[17px] tracking-tight text-[#000000]">
                  TypePerfectly
                </span>
              </div>
              <p className="text-[13px] text-[#767676] max-w-xs leading-relaxed">
                Precision typing training, 150-lesson mastery curriculum, and developer speed telemetry built for modern learners.
              </p>
            </div>

            <div className="col-span-1 md:col-span-2 space-y-3">
              <h4 className="text-[13px] font-semibold text-[#000000]">Practice</h4>
              <ul className="space-y-2.5 text-[13px] text-[#767676]">
                <li>
                  <button type="button" onClick={onStartPractice} className="hover:text-[#0000ee] transition-colors cursor-pointer">
                    150 Lessons Course
                  </button>
                </li>
                <li>
                  <button type="button" onClick={onStartClassic} className="hover:text-[#0000ee] transition-colors cursor-pointer">
                    Classic Speed Test
                  </button>
                </li>
                <li>
                  <a href="/code-typing-test/" className="hover:text-[#0000ee] transition-colors">
                    Code Typing Test
                  </a>
                </li>
                <li>
                  <a href="/hinglish-typing-test/" className="hover:text-[#0000ee] transition-colors">
                    Hinglish Typing Test
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-1 md:col-span-3 space-y-3">
              <h4 className="text-[13px] font-semibold text-[#000000]">Resources</h4>
              <ul className="space-y-2.5 text-[13px] text-[#767676]">
                <li>
                  <a href="/about.html" className="hover:text-[#0000ee] transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/contact.html" className="hover:text-[#0000ee] transition-colors">
                    Contact Support
                  </a>
                </li>
                <li>
                  <a href="/feedback.html" className="hover:text-[#0000ee] transition-colors">
                    Send Feedback
                  </a>
                </li>
                <li>
                  <a href="#sky-faq" className="hover:text-[#0000ee] transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-2 space-y-3">
              <h4 className="text-[13px] font-semibold text-[#000000]">Legal</h4>
              <ul className="space-y-2.5 text-[13px] text-[#767676]">
                <li>
                  <a href="/privacy.html" className="hover:text-[#0000ee] transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/terms.html" className="hover:text-[#0000ee] transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="/disclaimer.html" className="hover:text-[#0000ee] transition-colors">
                    Disclaimer
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Centerpiece: Clean Fit TypePerfectly Black Gradient Wordmark */}
          <div className="w-full flex justify-center select-none pointer-events-none my-2">
            <img
              src="/wordmark.png.png"
              alt="TypePerfectly"
              className="w-full max-w-5xl h-auto object-contain"
              style={{
                WebkitMaskImage: "linear-gradient(to bottom, black 68%, transparent 100%)",
                maskImage: "linear-gradient(to bottom, black 68%, transparent 100%)",
              }}
            />
          </div>

          {/* Bottom Real Copyright & Quick Links Bar */}
          <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#767676]">
            <span>© 2026 TypePerfectly. All rights reserved.</span>
            <div className="flex flex-wrap items-center gap-5">
              <a href="/about.html" className="hover:text-[#000000] transition-colors">About</a>
              <a href="/contact.html" className="hover:text-[#000000] transition-colors">Contact</a>
              <a href="/privacy.html" className="hover:text-[#000000] transition-colors">Privacy</a>
              <a href="/terms.html" className="hover:text-[#000000] transition-colors">Terms</a>
              <a href="/disclaimer.html" className="hover:text-[#000000] transition-colors">Disclaimer</a>
              <a href="/feedback.html" className="hover:text-[#000000] transition-colors">Feedback</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
