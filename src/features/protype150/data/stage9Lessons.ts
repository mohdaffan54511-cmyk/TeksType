import { Lesson } from "../types/lessonTypes";

const BASE_ALPHABET = [
  "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
  "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
  "v", "m", "c", ",", "b", "n", ".", "x", "z", "/", " "
];

const ALL_CAPS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const DIGITS = "0123456789".split("");
const SYMBOLS = "-()_:'\"!?@#$%&*=+[]{}<>`|\\~^".split("");

const ALL_KEYS = [...BASE_ALPHABET, ...ALL_CAPS, ...DIGITS, ...SYMBOLS];

export const STAGE_9_LESSONS: Lesson[] = [
  // ==========================================
  // LESSON 121
  // ==========================================
  {
    id: 121,
    stageId: 9,
    lessonNumber: 1,
    title: "Lesson L-121: The Rhythm of Flow State",
    instructions: "Glide through prose without striking keys forcefully. Keep an even, musical cadence.",
    targetWpm: 46,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "Typing at high speed is like playing piano. Do not hit keys with force; let your fingers glide across the switches.",
    learn: {
      concept: "Achieving Effortless Flow State",
      explanation: "Above 45 WPM, typing is no longer mechanical finger movement—it is pure subconscious muscle memory. Relax your wrists, stop hammering keys, and let your fingers skim over the keycaps in an uninterrupted stream.",
      tips: [
        "Eliminate micro-stops between words; begin the next word as your thumb taps space.",
        "Float your palms 1 cm above the keyboard desk surface.",
        "Breathe naturally with relaxed shoulders."
      ]
    },
    demonstration: {
      activeKeys: ["f", "j", " "],
      primaryFinger: "Whole-Hand Coordinated Flow",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover lightly and bounce naturally as rhythm dictates."
    },
    guidedDrills: [
      { id: "121-g1", title: "Flow Rhythm Part 1", text: "Typing at high speed is like playing piano." },
      { id: "121-g2", title: "Flow Rhythm Part 2", text: "Do not hit keys with force; glide smoothly." }
    ],
    independentDrills: [
      { id: "121-i1", title: "Full Prose Fluidity", text: "Typing at high speed is like playing piano. Do not hit keys with force; let your fingers glide across the switches." }
    ],
    finalChallenge: {
      text: "Typing at high speed is like playing piano. Do not hit keys with force; let your fingers glide across the switches.",
      targetWpm: 46,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 122
  // ==========================================
  {
    id: 122,
    stageId: 9,
    lessonNumber: 2,
    title: "Lesson L-122: Tech Vision & Founders' Philosophy",
    instructions: "Type iconic product creator philosophy combining punctuation, commas, and capital letters.",
    targetWpm: 46,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "The people who are crazy enough to think they can change the world are the ones who do. Simple can be harder than complex.",
    learn: {
      concept: "Executive Vision Cadence",
      explanation: "Expressive prose combines long clauses with short, punchy statements. Train your brain to absorb full 4-to-5 word phrases at a glance.",
      tips: [
        "Read ahead to the period before your fingers reach it.",
        "Keep forward momentum without second-guessing keystrokes."
      ]
    },
    demonstration: {
      activeKeys: ["T", "S", ".", ","],
      primaryFinger: "Bilateral Shift Across Conceptual Prose",
      anchorKeys: ["f", "j"],
      postureTip: "Eyes stay pinned on the screen text ahead of your fingers."
    },
    guidedDrills: [
      { id: "122-g1", title: "Simplicity Drill", text: "Simple can be harder than complex." },
      { id: "122-g2", title: "Inspiration Phrase", text: "Stay hungry, stay foolish; build what matters." }
    ],
    independentDrills: [
      { id: "122-i1", title: "Founder Philosophy Flow", text: "The people who are crazy enough to think they can change the world are the ones who do. Simple can be harder than complex." }
    ],
    finalChallenge: {
      text: "The people who are crazy enough to think they can change the world are the ones who do. Simple can be harder than complex.",
      targetWpm: 46,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 123
  // ==========================================
  {
    id: 123,
    stageId: 9,
    lessonNumber: 3,
    title: "Lesson L-123: Production Incident Post-Mortem (SRE & DevOps)",
    instructions: "Type real production site reliability logs featuring incident priorities, latencies, and uptime percentages.",
    targetWpm: 47,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "P1 Incident: Latency spike on auth-service (p99 > 850ms). Autoscaling deployed 8 new pods; cluster health is back to 99.98%.",
    learn: {
      concept: "High-Pressure Technical Reporting",
      explanation: "During production incidents, engineers type rapid updates into Slack and monitoring consoles featuring parentheses, percentages, greater-thans (>), hyphens, and decimal metrics.",
      tips: [
        "Strike the greater-than sign (>) without looking down.",
        "Transition seamlessly into decimal uptime numbers (99.98%)."
      ]
    },
    demonstration: {
      activeKeys: [">", "(", ")", "%", "-", "."],
      primaryFinger: "Technical Incident Metrics Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Rapid switching between capital tokens and numeric latencies."
    },
    guidedDrills: [
      { id: "123-g1", title: "Incident Alert", text: "P1 Incident: Latency spike on auth-service." },
      { id: "123-g2", title: "Autoscaling Status", text: "Autoscaling deployed 8 new pods; 99.98% ok." }
    ],
    independentDrills: [
      { id: "123-i1", title: "Complete SRE Incident Report", text: "P1 Incident: Latency spike on auth-service (p99 > 850ms). Autoscaling deployed 8 new pods; cluster health is back to 99.98%." }
    ],
    finalChallenge: {
      text: "P1 Incident: Latency spike on auth-service (p99 > 850ms). Autoscaling deployed 8 new pods; cluster health is back to 99.98%.",
      targetWpm: 47,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 124
  // ==========================================
  {
    id: 124,
    stageId: 9,
    lessonNumber: 4,
    title: "Lesson L-124: Fast Team Sync (Slack / Discord Chat)",
    instructions: "Type rapid developer chat messages with abbreviations, exclamation points, and project acronyms.",
    targetWpm: 47,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "LGTM! Merged the PR to main. Deploying to Cloudflare staging now. Ping me if you spot any visual regressions.",
    learn: {
      concept: "Asynchronous Remote Team Communication",
      explanation: "Fast typists communicate with their teams effortlessly. Common abbreviations like LGTM (Looks Good To Me) and PR (Pull Request) flow directly from muscle memory.",
      tips: [
        "Use bilateral Shift for acronyms like LGTM and PR.",
        "Strike the exclamation point cleanly without lingering."
      ]
    },
    demonstration: {
      activeKeys: ["Shift", "!", ".", "P", "R"],
      primaryFinger: "High-Speed Workplace Messaging",
      anchorKeys: ["f", "j"],
      postureTip: "Relax your thumbs and let spaces fall effortlessly between words."
    },
    guidedDrills: [
      { id: "124-g1", title: "Approval Message", text: "LGTM! Merged the PR to main." },
      { id: "124-g2", title: "Deploy Alert", text: "Deploying to Cloudflare staging now. Ping me!" }
    ],
    independentDrills: [
      { id: "124-i1", title: "Complete Team Slack Update", text: "LGTM! Merged the PR to main. Deploying to Cloudflare staging now. Ping me if you spot any visual regressions." }
    ],
    finalChallenge: {
      text: "LGTM! Merged the PR to main. Deploying to Cloudflare staging now. Ping me if you spot any visual regressions.",
      targetWpm: 47,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 125
  // ==========================================
  {
    id: 125,
    stageId: 9,
    lessonNumber: 5,
    title: "Lesson L-125: Elite High-Frequency English Trigrams",
    instructions: "Sprint through the 20 most frequent English word-roots and trigrams without pausing.",
    targetWpm: 48,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "the that with have this from they been there their would about which could other into more first time some",
    learn: {
      concept: "Trigram Reflex Automation",
      explanation: "Over 50% of written English consists of standard trigrams: 'the', 'tha', 'wit', 'hav', 'thi', 'fro', 'the', 'bee'. When these three-letter sequences become single reflexive bursts, your WPM automatically leaps past 50.",
      tips: [
        "Do not analyze individual letters; let each short word fire as one neural impulse.",
        "Keep the spacebar stroke as light as a feather."
      ]
    },
    demonstration: {
      activeKeys: ["t", "h", "e", "w", "i", "a", "n", "d"],
      primaryFinger: "High-Frequency Trigram Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover motionless while fingers execute rapid micro-chords."
    },
    guidedDrills: [
      { id: "125-g1", title: "Trigram Cluster 1", text: "the that with have this from they" },
      { id: "125-g2", title: "Trigram Cluster 2", text: "there their would about which could" }
    ],
    independentDrills: [
      { id: "125-i1", title: "High-Speed Trigram Sprint", text: "the that with have this from they been there their would about which could other into more first time some" }
    ],
    finalChallenge: {
      text: "the that with have this from they been there their would about which could other into more first time some",
      targetWpm: 48,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 126
  // ==========================================
  {
    id: 126,
    stageId: 9,
    lessonNumber: 6,
    title: "Lesson L-126: Open Source Contribution & Pull Request Logs",
    instructions: "Type real GitHub pull request descriptions with filenames, issue tags (#), and test percentages.",
    targetWpm: 48,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "Fix: resolve race condition in EventQueue.ts by debouncing worker inputs (closes #142). Added 12 unit tests with 100% pass rate.",
    learn: {
      concept: "Software Contribution Syntax",
      explanation: "Writing professional code changelogs requires transitioning between PascalCase file paths (EventQueue.ts), issue trackers (#142), parenthesis qualifiers, and metrics (100%).",
      tips: [
        "Strike the hash symbol (#) cleanly with Right Shift + 3.",
        "Keep typing speed uniform across words and symbols."
      ]
    },
    demonstration: {
      activeKeys: ["#", "(", ")", "%", ":", "."],
      primaryFinger: "Open Source Engineering Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Hands stay centered; eyes glance ahead to the upcoming tokens."
    },
    guidedDrills: [
      { id: "126-g1", title: "PR Title", text: "Fix: resolve race condition in EventQueue.ts" },
      { id: "126-g2", title: "Issue Tag & Tests", text: "closes #142; added 12 unit tests with 100% pass" }
    ],
    independentDrills: [
      { id: "126-i1", title: "Full Pull Request Description", text: "Fix: resolve race condition in EventQueue.ts by debouncing worker inputs (closes #142). Added 12 unit tests with 100% pass rate." }
    ],
    finalChallenge: {
      text: "Fix: resolve race condition in EventQueue.ts by debouncing worker inputs (closes #142). Added 12 unit tests with 100% pass rate.",
      targetWpm: 48,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 127
  // ==========================================
  {
    id: 127,
    stageId: 9,
    lessonNumber: 7,
    title: "Lesson L-127: Executive Financials & SaaS Benchmarks",
    instructions: "Type high-density business metrics featuring dollar amounts, growth multipliers, and payback periods.",
    targetWpm: 49,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "Q3 Metrics: ARR reached $4.2M (+38% YoY). Net retention held steady at 118%, with CAC payback dropping down to 7.5 months.",
    learn: {
      concept: "Venture Capital & Commercial Analytics",
      explanation: "Executive memos synthesize dollar symbols ($), positive deltas (+), percentage ratios (%), and decimals (.2, .5). Balancing these symbols without looking at the number row is a core professional skill.",
      tips: [
        "Anchor Right Shift for $ and % on the left hand.",
        "Do not hesitate after commas and decimal points."
      ]
    },
    demonstration: {
      activeKeys: ["$", "+", "%", "(", ")", ".", ":"],
      primaryFinger: "Financial Analytics Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Keep finger movements light, compact, and springy."
    },
    guidedDrills: [
      { id: "127-g1", title: "ARR Metric", text: "Q3 Metrics: ARR reached $4.2M (+38% YoY)." },
      { id: "127-g2", title: "Retention & CAC", text: "Net retention: 118%; CAC payback: 7.5 months." }
    ],
    independentDrills: [
      { id: "127-i1", title: "Complete SaaS Growth Brief", text: "Q3 Metrics: ARR reached $4.2M (+38% YoY). Net retention held steady at 118%, with CAC payback dropping down to 7.5 months." }
    ],
    finalChallenge: {
      text: "Q3 Metrics: ARR reached $4.2M (+38% YoY). Net retention held steady at 118%, with CAC payback dropping down to 7.5 months.",
      targetWpm: 49,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 128
  // ==========================================
  {
    id: 128,
    stageId: 9,
    lessonNumber: 8,
    title: "Lesson L-128: Clean Code Architecture & Software Craftsmanship",
    instructions: "Type architectural engineering maxims on pure functions, modularity, and readable prose.",
    targetWpm: 49,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "Write clean code that reads like well-crafted prose. Keep functions small, names clear, and side-effects isolated from state.",
    learn: {
      concept: "Readable Engineering Philosophy",
      explanation: "Clean software design values clarity over cleverness. Typing sentences that reflect clean coding principles reinforces both typing rhythm and foundational software habits.",
      tips: [
        "Maintain upright posture with both feet flat on the floor.",
        "Sustain a rhythmic beat without speeding up or slowing down."
      ]
    },
    demonstration: {
      activeKeys: ["W", "K", "-", ",", "."],
      primaryFinger: "Architectural Prose Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Shoulders remain relaxed and unhunched."
    },
    guidedDrills: [
      { id: "128-g1", title: "Craftsmanship Rule 1", text: "Write clean code that reads like well-crafted prose." },
      { id: "128-g2", title: "Craftsmanship Rule 2", text: "Keep functions small, names clear, and pure." }
    ],
    independentDrills: [
      { id: "128-i1", title: "Clean Architecture Principles", text: "Write clean code that reads like well-crafted prose. Keep functions small, names clear, and side-effects isolated from state." }
    ],
    finalChallenge: {
      text: "Write clean code that reads like well-crafted prose. Keep functions small, names clear, and side-effects isolated from state.",
      targetWpm: 49,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 129
  // ==========================================
  {
    id: 129,
    stageId: 9,
    lessonNumber: 9,
    title: "Lesson L-129: Cyber Security & Web Application Firewall Logs",
    instructions: "Type real security event notifications featuring IP addresses, HTTP status codes, and API endpoints.",
    targetWpm: 50,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "Alert: 403 Forbidden on /api/v1/admin/export. Rate limit triggered for IP 192.168.1.105 after 15 rapid POST requests.",
    learn: {
      concept: "Security Operations & Threat Response",
      explanation: "Security engineers inspect log lines with status codes (403 Forbidden), URI routes (/api/v1/admin), IP addresses, and HTTP verbs (POST, GET).",
      tips: [
        "Curl right pinky down to slash (/) without shifting your hand.",
        "Type dotted IP addresses with smooth rhythm between numbers and periods."
      ]
    },
    demonstration: {
      activeKeys: ["/", ":", ".", "0", "1", "9"],
      primaryFinger: "Security Forensics Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover lightly as fingers move effortlessly between words and numbers."
    },
    guidedDrills: [
      { id: "129-g1", title: "WAF Alert", text: "Alert: 403 Forbidden on /api/v1/admin/export." },
      { id: "129-g2", title: "Rate Limit Trigger", text: "Rate limit triggered for IP 192.168.1.105." }
    ],
    independentDrills: [
      { id: "129-i1", title: "Full Cyber Security Event Log", text: "Alert: 403 Forbidden on /api/v1/admin/export. Rate limit triggered for IP 192.168.1.105 after 15 rapid POST requests." }
    ],
    finalChallenge: {
      text: "Alert: 403 Forbidden on /api/v1/admin/export. Rate limit triggered for IP 192.168.1.105 after 15 rapid POST requests.",
      targetWpm: 50,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 130
  // ==========================================
  {
    id: 130,
    stageId: 9,
    lessonNumber: 10,
    title: "Lesson L-130: The 50 WPM Speed Sprint",
    instructions: "Break through the 50 WPM barrier with a pure flow sprint on clean English prose.",
    targetWpm: 50,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "Speed is not about rushing; speed is the absence of hesitation. When your fingers know the keys, thought becomes text instantly.",
    learn: {
      concept: "The Psychology of Speed Typing",
      explanation: "When you try to type fast by tensing up, you make errors and slow down. True speed comes from relaxing: your mind stays calm, your eyes look ahead, and hesitation disappears completely.",
      tips: [
        "Do not tense your fingers; keep them feather-light.",
        "Absorb each word as a single mental unit."
      ]
    },
    demonstration: {
      activeKeys: ["S", "W", ";", ".", ","],
      primaryFinger: "Velocity & Flow State Engine",
      anchorKeys: ["f", "j"],
      postureTip: "Breathe deeply, smile, and let words flow with effortless momentum."
    },
    guidedDrills: [
      { id: "130-g1", title: "Sprint Half 1", text: "Speed is the absence of hesitation." },
      { id: "130-g2", title: "Sprint Half 2", text: "When fingers know the keys, thought becomes text." }
    ],
    independentDrills: [
      { id: "130-i1", title: "Full 50 WPM Breakthrough", text: "Speed is not about rushing; speed is the absence of hesitation. When your fingers know the keys, thought becomes text instantly." }
    ],
    finalChallenge: {
      text: "Speed is not about rushing; speed is the absence of hesitation. When your fingers know the keys, thought becomes text instantly.",
      targetWpm: 50,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 131
  // ==========================================
  {
    id: 131,
    stageId: 9,
    lessonNumber: 11,
    title: "Lesson L-131: Cloudflare Edge & Serverless Infrastructure",
    instructions: "Type modern cloud performance telemetry with edge node distributions, millisecond latencies, and traffic counts.",
    targetWpm: 51,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "Workers routed 1.2M requests across 310 global edge nodes with an average response time of 12ms. Zero cold starts recorded.",
    learn: {
      concept: "Edge Network Telemetry",
      explanation: "TypePerfectly and modern internet software run on global serverless edges like Cloudflare. Describing edge metrics trains real numbers (1.2M, 310, 12ms) inside fluent prose.",
      tips: [
        "Type numbers as smoothly as ordinary letters.",
        "Keep hands positioned directly over the home row bumps."
      ]
    },
    demonstration: {
      activeKeys: ["1", "2", "3", "0", "W", "."],
      primaryFinger: "Edge Infrastructure Cadence",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover comfortably; eyes track one full token ahead."
    },
    guidedDrills: [
      { id: "131-g1", title: "Request Volume", text: "Workers routed 1.2M requests across edge nodes." },
      { id: "131-g2", title: "Latency Record", text: "Average response time: 12ms. Zero cold starts." }
    ],
    independentDrills: [
      { id: "131-i1", title: "Complete Edge Telemetry Brief", text: "Workers routed 1.2M requests across 310 global edge nodes with an average response time of 12ms. Zero cold starts recorded." }
    ],
    finalChallenge: {
      text: "Workers routed 1.2M requests across 310 global edge nodes with an average response time of 12ms. Zero cold starts recorded.",
      targetWpm: 51,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 132
  // ==========================================
  {
    id: 132,
    stageId: 9,
    lessonNumber: 12,
    title: "Lesson L-132: Executive Product Roadmap & User Experience",
    instructions: "Type modern software product vision statements emphasizing low latency, mobile usability, and offline caching.",
    targetWpm: 51,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "Our roadmap for H1 focuses on three core pillars: instantaneous search latency, frictionless mobile UI, and offline caching.",
    learn: {
      concept: "Product Leadership Prose",
      explanation: "Writing product strategy documents combines technical concepts (latency, caching, UI) with structured punctuation (colons, lists, commas).",
      tips: [
        "Strike the colon (:) with Left Shift + semicolon cleanly.",
        "Keep forward momentum steady across comma-separated lists."
      ]
    },
    demonstration: {
      activeKeys: [":", ",", ".", "H", "1", "U", "I"],
      primaryFinger: "Product Leadership Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Sit upright, breathe calmly, and maintain clean typing rhythm."
    },
    guidedDrills: [
      { id: "132-g1", title: "Core Pillars", text: "Roadmap focus: latency, mobile UI, and caching." },
      { id: "132-g2", title: "User Value", text: "Deliver high-impact value to end users first." }
    ],
    independentDrills: [
      { id: "132-i1", title: "Full Product Strategy Memo", text: "Our roadmap for H1 focuses on three core pillars: instantaneous search latency, frictionless mobile UI, and offline caching." }
    ],
    finalChallenge: {
      text: "Our roadmap for H1 focuses on three core pillars: instantaneous search latency, frictionless mobile UI, and offline caching.",
      targetWpm: 51,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 133
  // ==========================================
  {
    id: 133,
    stageId: 9,
    lessonNumber: 13,
    title: "Lesson L-133: Advanced Multi-Token Frontend Syntax",
    instructions: "Type real production React components with TypeScript props, Tailwind styles, and string interpolation.",
    targetWpm: 52,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "const Card = ({ title, count }: Props) => <div className=\"p-4 rounded-xl border border-purple-100\">{title}: {count}</div>;",
    learn: {
      concept: "Multi-Token Modern Frontend Syntax",
      explanation: "This exercise bridges TypeScript typing (: Props), arrow functions (=>), JSX markup (<div ...>), Tailwind classes, and dynamic JavaScript interpolation ({title}).",
      tips: [
        "Keep your rhythm steady through the transition from TypeScript props to JSX tags.",
        "Terminate cleanly with the closing tag and semicolon."
      ]
    },
    demonstration: {
      activeKeys: ["<", ">", "{", "}", ":", "=", "\"", ";"],
      primaryFinger: "Modern Full-Stack Component Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover comfortably; eyes track one full word ahead."
    },
    guidedDrills: [
      { id: "133-g1", title: "Component Signature", text: "const Card = ({ title, count }: Props) =>" },
      { id: "133-g2", title: "JSX Wrapper", text: "<div className=\"p-4 rounded-xl\">{title}</div>;" }
    ],
    independentDrills: [
      { id: "133-i1", title: "Complete Component Declaration", text: "const Card = ({ title, count }: Props) => <div className=\"p-4 rounded-xl border border-purple-100\">{title}: {count}</div>;" }
    ],
    finalChallenge: {
      text: "const Card = ({ title, count }: Props) => <div className=\"p-4 rounded-xl border border-purple-100\">{title}: {count}</div>;",
      targetWpm: 52,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 134
  // ==========================================
  {
    id: 134,
    stageId: 9,
    lessonNumber: 14,
    title: "Lesson L-134: Sustained High-Cadence Endurance Run",
    instructions: "Sustain continuous 50+ WPM typing speed across a technical endurance paragraph without fatigue.",
    targetWpm: 52,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "True keyboard mastery allows you to sustain 50+ WPM for hours without finger fatigue. Maintain relaxed wrists and constant cadence.",
    learn: {
      concept: "Typing Endurance & Ergonomic Longevity",
      explanation: "Typing fast for 10 seconds is easy; sustaining 50+ WPM for hours requires impeccable ergonomics. By floating your wrists and pressing keys with minimal actuation force, you protect your hands and type effortlessly.",
      tips: [
        "Check your posture: straight back, relaxed shoulders, unbent wrists.",
        "Focus on smooth cadence; do not jerk or stab at keys."
      ]
    },
    demonstration: {
      activeKeys: ["T", "M", "+", ".", "0"],
      primaryFinger: "Endurance & Speed Stabilization",
      anchorKeys: ["f", "j"],
      postureTip: "Float hands lightly and sustain continuous forward momentum."
    },
    guidedDrills: [
      { id: "134-g1", title: "Endurance Half 1", text: "True keyboard mastery allows sustained speed." },
      { id: "134-g2", title: "Endurance Half 2", text: "Maintain relaxed wrists and constant cadence." }
    ],
    independentDrills: [
      { id: "134-i1", title: "Full Cadence Endurance Run", text: "True keyboard mastery allows you to sustain 50+ WPM for hours without finger fatigue. Maintain relaxed wrists and constant cadence." }
    ],
    finalChallenge: {
      text: "True keyboard mastery allows you to sustain 50+ WPM for hours without finger fatigue. Maintain relaxed wrists and constant cadence.",
      targetWpm: 52,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 135
  // ==========================================
  {
    id: 135,
    stageId: 9,
    lessonNumber: 15,
    title: "Lesson L-135: Stage 9 Certification Exam (Elite Speed & Flow Milestone)",
    instructions: "Pass the Stage 9 Gateway Exam reaching a minimum of 53 WPM with 95% accuracy on professional English prose.",
    targetWpm: 53,
    minAccuracy: 95,
    isExam: true,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "Elite typists do not think about individual letters or symbols. Their minds process complete words and code blocks in rhythmic pulses, achieving effortless speed above 50 WPM with flawless precision.",
    learn: {
      concept: "Stage 9 Gateway Certification (53 WPM Milestone)",
      explanation: "This assessment certifies that you have broken through the 50 WPM barrier into the top tier of global touch typists. Achieving 53 WPM with >= 95% accuracy officially unlocks Stage 10: Grandmaster Touch Typing Mastery (Lessons 136–150).",
      tips: [
        "Trust your fingers completely; do not look down at the keyboard even once.",
        "Keep breathing calm and even throughout the test.",
        "Let your eyes glide ahead of your fingers."
      ]
    },
    demonstration: {
      activeKeys: ["E", "T", ",", ".", "0", "5"],
      primaryFinger: "Grandmaster Touch Typing Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Sit upright, breathe calmly, and strike each key with crisp, centered taps."
    },
    guidedDrills: [
      { id: "135-g1", title: "Exam Warmup: Mental Pulses", text: "Elite typists do not think about individual letters." },
      { id: "135-g2", title: "Exam Warmup: Rhythmic Cadence", text: "Their minds process complete words and code blocks." }
    ],
    independentDrills: [
      { id: "135-i1", title: "Pre-Exam Simulation", text: "Elite typists do not think about individual letters or symbols. Their minds process complete words and code blocks in rhythmic pulses, achieving effortless speed above 50 WPM with flawless precision." }
    ],
    finalChallenge: {
      text: "Elite typists do not think about individual letters or symbols. Their minds process complete words and code blocks in rhythmic pulses, achieving effortless speed above 50 WPM with flawless precision.",
      targetWpm: 53,
      minAccuracy: 95
    }
  }
];
