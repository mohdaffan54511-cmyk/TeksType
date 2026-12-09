import React, { useState } from "react";

const FAQS = [
  {
    q: "What is TypePerfectly?",
    a: "TypePerfectly is a zero-distraction typing mastery platform featuring a 150-lesson progressive curriculum, real developer code workouts, and live WPM analytics.",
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

export default function SkyLandingPage({ onStartPractice }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="w-full bg-[#f6f8fa] text-[#000000] font-sans antialiased selection:bg-[#0000ee] selection:text-white overflow-x-hidden">
      {/* 1. HERO SECTION (SKY #1) */}
      <div
        className="relative w-full bg-cover bg-top bg-no-repeat"
        style={{ backgroundImage: "url('/hero-sky.png.png')" }}
      >
        <div
          className="w-full pt-8 pb-28 md:pb-36 px-4 sm:px-6 lg:px-8"
          style={{
            background:
              "linear-gradient(180deg, rgba(246,248,250,0) 0%, rgba(246,248,250,0) 58%, rgba(246,248,250,0.85) 85%, #f6f8fa 100%)",
          }}
        >
          {/* Floating Glassmorphic Sub-Navbar */}
          <div className="max-w-5xl mx-auto">
            <div className="bg-white/40 backdrop-blur-md border border-white/60 rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-[#0000ee] text-white font-semibold text-xs flex items-center justify-center">
                  T
                </span>
                <span className="font-semibold text-[16px] tracking-tight text-[#000000]">
                  TypePerfectly
                </span>
              </div>

              <div className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#000000]/80">
                <button type="button" onClick={onStartPractice} className="hover:text-[#000000] transition-colors cursor-pointer">
                  150 Lessons
                </button>
                <a href="#sky-contact" className="hover:text-[#000000] transition-colors">
                  Contact
                </a>
                <a href="#sky-faq" className="hover:text-[#000000] transition-colors">
                  FAQ
                </a>
              </div>

              <button
                type="button"
                onClick={onStartPractice}
                className="bg-[#ffffff] text-[#000000] text-[13px] font-medium px-4 py-2 rounded-full shadow-xs hover:shadow-md transition-all inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Start Typing Free</span>
                <span className="text-[12px] leading-none">↗</span>
              </button>
            </div>
          </div>

          {/* Hero Headline & CTAs */}
          <div className="max-w-3xl mx-auto text-center pt-16 md:pt-24 pb-8 px-2">
            <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-xs border border-white/70 rounded-full px-3.5 py-1 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0000ee]" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#000000]/80">
                150-Lesson Mastery Curriculum
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-[56px] font-semibold text-[#000000] tracking-[-0.03em] leading-[1.08]">
              Build effortless speed
              <br className="hidden sm:inline" /> and accuracy today.
            </h1>

            <p className="mt-5 text-[15px] sm:text-[17px] text-[#767676] font-normal max-w-xl mx-auto leading-relaxed">
              Master touch typing across 150 structured lessons, real developer code syntax, and instant WPM telemetry—100% free in your browser.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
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
                onClick={onStartPractice}
                className="bg-[#ffffff] text-[#000000] text-[14px] font-medium px-6 py-3 rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.05)] hover:shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span className="text-[10px] text-[#000000]">▶</span>
                <span>Explore 150 Lessons</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. 2-COLUMN CONTACT SECTION */}
      <section id="sky-contact" className="w-full bg-[#f6f8fa] py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-3xl sm:text-[36px] font-semibold text-[#000000] tracking-[-0.025em] leading-tight">
                Send Us a message
              </h2>
              <p className="mt-3 text-[14px] text-[#767676] leading-relaxed max-w-sm">
                Have feedback on a lesson, feature request, or partnership inquiry? Drop us a note and we’ll respond within one business day.
              </p>
            </div>

            <div className="space-y-3.5 pt-2">
              <div className="bg-[#ffffff] rounded-2xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-black/[0.03] flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#f6f8fa] flex items-center justify-center text-[#0000ee] shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#767676]">
                    Support
                  </span>
                  <a href="mailto:support@typeperfectly.com" className="text-[14px] font-medium text-[#000000] hover:text-[#0000ee]">
                    support@typeperfectly.com
                  </a>
                </div>
              </div>

              <div className="bg-[#ffffff] rounded-2xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-black/[0.03] flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#f6f8fa] flex items-center justify-center text-[#0000ee] shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#767676]">
                    Platform
                  </span>
                  <span className="text-[14px] font-medium text-[#000000]">TypePerfectly.com</span>
                </div>
              </div>

              <div className="bg-[#ffffff] rounded-2xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-black/[0.03] flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#f6f8fa] flex items-center justify-center text-[#0000ee] shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#767676]">
                    Region
                  </span>
                  <span className="text-[14px] font-medium text-[#000000]">Global · Cloud Hosted</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#ffffff] rounded-2xl shadow-sm border border-black/[0.04] p-7 sm:p-9">
              <h3 className="text-[18px] font-semibold text-[#000000] mb-6">Send us a message</h3>

              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div>
                  <label className="block text-[12px] font-medium text-[#000000] mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Smith"
                    className="w-full text-[14px] text-[#000000] placeholder-[#767676]/60 bg-transparent border-b border-gray-200 py-2.5 focus:outline-none focus:border-[#0000ee] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#000000] mb-1.5">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="jane@company.com"
                    className="w-full text-[14px] text-[#000000] placeholder-[#767676]/60 bg-transparent border-b border-gray-200 py-2.5 focus:outline-none focus:border-[#0000ee] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#000000] mb-1.5">Track / Role</label>
                  <input
                    type="text"
                    placeholder="Student / Developer / Data Analyst"
                    className="w-full text-[14px] text-[#000000] placeholder-[#767676]/60 bg-transparent border-b border-gray-200 py-2.5 focus:outline-none focus:border-[#0000ee] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#000000] mb-1.5">Message</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Tell us how we can help..."
                    className="w-full text-[14px] text-[#000000] placeholder-[#767676]/60 bg-transparent border-b border-gray-200 py-2.5 focus:outline-none focus:border-[#0000ee] transition-colors resize-none"
                  />
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full bg-[#0000ee] text-[#ffffff] text-[14px] font-medium py-3.5 px-6 rounded-full shadow-[0_8px_20px_rgba(0,0,238,0.2)] hover:opacity-95 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{submitted ? "Message Sent ✓" : "Send message"}</span>
                    <span>↗</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FAQ ACCORDION SECTION */}
      <section id="sky-faq" className="w-full bg-[#f6f8fa] py-20 md:py-28 px-4 sm:px-6 lg:px-8">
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

      {/* 4. BOTTOM CTA BANNER (SKY #2) */}
      <section
        className="relative w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/cta-sky.png.png')" }}
      >
        <div
          className="w-full pt-28 md:pt-36 pb-20 px-4 sm:px-6 lg:px-8"
          style={{
            background:
              "linear-gradient(180deg, #f6f8fa 0%, rgba(246,248,250,0.72) 16%, rgba(255,255,255,0) 34%, rgba(255,255,255,0) 68%, rgba(255,255,255,0.88) 88%, #ffffff 100%)",
          }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl md:text-[46px] font-semibold text-[#000000] tracking-[-0.03em] leading-[1.1]">
              Ready to Type Faster Today?
            </h2>

            <p className="mt-4 text-[14px] sm:text-[16px] text-[#767676] max-w-lg mx-auto leading-relaxed">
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
                onClick={onStartPractice}
                className="bg-[#ffffff] text-[#000000] text-[14px] font-medium px-6 py-3 rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.06)] hover:shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span className="text-[10px]">▶</span>
                <span>View All 150 Lessons</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MINIMALIST FOOTER WITH BLACK GRADIENT WORDMARK PNG */}
      <footer className="w-full bg-[#ffffff] pt-14 pb-8 px-4 sm:px-6 lg:px-8 border-t border-gray-100 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-12 gap-8 pb-12">
            <div className="col-span-2 md:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[#0000ee] text-white font-semibold text-xs flex items-center justify-center">
                  T
                </span>
                <span className="font-semibold text-[16px] tracking-tight text-[#000000]">TypePerfectly</span>
              </div>
              <p className="text-[13px] text-[#767676] max-w-xs leading-relaxed">
                Precision typing training and developer speed telemetry built for modern learners.
              </p>
            </div>

            <div className="col-span-1 md:col-span-2 space-y-3">
              <h4 className="text-[13px] font-semibold text-[#000000]">Product</h4>
              <ul className="space-y-2.5 text-[13px] text-[#767676]">
                <li>
                  <button type="button" onClick={onStartPractice} className="hover:text-[#000000] cursor-pointer">
                    150 Lessons
                  </button>
                </li>
                <li>
                  <button type="button" onClick={onStartPractice} className="hover:text-[#000000] cursor-pointer">
                    Classic Test
                  </button>
                </li>
                <li>
                  <a href="#sky-faq" className="hover:text-[#000000]">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-1 md:col-span-3 space-y-3">
              <h4 className="text-[13px] font-semibold text-[#000000]">Tracks</h4>
              <ul className="space-y-2.5 text-[13px] text-[#767676]">
                <li>SSC &amp; Exam Prep</li>
                <li>Data &amp; Excel</li>
                <li>Software Engineers</li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-2 space-y-3">
              <h4 className="text-[13px] font-semibold text-[#000000]">Company</h4>
              <ul className="space-y-2.5 text-[13px] text-[#767676]">
                <li>
                  <a href="#sky-contact" className="hover:text-[#000000]">
                    Contact
                  </a>
                </li>
                <li>Privacy</li>
              </ul>
            </div>
          </div>

          {/* Bottom Centerpiece: Black Gradient TypePerfectly Wordmark PNG */}
          <div className="w-full flex justify-center select-none pointer-events-none my-4">
            <img
              src="/wordmark.png.png"
              alt="TypePerfectly"
              className="w-full max-w-4xl h-auto object-contain"
              style={{
                WebkitMaskImage: "linear-gradient(to bottom, black 65%, transparent 100%)",
                maskImage: "linear-gradient(to bottom, black 65%, transparent 100%)",
              }}
            />
          </div>

          <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#767676]">
            <span>© 2026 TypePerfectly. All rights reserved.</span>
            <div className="flex items-center gap-5">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
