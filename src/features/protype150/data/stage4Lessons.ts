import { Lesson } from "../types/lessonTypes";

export const STAGE_4_LESSONS: Lesson[] = [
  // ==========================================
  // LESSON 46
  // ==========================================
  {
    id: 46,
    stageId: 4,
    lessonNumber: 1,
    title: "Lesson L-46: Left Middle Downward Reach (C Key)",
    instructions: "Reach your left middle finger downward and rightward from D to strike C, then return to D.",
    targetWpm: 22,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [
      "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
      "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
      "v", "m", "c", " "
    ],
    text: "c dc cd cc car cat cut code cost clear could create came act",
    learn: {
      concept: "Bottom Row Left Middle Reach (C Key)",
      explanation: "The C key is located on the bottom row beneath D. Your left middle finger curls downward and slightly to the right to tap C. Keep your left index finger resting on the F homing bump so your hand does not slip out of position.",
      tips: [
        "Curl the middle finger downward without flattening your palm.",
        "Return immediately to the D key after striking C.",
        "Keep the left wrist floating slightly above the desk surface."
      ]
    },
    demonstration: {
      activeKeys: ["c", "d"],
      primaryFinger: "Left Middle Finger (Reach downward from D)",
      anchorKeys: ["f", "j"],
      postureTip: "Curl your left middle finger down-right to strike C, then snap back to D."
    },
    guidedDrills: [
      { id: "46-g1", title: "C Snap Isolation", text: "c dc cd cc c dc cd" },
      { id: "46-g2", title: "Common C Words", text: "car cat cut code cost" }
    ],
    independentDrills: [
      { id: "46-i1", title: "C Vocabulary Synthesis", text: "clear could create came act car cat cut code cost" }
    ],
    finalChallenge: {
      text: "c dc cd cc car cat cut code cost clear could create came act",
      targetWpm: 22,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 47
  // ==========================================
  {
    id: 47,
    stageId: 4,
    lessonNumber: 2,
    title: "Lesson L-47: Right Middle Downward Reach (Comma Key ,)",
    instructions: "Reach your right middle finger downward from K to strike the comma (,), then return to K.",
    targetWpm: 22,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [
      "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
      "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
      "v", "m", "c", ",", " "
    ],
    text: "k, ,k ,, tea, soup, rice, meat, milk, slow, fast, true, calm,",
    learn: {
      concept: "Punctuation Cadence (Comma ,)",
      explanation: "The comma key is operated by curling your right middle finger downward from K. In touch typing, always follow a comma immediately with a single space tap from your dominant thumb.",
      tips: [
        "Curl the finger down to the comma key with a light tap.",
        "Keep your right index finger anchored over the J homing bump.",
        "Strike the spacebar immediately after each comma."
      ]
    },
    demonstration: {
      activeKeys: [",", "k"],
      primaryFinger: "Right Middle Finger (Reach downward from K)",
      anchorKeys: ["f", "j"],
      postureTip: "Curl your right middle finger down to strike comma, then return to K."
    },
    guidedDrills: [
      { id: "47-g1", title: "Comma Snap Isolation", text: "k, ,k ,, tea, soup," },
      { id: "47-g2", title: "Series with Comma", text: "rice, meat, milk, slow, fast, true, calm," }
    ],
    independentDrills: [
      { id: "47-i1", title: "Comma Cadence Integration", text: "tea, soup, rice, meat, milk, slow, fast, true, calm, tea," }
    ],
    finalChallenge: {
      text: "k, ,k ,, tea, soup, rice, meat, milk, slow, fast, true, calm,",
      targetWpm: 22,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 48
  // ==========================================
  {
    id: 48,
    stageId: 4,
    lessonNumber: 3,
    title: "Lesson L-48: Symmetrical Middle Alternation (C and Comma)",
    instructions: "Coordinate alternating downward middle finger reaches between left hand (C) and right hand (,).",
    targetWpm: 23,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [
      "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
      "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
      "v", "m", "c", ",", " "
    ],
    text: "clear, cool, calm, correct, quick, cut, core, care, act, art,",
    learn: {
      concept: "Bilateral Middle Finger Symmetry",
      explanation: "Both C and the comma sit in the middle-finger column of the bottom row. This lesson trains your nervous system to balance left-hand downward curls with right-hand punctuation timing.",
      tips: [
        "Never look down at your hands during punctuation transitions.",
        "Maintain a steady, rhythmic cadence on word-comma-space cycles."
      ]
    },
    demonstration: {
      activeKeys: ["c", ",", "d", "k"],
      primaryFinger: "Left Middle (C) & Right Middle (Comma)",
      anchorKeys: ["f", "j"],
      postureTip: "Middle fingers trade downward strikes while hands stay elevated."
    },
    guidedDrills: [
      { id: "48-g1", title: "C-Comma Clauses", text: "clear, cool, calm, correct," },
      { id: "48-g2", title: "Vocabulary Pacing", text: "quick, cut, core, care, act, art," }
    ],
    independentDrills: [
      { id: "48-i1", title: "Full Alternation", text: "clear, cool, calm, correct, quick, cut, core, care, act, art," }
    ],
    finalChallenge: {
      text: "clear, cool, calm, correct, quick, cut, core, care, act, art,",
      targetWpm: 23,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 49
  // ==========================================
  {
    id: 49,
    stageId: 4,
    lessonNumber: 4,
    title: "Lesson L-49: Left Index Lower-Inner Reach (B Key)",
    instructions: "Reach your left index finger downward and rightward past V to strike B, then return to F.",
    targetWpm: 23,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [
      "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
      "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
      "v", "m", "c", ",", "b", " "
    ],
    text: "b fb bf bb be by but back build best blue basic table about",
    learn: {
      concept: "Deep Lower-Inner Reach (B Key)",
      explanation: "The B key is the longest reach for the left index finger, extending downward and diagonally inward toward the center bottom row. Keep your wrist steady and let the finger articulate.",
      tips: [
        "Do not move your whole hand forward; reach with the index finger.",
        "Always snap straight back to the F homing bump."
      ]
    },
    demonstration: {
      activeKeys: ["b", "f"],
      primaryFinger: "Left Index Finger (Reach down-right to B)",
      anchorKeys: ["f", "j"],
      postureTip: "Extend your left index diagonally down-right to B, then return to F."
    },
    guidedDrills: [
      { id: "49-g1", title: "B Snap Isolation", text: "b fb bf bb be by" },
      { id: "49-g2", title: "High-Frequency B Words", text: "but back build best blue basic" }
    ],
    independentDrills: [
      { id: "49-i1", title: "B Vocabulary Synthesis", text: "be by but back build best blue basic table about be by" }
    ],
    finalChallenge: {
      text: "b fb bf bb be by but back build best blue basic table about",
      targetWpm: 23,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 50
  // ==========================================
  {
    id: 50,
    stageId: 4,
    lessonNumber: 5,
    title: "Lesson L-50: Right Index Lower-Inner Reach (N Key)",
    instructions: "Reach your right index finger downward and leftward from J to strike N, then return to J.",
    targetWpm: 23,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [
      "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
      "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
      "v", "m", "c", ",", "b", "n", " "
    ],
    text: "n jn nj nn no on in new near plan open name learn mean turn",
    learn: {
      concept: "Bottom Row Right Index Reach (N Key)",
      explanation: "The N key is one of the most vital consonants in English. Your right index finger curls downward and slightly leftward from J to tap N, immediately returning to the tactile bump on J.",
      tips: [
        "Feel the J bump before and after each reach to N.",
        "Keep the right pinky hovering over the semicolon key."
      ]
    },
    demonstration: {
      activeKeys: ["n", "j"],
      primaryFinger: "Right Index Finger (Reach down-left to N)",
      anchorKeys: ["f", "j"],
      postureTip: "Curl your right index down-left to tap N, then snap back to J."
    },
    guidedDrills: [
      { id: "50-g1", title: "N Snap Isolation", text: "n jn nj nn no on" },
      { id: "50-g2", title: "N Digrams", text: "in new near plan open name" }
    ],
    independentDrills: [
      { id: "50-i1", title: "N Lexicon Flow", text: "learn mean turn no on in new near plan open name" }
    ],
    finalChallenge: {
      text: "n jn nj nn no on in new near plan open name learn mean turn",
      targetWpm: 23,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 51
  // ==========================================
  {
    id: 51,
    stageId: 4,
    lessonNumber: 6,
    title: "Lesson L-51: Central Bottom Alternation (B and N)",
    instructions: "Alternate index reaches across the central bottom row gap (B and N).",
    targetWpm: 24,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [
      "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
      "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
      "v", "m", "c", ",", "b", "n", " "
    ],
    text: "been began born burn balance bone bank bind branch bring brown",
    learn: {
      concept: "Central Bottom Alternation",
      explanation: "B and N sit side-by-side in the center bottom row. Transitioning smoothly between B (left hand) and N (right hand) eliminates hesitation in hundreds of common English words.",
      tips: [
        "Never use the wrong hand for B or N.",
        "Maintain upright, floating wrists."
      ]
    },
    demonstration: {
      activeKeys: ["b", "n", "f", "j"],
      primaryFinger: "Left Index (B) & Right Index (N)",
      anchorKeys: ["f", "j"],
      postureTip: "Index fingers trade downward center reaches while palms remain level."
    },
    guidedDrills: [
      { id: "51-g1", title: "B-N Roots", text: "been began born burn balance" },
      { id: "51-g2", title: "B-N Vocabulary", text: "bone bank bind branch bring brown" }
    ],
    independentDrills: [
      { id: "51-i1", title: "Continuous B-N Cadence", text: "been began born burn balance bone bank bind branch bring brown" }
    ],
    finalChallenge: {
      text: "been began born burn balance bone bank bind branch bring brown",
      targetWpm: 24,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 52
  // ==========================================
  {
    id: 52,
    stageId: 4,
    lessonNumber: 7,
    title: "Lesson L-52: Right Ring Downward Reach (Period Key .)",
    instructions: "Reach your right ring finger downward from L to strike the period (.), ending sentences properly.",
    targetWpm: 24,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [
      "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
      "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
      "v", "m", "c", ",", "b", "n", ".", " "
    ],
    text: "l. .l .. we can plan. time will tell. our team is ready.",
    learn: {
      concept: "Sentence-Ending Precision (Period .)",
      explanation: "The period key is struck by curling your right ring finger downward from L. After typing a period, immediately tap the spacebar with your dominant thumb to begin the next sentence.",
      tips: [
        "Curl the right ring finger down to the period with a crisp tap.",
        "Keep your right index finger anchored over J.",
        "Follow every period with a spacebar stroke."
      ]
    },
    demonstration: {
      activeKeys: [".", "l"],
      primaryFinger: "Right Ring Finger (Reach downward from L)",
      anchorKeys: ["f", "j"],
      postureTip: "Curl your right ring finger down from L to strike period, then snap back."
    },
    guidedDrills: [
      { id: "52-g1", title: "Period Snap Isolation", text: "l. .l .. we can plan." },
      { id: "52-g2", title: "Full Clauses with Period", text: "time will tell. our team is ready." }
    ],
    independentDrills: [
      { id: "52-i1", title: "Sentence Ending Rhythm", text: "we can plan. time will tell. our team is ready. we can plan." }
    ],
    finalChallenge: {
      text: "l. .l .. we can plan. time will tell. our team is ready.",
      targetWpm: 24,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 53
  // ==========================================
  {
    id: 53,
    stageId: 4,
    lessonNumber: 8,
    title: "Lesson L-53: Left Ring Downward Reach (X Key)",
    instructions: "Reach your left ring finger downward and slightly rightward from S to strike X.",
    targetWpm: 24,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [
      "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
      "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
      "v", "m", "c", ",", "b", "n", ".", "x", " "
    ],
    text: "x sx xs xx extra expect text next exact box six mix fix axis",
    learn: {
      concept: "Left Ring Downward Extension (X Key)",
      explanation: "The X key sits directly below S. Because the ring finger has limited independent mobility, curl the finger downward while keeping the left index securely anchored over F.",
      tips: [
        "Curl only the ring finger; do not drop your wrist.",
        "Return immediately to S after striking X."
      ]
    },
    demonstration: {
      activeKeys: ["x", "s"],
      primaryFinger: "Left Ring Finger (Reach downward from S)",
      anchorKeys: ["f", "j"],
      postureTip: "Curl your left ring finger down to strike X, then return to S."
    },
    guidedDrills: [
      { id: "53-g1", title: "X Snap Isolation", text: "x sx xs xx extra expect" },
      { id: "53-g2", title: "Short X Words", text: "text next exact box six mix fix axis" }
    ],
    independentDrills: [
      { id: "53-i1", title: "X Vocabulary Integration", text: "extra expect text next exact box six mix fix axis extra expect" }
    ],
    finalChallenge: {
      text: "x sx xs xx extra expect text next exact box six mix fix axis",
      targetWpm: 24,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 54
  // ==========================================
  {
    id: 54,
    stageId: 4,
    lessonNumber: 9,
    title: "Lesson L-54: Left Pinky Downward Reach (Z Key) - All 26 Letters Unlocked!",
    instructions: "Reach your left pinky downward and rightward from A to strike Z, completing the 26-letter alphabet.",
    targetWpm: 24,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [
      "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
      "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
      "v", "m", "c", ",", "b", "n", ".", "x", "z", " "
    ],
    text: "z az za zz zone zero size prize maze lazy zeal freeze bronze",
    learn: {
      concept: "26-Letter Alphabet Mastery (Z Key)",
      explanation: "With the Z key, all 26 letters of the English alphabet are officially in your fingers. Curl your left pinky downward from A to tap Z. Return to A immediately.",
      tips: [
        "Strike Z with a light tap from the left pinky.",
        "Keep the left index anchored over the F bump."
      ]
    },
    demonstration: {
      activeKeys: ["z", "a"],
      primaryFinger: "Left Pinky Finger (Reach downward from A)",
      anchorKeys: ["f", "j"],
      postureTip: "Curl your left pinky down-right to tap Z, then return to A."
    },
    guidedDrills: [
      { id: "54-g1", title: "Z Snap Isolation", text: "z az za zz zone zero" },
      { id: "54-g2", title: "Z Core Vocabulary", text: "size prize maze lazy zeal freeze bronze" }
    ],
    independentDrills: [
      { id: "54-i1", title: "Z Integration Flow", text: "zone zero size prize maze lazy zeal freeze bronze zone zero" }
    ],
    finalChallenge: {
      text: "z az za zz zone zero size prize maze lazy zeal freeze bronze",
      targetWpm: 24,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 55
  // ==========================================
  {
    id: 55,
    stageId: 4,
    lessonNumber: 10,
    title: "Lesson L-55: Right Pinky Downward Reach (Forward Slash /)",
    instructions: "Reach your right pinky downward and leftward from semicolon (;) to strike the forward slash (/).",
    targetWpm: 25,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [
      "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
      "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
      "v", "m", "c", ",", "b", "n", ".", "x", "z", "/", " "
    ],
    text: ";/ /; // and/or input/output true/false yes/no client/server",
    learn: {
      concept: "Punctuation Delimiter (Slash /)",
      explanation: "The forward slash is frequently used in business, programming, URLs, and paired options (and/or, yes/no). Your right pinky curls downward from semicolon (;) to tap /.",
      tips: [
        "Curl the pinky cleanly without twisting the entire hand.",
        "Snap back to semicolon immediately after striking."
      ]
    },
    demonstration: {
      activeKeys: ["/", ";"],
      primaryFinger: "Right Pinky Finger (Reach downward from ;)",
      anchorKeys: ["f", "j"],
      postureTip: "Curl your right pinky down-left to tap /, then return to semicolon."
    },
    guidedDrills: [
      { id: "55-g1", title: "Slash Snap Isolation", text: ";/ /; // and/or yes/no" },
      { id: "55-g2", title: "Paired Technical Slashing", text: "input/output true/false client/server" }
    ],
    independentDrills: [
      { id: "55-i1", title: "Slash Integration", text: "and/or input/output true/false yes/no client/server and/or" }
    ],
    finalChallenge: {
      text: ";/ /; // and/or input/output true/false yes/no client/server",
      targetWpm: 25,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 56
  // ==========================================
  {
    id: 56,
    stageId: 4,
    lessonNumber: 11,
    title: "Lesson L-56: Complete 26-Letter Alphabet Pangrams",
    instructions: "Type full English pangrams that exercise every single letter of the alphabet in a single sentence.",
    targetWpm: 26,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [
      "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
      "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
      "v", "m", "c", ",", "b", "n", ".", "x", "z", "/", " "
    ],
    text: "the quick brown fox jumps over a lazy dog.",
    learn: {
      concept: "Pangram Coordination",
      explanation: "A pangram is a sentence containing every letter of the alphabet. Typing 'the quick brown fox jumps over a lazy dog' ensures every finger activates across all three tiers.",
      tips: [
        "Do not look at the keyboard under any circumstances.",
        "Trust the F and J bumps to keep your fingers centered."
      ]
    },
    demonstration: {
      activeKeys: [
        "q", "w", "e", "r", "t", "y", "u", "i", "o", "p",
        "a", "s", "d", "f", "g", "h", "j", "k", "l",
        "z", "x", "c", "v", "b", "n", "m", "."
      ],
      primaryFinger: "All 10 Fingers (Complete Alphabet Matrix)",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover lightly as fingers move effortlessly across the full keyboard."
    },
    guidedDrills: [
      { id: "56-g1", title: "Classic Fox Pangram", text: "the quick brown fox jumps over a lazy dog." },
      { id: "56-g2", title: "Secondary Pangram", text: "pack my box with five dozen jugs." }
    ],
    independentDrills: [
      { id: "56-i1", title: "Continuous Pangram Flow", text: "the quick brown fox jumps over a lazy dog. pack my box with five dozen jugs." }
    ],
    finalChallenge: {
      text: "the quick brown fox jumps over a lazy dog.",
      targetWpm: 26,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 57
  // ==========================================
  {
    id: 57,
    stageId: 4,
    lessonNumber: 12,
    title: "Lesson L-57: Full-Alphabet High-Frequency Vocabulary",
    instructions: "Build rapid muscle memory for advanced multi-syllable business and technical vocabulary.",
    targetWpm: 26,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [
      "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
      "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
      "v", "m", "c", ",", "b", "n", ".", "x", "z", "/", " "
    ],
    text: "balance complex maximize analyze project organize quick solve",
    learn: {
      concept: "Complex Lexicon Flow",
      explanation: "Words like 'complex', 'maximize', and 'organize' span across the Top, Home, and Bottom tiers. Focus on smooth transitions between tiers without hesitating.",
      tips: [
        "Keep your rhythm steady; do not speed up on easy words and slow down on hard ones.",
        "Maintain relaxed shoulders and breathe evenly."
      ]
    },
    demonstration: {
      activeKeys: ["c", "m", "x", "z", "p", "q"],
      primaryFinger: "Cross-Tier Vocabulary Coordination",
      anchorKeys: ["f", "j"],
      postureTip: "Maintain steady forward momentum across all letter combinations."
    },
    guidedDrills: [
      { id: "57-g1", title: "Tier Crossings 1", text: "balance complex maximize analyze" },
      { id: "57-g2", title: "Tier Crossings 2", text: "project organize quick solve" }
    ],
    independentDrills: [
      { id: "57-i1", title: "Lexicon Mastery", text: "balance complex maximize analyze project organize quick solve" }
    ],
    finalChallenge: {
      text: "balance complex maximize analyze project organize quick solve",
      targetWpm: 26,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 58
  // ==========================================
  {
    id: 58,
    stageId: 4,
    lessonNumber: 13,
    title: "Lesson L-58: Multi-Clause Prose with Commas and Periods",
    instructions: "Type natural English sentences integrating commas, periods, and the complete alphabet.",
    targetWpm: 27,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [
      "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
      "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
      "v", "m", "c", ",", "b", "n", ".", "x", "z", "/", " "
    ],
    text: "when you type with care, speed will come. every day brings new skill.",
    learn: {
      concept: "Real-Life Written Syntax",
      explanation: "Written English relies heavily on commas for clauses and periods for completion. Punctuation should flow as naturally as letters without slowing your typing speed.",
      tips: [
        "Strike the comma or period crisply and tap the spacebar right away.",
        "Read one or two words ahead while your fingers type."
      ]
    },
    demonstration: {
      activeKeys: [",", ".", "w", "y", "p", "c", "b"],
      primaryFinger: "Natural Written Cadence",
      anchorKeys: ["f", "j"],
      postureTip: "Keep fingers relaxed and arched over their home positions."
    },
    guidedDrills: [
      { id: "58-g1", title: "Clause 1", text: "when you type with care, speed will come." },
      { id: "58-g2", title: "Clause 2", text: "every day brings new skill." }
    ],
    independentDrills: [
      { id: "58-i1", title: "Full Prose Synthesis", text: "when you type with care, speed will come. every day brings new skill." }
    ],
    finalChallenge: {
      text: "when you type with care, speed will come. every day brings new skill.",
      targetWpm: 27,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 59
  // ==========================================
  {
    id: 59,
    stageId: 4,
    lessonNumber: 14,
    title: "Lesson L-59: Speed & Cadence Acceleration Drill",
    instructions: "Push your sustained typing speed toward 30 WPM with steady cadence.",
    targetWpm: 28,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [
      "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
      "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
      "v", "m", "c", ",", "b", "n", ".", "x", "z", "/", " "
    ],
    text: "keep your hands relaxed, breathe easy, and maintain steady momentum.",
    learn: {
      concept: "Endurance & Speed Pushing",
      explanation: "To reach 30+ WPM, eliminate pauses between words. As soon as your thumb strikes the spacebar, your fingers should already be in motion for the next word.",
      tips: [
        "Never hesitate between words; keep continuous forward motion.",
        "Stay relaxed; tension in your wrists slows your keystrokes."
      ]
    },
    demonstration: {
      activeKeys: ["k", "h", "r", "b", "m", ",", "."],
      primaryFinger: "High-Speed Fluency",
      anchorKeys: ["f", "j"],
      postureTip: "Relax your shoulders, float your wrists, and maintain rhythm."
    },
    guidedDrills: [
      { id: "59-g1", title: "Sprint Segment 1", text: "keep your hands relaxed, breathe easy," },
      { id: "59-g2", title: "Sprint Segment 2", text: "and maintain steady momentum." }
    ],
    independentDrills: [
      { id: "59-i1", title: "Full Acceleration Run", text: "keep your hands relaxed, breathe easy, and maintain steady momentum." }
    ],
    finalChallenge: {
      text: "keep your hands relaxed, breathe easy, and maintain steady momentum.",
      targetWpm: 28,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 60
  // ==========================================
  {
    id: 60,
    stageId: 4,
    lessonNumber: 15,
    title: "Lesson L-60: Stage 4 Certification Exam (Complete Keyboard Mastery)",
    instructions: "Pass the Stage 4 Milestone Exam across all 26 letters of the alphabet, commas, periods, and semicolons.",
    targetWpm: 30,
    minAccuracy: 95,
    isExam: true,
    allowBackspace: true,
    allowedKeys: [
      "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
      "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
      "v", "m", "c", ",", "b", "n", ".", "x", "z", "/", " "
    ],
    text: "good typists focus on accuracy first, and speed follows naturally. practice every single day to master the keyboard.",
    learn: {
      concept: "Stage 4 Comprehensive Certification",
      explanation: "This assessment certifies complete mastery across all 26 alphabet keys (A through Z) plus essential punctuation (, . ; /). Achieving 30 WPM with >= 95% accuracy unlocks Stage 5: Capitalization & Dual-Shift Mastery.",
      tips: [
        "Rely 100% on touch memory without looking down.",
        "Focus on high accuracy; speed flows naturally from clean rhythm.",
        "Keep breathing steady throughout the test."
      ]
    },
    demonstration: {
      activeKeys: [
        "q", "w", "e", "r", "t", "y", "u", "i", "o", "p",
        "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
        "z", "x", "c", "v", "b", "n", "m", ",", ".", "/"
      ],
      primaryFinger: "Complete 30-Key Keyboard Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Sit upright, breathe calmly, and execute light, accurate strokes."
    },
    guidedDrills: [
      { id: "60-g1", title: "Warmup Segment 1", text: "good typists focus on accuracy first, and speed follows naturally." },
      { id: "60-g2", title: "Warmup Segment 2", text: "practice every single day to master the keyboard." }
    ],
    independentDrills: [
      { id: "60-i1", title: "Pre-Exam Simulation", text: "good typists focus on accuracy first, and speed follows naturally. practice every single day to master the keyboard." }
    ],
    finalChallenge: {
      text: "good typists focus on accuracy first, and speed follows naturally. practice every single day to master the keyboard.",
      targetWpm: 30,
      minAccuracy: 95
    }
  }
];
