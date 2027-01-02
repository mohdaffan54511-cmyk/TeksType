import AnalyticsDashboard from "./components/AnalyticsDashboard";
import NumbersPracticePanel from "./components/NumbersPracticePanel";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import FAQ from "./FAQ";
import SocialFooter from "./SocialFooter";
import TypingResults from "./TypingResults";
import BlogSection from "./BlogSection";
import { getGuestHistory, getGuestStreak, saveGuestResult } from "./lib/guestStorage";
import { DEVELOPER_LANGUAGES, CODE_SNIPPETS } from "./data/developerSnippets";
import { playSwitchSound } from "./lib/soundEffects";
import "./App.css";
import "./typing-cursor.css";

const LANGUAGES = [
  ["english", "English"], ["english_1k", "English 1k"],
  ["english_commonly_misspelled", "Misspelled Words"], ["hindi", "Hindi"],
  ["hindi_1k", "Hindi 1k"], ["spanish", "Spanish"], ["spanish_1k", "Spanish 1k"],
  ["arabic", "Arabic"], ["french", "French"], ["french_1k", "French 1k"],
  ["german", "German"], ["german_1k", "German 1k"], ["russian", "Russian"],
  ["russian_1k", "Russian 1k"], ["portuguese", "Portuguese"],
  ["portuguese_1k", "Portuguese 1k"], ["bangla", "Bangla"],
];

const MODES = ["words", "code", "hinglish", "business", "conversation", "quotes", "bigrams", "trigrams", "numbers", "custom"];
const DIFFICULTIES = ["beginner", "intermediate", "advanced"];
const SWITCH_PROFILES = ["blue", "brown", "red"];

const WORDS = "home now even used said government once any to and know world number another something until without when right less school both there almost people system place group around because through while every important possible between business support future strong learn focus better growth skill progress".split(" ");

