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

export const STAGE_10_LESSONS: Lesson[] = [
  // ==========================================
  // LESSON 136
  // ==========================================
  {
    id: 136,
    stageId: 10,
    lessonNumber: 1,
    title: "Lesson L-136: Screenplay Scene Heading & Establishing Shot",
    instructions: "Type cinematic master scene headings combining sluglines, locations, and time of day.",
    targetWpm: 53,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "FADE IN: EXT. CYBERNETIC ROOFTOP - MIDNIGHT. Rain streaks down the neon glass as sirens echo below.",
    learn: {
      concept: "Cinematic Scene Slugging & Atmosphere",
      explanation: "Screenplays open with capitalized scene headings (sluglines) specifying camera perspective (EXT. for exterior, INT. for interior), location, and time of day. Typing sluglines conditions rapid switching between capitalized camera commands and descriptive prose.",
      tips: [
        "Strike the colon (:) after FADE IN smoothly with Left Shift + semicolon.",
        "Transition naturally from all-caps scene headers into lowercase atmospheric prose."
      ]
    },
    demonstration: {
      activeKeys: ["F", "A", "D", "E", ":", ".", "-"],
      primaryFinger: "Screenplay Slugline Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover lightly; eyes glide ahead to absorb entire visual clauses."
    },
    guidedDrills: [
      { id: "136-g1", title: "Scene Slugline", text: "FADE IN: EXT. CYBERNETIC ROOFTOP - MIDNIGHT." },
      { id: "136-g2", title: "Atmospheric Visual", text: "Rain streaks down neon glass as sirens echo." }
    ],
    independentDrills: [
      { id: "136-i1", title: "Complete Establishing Shot", text: "FADE IN: EXT. CYBERNETIC ROOFTOP - MIDNIGHT. Rain streaks down the neon glass as sirens echo below." }
    ],
    finalChallenge: {
      text: "FADE IN: EXT. CYBERNETIC ROOFTOP - MIDNIGHT. Rain streaks down the neon glass as sirens echo below.",
      targetWpm: 53,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 137
  // ==========================================
  {
    id: 137,
    stageId: 10,
    lessonNumber: 2,
    title: "Lesson L-137: Director's Camera Movement & Lens Framing",
    instructions: "Type camera motions and optical focal lengths with steady rhythmic momentum.",
    targetWpm: 54,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "PAN LEFT across the skyline: an anamorphic 35mm lens catches golden flares slicing through wet fog.",
    learn: {
      concept: "Visual Cinematography Language",
      explanation: "Cinematographers describe camera motion with directional verbs (PAN, TILT, TRACK, DOLLY) and technical lens specifications (anamorphic 35mm). This exercises colon pauses and number-unit transitions.",
      tips: [
        "Type '35mm' smoothly without pausing before the numbers.",
        "Maintain upright, poised posture with relaxed shoulders."
      ]
    },
    demonstration: {
      activeKeys: ["P", "A", "N", ":", "3", "5", "m"],
      primaryFinger: "Cinematography Direction Engine",
      anchorKeys: ["f", "j"],
      postureTip: "Fingers glide across numbers and letters without dragging on the desk."
    },
    guidedDrills: [
      { id: "137-g1", title: "Camera Move", text: "PAN LEFT across the skyline;" },
      { id: "137-g2", title: "Lens Texture", text: "anamorphic 35mm lens catches golden flares." }
    ],
    independentDrills: [
      { id: "137-i1", title: "Full Cinematic Pan Shot", text: "PAN LEFT across the skyline: an anamorphic 35mm lens catches golden flares slicing through wet fog." }
    ],
    finalChallenge: {
      text: "PAN LEFT across the skyline: an anamorphic 35mm lens catches golden flares slicing through wet fog.",
      targetWpm: 54,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 138
  // ==========================================
  {
    id: 138,
    stageId: 10,
    lessonNumber: 3,
    title: "Lesson L-138: Understated Dialogue & Dramatic Suspense",
    instructions: "Type quoted film dialogue with natural character attribution and parenthetical pacing.",
    targetWpm: 54,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "\"If we cross this bridge tonight, there is no turning back,\" Maya whispered into her encrypted radio.",
    learn: {
      concept: "Dramatic Dialogue Formatting",
      explanation: "In screenwriting, high-tension dialogue combines quotation marks, internal commas, capitalized names, and whispered vocal directions. Your pinky should snap to the quote key without hesitation.",
      tips: [
        "Strike the open quote (\") and close quote cleanly with Left Shift + quote.",
        "Keep your rhythm continuous through the comma inside the quotes."
      ]
    },
    demonstration: {
      activeKeys: ["\"", ",", "M", "a", "y"],
      primaryFinger: "Dialogue & Script Punctuation",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover comfortably; eyes track one full word ahead."
    },
    guidedDrills: [
      { id: "138-g1", title: "Dialogue Line 1", text: "\"If we cross this bridge tonight,\"" },
      { id: "138-g2", title: "Attribution Tag", text: "\"there is no turning back,\" Maya whispered." }
    ],
    independentDrills: [
      { id: "138-i1", title: "Complete Suspense Beat", text: "\"If we cross this bridge tonight, there is no turning back,\" Maya whispered into her encrypted radio." }
    ],
    finalChallenge: {
      text: "\"If we cross this bridge tonight, there is no turning back,\" Maya whispered into her encrypted radio.",
      targetWpm: 54,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 139
  // ==========================================
  {
    id: 139,
    stageId: 10,
    lessonNumber: 4,
    title: "Lesson L-139: High-Velocity Action Beats & Fast Pacing",
    instructions: "Type fast-paced action cuts with exclamation marks, speed figures, and sharp sentences.",
    targetWpm: 55,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "CUT TO: The twin turbo roars. Tires screech across wet asphalt at 120 MPH. Chase sequence engaged!",
    learn: {
      concept: "Action Beats & Velocity Writing",
      explanation: "Action sequences use short, rapid sentences to simulate fast editing cuts. Combining speed numbers (120 MPH) with exclamation marks (!) forces your hands to keep pace with adrenaline-filled storytelling.",
      tips: [
        "Do not pause at periods; launch straight into the next short sentence.",
        "Strike the exclamation point (!) firmly with Right Shift + 1."
      ]
    },
    demonstration: {
      activeKeys: ["C", "U", "T", ":", "1", "2", "0", "!"],
      primaryFinger: "Action Velocity Engine",
      anchorKeys: ["f", "j"],
      postureTip: "Palms stay level and floating as fingers execute rapid keystroke bursts."
    },
    guidedDrills: [
      { id: "139-g1", title: "Action Cut", text: "CUT TO: The twin turbo roars." },
      { id: "139-g2", title: "Vehicle Speed", text: "Tires screech at 120 MPH; chase engaged!" }
    ],
    independentDrills: [
      { id: "139-i1", title: "Full Action Chase Sequence", text: "CUT TO: The twin turbo roars. Tires screech across wet asphalt at 120 MPH. Chase sequence engaged!" }
    ],
    finalChallenge: {
      text: "CUT TO: The twin turbo roars. Tires screech across wet asphalt at 120 MPH. Chase sequence engaged!",
      targetWpm: 55,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 140
  // ==========================================
  {
    id: 140,
    stageId: 10,
    lessonNumber: 5,
    title: "Lesson L-140: The Visual Montage Sequence",
    instructions: "Type sequential numbered film montage beats with parenthetical numbering and time codes.",
    targetWpm: 55,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "SERIES OF SHOTS: 1) Coffee steaming at 3:00 AM. 2) Fingers dancing on mechanical keys. 3) System unlocked.",
    learn: {
      concept: "Montage Construction & Numbered Sequences",
      explanation: "Montages compress time through quick visual beats (1) ... 2) ... 3)). Coordinating closing parentheses after numbers while typing narrative action requires high-level finger independence.",
      tips: [
        "Strike '1)' and '2)' fluidly using Left Shift + 0 for the closing parenthesis.",
        "Keep your cadence continuous across numbered visual beats."
      ]
    },
    demonstration: {
      activeKeys: ["1", ")", "2", ")", "3", ")", ":"],
      primaryFinger: "Montage Sequence Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Right ring and pinky alternate smoothly for numbers and parentheses."
    },
    guidedDrills: [
      { id: "140-g1", title: "Montage Beat 1", text: "SERIES OF SHOTS: 1) Coffee steaming at 3:00 AM." },
      { id: "140-g2", title: "Montage Beat 2", text: "2) Fingers dancing on mechanical keys." }
    ],
    independentDrills: [
      { id: "140-i1", title: "Full Cinematic Montage", text: "SERIES OF SHOTS: 1) Coffee steaming at 3:00 AM. 2) Fingers dancing on mechanical keys. 3) System unlocked." }
    ],
    finalChallenge: {
      text: "SERIES OF SHOTS: 1) Coffee steaming at 3:00 AM. 2) Fingers dancing on mechanical keys. 3) System unlocked.",
      targetWpm: 55,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 141
  // ==========================================
  {
    id: 141,
    stageId: 10,
    lessonNumber: 6,
    title: "Lesson L-141: Atmospheric Worldbuilding & Sensory Detail",
    instructions: "Type rich, descriptive environmental textures with evocative sensory imagery.",
    targetWpm: 56,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "Thick sea fog rolled over the harbor like cold silk. Distant foghorns echoed beneath towering iron cranes.",
    learn: {
      concept: "Sensory Immersion & Prose Rhythm",
      explanation: "Great cinema relies on atmospheric mood. Words like 'harbor', 'cold silk', 'foghorns', and 'towering' flow naturally across alternating hands, allowing your mind to visualize the scene while typing.",
      tips: [
        "Visualize the image in your mind as you type each word.",
        "Maintain light, responsive keystrokes without wrist tension."
      ]
    },
    demonstration: {
      activeKeys: ["T", "D", "f", "h", "b"],
      primaryFinger: "Atmospheric Visualizer Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Sit upright, breathe calmly, and let fingers dance across the keys."
    },
    guidedDrills: [
      { id: "141-g1", title: "Harbor Fog", text: "Thick sea fog rolled over the harbor." },
      { id: "141-g2", title: "Echoing Cranes", text: "Distant foghorns echoed beneath towering cranes." }
    ],
    independentDrills: [
      { id: "141-i1", title: "Full Atmospheric Prose", text: "Thick sea fog rolled over the harbor like cold silk. Distant foghorns echoed beneath towering iron cranes." }
    ],
    finalChallenge: {
      text: "Thick sea fog rolled over the harbor like cold silk. Distant foghorns echoed beneath towering iron cranes.",
      targetWpm: 56,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 142
  // ==========================================
  {
    id: 142,
    stageId: 10,
    lessonNumber: 7,
    title: "Lesson L-142: The Plot Twist & Narrative Flashback",
    instructions: "Type narrative revelations and flashback transitions with dramatic cadence.",
    targetWpm: 56,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "FLASHBACK: The classified dossier was never stolen. It was signed in plain sight ten years ago in Vienna.",
    learn: {
      concept: "Dramatic Reversal & Chronological Shifting",
      explanation: "Screenplay flashbacks reframe the entire story. Typing dramatic reveals trains your fingers to sustain rhythm when sudden plot pivots shift capitalization and sentence structures.",
      tips: [
        "Type 'FLASHBACK:' in bold, confident keystrokes.",
        "Keep moving smoothly through historical years and European cities."
      ]
    },
    demonstration: {
      activeKeys: ["F", "L", "A", "S", "H", ":", "V"],
      primaryFinger: "Narrative Revelation Cadence",
      anchorKeys: ["f", "j"],
      postureTip: "Float hands lightly and sustain continuous forward momentum."
    },
    guidedDrills: [
      { id: "142-g1", title: "Flashback Slugline", text: "FLASHBACK: The dossier was never stolen." },
      { id: "142-g2", title: "The Twist", text: "Signed in plain sight ten years ago in Vienna." }
    ],
    independentDrills: [
      { id: "142-i1", title: "Complete Plot Revelation", text: "FLASHBACK: The classified dossier was never stolen. It was signed in plain sight ten years ago in Vienna." }
    ],
    finalChallenge: {
      text: "FLASHBACK: The classified dossier was never stolen. It was signed in plain sight ten years ago in Vienna.",
      targetWpm: 56,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 143
  // ==========================================
  {
    id: 143,
    stageId: 10,
    lessonNumber: 8,
    title: "Lesson L-143: Film Noir Voiceover Narration",
    instructions: "Type atmospheric voiceover monologues with parenthetical audio cues and poetic cynicism.",
    targetWpm: 57,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "NARRATOR (V.O.): In a city built on neon promises, silence is the only currency that never depreciates.",
    learn: {
      concept: "Voiceover (V.O.) Monologue Cadence",
      explanation: "Film noir voiceovers use parenthetical audio tags (V.O.) and philosophical phrasing. Shifting between capital acronyms inside parentheses and poetic prose builds total keyboard fluency.",
      tips: [
        "Type '(V.O.):' cleanly using parentheses and colon without stopping.",
        "Maintain a steady, thoughtful cadence."
      ]
    },
    demonstration: {
      activeKeys: ["N", "(", "V", ".", "O", ")", ":"],
      primaryFinger: "Voiceover Script Synthesizer",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover comfortably; eyes track one full word ahead."
    },
    guidedDrills: [
      { id: "143-g1", title: "Voiceover Tag", text: "NARRATOR (V.O.): In a city of neon promises," },
      { id: "143-g2", title: "Philosophical Line", text: "silence is the only currency that never fades." }
    ],
    independentDrills: [
      { id: "143-i1", title: "Complete Noir Monologue", text: "NARRATOR (V.O.): In a city built on neon promises, silence is the only currency that never depreciates." }
    ],
    finalChallenge: {
      text: "NARRATOR (V.O.): In a city built on neon promises, silence is the only currency that never depreciates.",
      targetWpm: 57,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 144
  // ==========================================
  {
    id: 144,
    stageId: 10,
    lessonNumber: 9,
    title: "Lesson L-144: High-Stakes Heist Countdown",
    instructions: "Type time-critical heist communications with timestamps (00:00:15) and emergency commands.",
    targetWpm: 57,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "MISSION SYNC: \"Countdown at 00:00:15. Override the mainframe firewall and hold the elevator doors!\"",
    learn: {
      concept: "Synchronized Countdown Timestamps",
      explanation: "Thriller climaxes weave digital countdown clocks (00:00:15) with quotes and urgent commands. Typing colons between numbers without looking down is the hallmark of an advanced typist.",
      tips: [
        "Alternate zero (0) and colon (:) with rhythmic precision.",
        "Strike the closing exclamation and quotation mark cleanly."
      ]
    },
    demonstration: {
      activeKeys: ["0", ":", "1", "5", "\"", "!"],
      primaryFinger: "Timestamp & Heist Execution",
      anchorKeys: ["f", "j"],
      postureTip: "Sit upright, breathe calmly, and strike each key with centered taps."
    },
    guidedDrills: [
      { id: "144-g1", title: "Digital Countdown", text: "MISSION SYNC: \"Countdown at 00:00:15.\"" },
      { id: "144-g2", title: "Firewall Breach", text: "\"Override firewall and hold elevator doors!\"" }
    ],
    independentDrills: [
      { id: "144-i1", title: "Full Heist Countdown", text: "MISSION SYNC: \"Countdown at 00:00:15. Override the mainframe firewall and hold the elevator doors!\"" }
    ],
    finalChallenge: {
      text: "MISSION SYNC: \"Countdown at 00:00:15. Override the mainframe firewall and hold the elevator doors!\"",
      targetWpm: 57,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 145
  // ==========================================
  {
    id: 145,
    stageId: 10,
    lessonNumber: 10,
    title: "Lesson L-145: The Orchestral Symphony Climax",
    instructions: "Type dramatic musical crescendos and visual resolution with grand, flowing prose.",
    targetWpm: 58,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "CRESCENDO: Golden light pierces stained glass. Violins soar as the puzzle pieces finally lock into place.",
    learn: {
      concept: "Symphonic Pacing & Crescendo",
      explanation: "The climax of a film matches visual beauty with orchestral intensity. Typing words like 'CRESCENDO', 'pierces', 'stained glass', and 'violins' tests wide-span bilateral coordination.",
      tips: [
        "Let your fingers flow across the keyboard like playing a piano.",
        "Keep breathing deep and calm to maintain peak mental focus."
      ]
    },
    demonstration: {
      activeKeys: ["C", "R", "E", ":", "V", "g"],
      primaryFinger: "Orchestral Harmony Engine",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover comfortably; eyes track one full word ahead."
    },
    guidedDrills: [
      { id: "145-g1", title: "Golden Light", text: "CRESCENDO: Golden light pierces stained glass." },
      { id: "145-g2", title: "Puzzle Pieces", text: "Violins soar as all puzzle pieces lock in place." }
    ],
    independentDrills: [
      { id: "145-i1", title: "Full Symphonic Climax", text: "CRESCENDO: Golden light pierces stained glass. Violins soar as the puzzle pieces finally lock into place." }
    ],
    finalChallenge: {
      text: "CRESCENDO: Golden light pierces stained glass. Violins soar as the puzzle pieces finally lock into place.",
      targetWpm: 58,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 146
  // ==========================================
  {
    id: 146,
    stageId: 10,
    lessonNumber: 11,
    title: "Lesson L-146: Character Arc & Emotional Resolution",
    instructions: "Type reflective post-climax prose with gentle cadence and steady touch memory.",
    targetWpm: 58,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "He closed his worn leather journal. For the first time in ten years, the storm over the valley had cleared.",
    learn: {
      concept: "Emotional Denouement & Calm Cadence",
      explanation: "After intense action comes character resolution. Relaxing your fingers into a steady, calm tempo builds the sustainable speed needed for long typing sessions.",
      tips: [
        "Do not rush; let accurate, steady keystrokes produce effortless speed.",
        "Feel the gentle bounce of each mechanical switch."
      ]
    },
    demonstration: {
      activeKeys: ["H", "F", ".", ","],
      primaryFinger: "Reflective Resolution Cadence",
      anchorKeys: ["f", "j"],
      postureTip: "Float hands lightly and sustain continuous forward momentum."
    },
    guidedDrills: [
      { id: "146-g1", title: "Leather Journal", text: "He closed his worn leather journal." },
      { id: "146-g2", title: "Storm Clearing", text: "The long storm over the valley had cleared." }
    ],
    independentDrills: [
      { id: "146-i1", title: "Complete Emotional Resolution", text: "He closed his worn leather journal. For the first time in ten years, the storm over the valley had cleared." }
    ],
    finalChallenge: {
      text: "He closed his worn leather journal. For the first time in ten years, the storm over the valley had cleared.",
      targetWpm: 58,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 147
  // ==========================================
  {
    id: 147,
    stageId: 10,
    lessonNumber: 12,
    title: "Lesson L-147: Production Movie Set Call Sheet & Clapperboard",
    instructions: "Type live film set commands with scene numbers, sound roll calls, and director cues.",
    targetWpm: 59,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "CALL SHEET - SCENE 84: \"Sound rolling, camera speed, marker set, take two... and ACTION!\"",
    learn: {
      concept: "Live Film Production Set Protocol",
      explanation: "On a movie set, the Assistant Director and script supervisor log takes using hyphens, scene numbers, quotes, ellipses (...), and director commands. This drill sharpens symbol precision under speed.",
      tips: [
        "Strike the three periods (...) in rapid succession without pausing.",
        "Hold Right Shift for the capitalized 'ACTION!' ending."
      ]
    },
    demonstration: {
      activeKeys: ["-", ":", "\"", ".", "!"],
      primaryFinger: "Production Set Protocol Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Hands hover lightly over the keyboard as fingers alternate reaches."
    },
    guidedDrills: [
      { id: "147-g1", title: "Call Sheet Slug", text: "CALL SHEET - SCENE 84:" },
      { id: "147-g2", title: "Clapperboard Take", text: "\"Sound rolling, camera speed, marker set, ACTION!\"" }
    ],
    independentDrills: [
      { id: "147-i1", title: "Complete Studio Production Call", text: "CALL SHEET - SCENE 84: \"Sound rolling, camera speed, marker set, take two... and ACTION!\"" }
    ],
    finalChallenge: {
      text: "CALL SHEET - SCENE 84: \"Sound rolling, camera speed, marker set, take two... and ACTION!\"",
      targetWpm: 59,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 148
  // ==========================================
  {
    id: 148,
    stageId: 10,
    lessonNumber: 13,
    title: "Lesson L-148: Golden Hour Highway & Dissolve",
    instructions: "Type expansive horizon vistas and optical dissolves with sweeping, elegant rhythm.",
    targetWpm: 59,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "SLOW DISSOLVE TO: Dawn breaking over golden mountain ridges. An open highway stretches into infinity.",
    learn: {
      concept: "Visual Transition & Open Horizons",
      explanation: "Dissolves signify passage of time and open beginnings. Typing poetic cinematography prose with colons and capitalization reinforces smooth cross-row finger transitions.",
      tips: [
        "Strike the colon (:) with Left Shift and glide into the dawn imagery.",
        "Breathe naturally and let your fingers dance across the keys."
      ]
    },
    demonstration: {
      activeKeys: ["S", "D", ":", ".", "A"],
      primaryFinger: "Golden Horizon Visualizer",
      anchorKeys: ["f", "j"],
      postureTip: "Sit upright, breathe calmly, and maintain clean typing rhythm."
    },
    guidedDrills: [
      { id: "148-g1", title: "Slow Dissolve", text: "SLOW DISSOLVE TO: Dawn over mountain ridges." },
      { id: "148-g2", title: "Open Highway", text: "An open highway stretches into infinity." }
    ],
    independentDrills: [
      { id: "148-i1", title: "Full Horizon Dissolve Shot", text: "SLOW DISSOLVE TO: Dawn breaking over golden mountain ridges. An open highway stretches into infinity." }
    ],
    finalChallenge: {
      text: "SLOW DISSOLVE TO: Dawn breaking over golden mountain ridges. An open highway stretches into infinity.",
      targetWpm: 59,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 149
  // ==========================================
  {
    id: 149,
    stageId: 10,
    lessonNumber: 14,
    title: "Lesson L-149: End Credits & Musical Score Outro",
    instructions: "Type cinematic closing title credits and musical chords as you prepare for final graduation.",
    targetWpm: 60,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "FADE TO BLACK. Title theme in D minor swells. Directed by vision; typed with absolute mastery.",
    learn: {
      concept: "Final Film Outro & Milestone Focus",
      explanation: "As the film fades to black and the theme music swells, you have traveled from finding the F and J bumps in Lesson 1 to commanding every single letter, number, and developer symbol at 60 WPM.",
      tips: [
        "Embrace your speed; you are now in the top 5% of all computer users globally.",
        "Prepare your mind for the 150-lesson Grandmaster Gateway Exam."
      ]
    },
    demonstration: {
      activeKeys: ["F", "B", ";", ".", "D"],
      primaryFinger: "Cinematic Outro Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Float hands lightly and sustain continuous forward momentum."
    },
    guidedDrills: [
      { id: "149-g1", title: "Fade to Black", text: "FADE TO BLACK. Title theme in D minor swells." },
      { id: "149-g2", title: "Mastery Tag", text: "Directed by vision; typed with mastery." }
    ],
    independentDrills: [
      { id: "149-i1", title: "Complete Cinematic Credit Sequence", text: "FADE TO BLACK. Title theme in D minor swells. Directed by vision; typed with absolute mastery." }
    ],
    finalChallenge: {
      text: "FADE TO BLACK. Title theme in D minor swells. Directed by vision; typed with absolute mastery.",
      targetWpm: 60,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 150
  // ==========================================
  {
    id: 150,
    stageId: 10,
    lessonNumber: 15,
    title: "Lesson L-150: The Grandmaster Touch Typing Graduation Exam",
    instructions: "Complete the ultimate 150-Lesson Grandmaster Graduation Exam reaching 60 WPM with 95% accuracy.",
    targetWpm: 60,
    minAccuracy: 95,
    isExam: true,
    allowBackspace: true,
    allowedKeys: ALL_KEYS,
    text: "THE FINAL REEL: From home-row anchors to cinematic storytelling, one hundred and fifty lessons are complete. Fingers fly like light across the keyboard at sixty words per minute. You have mastered the machine.",
    learn: {
      concept: "The 150-Lesson Grandmaster Touch Typing Certification",
      explanation: "Congratulations! You stand at the summit of TypePerfectly. Over 150 structured lessons, you conquered home row reaches, top-tier vowels, bottom-row anchors, capitalization, numbers, developer symbols, and complex prose. Typing at 60 WPM with 95%+ accuracy officially confers the title of Grandmaster Touch Typist.",
      tips: [
        "Trust your muscle memory completely; do not look down at your hands.",
        "Breathe calm, steady breaths and let words flow like water.",
        "Finish strong with flawless precision."
      ]
    },
    demonstration: {
      activeKeys: [
        "A", "S", "D", "F", "G", "H", "J", "K", "L", ";",
        "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P",
        "Z", "X", "C", "V", "B", "N", "M", ",", ".", "/"
      ],
      primaryFinger: "The Complete Grandmaster Ten-Finger Symphony",
      anchorKeys: ["f", "j"],
      postureTip: "Sit tall, breathe with pride, and let your fingers fly across the keys."
    },
    guidedDrills: [
      { id: "150-g1", title: "Final Reel Prelude", text: "THE FINAL REEL: From home-row anchors to cinema," },
      { id: "150-g2", title: "One Hundred & Fifty", text: "one hundred and fifty lessons are complete." }
    ],
    independentDrills: [
      { id: "150-i1", title: "Grandmaster Pre-Exam Simulation", text: "THE FINAL REEL: From home-row anchors to cinematic storytelling, one hundred and fifty lessons are complete. Fingers fly like light across the keyboard at sixty words per minute. You have mastered the machine." }
    ],
    finalChallenge: {
      text: "THE FINAL REEL: From home-row anchors to cinematic storytelling, one hundred and fifty lessons are complete. Fingers fly like light across the keyboard at sixty words per minute. You have mastered the machine.",
      targetWpm: 60,
      minAccuracy: 95
    }
  }
];
