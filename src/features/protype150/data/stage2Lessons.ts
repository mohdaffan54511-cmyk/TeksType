import { Lesson } from "../types/lessonTypes";

export const STAGE_2_LESSONS: Lesson[] = [
  // ==========================================
  // LESSON 16
  // ==========================================
  {
    id: 16,
    stageId: 2,
    lessonNumber: 1,
    title: "Lesson L-16: Left Index Inner Reach (G Key)",
    instructions: "Reach your left index finger horizontally inward from F to G, then return to F.",
    targetWpm: 15,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "j", "k", "l", ";", " "],
    text: "g fg gf gg gag flag glad gas slag fads gala lag flag glad",
    learn: {
      concept: "Horizontal Index Reach (G)",
      explanation: "The G key is located immediately to the right of F. Your left index finger extends to strike G, but your hand must not shift across the keyboard. Immediately return your finger pad to the tactile bump on F.",
      tips: [
        "Reach with the finger pad; keep your wrist stationary.",
        "Always snap back to F before striking the next letter.",
        "Keep the left pinky lightly anchored near the A key."
      ]
    },
    demonstration: {
      activeKeys: ["g", "f"],
      primaryFinger: "Left Index Finger (Reach inward to G)",
      anchorKeys: ["f", "j"],
      postureTip: "Extend your left index finger rightward to tap G, then return immediately to rest on F."
    },
    guidedDrills: [
      { id: "16-g1", title: "G Key Snap Isolation", text: "g fg gf gg g fg gf" },
      { id: "16-g2", title: "Inner Reach Permutations", text: "gag gag fga agf lag gala" }
    ],
    independentDrills: [
      { id: "16-i1", title: "Word Synthesis with G", text: "flag glad gas slag fads lag flag glad" }
    ],
    finalChallenge: {
      text: "g fg gf gg gag flag glad gas slag fads gala lag flag glad",
      targetWpm: 15,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 17
  // ==========================================
  {
    id: 17,
    stageId: 2,
    lessonNumber: 2,
    title: "Lesson L-17: Right Index Inner Reach (H Key)",
    instructions: "Reach your right index finger horizontally inward from J to H, then return to J.",
    targetWpm: 15,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", " "],
    text: "h jh hj hh had has half hall ash dash lash flash shad",
    learn: {
      concept: "Horizontal Index Reach (H)",
      explanation: "The H key mirrors G on the right hand. Your right index finger extends leftward from J to strike H. Do not twist your wrist; only the index finger articulates inward.",
      tips: [
        "Feel the J bump before and after every reach.",
        "Maintain upright, arched knuckles on your right hand.",
        "Strike lightly without lunging forward with your forearm."
      ]
    },
    demonstration: {
      activeKeys: ["h", "j"],
      primaryFinger: "Right Index Finger (Reach inward to H)",
      anchorKeys: ["f", "j"],
      postureTip: "Extend your right index finger leftward to tap H, then return immediately to J."
    },
    guidedDrills: [
      { id: "17-g1", title: "H Key Snap Isolation", text: "h jh hj hh h jh hj" },
      { id: "17-g2", title: "Inner H Pairs", text: "had had has has half half" }
    ],
    independentDrills: [
      { id: "17-i1", title: "Word Synthesis with H", text: "hall ash dash lash flash shad had has" }
    ],
    finalChallenge: {
      text: "h jh hj hh had has half hall ash dash lash flash shad",
      targetWpm: 15,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 18
  // ==========================================
  {
    id: 18,
    stageId: 2,
    lessonNumber: 3,
    title: "Lesson L-18: Center Reach Symmetry (G and H)",
    instructions: "Alternate index reaches across the central keyboard gap (G and H).",
    targetWpm: 16,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", " "],
    text: "gh hg flag half glad dash hall flash slag gash glad half",
    learn: {
      concept: "Bilateral Center Alternation",
      explanation: "G and H sit side-by-side in the center of the keyboard. This exercise builds rapid alternation between left and right index reaches while keeping both hands securely anchored.",
      tips: [
        "Never strike G with your right hand or H with your left hand.",
        "Listen for a steady, continuous rhythm without pauses between hands.",
        "Keep your elbows stationary at your sides."
      ]
    },
    demonstration: {
      activeKeys: ["g", "h", "f", "j"],
      primaryFinger: "Left Index (G) & Right Index (H)",
      anchorKeys: ["f", "j"],
      postureTip: "Keep thumbs poised over the spacebar while index fingers trade center strikes."
    },
    guidedDrills: [
      { id: "18-g1", title: "Center Handoff", text: "gh hg gh hg fgh jhg" },
      { id: "18-g2", title: "Opposing Word Pairs", text: "glad half flag dash hall slag" }
    ],
    independentDrills: [
      { id: "18-i1", title: "Continuous G-H Flow", text: "gh hg flag half glad dash hall flash slag gash" }
    ],
    finalChallenge: {
      text: "gh hg flag half glad dash hall flash slag gash glad half",
      targetWpm: 16,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 19
  // ==========================================
  {
    id: 19,
    stageId: 2,
    lessonNumber: 4,
    title: "Lesson L-19: Complete 10-Key Home Row Integration",
    instructions: "Flow across all ten home row keys: A S D F G and H J K L ;.",
    targetWpm: 16,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", " "],
    text: "asdfg hjkl; flag hall flash glad half shall dash glass flask",
    learn: {
      concept: "Mastery of the Complete Home Row",
      explanation: "You now command all ten keys of the home row. Every single key in this exercise can be struck without moving your wrists away from their primary station.",
      tips: [
        "Do not look at the keyboard under any circumstances.",
        "Keep all eight fingers resting in contact with the key surfaces.",
        "Breathe naturally and maintain an upright spine."
      ]
    },
    demonstration: {
      activeKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";"],
      primaryFinger: "All 10 Fingers (Complete Home Row)",
      anchorKeys: ["f", "j"],
      postureTip: "All ten home positions are active. Float your wrists slightly above the desk."
    },
    guidedDrills: [
      { id: "19-g1", title: "Full Row Scale", text: "asdfg hjkl; asdfg hjkl; gfdsa ;lkjh" },
      { id: "19-g2", title: "Word Synthesis", text: "flag hall flash glad half shall dash" }
    ],
    independentDrills: [
      { id: "19-i1", title: "Home Row Lexicon", text: "glass flask flag hall flash glad half shall dash glass" }
    ],
    finalChallenge: {
      text: "asdfg hjkl; flag hall flash glad half shall dash glass flask",
      targetWpm: 16,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 20
  // ==========================================
  {
    id: 20,
    stageId: 2,
    lessonNumber: 5,
    title: "Lesson L-20: Home Row Sentences & Punctuation",
    instructions: "Type full grammatical phrases using only home row vocabulary and semicolons.",
    targetWpm: 16,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", " "],
    text: "a glad lad had a glass; all flags fall; half a salad; a flash;",
    learn: {
      concept: "Synthesizing Thought Across the Home Row",
      explanation: "When typing complete clauses, look ahead to the next word instead of analyzing individual letters. Train your brain to trigger whole word movements in fluid muscle memory pulses.",
      tips: [
        "Strike the spacebar crisply with your thumb after each word.",
        "Strike the semicolon key with the right pinky without shifting the hand.",
        "Maintain consistent typing cadence from start to finish."
      ]
    },
    demonstration: {
      activeKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", " "],
      primaryFinger: "Coordinated Home Row Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Hold a relaxed hand arch while chaining words together."
    },
    guidedDrills: [
      { id: "20-g1", title: "Clause Practice", text: "a glad lad had a glass; all flags fall;" },
      { id: "20-g2", title: "Salad & Flash", text: "half a salad; a flash; a glad lad had;" }
    ],
    independentDrills: [
      { id: "20-i1", title: "Continuous Clauses", text: "a glad lad had a glass; all flags fall; half a salad; a flash;" }
    ],
    finalChallenge: {
      text: "a glad lad had a glass; all flags fall; half a salad; a flash;",
      targetWpm: 16,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 21
  // ==========================================
  {
    id: 21,
    stageId: 2,
    lessonNumber: 6,
    title: "Lesson L-21: Top Row Vowel Reach (E Key)",
    instructions: "Reach your left middle finger upward from D to strike E, then return to D.",
    targetWpm: 16,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", " "],
    text: "e de ed ee see fed led feel seed deeds fees leaf lake seal",
    learn: {
      concept: "Top Row Reach (E Key)",
      explanation: "The E key is the most frequently used letter in the English language. Your left middle finger rests on D and extends upward and slightly leftward to tap E. It must return to D immediately.",
      tips: [
        "Keep the left index anchored firmly over F while the middle finger reaches.",
        "Do not lift your wrist upward to reach the top row.",
        "Strike lightly with the fingertip pad."
      ]
    },
    demonstration: {
      activeKeys: ["e", "d"],
      primaryFinger: "Left Middle Finger (Reach upward from D)",
      anchorKeys: ["f", "j"],
      postureTip: "Reach upward from D to tap E, then snap back to D immediately."
    },
    guidedDrills: [
      { id: "21-g1", title: "E Key Snap Isolation", text: "e de ed ee e de ed" },
      { id: "21-g2", title: "Double E Words", text: "see feel seed deeds fees see" }
    ],
    independentDrills: [
      { id: "21-i1", title: "Vocabulary with E", text: "see fed led feel seed deeds fees leaf lake seal" }
    ],
    finalChallenge: {
      text: "e de ed ee see fed led feel seed deeds fees leaf lake seal",
      targetWpm: 16,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 22
  // ==========================================
  {
    id: 22,
    stageId: 2,
    lessonNumber: 7,
    title: "Lesson L-22: Home Row + E High-Frequency Vocabulary",
    instructions: "Build muscle memory for words combining the full home row with E.",
    targetWpm: 17,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", " "],
    text: "safe desk feed seal fade ease flee sale held lead shelf deal",
    learn: {
      concept: "Integrating E into Common Words",
      explanation: "Notice how naturally common English vocabulary unfolds now that E is accessible. Transitioning smoothly between home keys and E is essential for fast typing.",
      tips: [
        "Focus on continuous forward momentum without stopping.",
        "Always return fingers to their home anchors after striking E."
      ]
    },
    demonstration: {
      activeKeys: ["e", "s", "a", "f", "d", "l", "k"],
      primaryFinger: "Left Hand Coordination with E",
      anchorKeys: ["f", "j"],
      postureTip: "Keep wrists floating calmly without bouncing."
    },
    guidedDrills: [
      { id: "22-g1", title: "Core E Lexicon", text: "safe desk feed seal fade ease" },
      { id: "22-g2", title: "Extended E Words", text: "flee sale held lead shelf deal" }
    ],
    independentDrills: [
      { id: "22-i1", title: "Fluency Rotation", text: "safe desk feed seal fade ease flee sale held lead shelf deal" }
    ],
    finalChallenge: {
      text: "safe desk feed seal fade ease flee sale held lead shelf deal",
      targetWpm: 17,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 23
  // ==========================================
  {
    id: 23,
    stageId: 2,
    lessonNumber: 8,
    title: "Lesson L-23: Top Row Vowel Reach (I Key)",
    instructions: "Reach your right middle finger upward from K to strike I, then return to K.",
    targetWpm: 16,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", " "],
    text: "i ki ik ii fill fish hill sail kid lid slid side fail silk",
    learn: {
      concept: "Top Row Reach (I Key)",
      explanation: "The I key balances the vowel system on the right hand. Your right middle finger rests on K and reaches upward to tap I, snapping back to K right away.",
      tips: [
        "Keep your right index finger anchored over the J bump.",
        "Do not pivot the entire hand upward; extend only the middle finger.",
        "Strike with crisp, vertical pressure."
      ]
    },
    demonstration: {
      activeKeys: ["i", "k"],
      primaryFinger: "Right Middle Finger (Reach upward from K)",
      anchorKeys: ["f", "j"],
      postureTip: "Extend your right middle finger up to I and snap back to K immediately."
    },
    guidedDrills: [
      { id: "23-g1", title: "I Key Snap Isolation", text: "i ki ik ii i ki ik" },
      { id: "23-g2", title: "Short I Words", text: "fill fish hill sail kid lid slid" }
    ],
    independentDrills: [
      { id: "23-i1", title: "Vocabulary with I", text: "fill fish hill sail kid lid slid side fail silk fill fish" }
    ],
    finalChallenge: {
      text: "i ki ik ii fill fish hill sail kid lid slid side fail silk",
      targetWpm: 16,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 24
  // ==========================================
  {
    id: 24,
    stageId: 2,
    lessonNumber: 9,
    title: "Lesson L-24: Dual Middle Finger Vowel Coordination (E & I)",
    instructions: "Alternate rapidly between left middle finger (E) and right middle finger (I).",
    targetWpm: 17,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", " "],
    text: "life file side like hide silk diesel field shield slides files likes",
    learn: {
      concept: "Symmetrical Vowel Coordination",
      explanation: "Typing words containing both E and I requires symmetrical coordination between your left middle finger and right middle finger. Fluid alternation between these two fingers is a hallmark of skilled typists.",
      tips: [
        "Listen for an even rhythm between left and right hand vowel taps.",
        "Keep both index fingers anchored over F and J."
      ]
    },
    demonstration: {
      activeKeys: ["e", "i", "d", "k"],
      primaryFinger: "Left Middle (E) & Right Middle (I)",
      anchorKeys: ["f", "j"],
      postureTip: "Both middle fingers alternate upward reaches while hands stay floating."
    },
    guidedDrills: [
      { id: "24-g1", title: "E-I Word Pairs", text: "life file side like hide silk" },
      { id: "24-g2", title: "Compound Vowel Words", text: "diesel field shield slides files likes" }
    ],
    independentDrills: [
      { id: "24-i1", title: "E & I Fluency", text: "life file side like hide silk diesel field shield slides files likes" }
    ],
    finalChallenge: {
      text: "life file side like hide silk diesel field shield slides files likes",
      targetWpm: 17,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 25
  // ==========================================
  {
    id: 25,
    stageId: 2,
    lessonNumber: 10,
    title: "Lesson L-25: Vowel Phrases & Sentence Fluency",
    instructions: "Type complete multi-word sentences integrating home row keys and vowels E and I.",
    targetWpm: 17,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", " "],
    text: "she said he is like a kid; fill his glass; a safe side;",
    learn: {
      concept: "High-Frequency Conversational Syntax",
      explanation: "Words like 'she', 'said', 'he', and 'like' make up a large portion of daily conversational English. Typing them should now feel intuitive and automatic.",
      tips: [
        "Aim for zero hesitation on spaces between words.",
        "Maintain upright sitting posture with relaxed shoulders."
      ]
    },
    demonstration: {
      activeKeys: ["s", "h", "e", "a", "i", "d", "l", "k"],
      primaryFinger: "Full Coordinated Typing Cadence",
      anchorKeys: ["f", "j"],
      postureTip: "Execute light, relaxed taps across the entire keyboard width."
    },
    guidedDrills: [
      { id: "25-g1", title: "Phrase Segment 1", text: "she said he is like a kid;" },
      { id: "25-g2", title: "Phrase Segment 2", text: "fill his glass; a safe side;" }
    ],
    independentDrills: [
      { id: "25-i1", title: "Continuous Vowel Flow", text: "she said he is like a kid; fill his glass; a safe side;" }
    ],
    finalChallenge: {
      text: "she said he is like a kid; fill his glass; a safe side;",
      targetWpm: 17,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 26
  // ==========================================
  {
    id: 26,
    stageId: 2,
    lessonNumber: 11,
    title: "Lesson L-26: Left Index Upward Reach (R Key)",
    instructions: "Reach your left index finger upward and slightly leftward from F to strike R.",
    targetWpm: 17,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", " "],
    text: "r fr rf rr are dear fear gear hear read real dark hard rare",
    learn: {
      concept: "Top Row Left Index Reach (R)",
      explanation: "The R key is struck by the left index finger reaching diagonally upward from F. Return immediately to the F tactile bump.",
      tips: [
        "Do not move the whole hand upward; articulate only the index finger.",
        "Keep the left pinky and ring fingers resting lightly on A and S."
      ]
    },
    demonstration: {
      activeKeys: ["r", "f"],
      primaryFinger: "Left Index Finger (Reach upward from F)",
      anchorKeys: ["f", "j"],
      postureTip: "Reach up-left to R with your left index finger, then return to F."
    },
    guidedDrills: [
      { id: "26-g1", title: "R Snap Isolation", text: "r fr rf rr r fr rf" },
      { id: "26-g2", title: "R-Lexicon", text: "are dear fear gear hear read real" }
    ],
    independentDrills: [
      { id: "26-i1", title: "Full R Integration", text: "are dear fear gear hear read real dark hard rare" }
    ],
    finalChallenge: {
      text: "r fr rf rr are dear fear gear hear read real dark hard rare",
      targetWpm: 17,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 27
  // ==========================================
  {
    id: 27,
    stageId: 2,
    lessonNumber: 12,
    title: "Lesson L-27: Right Index Upward Reach (U Key)",
    instructions: "Reach your right index finger upward and slightly leftward from J to strike U.",
    targetWpm: 17,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", " "],
    text: "u ju uj uu us jug lug full rush sure user fuel dual gull judge",
    learn: {
      concept: "Top Row Right Index Reach (U)",
      explanation: "The U key is operated by your right index finger reaching upward from J. Once struck, snap your finger straight back to the J bump.",
      tips: [
        "Feel the J bump as your reference anchor before and after striking U.",
        "Maintain relaxed fingers without tension in the right forearm."
      ]
    },
    demonstration: {
      activeKeys: ["u", "j"],
      primaryFinger: "Right Index Finger (Reach upward from J)",
      anchorKeys: ["f", "j"],
      postureTip: "Reach up-left to U with your right index finger, then return to J."
    },
    guidedDrills: [
      { id: "27-g1", title: "U Snap Isolation", text: "u ju uj uu u ju uj" },
      { id: "27-g2", title: "U Word Pairs", text: "us jug lug full rush sure user" }
    ],
    independentDrills: [
      { id: "27-i1", title: "Full U Integration", text: "us jug lug full rush sure user fuel dual gull judge" }
    ],
    finalChallenge: {
      text: "u ju uj uu us jug lug full rush sure user fuel dual gull judge",
      targetWpm: 17,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 28
  // ==========================================
  {
    id: 28,
    stageId: 2,
    lessonNumber: 13,
    title: "Lesson L-28: Four-Key Top Row Synergy (E, I, R, U)",
    instructions: "Coordinate top-row reach keys across both hands with steady rhythm.",
    targetWpm: 18,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", " "],
    text: "sure user fire rule rise ride rush gear real guard guide figure",
    learn: {
      concept: "Bilateral Top-Row Fluidity",
      explanation: "Combining E and R on the left hand with I and U on the right hand allows you to type hundreds of essential vocabulary words smoothly.",
      tips: [
        "Keep fingers curved; avoid flattening your fingers as they reach upward.",
        "Maintain an even, musical tapping sound across keystrokes."
      ]
    },
    demonstration: {
      activeKeys: ["e", "r", "i", "u", "f", "j"],
      primaryFinger: "Top Row Index & Middle Fingers",
      anchorKeys: ["f", "j"],
      postureTip: "Hands hover lightly over the keyboard as fingers alternate reaches."
    },
    guidedDrills: [
      { id: "28-g1", title: "Left-Hand Top Words", text: "fire real gear rule" },
      { id: "28-g2", title: "Right-Hand Top Words", text: "sure user rise ride rush" }
    ],
    independentDrills: [
      { id: "28-i1", title: "Top Row Vocabulary", text: "sure user fire rule rise ride rush gear real guard guide figure" }
    ],
    finalChallenge: {
      text: "sure user fire rule rise ride rush gear real guard guide figure",
      targetWpm: 18,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 29
  // ==========================================
  {
    id: 29,
    stageId: 2,
    lessonNumber: 14,
    title: "Lesson L-29: Continuous Sentences & Rhythm Drill",
    instructions: "Build sustained cadence across multi-clause English sentences.",
    targetWpm: 18,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", " "],
    text: "he said she had a red dress; read her guide; sure free fire rule;",
    learn: {
      concept: "Endurance & Speed Building",
      explanation: "Typing fluently at 20+ WPM requires sustained rhythm. Train your hands to maintain the exact same typing speed across both easy and challenging letter transitions.",
      tips: [
        "Do not rush on familiar words or halt on unfamiliar ones.",
        "Keep your wrists completely relaxed and floating."
      ]
    },
    demonstration: {
      activeKeys: ["h", "e", "s", "a", "i", "d", "r", "u", "g"],
      primaryFinger: "Continuous Ten-Finger Integration",
      anchorKeys: ["f", "j"],
      postureTip: "Relax your shoulders, breathe evenly, and sustain forward momentum."
    },
    guidedDrills: [
      { id: "29-g1", title: "Sentence Half 1", text: "he said she had a red dress;" },
      { id: "29-g2", title: "Sentence Half 2", text: "read her guide; sure free fire rule;" }
    ],
    independentDrills: [
      { id: "29-i1", title: "Full Sentence Flow", text: "he said she had a red dress; read her guide; sure free fire rule;" }
    ],
    finalChallenge: {
      text: "he said she had a red dress; read her guide; sure free fire rule;",
      targetWpm: 18,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 30
  // ==========================================
  {
    id: 30,
    stageId: 2,
    lessonNumber: 15,
    title: "Lesson L-30: Stage 2 Certification Exam",
    instructions: "Pass the Stage 2 Gateway Exam covering full home row and top row reaches E, I, R, and U.",
    targetWpm: 20,
    minAccuracy: 95,
    isExam: true,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u", " "],
    text: "a leader held a red guide; she said her field is safe; all figures are real; judge us fair;",
    learn: {
      concept: "Stage 2 Comprehensive Certification",
      explanation: "This exam certifies that you have mastered all ten home row keys (A S D F G H J K L ;) plus the four most essential top row anchors (E, I, R, and U). Reaching 20 WPM with >= 95% accuracy officially unlocks Stage 3.",
      tips: [
        "Do not glance at your hands even once.",
        "Trust the F and J tactile bumps to guide your reaches.",
        "Prioritize precision over raw speed; speed will flow naturally."
      ]
    },
    demonstration: {
      activeKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "e", "i", "r", "u"],
      primaryFinger: "Complete 14-Key Touch Typing Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Sit upright, breathe calmly, and execute crisp fingertip strokes."
    },
    guidedDrills: [
      { id: "30-g1", title: "Warmup: Home + Vowel Alternation", text: "asdfg hjkl; e de i ki r fr u ju" },
      { id: "30-g2", title: "Warmup: Exam Lexicon", text: "leader guide safe field figures real judge" }
    ],
    independentDrills: [
      { id: "30-i1", title: "Pre-Exam Test Run", text: "a leader held a red guide; she said her field is safe;" }
    ],
    finalChallenge: {
      text: "a leader held a red guide; she said her field is safe; all figures are real; judge us fair;",
      targetWpm: 20,
      minAccuracy: 95
    }
  }
];