const POOLS = {
  words: WORDS,
  bigrams: "th he in er an re on at en nd ti es or te of ed is it al ar st to nt ng se ha as ou io le".split(" "),
  trigrams: "the ing and ion ent her tha nth was eth for hat his you ter ere all res ver not".split(" "),
  business: [
    "Please find the attached weekly analytics report for your review and necessary approval.",
    "Let us schedule a quick sync call tomorrow morning to align our cross-functional deliverables.",
    "We need to optimize our customer retention metrics before launching the quarter three marketing campaign.",
    "Kindly ensure that all client deliverables maintain strict data validation and formatting standards.",
    "The quarterly financial forecast indicates a twenty percent increase in operational efficiency.",
    "Our team automated seventy-four client reports, saving fifty hours of repetitive manual data entry.",
    "The executive dashboard provides real-time visibility into revenue, pipeline velocity, and conversion rates.",
    "Please review the updated service agreement and confirm the milestone schedule before Friday."
  ],
  quotes: [
    "The quick brown fox jumps over the lazy dog.",
    "Small steps every day build big results tomorrow.",
    "Focus on progress, not on perfection.",
    "Discipline today creates freedom tomorrow.",
    "Simplicity is the soul of efficiency.",
    "The secret of getting ahead is getting started."
  ],
  hinglish: [
    "Subah alarm baja, lekin maine snooze kar diya. Paanch minute baad alarm phir baja. Maine socha thodi aur neend le leta hoon, aankh khuli to office ka time ho chuka tha.",
    "Main chai peene dukaan par gaya. Chai wale bhaiya ne poocha, strong ya normal? Maine bola, ekdum kadak bana do.",
    "Bhai kal subah meeting se pehle slides check kar lena, client ko final numbers present karne hain.",
    "Maine Excel file mein pivot table add kar diya hai, monthly revenue numbers clearly show ho rahe hain.",
    "Code mein ek chota sa syntax bug aa raha tha, usko fix karke production par deploy kar diya hai.",
    "Aaj shaam ko thoda time mile to call karna, pending project ka roadmap discuss karke finalize karna hai.",
    "Laptop ka keyboard bohot smooth hai, Blue Switch sound ke saath typing speed automatic fast ho jati hai.",
    "Client ko dashboard ka walkthrough video bhej diya hai, unka feedback aate hi final delivery complete ho jayegi.",
    "Aaj traffic itna zyada tha ki das minute ka rasta aadhe ghante mein cover hua.",
    "Yaar dinner ke liye kuch light order karte hain, aaj heavy khane ka bilkul mood nahi hai.",
    "Main ne nayi book start ki hai, pehle hi chapter se kaafi interesting lag rahi hai.",
    "Phone ki battery sirf do percent bachi thi, time pe charger mil gaya warna call cut ho jati.",
    "Weekend par doston ke saath plan banaya hai, bas weather accha rehna chahiye.",
    "Kal raat late tak kaam kiya tha, isliye aaj subah neend khulne mein kaafi dikkat hui.",
    "Online delivery waale bhaiya ne galat lane mein bell baja di, phir maine neeche jaakar parcel liya.",
    "Is mahine thoda budget tight hai, faltu shopping bilkul band karni padegi.",
    "Chalo thodi der bahar walk karke aate hain, din bhar screen dekh kar aankhein thak gayi hain.",
    "Google Sheets mein formula lagate waqt ek bracket miss ho gaya tha, ab sab automatic calculate ho raha hai.",
    "Bhai tera presentation ekdum clean bana hai, sirf font size thoda bada kar de.",
    "Achanak baarish shuru ho gayi aur chhatri ghar par hi reh gayi, dukaan ke neeche khade hona pada.",
    "Subah ki dhoop aur ek cup adrak wali chai, din ki shuruat isse better nahi ho sakti.",
    "Aaj gym jaane ka mann nahi tha, par ek baar pahunch gaya to workout kaafi solid raha."
  ],
  conversation: [
    "Aman: Did you study today? Ravi: Yes, I opened the book. Aman: Then what happened? Ravi: I fell asleep.",
    "Boss: Is the report complete? Employee: Almost, sir. Boss: What does almost mean? Employee: The data is still loading.",
    "Client: Can you deliver this by tomorrow? Freelancer: Done, consider it already on your desk.",
    "Dev: The code works on my machine. Manager: But we are not shipping your machine to the client.",
    "Mom: Have you eaten anything? Son: Yes, two biscuits. Mom: Biscuits are not food, sit down for lunch.",
    "Friend: Are you on the way? Me: Just leaving in five minutes. Reality: I am still looking for my keys.",
    "Teacher: Why are you late? Student: I missed the bus. Teacher: Leave earlier tomorrow. Student: Then I will miss my sleep.",
    "Buyer: Is this the final price? Seller: For you, special discount. Buyer: Okay, tell me the real price now.",
    "Manager: We need a quick five-minute call. Team: Sure. Result: The call lasted forty-five minutes.",
    "Dad: Who turned on the AC? Me: Nobody. Dad: Then why is the room freezing?",
    "Doctor: Do you exercise daily? Patient: I run out of patience every morning. Doctor: That does not count.",
    "Sister: Can I borrow your charger? Brother: Give it back in ten minutes. Sister: I will return it tomorrow.",
    "Interviewer: Where do you see yourself in five years? Candidate: Hopefully not in this interview room.",
    "Customer: Does this phone hang? Shopkeeper: Never, sir. Customer: Then why is the demo frozen?",
    "Roommate: Who finished the milk? Me: I only used half. Roommate: There was only half left."
  ],
};

const LANGUAGE_WORDS = {
  hindi: "का के कि में है और से ने को इस पर यह भी कर दिए रहे हो गए हुआ अपने साथ तो या",
  arabic: "من على إلى عن في كان هذا التي الذي مع ما لا الله كل بعد حتى بين ذلك",
  spanish: "que de no a la el es por un para con una los del las se como mas pero sus le ya este si",
  french: "que de ne pas le la les un une du des et en pour etre il ce qui sur avec plus",
  german: "das ist du ich nicht die es und der sie fuer mit den dem ein eine sich auf auch",
  russian: "что и в не на с он как я но все по его из за у так о от же сказать",
  portuguese: "que de nao a o e um uma para com por os as do da se em como mais mas sua",
  bangla: "না এবং এই কি তার সে করে তারা কে আমি বা জন্য সাথে থেকে হয় ছিল",
};

