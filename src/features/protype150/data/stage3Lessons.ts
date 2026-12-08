import { Lesson } from "../types/lessonTypes";

export const STAGE_3_LESSONS: Lesson[] = [
  // ==========================================
  // LESSON 31
  // ==========================================
  {
    id: 31,
    stageId: 3,
    lessonNumber: 1,
    title: "Lesson L-31: Left Index Upper-Inner Reach (T Key)",
    instructions: "Reach your left index finger upward and rightward from F to strike T, then return to F.",
    targetWpm: 18,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", "t", " "],
    text: "t ft tf tt that the this fast trust flat star start street",
    learn: {
      concept: "Upper Inner Reach (T Key)",
      explanation: "The T key is operated by the left index finger reaching diagonally upward and inward from F. It is one of the most frequently typed consonants in the English language.",
      tips: [
        "Reach with the index finger without shifting your palm forward.",
        "Snap back immediately to the F homing bump after striking.",
        "Keep the left pinky hovering lightly over the A key."
      ]
    },
    demonstration: {
      activeKeys: ["t", "f"],
      primaryFinger: "Left Index Finger (Reach up-right from F)",
      anchorKeys: ["f", "j"],
      postureTip: "Extend your left index diagonally up-right to tap T, then return to F."
    },
    guidedDrills: [
      { id: "31-g1", title: "T Snap Isolation", text: "t ft tf tt t ft tf" },
      { id: "31-g2", title: "Common T Digrams", text: "that that the the this this" }
    ],
    independentDrills: [
      { id: "31-i1", title: "High-Frequency T Vocabulary", text: "fast trust flat star start street that the this" }
    ],
    finalChallenge: {
      text: "t ft tf tt that the this fast trust flat star start street",
      targetWpm: 18,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 32
  // ==========================================
  {
    id: 32,
    stageId: 3,
    lessonNumber: 2,
    title: "Lesson L-32: Right Index Upper-Inner Reach (Y Key)",
    instructions: "Reach your right index finger upward and leftward from J to strike Y, then return to J.",
    targetWpm: 18,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", "t", "y", " "],
    text: "y jy yj yy yes yet year duty stay relay dry try yield",
    learn: {
      concept: "Upper Inner Reach (Y Key)",
      explanation: "The Y key mirrors T on the right side. Your right index finger extends diagonally upward and leftward from J. Do not tilt your wrist; let the finger execute the diagonal reach.",
      tips: [
        "Return to the J bump immediately after pressing Y.",
        "Keep the right pinky positioned over the semicolon key."
      ]
    },
    demonstration: {
      activeKeys: ["y", "j"],
      primaryFinger: "Right Index Finger (Reach up-left from J)",
      anchorKeys: ["f", "j"],
      postureTip: "Reach up-left to strike Y, then quickly snap back to rest on J."
    },
    guidedDrills: [
      { id: "32-g1", title: "Y Snap Isolation", text: "y jy yj yy y jy yj" },
      { id: "32-g2", title: "Short Y Words", text: "yes yet stay dry try" }
    ],
    independentDrills: [
      { id: "32-i1", title: "Vocabulary with Y", text: "year duty relay yield yes yet stay dry try" }
    ],
    finalChallenge: {
      text: "y jy yj yy yes yet year duty stay relay dry try yield",
      targetWpm: 18,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 33
  // ==========================================
  {
    id: 33,
    stageId: 3,
    lessonNumber: 3,
    title: "Lesson L-33: Central Upper Alternation (T and Y)",
    instructions: "Alternate rapidly between left index (T) and right index (Y) with balanced tempo.",
    targetWpm: 19,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", "t", "y", " "],
    text: "they try stay duty steady dirty tray treaty thirty dusty",
    learn: {
      concept: "Upper Central Alternation",
      explanation: "T and Y sit adjacent across the top-middle keyboard gap. Coordinating smooth alternation between left and right index reaches eliminates stutter in common suffixes like '-ty' and '-ry'.",
      tips: [
        "Listen for a rhythmic, metronome-like beat.",
        "Keep both thumbs relaxed above the spacebar."
      ]
    },
    demonstration: {
      activeKeys: ["t", "y", "f", "j"],
      primaryFinger: "Left Index (T) & Right Index (Y)",
      anchorKeys: ["f", "j"],
      postureTip: "Index fingers trade diagonal reaches while palms stay level."
    },
    guidedDrills: [
      { id: "33-g1", title: "T-Y Digrams", text: "they try stay duty" },
      { id: "33-g2", title: "Suffix Training", text: "steady dirty tray treaty" }
    ],
    independentDrills: [
      { id: "33-i1", title: "T & Y Fluency", text: "they try stay duty steady dirty tray treaty thirty dusty" }
    ],
    finalChallenge: {
      text: "they try stay duty steady dirty tray treaty thirty dusty",
      targetWpm: 19,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 34
  // ==========================================
  {
    id: 34,
    stageId: 3,
    lessonNumber: 4,
    title: "Lesson L-34: Left Ring Upward Reach (W Key)",
    instructions: "Reach your left ring finger upward from S to strike W, then return to S.",
    targetWpm: 18,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", "t", "y", "w", " "],
    text: "w sw ws ww we water write wait west wide wall wish aware",
    learn: {
      concept: "Ring Finger Extension (W Key)",
      explanation: "The W key sits directly above S. Because the ring finger has less independent tendon mobility, focus on reaching without twisting your wrist or lifting your middle finger.",
      tips: [
        "Extend only the left ring finger; keep the left index on F.",
        "Strike crisply with the tip of the finger."
      ]
    },
    demonstration: {
      activeKeys: ["w", "s"],
      primaryFinger: "Left Ring Finger (Reach upward from S)",
      anchorKeys: ["f", "j"],
      postureTip: "Extend your left ring finger up to W and snap back to S."
    },
    guidedDrills: [
      { id: "34-g1", title: "W Snap Isolation", text: "w sw ws ww w sw ws" },
      { id: "34-g2", title: "Common W Words", text: "we water write wait west" }
    ],
    independentDrills: [
      { id: "34-i1", title: "W Vocabulary Integration", text: "wide wall wish aware we water write wait west" }
    ],
    finalChallenge: {
      text: "w sw ws ww we water write wait west wide wall wish aware",
      targetWpm: 18,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 35
  // ==========================================
  {
    id: 35,
    stageId: 3,
    lessonNumber: 5,
    title: "Lesson L-35: Right Ring Upward Reach (O Key)",
    instructions: "Reach your right ring finger upward from L to strike O, then return to L.",
    targetWpm: 18,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", "t", "y", "w", "o", " "],
    text: "o lo ol oo to for out root good look door took food wood",
    learn: {
      concept: "Top Row Vowel Reach (O Key)",
      explanation: "The O key completes the primary English vowel set on the right hand. Your right ring finger reaches upward from L to strike O. It is a critical anchor for common words like 'to', 'for', and 'look'.",
      tips: [
        "Maintain the anchor on J with your right index finger.",
        "Return immediately to L after tapping O."
      ]
    },
    demonstration: {
      activeKeys: ["o", "l"],
      primaryFinger: "Right Ring Finger (Reach upward from L)",
      anchorKeys: ["f", "j"],
      postureTip: "Extend your right ring finger up to O and return to L."
    },
    guidedDrills: [
      { id: "35-g1", title: "O Snap Isolation", text: "o lo ol oo o lo ol" },
      { id: "35-g2", title: "Core O Words", text: "to for out root good look" }
    ],
    independentDrills: [
      { id: "35-i1", title: "O Vocabulary Flow", text: "door took food wood to for out root good look" }
    ],
    finalChallenge: {
      text: "o lo ol oo to for out root good look door took food wood",
      targetWpm: 18,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 36
  // ==========================================
  {
    id: 36,
    stageId: 3,
    lessonNumber: 6,
    title: "Lesson L-36: Ring Finger Synergy (W and O)",
    instructions: "Coordinate both ring fingers across W and O in high-frequency English vocabulary.",
    targetWpm: 19,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", "t", "y", "w", "o", " "],
    text: "two who work world worth wood tower grow slow row low flow",
    learn: {
      concept: "Bilateral Ring Coordination",
      explanation: "Words like 'work', 'world', and 'two' require clean coordination between your left ring finger (W) and right ring finger (O). Training them together solidifies ring finger independence.",
      tips: [
        "Avoid letting wrists sag when ring fingers reach upward.",
        "Keep strokes light and springy."
      ]
    },
    demonstration: {
      activeKeys: ["w", "o", "s", "l"],
      primaryFinger: "Left Ring (W) & Right Ring (O)",
      anchorKeys: ["f", "j"],
      postureTip: "Both ring fingers alternate top reaches while index anchors stay pinned."
    },
    guidedDrills: [
      { id: "36-g1", title: "W-O Core Words", text: "two who work world" },
      { id: "36-g2", title: "Flow & Growth", text: "worth wood tower grow slow" }
    ],
    independentDrills: [
      { id: "36-i1", title: "Full W-O Integration", text: "two who work world worth wood tower grow slow row low flow" }
    ],
    finalChallenge: {
      text: "two who work world worth wood tower grow slow row low flow",
      targetWpm: 19,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 37
  // ==========================================
  {
    id: 37,
    stageId: 3,
    lessonNumber: 7,
    title: "Lesson L-37: Left Pinky Upward Reach (Q Key)",
    instructions: "Reach your left pinky upward and slightly leftward from A to strike Q.",
    targetWpm: 18,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", "t", "y", "w", "o", "q", " "],
    text: "q aq qa qq quit quite quote query equal squad square squat",
    learn: {
      concept: "Left Pinky Reach (Q Key)",
      explanation: "The Q key is struck by the left pinky extending upward from A. Because Q in English is almost always followed by U, train your left pinky to snap to Q while your right index prepares for U.",
      tips: [
        "Do not twist your entire hand; articulate the pinky upward.",
        "Keep the left index anchored over F."
      ]
    },
    demonstration: {
      activeKeys: ["q", "a"],
      primaryFinger: "Left Pinky Finger (Reach upward from A)",
      anchorKeys: ["f", "j"],
      postureTip: "Reach up-left to Q with your left pinky, then return to A."
    },
    guidedDrills: [
      { id: "37-g1", title: "Q Snap Isolation", text: "q aq qa qq q aq qa" },
      { id: "37-g2", title: "Qu Digrams", text: "quit quite quote query" }
    ],
    independentDrills: [
      { id: "37-i1", title: "Q Lexicon", text: "equal squad square squat quit quite quote query equal" }
    ],
    finalChallenge: {
      text: "q aq qa qq quit quite quote query equal squad square squat",
      targetWpm: 18,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 38
  // ==========================================
  {
    id: 38,
    stageId: 3,
    lessonNumber: 8,
    title: "Lesson L-38: Right Pinky Upward Reach (P Key)",
    instructions: "Reach your right pinky upward from semicolon (;) to strike P, completing the top row.",
    targetWpm: 19,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", "t", "y", "w", "o", "q", "p", " "],
    text: "p ;p p; pp up part pay stop help keep group sleep paper play",
    learn: {
      concept: "Right Pinky Reach & Top Row Completion",
      explanation: "The P key completes all ten letters of the top row (QWERTYUIOP). Your right pinky reaches upward from the semicolon (;) key. Return immediately to the home row after each strike.",
      tips: [
        "Strike P lightly with the tip of your right pinky.",
        "Keep your right index anchored over the J bump."
      ]
    },
    demonstration: {
      activeKeys: ["p", ";"],
      primaryFinger: "Right Pinky Finger (Reach upward from ;)",
      anchorKeys: ["f", "j"],
      postureTip: "Extend your right pinky up to P and return to semicolon."
    },
    guidedDrills: [
      { id: "38-g1", title: "P Snap Isolation", text: "p ;p p; pp p ;p p;" },
      { id: "38-g2", title: "Common P Words", text: "up part pay stop help" }
    ],
    independentDrills: [
      { id: "38-i1", title: "P Integration", text: "keep group sleep paper play up part pay stop help" }
    ],
    finalChallenge: {
      text: "p ;p p; pp up part pay stop help keep group sleep paper play",
      targetWpm: 19,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 39
  // ==========================================
  {
    id: 39,
    stageId: 3,
    lessonNumber: 9,
    title: "Lesson L-39: Full Top Row + Home Row Synthesis",
    instructions: "Coordinate all ten fingers across the complete Home Row and complete Top Row.",
    targetWpm: 20,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", "t", "y", "w", "o", "q", "p", " "],
    text: "type report writer power people query output party pure trip",
    learn: {
      concept: "Upper Tier Mastery",
      explanation: "You now command 20 keys: all 10 on the Home Row and all 10 on the Top Row. The majority of written English words can now be typed purely through muscle memory.",
      tips: [
        "Trust your fingers; do not look down at the keyboard.",
        "Always return fingers to their home keys immediately."
      ]
    },
    demonstration: {
      activeKeys: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
      primaryFinger: "All 10 Fingers (Complete Top Tier)",
      anchorKeys: ["f", "j"],
      postureTip: "Maintain natural, relaxed posture as fingers alternate smoothly between tiers."
    },
    guidedDrills: [
      { id: "39-g1", title: "Left-Hand Dominant", text: "type report writer power" },
      { id: "39-g2", title: "Right-Hand Dominant", text: "people query output party" }
    ],
    independentDrills: [
      { id: "39-i1", title: "Tier Synthesis", text: "type report writer power people query output party pure trip" }
    ],
    finalChallenge: {
      text: "type report writer power people query output party pure trip",
      targetWpm: 20,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 40
  // ==========================================
  {
    id: 40,
    stageId: 3,
    lessonNumber: 10,
    title: "Lesson L-40: Real-Life Professional Sentence Fluency",
    instructions: "Type full professional sentences combining Home Row and Top Row vocabulary.",
    targetWpm: 21,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", "t", "y", "w", "o", "q", "p", " "],
    text: "they wrote a quiet report; our group will reply to your letter; stay alert;",
    learn: {
      concept: "Multi-Word Clause Synthesis",
      explanation: "Typing continuous sentences requires keeping forward rhythm across word boundaries and punctuation. Train your eyes to read one or two words ahead of what your fingers are striking.",
      tips: [
        "Strike the semicolon key cleanly without wrist shift.",
        "Tap the spacebar with your dominant thumb immediately after words."
      ]
    },
    demonstration: {
      activeKeys: ["t", "h", "e", "y", "w", "r", "o", "u", "p", ";"],
      primaryFinger: "Multi-Tier Sentence Coordination",
      anchorKeys: ["f", "j"],
      postureTip: "Breathe steadily and let words flow with continuous momentum."
    },
    guidedDrills: [
      { id: "40-g1", title: "Clause 1", text: "they wrote a quiet report;" },
      { id: "40-g2", title: "Clause 2", text: "our group will reply to your letter; stay alert;" }
    ],
    independentDrills: [
      { id: "40-i1", title: "Full Sentence Cadence", text: "they wrote a quiet report; our group will reply to your letter; stay alert;" }
    ],
    finalChallenge: {
      text: "they wrote a quiet report; our group will reply to your letter; stay alert;",
      targetWpm: 21,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 41
  // ==========================================
  {
    id: 41,
    stageId: 3,
    lessonNumber: 11,
    title: "Lesson L-41: Left Index Downward Reach (V Key)",
    instructions: "Reach your left index finger downward and slightly rightward from F to strike V.",
    targetWpm: 20,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", "t", "y", "w", "o", "q", "p", "v", " "],
    text: "v fv vf vv view very vote give ever live leave prove heavy",
    learn: {
      concept: "Bottom Row Transition (V Key)",
      explanation: "Welcome to the Bottom Row. The V key is operated by the left index finger reaching diagonally downward from F. Curl the finger inward beneath the knuckle and return straight to F.",
      tips: [
        "Curl the finger pad downward; do not drop your wrist below the desk.",
        "Feel the tactile ridge on F before and after every reach."
      ]
    },
    demonstration: {
      activeKeys: ["v", "f"],
      primaryFinger: "Left Index Finger (Reach downward from F)",
      anchorKeys: ["f", "j"],
      postureTip: "Curl your left index down-right to strike V, then snap back to F."
    },
    guidedDrills: [
      { id: "41-g1", title: "V Snap Isolation", text: "v fv vf vv v fv vf" },
      { id: "41-g2", title: "Common V Words", text: "view very vote give ever" }
    ],
    independentDrills: [
      { id: "41-i1", title: "V Vocabulary", text: "live leave prove heavy view very vote give ever" }
    ],
    finalChallenge: {
      text: "v fv vf vv view very vote give ever live leave prove heavy",
      targetWpm: 20,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 42
  // ==========================================
  {
    id: 42,
    stageId: 3,
    lessonNumber: 12,
    title: "Lesson L-42: Right Index Downward Reach (M Key)",
    instructions: "Reach your right index finger downward and slightly leftward from J to strike M.",
    targetWpm: 20,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", "t", "y", "w", "o", "q", "p", "v", "m", " "],
    text: "m jm mj mm make more some must time move home meet small map",
    learn: {
      concept: "Bottom Row Transition (M Key)",
      explanation: "The M key mirrors V on the right hand. Your right index finger curls downward and slightly leftward from J to strike M, then snaps back to the J tactile bump.",
      tips: [
        "Curl the finger naturally; do not collapse your hand palm-down.",
        "Strike cleanly with the fingertip pad."
      ]
    },
    demonstration: {
      activeKeys: ["m", "j"],
      primaryFinger: "Right Index Finger (Reach downward from J)",
      anchorKeys: ["f", "j"],
      postureTip: "Curl your right index down-left to strike M, then snap back to J."
    },
    guidedDrills: [
      { id: "42-g1", title: "M Snap Isolation", text: "m jm mj mm m jm mj" },
      { id: "42-g2", title: "High-Frequency M Words", text: "make more some must time" }
    ],
    independentDrills: [
      { id: "42-i1", title: "M Vocabulary Flow", text: "move home meet small map make more some must time" }
    ],
    finalChallenge: {
      text: "m jm mj mm make more some must time move home meet small map",
      targetWpm: 20,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 43
  // ==========================================
  {
    id: 43,
    stageId: 3,
    lessonNumber: 13,
    title: "Lesson L-43: Bilateral Bottom Coordination (V and M)",
    instructions: "Coordinate alternating downward reaches between left index (V) and right index (M).",
    targetWpm: 21,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", "t", "y", "w", "o", "q", "p", "v", "m", " "],
    text: "move movie volume remove improve market limit memory frame motive",
    learn: {
      concept: "Bottom Tier Alternation",
      explanation: "Words like 'volume', 'movie', and 'improve' require rapid alternation between downward index reaches on opposite hands. Maintain steady rhythm without pausing between hand transitions.",
      tips: [
        "Keep hands centered over the Home Row bumps.",
        "Strike downward with light, responsive finger taps."
      ]
    },
    demonstration: {
      activeKeys: ["v", "m", "f", "j"],
      primaryFinger: "Left Index (V) & Right Index (M)",
      anchorKeys: ["f", "j"],
      postureTip: "Both index fingers alternate downward reaches while wrists stay elevated."
    },
    guidedDrills: [
      { id: "43-g1", title: "V-M Pairs", text: "move movie volume remove" },
      { id: "43-g2", title: "Core V-M Lexicon", text: "improve market limit memory" }
    ],
    independentDrills: [
      { id: "43-i1", title: "V & M Synergy", text: "move movie volume remove improve market limit memory frame motive" }
    ],
    finalChallenge: {
      text: "move movie volume remove improve market limit memory frame motive",
      targetWpm: 21,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 44
  // ==========================================
  {
    id: 44,
    stageId: 3,
    lessonNumber: 14,
    title: "Lesson L-44: Full-Tier Sentences & Pacing Drill",
    instructions: "Build continuous typing speed across all three keyboard tiers (Top, Home, and Bottom).",
    targetWpm: 22,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", "t", "y", "w", "o", "q", "p", "v", "m", " "],
    text: "we must improve every move; smart teams value time with volume; give your view;",
    learn: {
      concept: "Three-Tier Vertical Fluidity",
      explanation: "You are now transitioning fingers smoothly between the Top, Home, and Bottom tiers. Consistent vertical hand posture is key: never rest your wrists on the desk while typing multi-tier sentences.",
      tips: [
        "Maintain relaxed breathing and avoid tense forearm muscles.",
        "Keep keystroke speed constant across all letters."
      ]
    },
    demonstration: {
      activeKeys: ["w", "e", "m", "u", "s", "t", "v", "r", "y", ";"],
      primaryFinger: "Three-Tier Integration",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover lightly as fingers move effortlessly between rows."
    },
    guidedDrills: [
      { id: "44-g1", title: "Clause 1", text: "we must improve every move;" },
      { id: "44-g2", title: "Clause 2", text: "smart teams value time with volume; give your view;" }
    ],
    independentDrills: [
      { id: "44-i1", title: "Full Three-Tier Flow", text: "we must improve every move; smart teams value time with volume; give your view;" }
    ],
    finalChallenge: {
      text: "we must improve every move; smart teams value time with volume; give your view;",
      targetWpm: 22,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 45
  // ==========================================
  {
    id: 45,
    stageId: 3,
    lessonNumber: 15,
    title: "Lesson L-45: Stage 3 Certification Exam",
    instructions: "Pass the Stage 3 Gateway Exam covering complete Home Row, complete Top Row, and Bottom Row reaches V and M.",
    targetWpm: 25,
    minAccuracy: 95,
    isExam: true,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", "t", "y", "w", "o", "q", "p", "v", "m", " "],
    text: "every good team will move fast; we must provide great value to people; quality reports prove our work is true;",
    learn: {
      concept: "Stage 3 Gateway Certification",
      explanation: "This assessment certifies full mastery across 22 primary keys: the entire Home Row, the entire Top Row (QWERTYUIOP), and the initial Bottom Row keys (V and M). Achieving 25 WPM with >= 95% accuracy unlocks Stage 4: Capitalization & Shift Mastery.",
      tips: [
        "Do not look at the keyboard under any circumstances.",
        "Rely purely on muscle memory and the F and J homing bumps.",
        "Keep rhythm steady; avoid rushed bursts followed by hesitations."
      ]
    },
    demonstration: {
      activeKeys: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "v", "m"],
      primaryFinger: "Full 22-Key Master Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Sit tall, breathe calmly, and execute light, accurate strokes."
    },
    guidedDrills: [
      { id: "45-g1", title: "Warmup: Tier Cadence", text: "every good team will move fast; we must provide great value;" },
      { id: "45-g2", title: "Warmup: Pacing", text: "quality reports prove our work is true; we value time;" }
    ],
    independentDrills: [
      { id: "45-i1", title: "Pre-Exam Simulation", text: "every good team will move fast; we must provide great value to people; quality reports prove our work is true;" }
    ],
    finalChallenge: {
      text: "every good team will move fast; we must provide great value to people; quality reports prove our work is true;",
      targetWpm: 25,
      minAccuracy: 95
    }
  }
];
