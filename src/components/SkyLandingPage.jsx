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
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    track: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `TypePerfectly Inquiry from ${formData.name || "User"} (${formData.track || "Learner"})`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nTrack/Role: ${formData.track}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:support@typeperfectly.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setFormData({ name: "", email: "", track: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="w-full bg-[#f6f8fa] text-[#000000] font-sans antialiased selection:bg-[#0000ee] selection:text-white overflow-x-hidden -mt-16 pt-16">
      {/* 1. HERO SECTION (SKY #1 - Single Unified Navbar at Top) */}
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

      {/* 2. 2-COLUMN CONTACT SECTION */}
      <section id="sky-contact" className="w-full bg-[#f6f8fa] py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Column */}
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
              <a
                href="mailto:support@typeperfectly.com"
                className="bg-[#ffffff] rounded-2xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-black/[0.04] hover:border-[#0000ee]/30 transition-all flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-[#f6f8fa] flex items-center justify-center text-[#0000ee] shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#767676]">
                    Direct Email Support
                  </span>
                  <span className="text-[14px] font-medium text-[#000000]">
                    support@typeperfectly.com
                  </span>
                </div>
              </a>

              <a
                href="/contact.html"
                className="bg-[#ffffff] rounded-2xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-black/[0.04] hover:border-[#0000ee]/30 transition-all flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-[#f6f8fa] flex items-center justify-center text-[#0000ee] shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#767676]">
                    Official Website
                  </span>
                  <span className="text-[14px] font-medium text-[#000000]">
                    TypePerfectly.com
                  </span>
                </div>
              </a>

              <a
                href="/feedback.html"
                className="bg-[#ffffff] rounded-2xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-black/[0.04] hover:border-[#0000ee]/30 transition-all flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-[#f6f8fa] flex items-center justify-center text-[#0000ee] shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#767676]">
                    Community &amp; Feedback
                  </span>
                  <span className="text-[14px] font-medium text-[#000000]">
                    Share Suggestions &amp; Ideas ↗
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Working Direct Email Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#ffffff] rounded-2xl shadow-sm border border-black/[0.04] p-7 sm:p-9">
              <h3 className="text-[18px] font-semibold text-[#000000] mb-6">Send us a message</h3>

              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div>
                  <label className="block text-[12px] font-medium text-[#000000] mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your Name"
                    className="w-full text-[14px] text-[#000000] placeholder-[#767676]/60 bg-transparent border-b border-gray-200 py-2.5 focus:outline-none focus:border-[#0000ee] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#000000] mb-1.5">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full text-[14px] text-[#000000] placeholder-[#767676]/60 bg-transparent border-b border-gray-200 py-2.5 focus:outline-none focus:border-[#0000ee] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#000000] mb-1.5">Track / Role</label>
                  <input
                    type="text"
                    value={formData.track}
                    onChange={(e) => setFormData({ ...formData, track: e.target.value })}
                    placeholder="Student / Exam Aspirant / Developer"
                    className="w-full text-[14px] text-[#000000] placeholder-[#767676]/60 bg-transparent border-b border-gray-200 py-2.5 focus:outline-none focus:border-[#0000ee] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#000000] mb-1.5">Message</label>
                  <textarea
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full text-[14px] text-[#000000] placeholder-[#767676]/60 bg-transparent border-b border-gray-200 py-2.5 focus:outline-none focus:border-[#0000ee] transition-colors resize-none"
                  />
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full bg-[#0000ee] text-[#ffffff] text-[14px] font-medium py-3.5 px-6 rounded-full shadow-[0_8px_20px_rgba(0,0,238,0.2)] hover:opacity-95 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{submitted ? "Opening Email Client ✓" : "Send message"}</span>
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

      {/* 4. BOTTOM CTA BANNER (SKY #2 - Full Edge-to-Edge Fit) */}
      <section
        className="relative w-full bg-no-repeat"
        style={{
          backgroundImage: "url('/cta-sky.png.png')",
          backgroundSize: "100% 100%",
          backgroundPosition: "center",
        }}
      >
        <div
          className="w-full pt-28 md:pt-36 pb-24 px-4 sm:px-6 lg:px-8"
          style={{
            background:
              "linear-gradient(180deg, #f6f8fa 0%, rgba(246,248,250,0.72) 16%, rgba(255,255,255,0) 34%, rgba(255,255,255,0) 68%, rgba(255,255,255,0.88) 88%, #ffffff 100%)",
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

      {/* 5. REAL UNIFIED FOOTER WITH REAL LINKS & WORDMARK */}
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
