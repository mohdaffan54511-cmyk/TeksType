import { Lesson } from "../types/lessonTypes";

export const STAGE_1_LESSONS: Lesson[] = [
  // L-1
  {
    id: 1,
    stageId: 1,
    lessonNumber: 1,
    title: "Lesson L-1: The Homing Bumps (F and J)",
    instructions: "Learn keyboard posture and locate the physical bumps on F and J.",
    targetWpm: 10,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["f", "j", " "],
    text: "f j f j ff jj f f j j fj jf f j ff jj",
    learn: {
      concept: "Homing Keys & Physical Markers",
      explanation: "Touch typing means operating the keyboard entirely by muscle memory without looking down at your fingers. The F and J keys feature small raised ridges or bumps. These physical markers allow your index fingers to find their home base purely by touch.",
      tips: [
        "Sit straight with both feet flat on the floor.",
        "Float your wrists above the desk without resting them on the edges.",
        "Feel for the small bumps on F and J before striking."
      ]
    },
    demonstration: {
      activeKeys: ["f", "j"],
      primaryFinger: "Left Index (F) & Right Index (J)",
      anchorKeys: ["f", "j"],
      postureTip: "Place the left index finger on F and right index finger on J. Let thumbs rest lightly over the Spacebar."
    },
    guidedDrills: [
      { id: "1-g1", title: "Left Index Anchor (F)", text: "f f f f f f f f" },
      { id: "1-g2", title: "Right Index Anchor (J)", text: "j j j j j j j j" },
      { id: "1-g3", title: "Index Alternation", text: "f j f j f j f j" }
    ],
    independentDrills: [
      { id: "1-i1", title: "Cadence Control", text: "ff jj ff jj fff jjj" },
      { id: "1-i2", title: "Dynamic Handoff", text: "jf fj jf fj ff jj ff" }
    ],
    finalChallenge: {
      text: "f j f j ff jj f f j j fj jf f j ff jj",
      targetWpm: 10,
      minAccuracy: 95
    }
  },

  // L-2
  {
    id: 2,
    stageId: 1,
    lessonNumber: 2,
    title: "Lesson L-2: Left Index Precision (F Key)",
    instructions: "Develop isolated muscle control and light tapping technique with the left index finger.",
    targetWpm: 10,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["f", " "],
    text: "f ff fff f ff fff ffff f ff f",
    learn: {
      concept: "Left Index Isolation",
      explanation: "The left index finger is your primary left-hand navigation anchor. Strike with a light, springy tap using the tip of the finger pad. Do not mash the key downward with wrist weight.",
      tips: [
        "Keep the knuckle arched; do not let the joint collapse flat.",
        "Release the key immediately upon actuation."
      ]
    },
    demonstration: {
      activeKeys: ["f"],
      primaryFinger: "Left Index Finger",
      anchorKeys: ["f"],
      postureTip: "Keep the other three fingers of your left hand curved gently in the air above the home row."
    },
    guidedDrills: [
      { id: "2-g1", title: "Single Tap Metronome", text: "f f f f f f" },
      { id: "2-g2", title: "Double Tap Burst", text: "ff ff ff ff ff" }
    ],
    independentDrills: [
      { id: "2-i1", title: "Burst Intervals", text: "f ff fff f ff fff f" }
    ],
    finalChallenge: {
      text: "f ff fff f ff fff ffff f ff f",
      targetWpm: 10,
      minAccuracy: 95
    }
  },

  // L-3
  {
    id: 3,
    stageId: 1,
    lessonNumber: 3,
    title: "Lesson L-3: Right Index Precision (J Key)",
    instructions: "Develop isolated muscle control and light tapping technique with the right index finger.",
    targetWpm: 10,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["j", " "],
    text: "j jj jjj j jj jjj jjjj j jj j",
    learn: {
      concept: "Right Index Isolation",
      explanation: "The right index finger anchors on J. Train your right hand to stay calm, centered, and upright while the index finger executes precise, vertical downward taps.",
      tips: [
        "Relax your right shoulder and upper arm.",
        "Maintain the curve of your finger like holding a ball."
      ]
    },
    demonstration: {
      activeKeys: ["j"],
      primaryFinger: "Right Index Finger",
      anchorKeys: ["j"],
      postureTip: "Feel the bump on J before beginning. Never slide your finger around to search for it."
    },
    guidedDrills: [
      { id: "3-g1", title: "Single Tap Metronome", text: "j j j j j j" },
      { id: "3-g2", title: "Double Tap Burst", text: "jj jj jj jj jj" }
    ],
    independentDrills: [
      { id: "3-i1", title: "Burst Intervals", text: "j jj jjj j jj jjj j" }
    ],
    finalChallenge: {
      text: "j jj jjj j jj jjj jjjj j jj j",
      targetWpm: 10,
      minAccuracy: 95
    }
  },

  // L-4
  {
    id: 4,
    stageId: 1,
    lessonNumber: 4,
    title: "Lesson L-4: Thumbs & Spacebar Cadence",
    instructions: "Learn thumb placement and consistent spacing between keystrokes.",
    targetWpm: 12,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["f", "j", " "],
    text: "f j f j ff jj f j f j ff jj",
    learn: {
      concept: "Thumb Spacebar Technique",
      explanation: "The spacebar is operated exclusively by the thumbs. Most touch-typists assign the spacebar to their dominant hand's thumb (typically the right thumb). Never strike the spacebar with an index or middle finger.",
      tips: [
        "Tap the spacebar with the side edge of the thumb, not the flat pad.",
        "Strike the spacebar immediately after the letter without pausing."
      ]
    },
    demonstration: {
      activeKeys: ["f", "j", " "],
      primaryFinger: "Right Thumb (Spacebar)",
      anchorKeys: ["f", "j"],
      postureTip: "Both index fingers remain glued to F and J while the thumb taps space."
    },
    guidedDrills: [
      { id: "4-g1", title: "Spaced Alternation", text: "f j f j f j" },
      { id: "4-g2", title: "Paired Spacing", text: "ff jj ff jj" }
    ],
    independentDrills: [
      { id: "4-i1", title: "Cadence Flow", text: "f j f j ff jj ff jj" }
    ],
    finalChallenge: {
      text: "f j f j ff jj f j f j ff jj",
      targetWpm: 12,
      minAccuracy: 95
    }
  },

  // L-5
  {
    id: 5,
    stageId: 1,
    lessonNumber: 5,
    title: "Lesson L-5: Left Middle Finger (D Key)",
    instructions: "Expand left-hand reach to include the D key using the left middle finger.",
    targetWpm: 12,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["d", "f", "j", " "],
    text: "d f d f dd ff d f j d f j dd ff jj",
    learn: {
      concept: "Left Middle Finger Anchor (D)",
      explanation: "The D key sits immediately to the left of F. The left middle finger rests naturally on D while your left index finger stays anchored on the F bump.",
      tips: [
        "Do not twist your wrist to reach D. The finger simply drops into place.",
        "Keep the left index anchored over F."
      ]
    },
    demonstration: {
      activeKeys: ["d", "f"],
      primaryFinger: "Left Middle Finger (D)",
      anchorKeys: ["f", "j"],
      postureTip: "Your left index stays on F; your left middle finger assumes ownership of D."
    },
    guidedDrills: [
      { id: "5-g1", title: "Middle Finger Tap", text: "d d d d d d" },
      { id: "5-g2", title: "Adjacent Hand Roll", text: "d f d f d f" }
    ],
    independentDrills: [
      { id: "5-i1", title: "Triad Flow", text: "dd ff dd ff d f j d f j" }
    ],
    finalChallenge: {
      text: "d f d f dd ff d f j d f j dd ff jj",
      targetWpm: 12,
      minAccuracy: 95
    }
  },

  // L-6
  {
    id: 6,
    stageId: 1,
    lessonNumber: 6,
    title: "Lesson L-6: Right Middle Finger (K Key)",
    instructions: "Expand right-hand reach to include the K key using the right middle finger.",
    targetWpm: 12,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["d", "f", "j", "k", " "],
    text: "j k j k jj kk d f j k dd ff jj kk",
    learn: {
      concept: "Right Middle Finger Anchor (K)",
      explanation: "The K key sits directly to the right of J. Your right middle finger is assigned exclusively to K. Together, D and K create symmetrical control across both middle fingers.",
      tips: [
        "Curve the right middle finger cleanly.",
        "Do not allow your right index finger to drift away from J."
      ]
    },
    demonstration: {
      activeKeys: ["j", "k"],
      primaryFinger: "Right Middle Finger (K)",
      anchorKeys: ["f", "j"],
      postureTip: "Right index stays on J; right middle finger assumes ownership of K."
    },
    guidedDrills: [
      { id: "6-g1", title: "Middle Finger Tap", text: "k k k k k k" },
      { id: "6-g2", title: "Right Adjacent Roll", text: "j k j k j k" }
    ],
    independentDrills: [
      { id: "6-i1", title: "Symmetrical Index-Middle", text: "d f j k dd ff jj kk" }
    ],
    finalChallenge: {
      text: "j k j k jj kk d f j k dd ff jj kk",
      targetWpm: 12,
      minAccuracy: 95
    }
  },

  // L-7
  {
    id: 7,
    stageId: 1,
    lessonNumber: 7,
    title: "Lesson L-7: Middle & Index Symmetry (D, F, J, K)",
    instructions: "Coordinate both hands across D, F, J, and K with balanced rhythm.",
    targetWpm: 14,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["d", "f", "j", "k", " "],
    text: "df jk df jk d f j k ff jj dd kk fd kj",
    learn: {
      concept: "Bilateral Symmetry & Hand Alternation",
      explanation: "True typing speed develops when hands alternate smoothly. While your left hand types 'df', your right hand prepares for 'jk' without pausing.",
      tips: [
        "Listen for a steady, musical beat in your keystrokes.",
        "Avoid rushing bursts followed by pauses."
      ]
    },
    demonstration: {
      activeKeys: ["d", "f", "j", "k"],
      primaryFinger: "Left & Right Middle + Index Fingers",
      anchorKeys: ["f", "j"],
      postureTip: "Both hands maintain neutral, floating alignment over the keyboard."
    },
    guidedDrills: [
      { id: "7-g1", title: "Two-Hand Handoff", text: "df jk df jk" },
      { id: "7-g2", title: "Reverse Inward Roll", text: "fd kj fd kj" }
    ],
    independentDrills: [
      { id: "7-i1", title: "Four-Key Permutations", text: "df jk fd kj d f j k dd kk ff jj" }
    ],
    finalChallenge: {
      text: "df jk df jk d f j k ff jj dd kk fd kj",
      targetWpm: 14,
      minAccuracy: 95
    }
  },

  // L-8
  {
    id: 8,
    stageId: 1,
    lessonNumber: 8,
    title: "Lesson L-8: Left Ring Finger (S Key)",
    instructions: "Introduce the S key using the left ring finger.",
    targetWpm: 12,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["s", "d", "f", "j", "k", " "],
    text: "s s ss sss s d f sd fs s d f j k",
    learn: {
      concept: "Left Ring Finger Independence (S)",
      explanation: "The human ring finger anatomically shares tendons with the middle and pinky fingers, making it feel stiff initially. Deliberately isolate the left ring finger on S without moving your wrist.",
      tips: [
        "Strike S with a light, deliberate motion.",
        "Do not let the middle finger lift excessively when the ring finger strikes."
      ]
    },
    demonstration: {
      activeKeys: ["s", "d", "f"],
      primaryFinger: "Left Ring Finger (S)",
      anchorKeys: ["f", "j"],
      postureTip: "Left index on F, left middle on D, left ring on S."
    },
    guidedDrills: [
      { id: "8-g1", title: "Ring Finger Isolation", text: "s s s s s s" },
      { id: "8-g2", title: "Three-Finger Inward Roll", text: "s d f s d f" }
    ],
    independentDrills: [
      { id: "8-i1", title: "Triad Transition", text: "ss dd ff s d f j k" }
    ],
    finalChallenge: {
      text: "s s ss sss s d f sd fs s d f j k",
      targetWpm: 12,
      minAccuracy: 95
    }
  },

  // L-9
  {
    id: 9,
    stageId: 1,
    lessonNumber: 9,
    title: "Lesson L-9: Right Ring Finger (L Key)",
    instructions: "Introduce the L key using the right ring finger.",
    targetWpm: 12,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["s", "d", "f", "j", "k", "l", " "],
    text: "l l ll lll l k j l k j s d f j k l",
    learn: {
      concept: "Right Ring Finger Independence (L)",
      explanation: "Your right ring finger rests on the L key. Combined with J and K, this completes a stable three-finger base on your right hand.",
      tips: [
        "Curve your right ring finger naturally.",
        "Keep the right index anchored on the J bump."
      ]
    },
    demonstration: {
      activeKeys: ["j", "k", "l"],
      primaryFinger: "Right Ring Finger (L)",
      anchorKeys: ["f", "j"],
      postureTip: "Right index on J, right middle on K, right ring on L."
    },
    guidedDrills: [
      { id: "9-g1", title: "Ring Finger Isolation", text: "l l l l l l" },
      { id: "9-g2", title: "Three-Finger Inward Roll", text: "l k j l k j" }
    ],
    independentDrills: [
      { id: "9-i1", title: "Symmetrical Ring Pairs", text: "sd lk sd lk s d f j k l" }
    ],
    finalChallenge: {
      text: "l l ll lll l k j l k j s d f j k l",
      targetWpm: 12,
      minAccuracy: 95
    }
  },

  // L-10
  {
    id: 10,
    stageId: 1,
    lessonNumber: 10,
    title: "Lesson L-10: Six-Key Core Flow (S, D, F, J, K, L)",
    instructions: "Build fluid transitions across ring, middle, and index fingers of both hands.",
    targetWpm: 14,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["s", "d", "f", "j", "k", "l", " "],
    text: "sdf jkl sdf jkl fs jd lk sk dl fj",
    learn: {
      concept: "Hexagonal Core Coordination",
      explanation: "S, D, F and J, K, L represent the six most active letters of the home row. Mastering transitions across these six keys forms the foundation for 40+ WPM typing.",
      tips: [
        "Keep finger movements minimal—no high lifting.",
        "Aim for zero pause between the left hand and right hand."
      ]
    },
    demonstration: {
      activeKeys: ["s", "d", "f", "j", "k", "l"],
      primaryFinger: "Ring, Middle, Index (Both Hands)",
      anchorKeys: ["f", "j"],
      postureTip: "Maintain gently curved fingers across both sides of the keyboard."
    },
    guidedDrills: [
      { id: "10-g1", title: "Inward Roll Triplets", text: "sdf jkl sdf jkl" },
      { id: "10-g2", title: "Outward Roll Triplets", text: "fds lkj fds lkj" }
    ],
    independentDrills: [
      { id: "10-i1", title: "Cross-Hand Alternation", text: "sf jl df jk sd lk sdf jkl" }
    ],
    finalChallenge: {
      text: "sdf jkl sdf jkl fs jd lk sk dl fj",
      targetWpm: 14,
      minAccuracy: 95
    }
  },

  // L-11
  {
    id: 11,
    stageId: 1,
    lessonNumber: 11,
    title: "Lesson L-11: Left Pinky Anchor (A Key)",
    instructions: "Introduce the A key using the left little (pinky) finger.",
    targetWpm: 12,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "j", "k", "l", " "],
    text: "a a aa aaa as ad af asdf jkl asdf",
    learn: {
      concept: "Left Pinky Anchor (A)",
      explanation: "The A key completes the left-hand home row. Because the pinky is smaller, strike using the curve of the fingertip. Never pivot your wrist sideways to hit A.",
      tips: [
        "Keep the left index finger resting over F as an anchor.",
        "Strike A with quick, light pressure."
      ]
    },
    demonstration: {
      activeKeys: ["a", "s", "d", "f"],
      primaryFinger: "Left Pinky Finger (A)",
      anchorKeys: ["f", "j"],
      postureTip: "All 4 fingers of the left hand now rest on A, S, D, and F."
    },
    guidedDrills: [
      { id: "11-g1", title: "Pinky Isolation", text: "a a a a a a" },
      { id: "11-g2", title: "Pinky-Ring Pair", text: "as as as as as" }
    ],
    independentDrills: [
      { id: "11-i1", title: "Full Left Home Roll", text: "asdf asdf as df asdf jkl" }
    ],
    finalChallenge: {
      text: "a a aa aaa as ad af asdf jkl asdf",
      targetWpm: 12,
      minAccuracy: 95
    }
  },

  // L-12
  {
    id: 12,
    stageId: 1,
    lessonNumber: 12,
    title: "Lesson L-12: Right Pinky Anchor (Semicolon ;)",
    instructions: "Introduce the semicolon key using the right pinky finger to complete the full home row.",
    targetWpm: 12,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "j", "k", "l", ";", " "],
    text: "; ; ;; ;;; l; k; j; jkl; asdf jkl;",
    learn: {
      concept: "Full 8-Finger Home Row Completion",
      explanation: "The right pinky rests on the semicolon (;) key. All eight fingers are now anchored in standard touch-typing formation: A S D F for the left hand and J K L ; for the right hand.",
      tips: [
        "Rest all eight fingers lightly on the home row simultaneously.",
        "Check that your index fingers can feel the F and J bumps."
      ]
    },
    demonstration: {
      activeKeys: ["j", "k", "l", ";"],
      primaryFinger: "Right Pinky Finger (;)",
      anchorKeys: ["f", "j"],
      postureTip: "Left hand: A-S-D-F. Right hand: J-K-L-;. Thumbs: Spacebar."
    },
    guidedDrills: [
      { id: "12-g1", title: "Right Pinky Isolation", text: "; ; ; ; ; ;" },
      { id: "12-g2", title: "Full Right Home Roll", text: "jkl; jkl; jkl;" }
    ],
    independentDrills: [
      { id: "12-i1", title: "Bilateral Home Quad Rolls", text: "asdf jkl; asdf jkl; fdsa ;lkj" }
    ],
    finalChallenge: {
      text: "; ; ;; ;;; l; k; j; jkl; asdf jkl;",
      targetWpm: 12,
      minAccuracy: 95
    }
  },

  // L-13
  {
    id: 13,
    stageId: 1,
    lessonNumber: 13,
    title: "Lesson L-13: First Real Words (Dad, Sad, Fad, Ask)",
    instructions: "Type real English vocabulary formed entirely from learned home row keys.",
    targetWpm: 14,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "j", "k", "l", ";", " "],
    text: "dad sad fad fall ask all dad sad fall ask",
    learn: {
      concept: "Word Synthesis from the Home Row",
      explanation: "You can now type real words without moving your hands away from the home row. Read whole words rather than individual letters, allowing your fingers to execute the sequence as a single muscle memory impulse.",
      tips: [
        "Look ahead to the next letter while typing the current one.",
        "Always return fingers to their home keys after every keystroke."
      ]
    },
    demonstration: {
      activeKeys: ["a", "s", "d", "f", "k", "l"],
      primaryFinger: "Coordinated Home Row Fingers",
      anchorKeys: ["f", "j"],
      postureTip: "Keep both wrists floating and relaxed as words flow across both hands."
    },
    guidedDrills: [
      { id: "13-g1", title: "Left-Hand Dominant Words", text: "dad sad fad dad sad fad" },
      { id: "13-g2", title: "Cross-Hand Words", text: "ask fall all ask fall all" }
    ],
    independentDrills: [
      { id: "13-i1", title: "Vocabulary Rotation", text: "dad ask fall sad all fad dad sad" }
    ],
    finalChallenge: {
      text: "dad sad fad fall ask all dad sad fall ask",
      targetWpm: 14,
      minAccuracy: 95
    }
  },

  // L-14
  {
    id: 14,
    stageId: 1,
    lessonNumber: 14,
    title: "Lesson L-14: Continuous Home Row Fluency",
    instructions: "Build speed and rhythm across multi-letter home row vocabulary.",
    targetWpm: 15,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "j", "k", "l", ";", " "],
    text: "salad flask shall flash glad fall salad flask shall glad",
    learn: {
      concept: "Extended Home Row Fluency",
      explanation: "Typing multi-syllable words like 'salad', 'flask', and 'shall' exercises the pinky and ring fingers extensively. Maintain consistent keystroke volume and pacing.",
      tips: [
        "Prioritize precision over raw speed. Speed is a byproduct of clean technique.",
        "Do not allow the pinky to lag behind the index finger."
      ]
    },
    demonstration: {
      activeKeys: ["a", "s", "d", "f", "k", "l"],
      primaryFinger: "All Home Row Fingers",
      anchorKeys: ["f", "j"],
      postureTip: "Float hands naturally; let the fingers articulate each key crisply."
    },
    guidedDrills: [
      { id: "14-g1", title: "5-Letter Word Cadence", text: "salad flask shall salad flask" },
      { id: "14-g2", title: "Fluid Word Alternation", text: "glad fall shall flask salad" }
    ],
    independentDrills: [
      { id: "14-i1", title: "Semicolon Phrase Strings", text: "dad had a salad; all lads fall; glad dad;" }
    ],
    finalChallenge: {
      text: "salad flask shall flash glad fall salad flask shall glad",
      targetWpm: 15,
      minAccuracy: 95
    }
  },

  // L-15
  {
    id: 15,
    stageId: 1,
    lessonNumber: 15,
    title: "Lesson L-15: Stage 1 Certification Exam",
    instructions: "Pass the Stage 1 Gateway Exam covering complete home row precision and posture.",
    targetWpm: 15,
    minAccuracy: 96,
    isExam: true,
    allowBackspace: true,
    allowedKeys: ["a", "s", "d", "f", "j", "k", "l", ";", " "],
    text: "asdf jkl; dad sad fad ask all fall salad flask shall glad; a sad lad had a salad; all lads fall;",
    learn: {
      concept: "Stage 1 Comprehensive Certification",
      explanation: "This exam certifies that you have mastered physical keyboard posture, the F and J tactile bumps, all eight home keys (A S D F J K L ;), and spacebar spacing. Passing with >= 96% accuracy unlocks Stage 2: Home Row Mastery.",
      tips: [
        "Do not look down at the keyboard under any circumstances.",
        "Trust the F and J homing bumps.",
        "Keep your rhythm steady from start to finish."
      ]
    },
    demonstration: {
      activeKeys: ["a", "s", "d", "f", "j", "k", "l", ";"],
      primaryFinger: "Complete 8-Finger Anchor Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Sit upright, breathe evenly, and execute light, crisp strokes."
    },
    guidedDrills: [
      { id: "15-g1", title: "Warmup: Home Row Scale", text: "asdf jkl; asdf jkl;" },
      { id: "15-g2", title: "Warmup: Core Lexicon", text: "dad sad ask all fall salad glad" }
    ],
    independentDrills: [
      { id: "15-i1", title: "Pre-Exam Flow", text: "a sad lad had a salad; all lads fall;" }
    ],
    finalChallenge: {
      text: "asdf jkl; dad sad fad ask all fall salad flask shall glad; a sad lad had a salad; all lads fall;",
      targetWpm: 15,
      minAccuracy: 96
    }
  }
];
