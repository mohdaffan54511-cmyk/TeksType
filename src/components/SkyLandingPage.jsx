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
  const [copied, setCopied] = useState(false);

  const shareUrl = "https://typeperfectly.com";
  const shareText =
    "Can you beat my typing speed? Try this free 150-lesson typing & code arena on TypePerfectly:";

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="w-full bg-[#f6f8fa] text-[#000000] font-sans antialiased selection:bg-[#0000ee] selection:text-white overflow-x-hidden">
      {/* 1. FULL-BLEED HERO SECTION */}
      <div
        className="relative w-full bg-cover bg-top bg-no-repeat"
        style={{ backgroundImage: "url('/hero-sky.png.png')" }}
      >
        <div
          className="w-full pt-20 pb-32 md:pt-28 md:pb-44 px-4 sm:px-6 lg:px-8"
          style={{
            background:
              "linear-gradient(180deg, rgba(246,248,250,0) 0%, rgba(246,248,250,0) 55%, rgba(246,248,250,0.85) 85%, #f6f8fa 100%)",
          }}
        >
          <div className="max-w-5xl mx-auto text-center px-2">
            {/* Subtle Tag Pill */}
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-white rounded-full px-4 py-1.5 mb-7 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#0000ee]" />
              <span className="font-mono text-xs uppercase tracking-wider text-[#000000]/80 font-medium">
                150-Lesson Mastery Curriculum
              </span>
            </div>

            {/* Large Hero Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-[72px] font-semibold text-[#000000] tracking-[-0.035em] leading-[1.05] max-w-4xl mx-auto">
              Build effortless speed
              <br className="hidden sm:inline" /> and accuracy today.
            </h1>

            <p className="mt-6 text-base sm:text-[19px] text-[#555555] font-normal max-w-2xl mx-auto leading-relaxed">
              Master touch typing across 150 structured lessons, real developer code syntax, and instant WPM telemetry—100% free in your browser.
            </p>

            {/* Dual Action Pills */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onStartPractice}
                className="bg-[#0000ee] text-[#ffffff] text-[15px] font-medium px-8 py-4 rounded-full shadow-[0_10px_25px_rgba(0,0,238,0.24)] hover:opacity-95 transition-all inline-flex items-center gap-2.5 cursor-pointer"
              >
                <span>Start 150 Lessons Free</span>
                <span>↗</span>
              </button>

              <button
                type="button"
                onClick={onStartClassic}
                className="bg-[#ffffff] text-[#000000] text-[15px] font-medium px-8 py-4 rounded-full shadow-[0_6px_18px_rgba(0,0,0,0.06)] hover:shadow-md transition-all inline-flex items-center gap-2.5 cursor-pointer"
              >
                <span className="text-[11px] text-[#000000]">▶</span>
                <span>Take Quick Typing Test</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. EXPANDED & CRISP FAQ ACCORDION SECTION */}
      <section id="sky-faq" className="w-full bg-[#f6f8fa] py-20 md:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-[46px] font-semibold text-[#000000] tracking-[-0.03em] leading-tight">
              Everything You Need to Know
            </h2>
            <p className="mt-4 text-[15px] sm:text-[17px] text-[#767676] max-w-xl mx-auto leading-relaxed">
              Explore everything you need to know about TypePerfectly, from structured lessons to privacy-first progress tracking.
            </p>
          </div>

          <div className="bg-[#ffffff] rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.03)] border border-black/[0.04] px-6 sm:px-10 divide-y divide-gray-200/80">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-6 sm:py-7">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-6 text-left cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[17px] sm:text-[19px] font-semibold text-[#000000] group-hover:text-[#0000ee] transition-colors">
                      {item.q}
                    </span>
                    <span className="w-9 h-9 rounded-full bg-[#0000ee] text-[#ffffff] flex items-center justify-center text-lg font-medium shrink-0 shadow-xs">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pt-4 pr-12 text-[15px] sm:text-[16px] text-[#767676] leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. BOTTOM CTA BANNER (Full Edge-to-Edge Seamless Sky) */}
      <section
        className="relative w-full bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{ backgroundImage: "url('/hero-sky.png.png')" }}
      >
        <div
          className="w-full pt-28 md:pt-36 pb-28 px-4 sm:px-6 lg:px-8"
          style={{
            background:
              "linear-gradient(180deg, #f6f8fa 0%, rgba(246,248,250,0.75) 18%, rgba(255,255,255,0) 38%, rgba(255,255,255,0) 65%, rgba(255,255,255,0.88) 88%, #ffffff 100%)",
          }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-5xl md:text-[54px] font-semibold text-[#000000] tracking-[-0.03em] leading-[1.08]">
              Ready to Type Faster Today?
            </h2>

            <p className="mt-5 text-[15px] sm:text-[18px] text-[#555555] max-w-xl mx-auto leading-relaxed">
              Start from Lesson 1, build muscle memory across every key row, and hit 60+ WPM with clean accuracy.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onStartPractice}
                className="bg-[#0000ee] text-[#ffffff] text-[15px] font-medium px-8 py-4 rounded-full shadow-[0_10px_25px_rgba(0,0,238,0.24)] hover:opacity-95 transition-all inline-flex items-center gap-2.5 cursor-pointer"
              >
                <span>Start Practicing Free</span>
                <span>↗</span>
              </button>

              <button
                type="button"
                onClick={onStartClassic}
                className="bg-[#ffffff] text-[#000000] text-[15px] font-medium px-8 py-4 rounded-full shadow-[0_6px_18px_rgba(0,0,0,0.06)] hover:shadow-md transition-all inline-flex items-center gap-2.5 cursor-pointer"
              >
                <span className="text-[11px] text-[#000000]">▶</span>
                <span>Classic Speed Test</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ONE-LINE VIRAL SHARE & CHALLENGE BAR */}
      <section className="w-full bg-[#ffffff] pt-4 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-[#f6f8fa] border border-black/[0.05] rounded-2xl sm:rounded-full px-5 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
          {/* Catchy One-Liner */}
          <div className="flex items-center gap-2.5 text-center sm:text-left">
            <span className="w-2 h-2 rounded-full bg-[#0000ee] shrink-0" />
            <p className="text-[13px] sm:text-[14px] font-semibold text-[#000000]">
              Think you type fast?{" "}
              <span className="text-[#767676] font-normal">
                Challenge a friend on TypePerfectly
              </span>
            </p>
          </div>

          {/* Crisp Brand Share Icons */}
          <div className="flex items-center gap-2.5">
            {/* WhatsApp */}
            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                `${shareText} ${shareUrl}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on WhatsApp"
              title="Share on WhatsApp"
              className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-105 transition-transform shadow-xs"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
              </svg>
            </a>

            {/* X (Twitter) */}
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                `${shareText} ${shareUrl}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on X"
              title="Share on X"
              className="w-9 h-9 rounded-full bg-[#000000] text-white flex items-center justify-center hover:scale-105 transition-transform shadow-xs"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                shareUrl
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on LinkedIn"
              title="Share on LinkedIn"
              className="w-9 h-9 rounded-full bg-[#0A66C2] text-white flex items-center justify-center hover:scale-105 transition-transform shadow-xs"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>

            {/* Telegram */}
            <a
              href={`https://t.me/share/url?url=${encodeURIComponent(
                shareUrl
              )}&text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on Telegram"
              title="Share on Telegram"
              className="w-9 h-9 rounded-full bg-[#229ED9] text-white flex items-center justify-center hover:scale-105 transition-transform shadow-xs"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
            </a>

            {/* Copy Link Button */}
            <button
              type="button"
              onClick={handleCopyLink}
              className="px-3.5 h-9 rounded-full bg-[#ffffff] border border-gray-200 text-[#000000] text-[12px] font-medium hover:border-[#0000ee] hover:text-[#0000ee] transition-colors cursor-pointer"
            >
              {copied ? "Copied ✓" : "Copy Link"}
            </button>
          </div>
        </div>
      </section>

      {/* 5. REAL UNIFIED FOOTER WITH REAL LINKS & WORDMARK */}
      <footer className="w-full bg-[#ffffff] pt-12 pb-10 px-4 sm:px-6 lg:px-8 border-t border-gray-100 overflow-hidden">
        <div className="max-w-6xl mx-auto">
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