const pickQueues = new WeakMap();
const pick = (items) => {
  if (!items || !items.length) return "";
  if (items.length === 1) return items[0];
  let queue = pickQueues.get(items);
  if (!queue || !queue.length) {
    queue = [...items];
    for (let i = queue.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [queue[i], queue[j]] = [queue[j], queue[i]];
    }
    pickQueues.set(items, queue);
  }
  return queue.pop();
};

const makeText = (mode, lang, customWords = null, devLang = "javascript", devDiff = "beginner") => {
  if (mode === "numbers") return "";
  if (mode === "code") {
    const list = CODE_SNIPPETS[devLang]?.[devDiff] || CODE_SNIPPETS.javascript.beginner;
    return pick(list);
  }
  if (customWords?.length) return Array.from({ length: 36 }, () => pick(customWords)).join(" ");
  if (mode === "custom") return "";
  if (["quotes", "hinglish", "conversation", "business"].includes(mode)) return pick(POOLS[mode]);
  const langWords = LANGUAGE_WORDS[lang.replace(/_1k$/, "")];
  const pool = langWords ? langWords.split(" ") : (POOLS[mode] || WORDS);
  return Array.from({ length: mode === "bigrams" ? 50 : mode === "trigrams" ? 42 : 36 }, () => pick(pool)).join(" ");
};

