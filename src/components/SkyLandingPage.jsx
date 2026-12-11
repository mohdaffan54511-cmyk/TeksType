import React, { useState, useEffect, useRef } from "react";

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

/* Reusable Scroll-Triggered Reveal Wrapper */
function ScrollReveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`tp-scroll-hidden ${visible ? "tp-scroll-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

/* Masked Word-by-Word Kinetic Headline */
function KineticLines({ lines, baseDelay = 120 }) {
  let wordIndex = 0;
  return (
    <>
      {lines.map((line, lineIdx) => (
        <span key={lineIdx} className="block">
          {line.split(" ").map((word, wIdx) => {
            const delay = baseDelay + wordIndex * 65;
            wordIndex += 1;
            return (
              <span key={wIdx} className="tp-word-mask mr-[0.26em] last:mr-0">
                <span
                  className="tp-word-inner"
                  style={{ animationDelay: `${delay}ms` }}
                >
                  {word}
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </>
  );
}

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
    <div
      className="w-full bg-[#f6f8fa] text-[#000000] antialiased selection:bg-[#0000ee] selection:text-white overflow-x-hidden transform-gpu"
      style={{ fontFamily: "'Geist', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      {/* 1. FULL-BLEED HERO SECTION WITH DISCOVERABLE LCP IMAGE */}
      <div className="relative w-full overflow-hidden">
        <img
          src="/hero-sky.webp"
          alt=""
          aria-hidden="true"
          width="1920"
          height="1080"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none select-none"
        />
        <div
          className="relative z-10 w-full pt-20 pb-32 md:pt-28 md:pb-44 px-4 sm:px-6 lg:px-8"
          style={{
            background:
              "linear-gradient(180deg, rgba(246,248,250,0) 0%, rgba(246,248,250,0) 55%, rgba(246,248,250,0.85) 85%, #f6f8fa 100%)",
          }}
        >
          <div className="max-w-5xl mx-auto text-center px-2">
            {/* Subtle Tag Pill */}
            <div
              className="tp-fade-up inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-white rounded-full px-4 py-1.5 mb-7 shadow-xs"
              style={{ animationDelay: "40ms" }}
            >
              <span className="w-2 h-2 rounded-full bg-[#0000ee] animate-pulse" />
              <span
                className="text-xs uppercase tracking-wider text-[#000000]/80 font-medium"
                style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace" }}
              >
                150-Lesson Mastery Curriculum
              </span>
            </div>

            {/* Kinetic Staggered Hero Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-[74px] font-semibold text-[#000000] tracking-[-0.038em] leading-[1.04] max-w-4xl mx-auto">
              <KineticLines
                lines={["Build effortless speed", "and accuracy today."]}
                baseDelay={120}
              />
            </h1>

            {/* Smooth Delayed Subtitle */}
            <p
              className="tp-fade-up mt-6 text-base sm:text-[19px] text-[#4a4a4a] font-normal max-w-2xl mx-auto leading-relaxed"
              style={{ animationDelay: "520ms" }}
            >
              Master touch typing across 150 structured lessons, real developer code syntax, and instant WPM telemetry—100% free in your browser.
            </p>

            {/* Dual Action Pills */}
            <div
              className="tp-fade-up mt-10 flex flex-wrap items-center justify-center gap-4"
              style={{ animationDelay: "660ms" }}
            >
              <button
                type="button"
                onClick={onStartPractice}
                className="group bg-[#0000ee] text-[#ffffff] text-[15px] font-medium px-8 py-4 rounded-full shadow-[0_10px_25px_rgba(0,0,238,0.24)] hover:opacity-95 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 inline-flex items-center gap-2.5 cursor-pointer"
              >
                <span>Start 150 Lessons Free</span>
                <img
                  src="/arrow.png"
                  alt=""
                  width="14"
                  height="14"
                  className="w-3.5 h-3.5 object-contain brightness-0 invert shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                />
              </button>

              <button
                type="button"
                onClick={onStartClassic}
                className="group bg-[#ffffff] text-[#000000] text-[15px] font-medium px-8 py-4 rounded-full shadow-[0_6px_18px_rgba(0,0,0,0.06)] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 inline-flex items-center gap-2.5 cursor-pointer"
              >
                <img
                  src="/play.png"
                  alt=""
                  width="14"
                  height="14"
                  className="w-3.5 h-3.5 object-contain shrink-0 group-hover:scale-110 transition-transform duration-200"
                />
                <span>Take Quick Typing Test</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. EXPANDED & SILKY SMOOTH FAQ ACCORDION SECTION */}
      <section id="sky-faq" className="w-full bg-[#f6f8fa] py-20 md:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-[48px] font-semibold text-[#000000] tracking-[-0.032em] leading-tight">
              Everything You Need to Know
            </h2>
            <p className="mt-4 text-[15px] sm:text-[17px] text-[#595959] max-w-xl mx-auto leading-relaxed">
              Explore everything you need to know about TypePerfectly, from structured lessons to privacy-first progress tracking.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={120}>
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
                      <span className="text-[17px] sm:text-[19px] font-semibold text-[#000000] group-hover:text-[#0000ee] group-hover:translate-x-1 transition-all duration-200">
                        {item.q}
                      </span>
                      <span
                        className={`w-9 h-9 rounded-full bg-[#0000ee] text-[#ffffff] flex items-center justify-center text-lg font-medium shrink-0 shadow-xs transition-transform duration-300 ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-350 ease-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100 pt-4" : "grid-rows-[0fr] opacity-0 pt-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pr-12 text-[15px] sm:text-[16px] text-[#595959] leading-relaxed">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. BOTTOM CTA BANNER (Full Edge-to-Edge Seamless Sky) */}
      <section className="relative w-full overflow-hidden">
        <img
          src="/hero-sky.webp"
          alt=""
          aria-hidden="true"
          width="1920"
          height="1080"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />
        <div
          className="relative z-10 w-full pt-28 md:pt-36 pb-20 px-4 sm:px-6 lg:px-8"
          style={{
            background:
              "linear-gradient(180deg, #f6f8fa 0%, rgba(246,248,250,0.75) 18%, rgba(255,255,255,0) 38%, rgba(255,255,255,0) 65%, rgba(255,255,255,0.88) 88%, #ffffff 100%)",
          }}
        >
          <ScrollReveal className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-5xl md:text-[56px] font-semibold text-[#000000] tracking-[-0.034em] leading-[1.06]">
              Ready to Type Faster Today?
            </h2>

            <p className="mt-5 text-[15px] sm:text-[18px] text-[#4a4a4a] max-w-xl mx-auto leading-relaxed">
              Start from Lesson 1, build muscle memory across every key row, and hit 60+ WPM with clean accuracy.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onStartPractice}
                className="group bg-[#0000ee] text-[#ffffff] text-[15px] font-medium px-8 py-4 rounded-full shadow-[0_10px_25px_rgba(0,0,238,0.24)] hover:opacity-95 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 inline-flex items-center gap-2.5 cursor-pointer"
              >
                <span>Start Practicing Free</span>
                <img
                  src="/arrow.png"
                  alt=""
                  width="14"
                  height="14"
                  className="w-3.5 h-3.5 object-contain brightness-0 invert shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                />
              </button>

              <button
                type="button"
                onClick={onStartClassic}
                className="group bg-[#ffffff] text-[#000000] text-[15px] font-medium px-8 py-4 rounded-full shadow-[0_6px_18px_rgba(0,0,0,0.06)] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 inline-flex items-center gap-2.5 cursor-pointer"
              >
                <img
                  src="/play.png"
                  alt=""
                  width="14"
                  height="14"
                  className="w-3.5 h-3.5 object-contain shrink-0 group-hover:scale-110 transition-transform duration-200"
                />
                <span>Classic Speed Test</span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. MINIMALIST FOOTER WITH WORDMARK ON TOP & VIRAL SHARE BAR BELOW */}
      <footer className="w-full bg-[#ffffff] pt-2 pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          {/* Large TypePerfectly Wordmark with Explicit Dimensions */}
          <ScrollReveal className="w-full flex justify-center select-none pointer-events-none">
            <img
              src="/wordmark.webp"
              alt="TypePerfectly"
              width="1360"
              height="425"
              loading="lazy"
              decoding="async"
              className="w-full max-w-5xl h-auto object-contain"
              style={{
                WebkitMaskImage: "linear-gradient(to bottom, black 68%, transparent 100%)",
                maskImage: "linear-gradient(to bottom, black 68%, transparent 100%)",
              }}
            />
          </ScrollReveal>

          {/* Viral Share Bar Positioned Directly Below Wordmark */}
          <ScrollReveal delay={100} className="mt-4 mb-8">
            <div className="max-w-4xl mx-auto bg-[#f6f8fa] border border-black/[0.06] rounded-2xl sm:rounded-full px-5 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
              <div className="flex items-center gap-2.5 text-center sm:text-left">
                <span className="w-2 h-2 rounded-full bg-[#0000ee] shrink-0" />
                <p className="text-[13px] sm:text-[14px] font-semibold text-[#000000]">
                  Think you type fast?{" "}
                  <span className="text-[#595959] font-normal">
                    Challenge a friend on TypePerfectly
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                    `${shareText} ${shareUrl}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on WhatsApp"
                  title="Share on WhatsApp"
                  className="w-9 h-9 rounded-full bg-[#ffffff] border border-gray-200/80 flex items-center justify-center hover:border-[#0000ee] hover:scale-105 transition-all duration-200 shadow-2xs"
                >
                  <img src="/whatsapp.png" alt="WhatsApp" width="16" height="16" className="w-4 h-4 object-contain" />
                </a>

                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                    `${shareText} ${shareUrl}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on X"
                  title="Share on X"
                  className="w-9 h-9 rounded-full bg-[#ffffff] border border-gray-200/80 flex items-center justify-center hover:border-[#0000ee] hover:scale-105 transition-all duration-200 shadow-2xs"
                >
                  <img src="/X.png" alt="X" width="16" height="16" className="w-4 h-4 object-contain" />
                </a>

                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    shareUrl
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  title="Share on LinkedIn"
                  className="w-9 h-9 rounded-full bg-[#ffffff] border border-gray-200/80 flex items-center justify-center hover:border-[#0000ee] hover:scale-105 transition-all duration-200 shadow-2xs"
                >
                  <img src="/linkedin.png" alt="LinkedIn" width="16" height="16" className="w-4 h-4 object-contain" />
                </a>

                <a
                  href={`https://t.me/share/url?url=${encodeURIComponent(
                    shareUrl
                  )}&text=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Telegram"
                  title="Share on Telegram"
                  className="w-9 h-9 rounded-full bg-[#ffffff] border border-gray-200/80 flex items-center justify-center hover:border-[#0000ee] hover:scale-105 transition-all duration-200 shadow-2xs"
                >
                  <img src="/telegram.png" alt="Telegram" width="16" height="16" className="w-4 h-4 object-contain" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="px-3.5 h-9 rounded-full bg-[#ffffff] border border-gray-200/80 text-[#000000] text-[12px] font-medium hover:border-[#0000ee] hover:text-[#0000ee] transition-colors duration-200 cursor-pointer"
                >
                  {copied ? "Copied ✓" : "Copy Link"}
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Bottom Copyright & Legal Links */}
          <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#595959]">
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
