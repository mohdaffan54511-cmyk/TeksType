import { StageId } from "../types/lessonTypes";

export const STAGE_WORD_BANKS: Record<StageId, string[]> = {
  // Stage 1: Home Row Foundation (a, s, d, f, g, h, j, k, l, ;)
  1: [
    "as", "ask", "dad", "fad", "fall", "flask", "glad", "had", "has", "half",
    "lash", "salad", "shall", "all", "dash", "flash", "hall", "flag", "gash", "gas",
    "lass", "sad", "lag", "gala", "shad", "fads", "hags", "jags", "lads", "flak",
    "sash", "dash", "faff", "kasha", "alaska", "dahl", "slag", "flags", "halls", "falls"
  ],

  // Stage 2: Top Row Reach (+ e, i, r, u, t, y, w, o, q, p)
  2: [
    "the", "there", "their", "water", "write", "quote", "quiet", "power", "tower", "tree",
    "pure", "year", "your", "wire", "tire", "route", "quite", "trip", "true", "wait",
    "wear", "peer", "rope", "pour", "root", "weep", "were", "type", "pity", "equity",
    "worth", "trust", "pride", "peril", "upper", "query", "outer", "report", "writer", "people"
  ],

  // Stage 3: Bottom Row Flexibility (+ z, x, c, v, b, n, m, ,, .)
  3: [
    "can", "come", "man", "make", "back", "next", "box", "voice", "move", "zone",
    "zinc", "very", "name", "much", "calm", "bank", "mix", "view", "zero", "mind",
    "maze", "comb", "cave", "nave", "exam", "apex", "axon", "vibe", "bean", "monk",
    "cabin", "vivid", "civic", "maxim", "zebra", "brave", "magic", "venom", "beacon", "vector"
  ],

  // Stage 4: Capitalization & Shift Mastery (Both Hands Shift Coordination)
  4: [
    "India", "Delhi", "Monday", "Friday", "January", "March", "London", "Tokyo", "Google", "React",
    "Pacific", "Atlantic", "English", "Hinglish", "Affan", "Master", "Typing", "Keyboard", "Speed", "Focus",
    "Vite", "TypeScript", "Python", "Cloudflare", "GitHub", "Europe", "Asia", "Sunday", "August", "October",
    "DataSpecialist", "TypePerfectly", "HTML", "JSON", "Paris", "Berlin", "Office", "System", "Vector", "Quality"
  ],

  // Stage 5: Common N-Grams (Bigrams & Trigrams Muscle Memory)
  5: [
    "thinking", "action", "nation", "payment", "movement", "another", "weather", "gathering", "entering", "creation",
    "station", "element", "interest", "reaction", "judgment", "training", "planning", "standing", "hearing", "mention",
    "condition", "relation", "statement", "treatment", "agreement", "strength", "building", "teaching", "reaching", "thinking",
    "forward", "standard", "business", "presence", "constant", "frequent", "deliver", "general", "sentence", "terminal"
  ],

  // Stage 6: Number Row & Mixed Data (Dates, Versions, Specs)
  6: [
    "100", "250", "1995", "2024", "2026", "98765", "12345", "404", "500", "1000",
    "12th", "24x7", "8GB", "256GB", "99", "180", "60WPM", "150", "98%", "365",
    "101", "202", "303", "1984", "2030", "50%", "100%", "75ms", "64bit", "32bit",
    "1st", "2nd", "3rd", "4th", "5th", "10th", "128MB", "512GB", "192.168", "3.1415"
  ],

  // Stage 7: Punctuation, Quotes & Syntax
  7: [
    "well,", "yes,", "no,", "\"ready\"", "\"start\"", "(focus)", "[code]", "fast!", "why?", "data:",
    "clean;", "done.", "user's", "it's", "don't", "can't", "{key}", "<tag>", "step-by-step", "pro-type",
    "//note", "/*test*/", "id:150;", "if(true)", "const x=10;", "let y=20;", "fn()=>true", "path/to/file",
    "ratio:16/9", "end.", "begin;", "flag=true;", "val!=null", "\"hello, world!\"", "{count: 0}"
  ],

  // Stage 8: Cadence & Rhythm Flow
  8: [
    "Consistent daily practice builds unbeatable muscle memory on modern mechanical keyboards.",
    "Focus on pure accuracy first because speed naturally follows correct finger placement.",
    "Every keystroke should be light, steady, rhythmic, and fully controlled without looking down.",
    "Do not pause on difficult words; keep a calm breathing rhythm and maintain forward momentum.",
    "Steady pacing always beats erratic bursts of typing followed by sudden halts.",
    "Smooth rhythm across all ten fingers produces high speed with minimal hand fatigue.",
    "Maintain a clean desk posture and keep your wrists hovering gently above the keyboard deck."
  ],

  // Stage 9: Professional Production Scenarios
  9: [
    "Data analysis and clean reporting require sharp attention to detail and zero syntax errors.",
    "Automated pipelines ensure that production builds remain stable across global client deployments.",
    "Professional communication demands clarity, speed, and disciplined execution under strict deadlines.",
    "Engineering modern web applications requires strict type safety, modular architecture, and thorough testing.",
    "Transforming complex raw datasets into polished business dashboards empowers leaders to take decisive action."
  ],

  // Stage 10: Grandmaster 60 WPM Assessment
  10: [
    "The journey from zero keystrokes to sixty words per minute demands dedication, patience, and deliberate practice.",
    "Mastering the full QWERTY keyboard empowers engineers, analysts, and students to express thoughts at the exact speed of thought.",
    "Grandmaster certification proves complete touch-typing discipline with sustained 98% accuracy across complex technical text.",
    "True typing mastery is not about rushing; it is the seamless coordination of mind, eyes, and ten calibrated fingers working in complete harmony.",
    "When speed and absolute precision align, typing ceases to be a conscious physical chore and becomes pure fluid expression."
  ]
};