export default function App() {
  const [language, setLanguage] = useState("english");
  const [mode, setMode] = useState("words");
  const [devLanguage, setDevLanguage] = useState("javascript");
  const [devDifficulty, setDevDifficulty] = useState("beginner");
  const [duration, setDuration] = useState(60);
  const [text, setText] = useState(() => makeText("words", "english"));
  const [input, setInput] = useState("");
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [numStats, setNumStats] = useState({
    timeLeft: 60,
    wpm: 0,
    accuracy: 100,
    isRunning: false,
    isFinished: false,
  });
  const [soundOn, setSoundOn] = useState(true);
  const [soundProfile, setSoundProfile] = useState("blue");
  const [noBackspace, setNoBackspace] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [customDraft, setCustomDraft] = useState("");
  const [customActive, setCustomActive] = useState(false);
  const [customError, setCustomError] = useState("");
  const [mobileFocused, setMobileFocused] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [bestWpm, setBestWpm] = useState(() => Number(localStorage.getItem("Type Perfectly-best") || 0));
  const [history, setHistory] = useState(getGuestHistory);
  const [streak, setStreak] = useState(() => getGuestStreak().currentStreak);

  const appRef = useRef(null);
  const mobileInputRef = useRef(null);
  const typingTextRef = useRef(null);
  const mobileBufferRef = useRef("");
  const startedAtRef = useRef(0);
  const savedRef = useRef(false);

  const customWords = useMemo(() => customDraft.normalize("NFKC").replace(/[^\p{L}\p{N}]+/gu, " ").trim().split(/\s+/).filter(Boolean), [customDraft]);
  const textChars = useMemo(() => Array.from(text), [text]);
  const inputChars = useMemo(() => Array.from(input), [input]);
  const characterTokens = useMemo(() => Array.from(text.matchAll(/\s+|\S+/gu), (match) => ({
    value: match[0],
    start: Array.from(text.slice(0, match.index)).length,
    whitespace: /^\s+$/u.test(match[0]),
  })), [text]);

  const correctChars = useMemo(() => inputChars.reduce((count, char, index) => count + (char === textChars[index] ? 1 : 0), 0), [inputChars, textChars]);
  const accuracy = inputChars.length ? Math.round((correctChars / inputChars.length) * 100) : 100;
  const wpm = inputChars.length && elapsedMs >= 250 ? Math.round((correctChars / 5) / (Math.max(elapsedMs, 1) / 60000)) : 0;

  const isNumbersMode = mode === "numbers";
  const displayTimeLeft = isNumbersMode ? numStats.timeLeft : timeLeft;
  const displayWpm = isNumbersMode ? numStats.wpm : wpm;
  const displayAccuracy = isNumbersMode ? numStats.accuracy : accuracy;
  const sessionActive = (isNumbersMode ? numStats.isRunning : running) || mobileFocused;
  const displayLanguage = LANGUAGES.find(([id]) => id === language)?.[1] || language;
  const languageName = mode === "code" ? `Code (${devLanguage})` : displayLanguage;
  const typedWords = input.trim().split(/\s+/);
  const targetWords = text.trim().split(/\s+/);
  const correctWords = typedWords.filter((word, index) => word && word === targetWords[index]).length;

  const handleNumbersStats = useCallback((nextStats) => {
    setNumStats(nextStats);
  }, []);

  const handleNumbersComplete = useCallback((result) => {
    setBestWpm((prev) => {
      const nextBest = Math.max(prev, result.wpm);
      localStorage.setItem("Type Perfectly-best", String(nextBest));
      return nextBest;
    });
    const updatedHistory = saveGuestResult({
      wpm: result.wpm,
      accuracy: result.accuracy,
      errors: result.errors ?? 0,
      duration: duration === 300 ? "5 min" : `${duration}s`,
      mode: result.mode ? `numbers-${result.mode}` : "numbers",
      language,
    });
    setHistory(updatedHistory);
    setStreak(getGuestStreak().currentStreak);
  }, [duration, language]);

  // Smooth auto-scroll to keep the active caret comfortably in view (scrollbar hidden)
  useEffect(() => {
    const container = typingTextRef.current;
    if (!container) return;
    if (inputChars.length === 0) {
      container.scrollTop = 0;
      return;
    }
    const activeChar = container.querySelector(".char.current");
    if (!activeChar) return;
    const containerRect = container.getBoundingClientRect();
    const charRect = activeChar.getBoundingClientRect();
    const relativeTop = charRect.top - containerRect.top + container.scrollTop;
    const targetTop = Math.max(0, relativeTop - container.clientHeight * 0.42);
    if (Math.abs(container.scrollTop - targetTop) > 12) {
      container.scrollTo({ top: targetTop, behavior: "smooth" });
    }
  }, [inputChars.length, text]);

  const reset = useCallback((nextMode = mode, nextDuration = duration, nextLanguage = language, nextCustomWords = null, keepCustom = false, nextDevLang = devLanguage, nextDevDiff = devDifficulty) => {
    setMode(nextMode);
    setDuration(nextDuration);
    setLanguage(nextLanguage);
    setDevLanguage(nextDevLang);
    setDevDifficulty(nextDevDiff);
    setText(makeText(nextMode, nextLanguage, nextCustomWords, nextDevLang, nextDevDiff));
    setInput("");
    setRunning(false);
    setFinished(false);
    setTimeLeft(nextDuration);
    setNumStats({
      timeLeft: nextDuration,
      wpm: 0,
      accuracy: 100,
      isRunning: false,
      isFinished: false,
    });
    setElapsedMs(0);
    setMobileFocused(false);
    setCustomActive(nextMode === "custom" && keepCustom);
    setCustomError("");
    startedAtRef.current = 0;
    savedRef.current = false;
    mobileBufferRef.current = "";
    if (typingTextRef.current) typingTextRef.current.scrollTop = 0;
    if (mobileInputRef.current) {
      mobileInputRef.current.value = "";
      mobileInputRef.current.blur();
    }
    if (nextMode !== "numbers") {
      requestAnimationFrame(() => appRef.current?.focus({ preventScroll: true }));
    }
  }, [devDifficulty, devLanguage, duration, language, mode]);

  const finish = useCallback(() => {
    setElapsedMs(startedAtRef.current ? Math.min(duration * 1000, performance.now() - startedAtRef.current) : 0);
    setTimeLeft(0);
    setRunning(false);
    setFinished(true);
    setMobileFocused(false);
    mobileInputRef.current?.blur();
  }, [duration]);

  const typeCharacter = useCallback((character) => {
    if (!character || Array.from(character).length !== 1 || finished || inputChars.length >= textChars.length) return;
    if (!running) {
      startedAtRef.current = performance.now() - elapsedMs;
      setRunning(true);
    }
    if (soundOn && !window.matchMedia?.("(pointer: coarse)").matches) {
      playSwitchSound(soundProfile);
    }
    setInput((value) => Array.from(value).length < textChars.length ? value + character : value);
  }, [elapsedMs, finished, inputChars.length, running, soundOn, soundProfile, textChars.length]);

  const backspace = useCallback(() => {
    if (!finished && !noBackspace) {
      if (soundOn && !window.matchMedia?.("(pointer: coarse)").matches) {
        playSwitchSound(soundProfile);
      }
      setInput((value) => Array.from(value).slice(0, -1).join(""));
    }
  }, [finished, noBackspace, soundOn, soundProfile]);

  useEffect(() => {
    if (mode !== "numbers" && textChars.length && inputChars.length >= textChars.length && running && !finished) finish();
  }, [finish, finished, inputChars.length, mode, running, textChars.length]);

  useEffect(() => { appRef.current?.focus({ preventScroll: true }); }, []);

  useEffect(() => {
    if (!running || finished) return undefined;
    let frame;
    const tick = (now) => {
      const elapsed = now - startedAtRef.current;
      setElapsedMs(elapsed);
      setTimeLeft(Math.ceil(Math.max(0, duration * 1000 - elapsed) / 1000));
      if (elapsed >= duration * 1000) { finish(); return; }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [duration, finish, finished, running]);

  useEffect(() => {
    if (!finished || savedRef.current || mode === "numbers") return;
    savedRef.current = true;
    const nextBest = Math.max(bestWpm, wpm);
    setBestWpm(nextBest);
    localStorage.setItem("Type Perfectly-best", String(nextBest));
    const updatedHistory = saveGuestResult({
      wpm,
      accuracy,
      errors: Math.max(0, inputChars.length - correctChars),
      duration: duration === 300 ? "5 min" : `${duration}s`,
      mode: mode === "code" ? `code-${devLanguage}` : mode,
      language,
    });
    setHistory(updatedHistory);
    setStreak(getGuestStreak().currentStreak);
  }, [accuracy, bestWpm, correctChars, devLanguage, duration, finished, inputChars.length, language, mode, wpm]);

  const focusTyping = useCallback(() => {
    if (mode === "numbers") {
      document.querySelector('input[aria-label="Numbers typing input"]')?.focus({ preventScroll: true });
      document.querySelector(".practice-layout")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (window.matchMedia?.("(pointer: coarse)").matches || window.innerWidth <= 768) {
      setMobileFocused(true);
      mobileInputRef.current?.focus({ preventScroll: true });
    } else {
      appRef.current?.focus({ preventScroll: true });
    }
    document.querySelector(".practice-layout")?.scrollIntoView({ behavior: "smooth" });
  }, [mode]);

  const handleKeyDown = useCallback((event) => {
    if (mode === "numbers") return;
    const target = event.target;
    if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement || target instanceof HTMLButtonElement || target?.isContentEditable || target === mobileInputRef.current) return;
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.key === "Tab") { event.preventDefault(); reset(); }
    else if (event.key === "Escape") {
      event.preventDefault();
      setRunning(false);
      setMobileFocused(false);
      mobileInputRef.current?.blur();
    } else if (event.key === "Backspace") { event.preventDefault(); backspace(); }
    else if (event.key === "Enter" && mode === "code") {
      event.preventDefault();
      typeCharacter("\n");
    } else if (Array.from(event.key).length === 1) {
      event.preventDefault();
      typeCharacter(event.key);
    }
  }, [backspace, mode, reset, typeCharacter]);

  const handleMobileInput = (event) => {
    const value = Array.from(event.currentTarget.value);
    const previous = Array.from(mobileBufferRef.current);
    if (value.length > previous.length) {
      for (const character of value.slice(previous.length)) typeCharacter(character);
    } else if (value.length < previous.length) {
      if (noBackspace) event.currentTarget.value = mobileBufferRef.current;
      else for (let index = 0; index < previous.length - value.length; index++) backspace();
    }
    mobileBufferRef.current = event.currentTarget.value;
    if (Array.from(mobileBufferRef.current).length > 40) {
      event.currentTarget.value = "";
      mobileBufferRef.current = "";
    }
  };

  const startCustom = () => {
    if (!customWords.length) { setCustomError("Please paste at least one valid word."); return; }
    reset("custom", duration, language, customWords, true);
  };

  const cycleSoundProfile = () => {
    const nextIdx = (SWITCH_PROFILES.indexOf(soundProfile) + 1) % SWITCH_PROFILES.length;
    const next = SWITCH_PROFILES[nextIdx];
    setSoundProfile(next);
    playSwitchSound(next);
  };

  return (
    <main
      ref={appRef}
      tabIndex={0}
      className={`app ${sessionActive ? "session-active" : ""} ${finished ? "result-active" : ""}`}
      onKeyDown={handleKeyDown}
    >
      <header className="topbar" style={{ marginTop: "12px", borderRadius: "20px" }}>
        <div className="golden-rule-banner inline-flex items-center gap-2.5 bg-purple-50/90 border border-purple-200/80 px-4 py-2 rounded-full shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-[#6d28d9] animate-pulse shrink-0" />
          <span className="text-xs sm:text-[13px] font-bold text-[#1D0C55] tracking-tight">
            Golden Rule:{" "}
            <span className="font-medium text-slate-600">
              Don&apos;t look at the keyboard — trust your muscle memory
            </span>
          </span>
        </div>

        <div className="top-actions">
          <span className={`streak-badge ${streak > 1 ? "fire" : ""}`} aria-label={`${streak} day practice streak`}>🔥 {streak} day streak</span>
          <button type="button" className="ghost-button" onClick={() => setShowAnalytics(true)}>Analytics</button>
          <span className="key-hint"><kbd>Tab</kbd> Restart</span>
          <span className="key-hint"><kbd>Esc</kbd> Pause</span>
          <button type="button" className={`ghost-button ${noBackspace ? "active" : ""}`} onClick={() => setNoBackspace((value) => !value)}>{noBackspace ? "BACKSPACE OFF" : "BACKSPACE ON"}</button>
          <button type="button" className={`ghost-button ${soundOn ? "active" : ""}`} onClick={() => setSoundOn((value) => !value)}>{soundOn ? "SOUND ON" : "SOUND OFF"}</button>
          {soundOn && (
            <button type="button" className="ghost-button" onClick={cycleSoundProfile} title="Click to change switch type">
              SWITCH: {soundProfile.toUpperCase()}
            </button>
          )}
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy-wrap">
          <div className="eyebrow">FREE TYPING SPEED TEST</div>
          <h1>Free Typing Test Online<br /><span>Check Your Real WPM in 60 Seconds</span></h1>
          <p className="hero-description">Get instant WPM, accuracy and weak-key feedback with English, Hinglish, code and business typing practice.</p>
          <button type="button" className="hero-cta" onClick={focusTyping}>START FREE TYPING TEST</button>
          <div className="hero-trust">Free to use · No account required · Instant results</div>
        </div>
        <div className="hero-picture" role="img" aria-label="Purple Type Perfectly keyboard" />
      </section>

      <section className="controls">
        {mode === "code" ? (
          <>
            <div className="control-section">
              <div className="control-label">Code Language</div>
              <div className="button-strip">
                <div className="select-wrapper">
                  <select
                    className="lang-select"
                    value={devLanguage}
                    onChange={(e) => reset("code", duration, language, null, false, e.target.value, devDifficulty)}
                  >
                    {DEVELOPER_LANGUAGES.map((lang) => (
                      <option key={lang.id} value={lang.id}>{lang.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="control-section">
              <div className="control-label">Difficulty</div>
              <div className="button-strip">
                {DIFFICULTIES.map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    className={devDifficulty === diff ? "selected" : ""}
                    onClick={() => reset("code", duration, language, null, false, devLanguage, diff)}
                  >
                    {diff.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="control-section">
            <div className="control-label">Language</div>
            <div className="button-strip">
              <div className="select-wrapper">
                <select
                  className="lang-select"
                  value={language}
                  onChange={(event) => reset(mode === "numbers" ? "numbers" : "words", duration, event.target.value)}
                >
                  {LANGUAGES.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
                </select>
              </div>
            </div>
          </div>
        )}

        <div className="control-section content-control">
          <div className="control-label">Content</div>
          <div className="button-strip">
            {MODES.map((item) => (
              <button
                key={item}
                type="button"
                className={mode === item ? "selected" : ""}
                onClick={() => reset(item, duration, language, null, false, devLanguage, devDifficulty)}
              >
                {item === "code" ? "CODE" : item.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="control-section">
          <div className="control-label">Time</div>
          <div className="button-strip time-buttons">
            {[15, 30, 60, 300].map((value) => (
              <button
                key={value}
                type="button"
                className={duration === value ? "selected" : ""}
                onClick={() => reset(mode, value, language, mode === "custom" && customActive ? customWords : null, customActive, devLanguage, devDifficulty)}
              >
                {value === 300 ? "5 MIN" : `${value}S`}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="practice-layout">
        {finished && !isNumbersMode ? (
          <TypingResults
            wpm={wpm}
            accuracy={accuracy}
            characters={inputChars.length}
            correctWords={correctWords}
            errors={Math.max(0, inputChars.length - correctChars)}
            time={duration}
            language={languageName}
            mode={mode}
            onTryAgain={() => reset()}
            onChangeTest={() => { reset(); document.querySelector(".controls")?.scrollIntoView({ behavior: "smooth" }); }}
          />
        ) : (
          <>
            {isNumbersMode ? (
              <NumbersPracticePanel
                language={displayLanguage}
                durationSeconds={duration}
                onStatsChange={handleNumbersStats}
                onComplete={handleNumbersComplete}
              />
            ) : (
              <article className={`typing-card ${mode === "code" ? "code-editor-card" : ""}`}>
                <input
                  ref={mobileInputRef}
                  className="mobile-capture"
                  type="text"
                  aria-label="Typing input"
                  inputMode="text"
                  autoCapitalize="none"
                  autoCorrect="off"
                  autoComplete="off"
                  spellCheck={false}
                  enterKeyHint="done"
                  style={{ fontSize: "16px" }}
                  onFocus={() => setMobileFocused(true)}
                  onBlur={() => setMobileFocused(false)}
                  onInput={handleMobileInput}
                  onKeyDown={(event) => {
                    event.stopPropagation();
                    if (event.key === "Backspace" && noBackspace) event.preventDefault();
                  }}
                />
                <div className="typing-card-header">
                  <div className="typing-card-meta">
                    <span>{duration === 300 ? "5 MIN" : `${duration}S`}</span>
                    <span>{mode === "code" ? `DEV / ${devLanguage.toUpperCase()} (${devDifficulty.toUpperCase()})` : `${language.toUpperCase()} / ${mode.toUpperCase()}`}</span>
                  </div>
                  {!(mode === "custom" && !customActive) && !running && (
                    <button type="button" className="focus-hint-pill" onClick={focusTyping}>
                      Click or start typing…
                    </button>
                  )}
                </div>
                {mode === "custom" && !customActive ? (
                  <div className="custom-practice-setup">
                    <textarea className="custom-practice-textarea" value={customDraft} rows={8} placeholder="Paste your custom vocabulary or text here..." onChange={(event) => { setCustomDraft(event.target.value); setCustomError(""); }} />
                    {customError && <p className="custom-practice-error" role="alert">{customError}</p>}
                    <button type="button" className="primary-button custom-start-button" onClick={startCustom}>START PRACTICE</button>
                  </div>
                ) : (
                  <>
                    <div
                      ref={typingTextRef}
                      className={`typing-text ${mode === "code" ? "code-font" : ""} ${language === "arabic" ? "rtl" : ""}`}
                      dir={language === "arabic" ? "rtl" : "ltr"}
                      role="textbox"
                      aria-label="Typing practice text."
                      tabIndex={0}
                      onPointerDown={focusTyping}
                    >
                      {characterTokens.map(({ value, start, whitespace }) =>
                        whitespace ? (
                          <span className="typing-whitespace" key={`space-${start}`}>
                            {Array.from(value).map((character, offset) => {
                              const index = start + offset;
                              const className =
                                index < inputChars.length
                                  ? inputChars[index] === character
                                    ? "correct"
                                    : "wrong"
                                  : index === inputChars.length
                                    ? "current"
                                    : "upcoming";
                              return (
                                <span key={index} className={`char space-char ${className}`}>
                                  {character}
                                </span>
                              );
                            })}
                          </span>
                        ) : (
                          <span className="word-group" key={`word-${start}`}>
                            {Array.from(value).map((character, offset) => {
                              const index = start + offset;
                              const className =
                                index < inputChars.length
                                  ? inputChars[index] === character
                                    ? "correct"
                                    : "wrong"
                                  : index === inputChars.length
                                    ? "current"
                                    : "upcoming";
                              return (
                                <span key={index} className={`char ${className}`}>
                                  {character}
                                </span>
                              );
                            })}
                          </span>
                        )
                      )}
                      {inputChars.length >= textChars.length && <span className="char current end-caret" aria-hidden="true">&#8203;</span>}
                    </div>
                    <div className="typing-footer-bar">
                      <div className="legend-row">
                        <span><i className="dot correct-dot" />Correct</span>
                        <span><i className="dot wrong-dot" />Wrong</span>
                        <span><i className="dot upcoming-dot" />Upcoming</span>
                        {mode === "code" && <span><kbd style={{ fontSize: "10px" }}>Enter</kbd> Next Line</span>}
                      </div>
                      <button type="button" className="restart-button-minimal" onClick={() => reset()}>
                        ↻ Restart <kbd className="hidden sm:inline-flex">Tab</kbd>
                      </button>
                    </div>
                  </>
                )}
              </article>
            )}
            <aside className="stats-card">
              <div className="stats-title">Live Stats</div>
              <div className="stats-grid">
                <div><span>Time</span><strong>{displayTimeLeft}s</strong></div>
                <div><span>WPM</span><strong>{displayWpm}</strong></div>
                <div><span>Accuracy</span><strong>{displayAccuracy}%</strong></div>
              </div>
              <div className="stats-title history-title">Best &amp; Recent</div>
              <div className="history-list">
                <p className="history-best">Personal best: <strong>{bestWpm} WPM</strong></p>
                {history.slice(0, 5).map((item, index) => (
                  <p key={`${item.id}-${index}`}>{item.wpm} WPM · {item.accuracy}% · {item.mode}</p>
                ))}
              </div>
            </aside>
          </>
        )}
      </section>

      <div className="content-stack">
        <BlogSection onStartTyping={focusTyping} />
        <FAQ />
        <SocialFooter wpm={finished && !isNumbersMode ? wpm : null} />
      </div>

      <AnalyticsDashboard
        isOpen={showAnalytics}
        onClose={() => setShowAnalytics(false)}
        history={history}
        streak={streak}
        bestWpm={bestWpm}
      />
    </main>
  );
}
