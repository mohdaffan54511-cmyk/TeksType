import { Lesson } from "../types/lessonTypes";

const BASE_ALPHABET = [
  "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
  "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
  "v", "m", "c", ",", "b", "n", ".", "x", "z", "/", " "
];

// Helper array for all 26 capital letters (prevents line-truncation build errors)
const ALL_CAPS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export const STAGE_5_LESSONS: Lesson[] = [
  // ==========================================
  // LESSON 61
  // ==========================================
  {
    id: 61,
    stageId: 5,
    lessonNumber: 1,
    title: "Lesson L-61: Left Shift + Right-Hand Home Keys (J, K, L)",
    instructions: "Hold down Left Shift with your left pinky, tap J, K, or L with your right hand, then release Shift.",
    targetWpm: 26,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_ALPHABET, "J", "K", "L"],
    text: "J K L J K L Joy Jan Ken Kim Lee Leo Jack Jill Kate Luke",
    learn: {
      concept: "The Bilateral Shift Rule (Left Shift)",
      explanation: "To capitalize any letter typed by your right hand, your left pinky must press and hold Left Shift. Never use the same hand to press Shift and the letter key. Release Shift immediately after the keystroke.",
      tips: [
        "Depress Left Shift with your left pinky before striking the right-hand key.",
        "Release Left Shift as soon as the capital letter registers.",
        "Keep your right hand floating naturally over the home row."
      ]
    },
    demonstration: {
      activeKeys: ["Shift", "j", "k", "l"],
      primaryFinger: "Left Pinky (Left Shift) + Right Hand (J, K, L)",
      anchorKeys: ["f", "j"],
      postureTip: "Hold Left Shift with your left pinky while your right hand strikes J, K, or L."
    },
    guidedDrills: [
      { id: "61-g1", title: "Shift Anchor Isolation", text: "J K L J K L Joy Jan" },
      { id: "61-g2", title: "Proper Names with J, K, L", text: "Ken Kim Lee Leo Jack Jill Kate Luke" }
    ],
    independentDrills: [
      { id: "61-i1", title: "Right Home Capitalization Flow", text: "Joy Jan Ken Kim Lee Leo Jack Jill Kate Luke Joy Jan Ken" }
    ],
    finalChallenge: {
      text: "J K L J K L Joy Jan Ken Kim Lee Leo Jack Jill Kate Luke",
      targetWpm: 26,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 62
  // ==========================================
  {
    id: 62,
    stageId: 5,
    lessonNumber: 2,
    title: "Lesson L-62: Right Shift + Left-Hand Home Keys (F, D, S, A)",
    instructions: "Hold down Right Shift with your right pinky, tap F, D, S, or A with your left hand, then release Shift.",
    targetWpm: 26,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_ALPHABET, "J", "K", "L", "F", "D", "S", "A"],
    text: "F D S A F D S A Fay Dan Sam Ann Frank Dave Sara Alex",
    learn: {
      concept: "The Bilateral Shift Rule (Right Shift)",
      explanation: "To capitalize any letter typed by your left hand, your right pinky must press and hold Right Shift. This opposite-hand technique maintains hand balance and typing speed.",
      tips: [
        "Depress Right Shift with your right pinky before striking the left-hand key.",
        "Do not twist your wrists; extend the pinky smoothly.",
        "Return both hands to their home keys immediately after capitalizing."
      ]
    },
    demonstration: {
      activeKeys: ["Shift", "f", "d", "s", "a"],
      primaryFinger: "Right Pinky (Right Shift) + Left Hand (F, D, S, A)",
      anchorKeys: ["f", "j"],
      postureTip: "Hold Right Shift with your right pinky while your left hand strikes F, D, S, or A."
    },
    guidedDrills: [
      { id: "62-g1", title: "Right Shift Isolation", text: "F D S A F D S A Fay Dan" },
      { id: "62-g2", title: "Left Home Proper Names", text: "Sam Ann Frank Dave Sara Alex" }
    ],
    independentDrills: [
      { id: "62-i1", title: "Left Home Capitalization Flow", text: "Fay Dan Sam Ann Frank Dave Sara Alex Fay Dan Sam Ann" }
    ],
    finalChallenge: {
      text: "F D S A F D S A Fay Dan Sam Ann Frank Dave Sara Alex",
      targetWpm: 26,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 63
  // ==========================================
  {
    id: 63,
    stageId: 5,
    lessonNumber: 3,
    title: "Lesson L-63: Bilateral Home Capitalization & Proper Names",
    instructions: "Coordinate both Shift keys seamlessly across alternating proper names and clauses.",
    targetWpm: 27,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_ALPHABET, "J", "K", "L", "F", "D", "S", "A"],
    text: "Dan and Jan; Sam and Kate; Dave saw Lee; Frank met Jill;",
    learn: {
      concept: "Bilateral Shift Handoff",
      explanation: "Alternating between Left Shift and Right Shift requires rapid mental switching. When you see 'Dan', your right pinky prepares Right Shift; when you see 'Jan', your left pinky prepares Left Shift.",
      tips: [
        "Think of Shift as an opposite-hand anchor.",
        "Maintain rhythm through spaces and semicolons."
      ]
    },
    demonstration: {
      activeKeys: ["Shift", "d", "j", "s", "k", "f", "l"],
      primaryFinger: "Both Pinkies (Alternating Left & Right Shift)",
      anchorKeys: ["f", "j"],
      postureTip: "Pinkies alternate Shift duties effortlessly as names change."
    },
    guidedDrills: [
      { id: "63-g1", title: "Name Pairs", text: "Dan and Jan; Sam and Kate;" },
      { id: "63-g2", title: "Sentence Pairs", text: "Dave saw Lee; Frank met Jill;" }
    ],
    independentDrills: [
      { id: "63-i1", title: "Bilateral Home Synthesis", text: "Dan and Jan; Sam and Kate; Dave saw Lee; Frank met Jill;" }
    ],
    finalChallenge: {
      text: "Dan and Jan; Sam and Kate; Dave saw Lee; Frank met Jill;",
      targetWpm: 27,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 64
  // ==========================================
  {
    id: 64,
    stageId: 5,
    lessonNumber: 4,
    title: "Lesson L-64: Left Shift + Right-Hand Top Keys (U, I, O, P, Y)",
    instructions: "Hold Left Shift while striking right-hand top row keys (U, I, O, P, Y).",
    targetWpm: 27,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_ALPHABET, "J", "K", "L", "F", "D", "S", "A", "U", "I", "O", "P", "Y"],
    text: "U I O P Y Utah Iowa Oslo Paris York Union Peter Ivan Owen",
    learn: {
      concept: "Left Shift Top-Row Extension",
      explanation: "Capitalizing right-hand top keys requires holding Left Shift with the left pinky while your right hand reaches upward to U, I, O, P, or Y. Keep your left hand stable.",
      tips: [
        "Do not allow the left hand to twist inward while holding Left Shift.",
        "Reach smoothly with the right finger to the top row."
      ]
    },
    demonstration: {
      activeKeys: ["Shift", "u", "i", "o", "p", "y"],
      primaryFinger: "Left Pinky (Left Shift) + Right Top Row",
      anchorKeys: ["f", "j"],
      postureTip: "Keep Left Shift held down firmly until the right-hand top key is struck."
    },
    guidedDrills: [
      { id: "64-g1", title: "Top Key Shift Isolation", text: "U I O P Y Utah Iowa" },
      { id: "64-g2", title: "Geographic & Proper Names", text: "Oslo Paris York Union Peter Ivan Owen" }
    ],
    independentDrills: [
      { id: "64-i1", title: "Right Top Capitalization Flow", text: "Utah Iowa Oslo Paris York Union Peter Ivan Owen Utah Iowa" }
    ],
    finalChallenge: {
      text: "U I O P Y Utah Iowa Oslo Paris York Union Peter Ivan Owen",
      targetWpm: 27,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 65
  // ==========================================
  {
    id: 65,
    stageId: 5,
    lessonNumber: 5,
    title: "Lesson L-65: Right Shift + Left-Hand Top Keys (R, E, W, Q, T)",
    instructions: "Hold Right Shift while striking left-hand top row keys (R, E, W, Q, T).",
    targetWpm: 28,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_ALPHABET, "J", "K", "L", "F", "D", "S", "A", "U", "I", "O", "P", "Y", "R", "E", "W", "Q", "T"],
    text: "R E W Q T Rome Emma Wade Queen Tom Ryan Eric Wayne Tyler",
    learn: {
      concept: "Right Shift Top-Row Extension",
      explanation: "Holding Right Shift with your right pinky allows your left hand to reach upward freely to strike R, E, W, Q, or T without hand tension.",
      tips: [
        "Hold Right Shift firmly with the right pinky pad.",
        "Return the left hand immediately to home keys after the strike."
      ]
    },
    demonstration: {
      activeKeys: ["Shift", "r", "e", "w", "q", "t"],
      primaryFinger: "Right Pinky (Right Shift) + Left Top Row",
      anchorKeys: ["f", "j"],
      postureTip: "Hold Right Shift down firmly while your left hand reaches up to strike R, E, W, Q, or T."
    },
    guidedDrills: [
      { id: "65-g1", title: "Left Top Shift Isolation", text: "R E W Q T Rome Emma" },
      { id: "65-g2", title: "Left Top Names", text: "Wade Queen Tom Ryan Eric Wayne Tyler" }
    ],
    independentDrills: [
      { id: "65-i1", title: "Left Top Capitalization Flow", text: "Rome Emma Wade Queen Tom Ryan Eric Wayne Tyler Rome Emma" }
    ],
    finalChallenge: {
      text: "R E W Q T Rome Emma Wade Queen Tom Ryan Eric Wayne Tyler",
      targetWpm: 28,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 66
  // ==========================================
  {
    id: 66,
    stageId: 5,
    lessonNumber: 6,
    title: "Lesson L-66: Global Cities & Geographical Proper Nouns",
    instructions: "Type world capital cities and states using rapid bilateral Shift handoffs and commas.",
    targetWpm: 28,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_ALPHABET, "J", "K", "L", "F", "D", "S", "A", "U", "I", "O", "P", "Y", "R", "E", "W", "Q", "T"],
    text: "Rome, Paris, Tokyo, York, Oslo, Quito, Texas, Peru, Iowa.",
    learn: {
      concept: "Geographical Noun Cadence",
      explanation: "Geographic writing combines capital letters with commas and periods. Fluidly shifting hands for each new word builds elite typist muscle memory.",
      tips: [
        "Release Shift immediately after the first letter of each city.",
        "Strike the comma and tap spacebar in one smooth rhythm."
      ]
    },
    demonstration: {
      activeKeys: ["r", "p", "t", "y", "o", "q", ",", "."],
      primaryFinger: "Bilateral Shift Across Proper Nouns",
      anchorKeys: ["f", "j"],
      postureTip: "Pinkies tap Shift smoothly without pausing the flow of words."
    },
    guidedDrills: [
      { id: "66-g1", title: "European Cities", text: "Rome, Paris, Tokyo, York, Oslo," },
      { id: "66-g2", title: "Americas & Beyond", text: "Quito, Texas, Peru, Iowa." }
    ],
    independentDrills: [
      { id: "66-i1", title: "Complete Global City Roster", text: "Rome, Paris, Tokyo, York, Oslo, Quito, Texas, Peru, Iowa." }
    ],
    finalChallenge: {
      text: "Rome, Paris, Tokyo, York, Oslo, Quito, Texas, Peru, Iowa.",
      targetWpm: 28,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 67
  // ==========================================
  {
    id: 67,
    stageId: 5,
    lessonNumber: 7,
    title: "Lesson L-67: Left Shift + Right-Hand Bottom Keys (M, N)",
    instructions: "Hold Left Shift with your left pinky while curling right index to M or N.",
    targetWpm: 28,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_ALPHABET, "J", "K", "L", "F", "D", "S", "A", "U", "I", "O", "P", "Y", "R", "E", "W", "Q", "T", "M", "N"],
    text: "M N M N Mary Mark Mike Nick Nina Miami Milan Norway Nepal",
    learn: {
      concept: "Left Shift Bottom-Row Extension (M & N)",
      explanation: "To capitalize M or N, your left pinky anchors Left Shift while your right index finger curls downward to strike M or N.",
      tips: [
        "Do not collapse your right wrist downward when reaching for M or N.",
        "Keep Left Shift held until the key registers."
      ]
    },
    demonstration: {
      activeKeys: ["Shift", "m", "n"],
      primaryFinger: "Left Pinky (Left Shift) + Right Index (M, N)",
      anchorKeys: ["f", "j"],
      postureTip: "Hold Left Shift while curling your right index downward to M or N."
    },
    guidedDrills: [
      { id: "67-g1", title: "M & N Shift Isolation", text: "M N M N Mary Mark Mike" },
      { id: "67-g2", title: "M-N Proper Nouns", text: "Nick Nina Miami Milan Norway Nepal" }
    ],
    independentDrills: [
      { id: "67-i1", title: "M & N Synthesis Flow", text: "Mary Mark Mike Nick Nina Miami Milan Norway Nepal Mary Mark" }
    ],
    finalChallenge: {
      text: "M N M N Mary Mark Mike Nick Nina Miami Milan Norway Nepal",
      targetWpm: 28,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 68
  // ==========================================
  {
    id: 68,
    stageId: 5,
    lessonNumber: 8,
    title: "Lesson L-68: Right Shift + Left-Hand Bottom Keys (V, C, B, X, Z)",
    instructions: "Hold Right Shift with your right pinky while reaching your left hand down to V, C, B, X, or Z.",
    targetWpm: 29,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_ALPHABET, ...ALL_CAPS],
    text: "V C X Z Victor Clara Xavier Zoe Vegas Cairo Zurich Cuba",
    learn: {
      concept: "Right Shift Bottom-Row Mastery",
      explanation: "Capitalizing bottom-row keys on the left hand (V, C, X, Z, B) requires anchoring Right Shift with your right pinky. This completes capitalization across all 26 letters.",
      tips: [
        "Anchor Right Shift cleanly with your right pinky pad.",
        "Curl the left finger downward with a light, crisp tap."
      ]
    },
    demonstration: {
      activeKeys: ["Shift", "v", "c", "x", "z"],
      primaryFinger: "Right Pinky (Right Shift) + Left Bottom Row",
      anchorKeys: ["f", "j"],
      postureTip: "Hold Right Shift while curling left fingers downward to strike V, C, X, or Z."
    },
    guidedDrills: [
      { id: "68-g1", title: "Bottom Left Shift Isolation", text: "V C X Z Victor Clara" },
      { id: "68-g2", title: "Proper Names with V, C, X, Z", text: "Xavier Zoe Vegas Cairo Zurich Cuba" }
    ],
    independentDrills: [
      { id: "68-i1", title: "Complete Bottom Shift Flow", text: "Victor Clara Xavier Zoe Vegas Cairo Zurich Cuba Victor Clara" }
    ],
    finalChallenge: {
      text: "V C X Z Victor Clara Xavier Zoe Vegas Cairo Zurich Cuba",
      targetWpm: 29,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 69
  // ==========================================
  {
    id: 69,
    stageId: 5,
    lessonNumber: 9,
    title: "Lesson L-69: Complete 26-Letter Capital Alphabet Mastery",
    instructions: "Exercise all 26 capital letters across proper names from A through Z.",
    targetWpm: 30,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_ALPHABET, ...ALL_CAPS],
    text: "Alex, Brian, Clara, David, Emma, Frank, Grace, Henry, Ivy.",
    learn: {
      concept: "All-26 Capital Coordination",
      explanation: "You now command every capital letter in the English language. Your left and right pinkies must act like agile pedals, pressing and releasing their respective Shift keys with zero hesitation.",
      tips: [
        "Keep your focus moving forward to the next name.",
        "Never look down at either Shift key."
      ]
    },
    demonstration: {
      activeKeys: ["Shift", "a", "b", "c", "d", "e", "f", "g", "h", "i"],
      primaryFinger: "Bilateral Shift Mastery Across Entire Alphabet",
      anchorKeys: ["f", "j"],
      postureTip: "Palms stay level and floating as pinkies alternate Shift strikes."
    },
    guidedDrills: [
      { id: "69-g1", title: "A through E Names", text: "Alex, Brian, Clara, David, Emma," },
      { id: "69-g2", title: "F through I Names", text: "Frank, Grace, Henry, Ivy, Jack, Kate, Liam." }
    ],
    independentDrills: [
      { id: "69-i1", title: "Alphabetic Proper Name Stream", text: "Jack, Kate, Liam, Mary, Nick, Owen, Paul, Queen, Ryan, Sara." }
    ],
    finalChallenge: {
      text: "Alex, Brian, Clara, David, Emma, Frank, Grace, Henry, Ivy.",
      targetWpm: 30,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 70
  // ==========================================
  {
    id: 70,
    stageId: 5,
    lessonNumber: 10,
    title: "Lesson L-70: Natural English Sentence Capitalization",
    instructions: "Capitalize the first letter of each sentence naturally while maintaining continuous prose speed.",
    targetWpm: 30,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_ALPHABET, ...ALL_CAPS],
    text: "Every new day brings a fresh chance. We learn by practice.",
    learn: {
      concept: "Sentence-Initial Capitalization",
      explanation: "In real-world typing, sentences always begin with a capital letter following a period and space. Practice the sequence: period (.) ➔ spacebar ➔ Shift + Letter.",
      tips: [
        "Make the transition from period to space to capital letter one fluid movement.",
        "Release Shift immediately after the first letter of the sentence."
      ]
    },
    demonstration: {
      activeKeys: [".", "Shift", "e", "w", "s"],
      primaryFinger: "Sentence Boundary Coordination",
      anchorKeys: ["f", "j"],
      postureTip: "Flow smoothly through the period, space, and immediate capitalized opening."
    },
    guidedDrills: [
      { id: "70-g1", title: "Sentence Boundary 1", text: "Every new day brings a fresh chance." },
      { id: "70-g2", title: "Sentence Boundary 2", text: "We learn by practice. Success comes with daily effort." }
    ],
    independentDrills: [
      { id: "70-i1", title: "Prose Capitalization Flow", text: "Every new day brings a fresh chance. We learn by practice. Success comes with daily effort." }
    ],
    finalChallenge: {
      text: "Every new day brings a fresh chance. We learn by practice.",
      targetWpm: 30,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 71
  // ==========================================
  {
    id: 71,
    stageId: 5,
    lessonNumber: 11,
    title: "Lesson L-71: Professional Acronyms & Abbreviations",
    instructions: "Type all-capital technical and business acronyms using sustained Shift holds.",
    targetWpm: 31,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_ALPHABET, ...ALL_CAPS],
    text: "NASA, HTML, CSS, API, SQL, WPM, CEO, CTO, USA, UK, EU.",
    learn: {
      concept: "Sustained Acronym Capitalization",
      explanation: "Typing acronyms like HTML or NASA requires holding the appropriate Shift key while striking multiple letters in succession, or alternating Shift keys when acronyms bridge both hands.",
      tips: [
        "Do not use Caps Lock for short 2-to-4 letter acronyms.",
        "Maintain bilateral Shift balance across mixed-hand acronyms."
      ]
    },
    demonstration: {
      activeKeys: ["Shift", "n", "a", "s", "h", "t", "m", "l"],
      primaryFinger: "Sustained & Alternating Shift Holds",
      anchorKeys: ["f", "j"],
      postureTip: "Hold Shift steadily through the acronym, then release for the comma and space."
    },
    guidedDrills: [
      { id: "71-g1", title: "Technical Acronyms", text: "NASA, HTML, CSS, API, SQL," },
      { id: "71-g2", title: "Executive & Global Acronyms", text: "WPM, CEO, CTO, USA, UK, EU." }
    ],
    independentDrills: [
      { id: "71-i1", title: "Complete Acronym Stream", text: "NASA, HTML, CSS, API, SQL, WPM, CEO, CTO, USA, UK, EU." }
    ],
    finalChallenge: {
      text: "NASA, HTML, CSS, API, SQL, WPM, CEO, CTO, USA, UK, EU.",
      targetWpm: 31,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 72
  // ==========================================
  {
    id: 72,
    stageId: 5,
    lessonNumber: 12,
    title: "Lesson L-72: Formal Business Salutations & Honorifics",
    instructions: "Type formal business titles (Mr., Ms., Dr., Dear) with precise capitalization and punctuation.",
    targetWpm: 32,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_ALPHABET, ...ALL_CAPS],
    text: "Dear Mr. Clark, Dr. Evans, Ms. Davis, and Professor Adams.",
    learn: {
      concept: "Professional Correspondence Syntax",
      explanation: "Professional business communications feature titles with trailing periods followed immediately by capitalized surnames. This lesson trains title-period-space-capital muscle memory.",
      tips: [
        "Tap the period after Mr. or Dr., spacebar, then immediately prepare Shift for the surname.",
        "Maintain upright, poised posture."
      ]
    },
    demonstration: {
      activeKeys: ["Shift", "d", "m", "r", "c", "e", "p"],
      primaryFinger: "Honorific & Salutation Precision",
      anchorKeys: ["f", "j"],
      postureTip: "Transition smoothly between capitalized titles, periods, and surnames."
    },
    guidedDrills: [
      { id: "72-g1", title: "Honorific Pairs 1", text: "Dear Mr. Clark, Dr. Evans," },
      { id: "72-g2", title: "Honorific Pairs 2", text: "Ms. Davis, and Professor Adams. We received your report." }
    ],
    independentDrills: [
      { id: "72-i1", title: "Full Salutation Syntax", text: "Dear Mr. Clark, Dr. Evans, Ms. Davis, and Professor Adams. We received your report." }
    ],
    finalChallenge: {
      text: "Dear Mr. Clark, Dr. Evans, Ms. Davis, and Professor Adams.",
      targetWpm: 32,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 73
  // ==========================================
  {
    id: 73,
    stageId: 5,
    lessonNumber: 13,
    title: "Lesson L-73: Multi-Clause Formal Business Prose",
    instructions: "Type multi-clause professional paragraphs combining capitalization, commas, and periods.",
    targetWpm: 33,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_ALPHABET, ...ALL_CAPS],
    text: "Good communication builds trust. When teams align, projects succeed on schedule.",
    learn: {
      concept: "Executive Prose Rhythm",
      explanation: "Typing business prose at 30+ WPM requires treating capitalization as a completely natural, background reflex. Your eyes should remain locked on upcoming clauses.",
      tips: [
        "Never slow down when a capital letter approaches.",
        "Keep breathing steady and avoid forearm tension."
      ]
    },
    demonstration: {
      activeKeys: ["Shift", "g", "w", "p", ",", "."],
      primaryFinger: "Multi-Clause Executive Cadence",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover comfortably; eyes track one full word ahead."
    },
    guidedDrills: [
      { id: "73-g1", title: "Prose Segment 1", text: "Good communication builds trust." },
      { id: "73-g2", title: "Prose Segment 2", text: "When teams align, projects succeed on schedule." }
    ],
    independentDrills: [
      { id: "73-i1", title: "Continuous Executive Prose", text: "Good communication builds trust. When teams align, projects succeed on schedule." }
    ],
    finalChallenge: {
      text: "Good communication builds trust. When teams align, projects succeed on schedule.",
      targetWpm: 33,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 74
  // ==========================================
  {
    id: 74,
    stageId: 5,
    lessonNumber: 14,
    title: "Lesson L-74: Capitalization Cadence & Speed Sprint",
    instructions: "Accelerate your typing speed towards 35 WPM on fluent, capitalized sentences.",
    targetWpm: 34,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_ALPHABET, ...ALL_CAPS],
    text: "Mastering the shift key unlocks professional typing fluency across all documents.",
    learn: {
      concept: "Speed Acceleration with Shift",
      explanation: "True touch-typing mastery means capital letters take no longer to strike than lowercase letters. This speed sprint tests your ability to maintain maximum WPM without dropping accuracy.",
      tips: [
        "Strike Shift and the letter almost simultaneously.",
        "Do not hesitate after tapping space."
      ]
    },
    demonstration: {
      activeKeys: ["Shift", "m", "t", "s", "."],
      primaryFinger: "High-Speed Shift Sprint",
      anchorKeys: ["f", "j"],
      postureTip: "Float your hands lightly and sustain continuous forward momentum."
    },
    guidedDrills: [
      { id: "74-g1", title: "Sprint Half 1", text: "Mastering the shift key unlocks" },
      { id: "74-g2", title: "Sprint Half 2", text: "professional typing fluency across all documents." }
    ],
    independentDrills: [
      { id: "74-i1", title: "Full Speed Acceleration", text: "Mastering the shift key unlocks professional typing fluency across all documents." }
    ],
    finalChallenge: {
      text: "Mastering the shift key unlocks professional typing fluency across all documents.",
      targetWpm: 34,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 75
  // ==========================================
  {
    id: 75,
    stageId: 5,
    lessonNumber: 15,
    title: "Lesson L-75: Stage 5 Certification Exam (Capitalization & Shift Mastery)",
    instructions: "Pass the Stage 5 Milestone Exam covering bilateral Shift coordination across all 26 capital letters.",
    targetWpm: 35,
    minAccuracy: 95,
    isExam: true,
    allowBackspace: true,
    allowedKeys: [...BASE_ALPHABET, ...ALL_CAPS],
    text: "Precision and speed go hand in hand. Professional typists use both Shift keys with balance, striking capital letters without slowing down their natural rhythm.",
    learn: {
      concept: "Stage 5 Gateway Certification",
      explanation: "This exam certifies full bilateral mastery of both Shift keys across professional English prose. Achieving 35 WPM with >= 95% accuracy unlocks Stage 6: Numbers & Top-Row Numerical Mastery.",
      tips: [
        "Rely 100% on touch memory without glancing at either hand.",
        "Maintain steady, relaxed rhythm through every capital and punctuation mark.",
        "Prioritize precision; speed will follow automatically."
      ]
    },
    demonstration: {
      activeKeys: ["Shift", "p", "s", "b", ",", "."],
      primaryFinger: "Complete Bilateral Shift Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Sit upright, breathe calmly, and strike each key with crisp, centered taps."
    },
    guidedDrills: [
      { id: "75-g1", title: "Exam Warmup 1", text: "Precision and speed go hand in hand. Professional typists use both Shift keys with balance," },
      { id: "75-g2", title: "Exam Warmup 2", text: "striking capital letters without slowing down their natural rhythm." }
    ],
    independentDrills: [
      { id: "75-i1", title: "Pre-Exam Simulation", text: "Precision and speed go hand in hand. Professional typists use both Shift keys with balance, striking capital letters without slowing down their natural rhythm." }
    ],
    finalChallenge: {
      text: "Precision and speed go hand in hand. Professional typists use both Shift keys with balance, striking capital letters without slowing down their natural rhythm.",
      targetWpm: 35,
      minAccuracy: 95
    }
  }
];
