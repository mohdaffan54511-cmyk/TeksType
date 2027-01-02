export default function SocialFooter({ wpm = null }) {
  const websiteUrl = "https://www.typeperfectly.com/";
  const supportEmail = "support.typeperfectly@gmail.com";
  const supportMailto = `mailto:${supportEmail}?subject=TypePerfectly%20Support`;

  const shareText = wpm
    ? `I just scored ${wpm} WPM on TypePerfectly!`
    : "Practice English, Hinglish, code and business typing on TypePerfectly!";

  const encodedUrl = encodeURIComponent(websiteUrl);
  const encodedText = encodeURIComponent(shareText);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "TypePerfectly",
          text: shareText,
          url: websiteUrl,
        });

        return;
      }

      await navigator.clipboard.writeText(websiteUrl);
      alert("Website link copied!");
    } catch {
      // User cancelled sharing
    }
  };

  return (
    <footer className="social-footer">
      <div className="social-footer-top">
        <a
          href="/"
          className="social-brand"
          aria-label="TypePerfectly home"
          style={{ textDecoration: "none" }}
        >
          <span
            className="font-extrabold text-[22px] sm:text-[24px] tracking-[-0.04em] leading-none bg-gradient-to-r from-[#1e1b4b] via-[#4c1d95] to-[#7c3aed] bg-clip-text text-transparent select-none"
            style={{ fontFamily: "'Geist', 'Plus Jakarta Sans', sans-serif" }}
          >
            TypePerfectly
          </span>
        </a>

        <div className="social-share">
          <a
            href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Twitter"
            title="Share on Twitter"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M23.95 4.57c-.89.39-1.83.65-2.83.77a4.93 4.93 0 0 0 2.17-2.72 9.86 9.86 0 0 1-3.13 1.2A4.92 4.92 0 0 0 11.64 7.2 13.97 13.97 0 0 1 1.49 2.05a4.92 4.92 0 0 0 1.52 6.57 4.9 4.9 0 0 1-2.23-.62v.06a4.93 4.93 0 0 0 3.95 4.83 4.95 4.95 0 0 1-2.22.08 4.93 4.93 0 0 0 4.6 3.42A9.88 9.88 0 0 1 1 18.49c-.4 0-.79-.02-1.18-.07A13.94 13.94 0 0 0 7.55 20.7c9.14 0 14.14-7.57 14.14-14.14v-.64a10.1 10.1 0 0 0 2.26-2.35z" />
            </svg>
          </a>

          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on LinkedIn"
            title="Share on LinkedIn"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V8.98h3.42v1.57h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.29zM5.32 7.41a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.1 20.45H3.54V8.98H7.1v11.47z" />
            </svg>
          </a>

          <a
            href="https://www.instagram.com/typeperfectly/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow TypePerfectly on Instagram"
            title="Follow us on Instagram"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="5"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle
                cx="12"
                cy="12"
                r="4"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle
                cx="17.5"
                cy="6.5"
                r="1.2"
                fill="currentColor"
              />
            </svg>
          </a>

          <a
            href={supportMailto}
            aria-label="Email TypePerfectly Support"
            title={`Email support: ${supportEmail}`}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect
                x="3"
                y="5"
                width="18"
                height="14"
                rx="2.5"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="m3 7 9 6 9-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <button
            type="button"
            onClick={handleShare}
            aria-label="Share TypePerfectly"
            title="Share TypePerfectly"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M14 5h5v5M19 5 10 14M19 13v6H5V5h6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="social-footer-bottom">
        <span>
          © 2026–2027 TypePerfectly. All rights reserved. ·{" "}
          <a
            href={supportMailto}
            className="font-semibold text-[#5b21b6] hover:underline"
          >
            {supportEmail}
          </a>
        </span>

        <nav aria-label="Legal and information links">
          <a href="/about.html">About</a>
          <a href="/contact.html">Contact</a>
          <a href="/privacy.html">Privacy</a>
          <a href="/terms.html">Terms</a>
          <a href="/disclaimer.html">Disclaimer</a>

          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScFhnHdXB3dWVWBhEPFfkQKQz3Xzs23UXhCYOqp7O0Q3mMXQg/viewform"
            target="_blank"
            rel="noopener noreferrer"
          >
            Feedback
          </a>
        </nav>
      </div>
    </footer>
  );
}
