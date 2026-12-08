import { Lesson } from "../types/lessonTypes";

const BASE_KEYS = [
  "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
  "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
  "v", "m", "c", ",", "b", "n", ".", "x", "z", "/", " ",
  "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M",
  "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"
];

export const STAGE_6_LESSONS: Lesson[] = [
  // ==========================================
  // LESSON 76
  // ==========================================
  {
    id: 76,
    stageId: 6,
    lessonNumber: 1,
    title: "Lesson L-76: Index Finger Number Reach (4 and 7)",
    instructions: "Reach left index up to 4 (above R) and right index up to 7 (above U), snapping back to home row.",
    targetWpm: 26,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "4", "7"],
    text: "4 7 4 7 44 77 47 74 4 days, 7 weeks, 47 miles, 74 steps.",
    learn: {
      concept: "Index Number Reach (4 and 7)",
      explanation: "The number row requires a two-row upward reach. Your left index extends up past R to strike 4; your right index extends up past U to strike 7. Keep your hand level and snap back to the F and J bumps immediately.",
      tips: [
        "Reach with the index finger without shifting your entire palm forward.",
        "Feel the tactile bumps on F and J before and after every reach.",
        "Do not look down at the number row."
      ]
    },
    demonstration: {
      activeKeys: ["4", "7", "f", "j"],
      primaryFinger: "Left Index (4) & Right Index (7)",
      anchorKeys: ["f", "j"],
      postureTip: "Reach upward with index fingers while keeping wrists elevated above the desk."
    },
    guidedDrills: [
      { id: "76-g1", title: "4 and 7 Snap Isolation", text: "4 7 4 7 44 77" },
      { id: "76-g2", title: "Quantity Pairs", text: "4 days, 7 weeks, 47 miles, 74 steps." }
    ],
    independentDrills: [
      { id: "76-i1", title: "Index Digits Integration", text: "4 days, 7 weeks, 47 miles, 74 steps. 4 items, 7 goals." }
    ],
    finalChallenge: {
      text: "4 7 4 7 44 77 47 74 4 days, 7 weeks, 47 miles, 74 steps.",
      targetWpm: 26,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 77
  // ==========================================
  {
    id: 77,
    stageId: 6,
    lessonNumber: 2,
    title: "Lesson L-77: Index Inner Number Reach (5 and 6)",
    instructions: "Reach left index up-right to 5 (above T) and right index up-left to 6 (above Y).",
    targetWpm: 26,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "4", "7", "5", "6"],
    text: "5 6 5 6 55 66 56 65 5 hours, 6 days, 56 workers, 65 points.",
    learn: {
      concept: "Central Number Reach (5 and 6)",
      explanation: "5 and 6 sit in the center of the number row. The left index finger reaches upward and inward past T to tap 5. The right index finger reaches upward and inward past Y to tap 6.",
      tips: [
        "Extend the finger diagonally without twisting your wrist.",
        "Return fingers to F and J as soon as the key registers."
      ]
    },
    demonstration: {
      activeKeys: ["5", "6", "f", "j"],
      primaryFinger: "Left Index (5) & Right Index (6)",
      anchorKeys: ["f", "j"],
      postureTip: "Index fingers articulate diagonally into the center number gap."
    },
    guidedDrills: [
      { id: "77-g1", title: "5 and 6 Snap Isolation", text: "5 6 5 6 55 66" },
      { id: "77-g2", title: "5 and 6 Time Units", text: "5 hours, 6 days, 56 workers, 65 points." }
    ],
    independentDrills: [
      { id: "77-i1", title: "Center Number Cadence", text: "5 hours, 6 days, 56 workers, 65 points. 5 miles, 6 hours." }
    ],
    finalChallenge: {
      text: "5 6 5 6 55 66 56 65 5 hours, 6 days, 56 workers, 65 points.",
      targetWpm: 26,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 78
  // ==========================================
  {
    id: 78,
    stageId: 6,
    lessonNumber: 3,
    title: "Lesson L-78: Central Index Number Clusters (4, 5, 6, 7)",
    instructions: "Alternate all four index number reaches across rooms, routes, and flight numbers.",
    targetWpm: 27,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "4", "5", "6", "7"],
    text: "45 67 54 76 4567 7654 Room 45, Gate 67, Route 54, Flight 76.",
    learn: {
      concept: "Four-Finger Index Number Synergy",
      explanation: "4, 5, 6, and 7 account for 40% of the number row. Mastering these index numbers creates fluid muscle memory for room numbers, flight gates, and catalog codes.",
      tips: [
        "Maintain rhythm through commas and capitalized nouns.",
        "Keep remaining fingers lightly resting in their home row positions."
      ]
    },
    demonstration: {
      activeKeys: ["4", "5", "6", "7", "f", "j"],
      primaryFinger: "Both Index Fingers (4, 5, 6, 7 Matrix)",
      anchorKeys: ["f", "j"],
      postureTip: "Keep thumbs poised over the spacebar while index fingers alternate upward."
    },
    guidedDrills: [
      { id: "78-g1", title: "Sequence Drill", text: "45 67 54 76 4567" },
      { id: "78-g2", title: "Travel & Room Codes", text: "Room 45, Gate 67, Route 54, Flight 76." }
    ],
    independentDrills: [
      { id: "78-i1", title: "Continuous Index Numerical Flow", text: "Room 45, Gate 67, Route 54, Flight 76. Track 45, Line 67." }
    ],
    finalChallenge: {
      text: "45 67 54 76 4567 7654 Room 45, Gate 67, Route 54, Flight 76.",
      targetWpm: 27,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 79
  // ==========================================
  {
    id: 79,
    stageId: 6,
    lessonNumber: 4,
    title: "Lesson L-79: Middle Finger Number Reach (3 and 8)",
    instructions: "Reach left middle finger up past E to strike 3, and right middle finger up past I to strike 8.",
    targetWpm: 27,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "3", "4", "5", "6", "7", "8"],
    text: "3 8 3 8 33 88 38 83 3 cars, 8 trucks, 38 boxes, 83 yards.",
    learn: {
      concept: "Middle Finger Number Reach (3 and 8)",
      explanation: "The middle finger extends straight upward from the home row past E and I. Left middle strikes 3; right middle strikes 8. Return immediately to D and K.",
      tips: [
        "Extend the middle finger directly upward along its natural column.",
        "Keep index fingers anchored over F and J for balance."
      ]
    },
    demonstration: {
      activeKeys: ["3", "8", "d", "k"],
      primaryFinger: "Left Middle (3) & Right Middle (8)",
      anchorKeys: ["f", "j"],
      postureTip: "Middle fingers reach straight upward while hands stay steady."
    },
    guidedDrills: [
      { id: "79-g1", title: "3 and 8 Snap Isolation", text: "3 8 3 8 33 88" },
      { id: "79-g2", title: "Inventory Count", text: "3 cars, 8 trucks, 38 boxes, 83 yards." }
    ],
    independentDrills: [
      { id: "79-i1", title: "Middle Number Cadence", text: "3 cars, 8 trucks, 38 boxes, 83 yards. 3 days, 8 hours." }
    ],
    finalChallenge: {
      text: "3 8 3 8 33 88 38 83 3 cars, 8 trucks, 38 boxes, 83 yards.",
      targetWpm: 27,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 80
  // ==========================================
  {
    id: 80,
    stageId: 6,
    lessonNumber: 5,
    title: "Lesson L-80: Core Numerical Matrix (3, 4, 5, 6, 7, 8)",
    instructions: "Combine middle and index numbers in realistic model codes and order IDs.",
    targetWpm: 28,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "3", "4", "5", "6", "7", "8"],
    text: "34 56 78 87 65 43 Order 345, Batch 678, Code 38, Model 56.",
    learn: {
      concept: "Six-Key Numerical Fluidity",
      explanation: "With 3, 4, 5, 6, 7, and 8, you control the entire central numerical core. Combining these keys with capitalized labels mirrors practical warehouse, commerce, and engineering workflows.",
      tips: [
        "Strike the numbers with light, vertical fingertip pressure.",
        "Do not hesitate after typing the comma and space."
      ]
    },
    demonstration: {
      activeKeys: ["3", "4", "5", "6", "7", "8"],
      primaryFinger: "Middle & Index Core Number Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Maintain natural hand arch as fingers move between letters and numbers."
    },
    guidedDrills: [
      { id: "80-g1", title: "Core Pairs", text: "34 56 78 87 65" },
      { id: "80-g2", title: "Order & Batch Labels", text: "Order 345, Batch 678, Code 38, Model 56." }
    ],
    independentDrills: [
      { id: "80-i1", title: "Commercial ID Flow", text: "Order 345, Batch 678, Code 38, Model 56. Section 45, Lane 78." }
    ],
    finalChallenge: {
      text: "34 56 78 87 65 43 Order 345, Batch 678, Code 38, Model 56.",
      targetWpm: 28,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 81
  // ==========================================
  {
    id: 81,
    stageId: 6,
    lessonNumber: 6,
    title: "Lesson L-81: Ring Finger Number Reach (2 and 9)",
    instructions: "Reach left ring finger up past W to strike 2, and right ring finger up past O to strike 9.",
    targetWpm: 28,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "2", "3", "4", "5", "6", "7", "8", "9"],
    text: "2 9 2 9 22 99 29 92 2 cats, 9 dogs, 29 birds, 92 fish.",
    learn: {
      concept: "Ring Finger Number Reach (2 and 9)",
      explanation: "The ring fingers reach up to 2 (from S) and 9 (from L). Because ring fingers share extensor tendons with adjacent fingers, keep movements relaxed and avoid tensing your hands.",
      tips: [
        "Reach with the ring finger pad without pulling the entire wrist backward.",
        "Snap back to S and L immediately."
      ]
    },
    demonstration: {
      activeKeys: ["2", "9", "s", "l"],
      primaryFinger: "Left Ring (2) & Right Ring (9)",
      anchorKeys: ["f", "j"],
      postureTip: "Ring fingers reach upward while index fingers remain anchored near F and J."
    },
    guidedDrills: [
      { id: "81-g1", title: "2 and 9 Snap Isolation", text: "2 9 2 9 22 99" },
      { id: "81-g2", title: "Animal Counts", text: "2 cats, 9 dogs, 29 birds, 92 fish." }
    ],
    independentDrills: [
      { id: "81-i1", title: "Ring Number Cadence", text: "2 cats, 9 dogs, 29 birds, 92 fish. 2 goals, 9 points." }
    ],
    finalChallenge: {
      text: "2 9 2 9 22 99 29 92 2 cats, 9 dogs, 29 birds, 92 fish.",
      targetWpm: 28,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 82
  // ==========================================
  {
    id: 82,
    stageId: 6,
    lessonNumber: 7,
    title: "Lesson L-82: Floor, Apartment & Transit Digits (2, 3, 7, 8, 9)",
    instructions: "Coordinate ring and middle finger numbers across address and transit listings.",
    targetWpm: 29,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "2", "3", "4", "5", "6", "7", "8", "9"],
    text: "23 89 92 38 239 892 Floor 2, Room 39, Apt 82, Call 289.",
    learn: {
      concept: "Outer Tier Digit Synthesis",
      explanation: "Combining 2, 3, 8, and 9 bridges the outer columns of the numerical row. This exercise locks in muscle memory for bus numbers, apartment listings, and floor numbers.",
      tips: [
        "Keep your wrists stationary; let the fingers execute the vertical reaches.",
        "Stay relaxed through transitions between words and numbers."
      ]
    },
    demonstration: {
      activeKeys: ["2", "3", "8", "9"],
      primaryFinger: "Bilateral Ring & Middle Finger Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Fingers move upward independently with zero wrist drag."
    },
    guidedDrills: [
      { id: "82-g1", title: "Outer Pairs", text: "23 89 92 38 239" },
      { id: "82-g2", title: "Listing Codes", text: "Floor 2, Room 39, Apt 82, Call 289." }
    ],
    independentDrills: [
      { id: "82-i1", title: "Transit & Apt Flow", text: "Floor 2, Room 39, Apt 82, Call 289. Bus 23, Train 89." }
    ],
    finalChallenge: {
      text: "23 89 92 38 239 892 Floor 2, Room 39, Apt 82, Call 289.",
      targetWpm: 29,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 83
  // ==========================================
  {
    id: 83,
    stageId: 6,
    lessonNumber: 8,
    title: "Lesson L-83: Pinky Number Reach (1 and 0) - All 10 Digits Unlocked!",
    instructions: "Reach left pinky up past Q to strike 1, and right pinky up past P to strike 0.",
    targetWpm: 29,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
    text: "1 0 1 0 10 100 1000 1 team, 10 members, 100 percent, Level 10.",
    learn: {
      concept: "Pinky Number Reach & Numerical Mastery",
      explanation: "With 1 (left pinky) and 0 (right pinky), all 10 digits (0 through 9) are now under your fingers. Pinky reaches must be crisp, tapping the key and springing straight back to A and semicolon.",
      tips: [
        "Do not slide your whole hand forward to reach 1 or 0.",
        "Keep index fingers anchored near the home row bumps."
      ]
    },
    demonstration: {
      activeKeys: ["1", "0", "a", ";"],
      primaryFinger: "Left Pinky (1) & Right Pinky (0)",
      anchorKeys: ["f", "j"],
      postureTip: "Pinkies reach upward to the row ends and snap back to home position."
    },
    guidedDrills: [
      { id: "83-g1", title: "1 and 0 Snap Isolation", text: "1 0 1 0 10 100" },
      { id: "83-g2", title: "Base-10 Quantities", text: "1 team, 10 members, 100 percent, Level 10." }
    ],
    independentDrills: [
      { id: "83-i1", title: "Tens & Hundreds Integration", text: "1 team, 10 members, 100 percent, Level 10. 1 goal, 10 tasks." }
    ],
    finalChallenge: {
      text: "1 0 1 0 10 100 1000 1 team, 10 members, 100 percent, Level 10.",
      targetWpm: 29,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 84
  // ==========================================
  {
    id: 84,
    stageId: 6,
    lessonNumber: 9,
    title: "Lesson L-84: Round Tens & Decades (10 to 100)",
    instructions: "Build speed on decade intervals and round numerical benchmarks.",
    targetWpm: 30,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
    text: "10 20 30 40 50 60 70 80 90 100 Top 10, Class 20, Rule 50.",
    learn: {
      concept: "Decade Interval Cadence",
      explanation: "Typing round numbers (10, 20, 50, 100) requires striking a number key followed immediately by zero (0) on the right pinky. This drill conditions clean left-to-right handoffs ending in zero.",
      tips: [
        "Prepare the right pinky for 0 as soon as the first digit is struck.",
        "Keep your typing tempo constant."
      ]
    },
    demonstration: {
      activeKeys: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
      primaryFinger: "Bilateral Decade Coordination",
      anchorKeys: ["f", "j"],
      postureTip: "Right pinky taps 0 crisply as leading digits alternate across hands."
    },
    guidedDrills: [
      { id: "84-g1", title: "Decade Scale", text: "10 20 30 40 50" },
      { id: "84-g2", title: "Top Lists & Rules", text: "60 70 80 90 100 Top 10, Class 20, Rule 50." }
    ],
    independentDrills: [
      { id: "84-i1", title: "Decade Prose Flow", text: "Top 10, Class 20, Rule 50. Page 30, Line 40, Year 70." }
    ],
    finalChallenge: {
      text: "10 20 30 40 50 60 70 80 90 100 Top 10, Class 20, Rule 50.",
      targetWpm: 30,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 85
  // ==========================================
  {
    id: 85,
    stageId: 6,
    lessonNumber: 10,
    title: "Lesson L-85: Complete 1-0 Numerical Scale & Permutations",
    instructions: "Flow across the complete number row in ascending, descending, and grouped permutations.",
    targetWpm: 31,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
    text: "12345 67890 09876 54321 Total 123, Count 456, Sum 7890.",
    learn: {
      concept: "Full Number Row Fluidity",
      explanation: "Running your fingers across 12345 and 67890 trains each finger to reach into its respective numerical column without looking down. This is the foundation of high-speed data entry.",
      tips: [
        "Never glance at the keyboard; trust your spatial finger memory.",
        "Keep hand movements compact and controlled."
      ]
    },
    demonstration: {
      activeKeys: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
      primaryFinger: "All 10 Fingers (Complete Numerical Matrix)",
      anchorKeys: ["f", "j"],
      postureTip: "All ten fingers execute sequential number strikes while palms remain level."
    },
    guidedDrills: [
      { id: "85-g1", title: "Scale Permutations", text: "12345 67890 09876" },
      { id: "85-g2", title: "Totals & Sums", text: "Total 123, Count 456, Sum 7890." }
    ],
    independentDrills: [
      { id: "85-i1", title: "Data Entry Synthesis", text: "Total 123, Count 456, Sum 7890. Code 1234, ID 5678." }
    ],
    finalChallenge: {
      text: "12345 67890 09876 54321 Total 123, Count 456, Sum 7890.",
      targetWpm: 31,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 86
  // ==========================================
  {
    id: 86,
    stageId: 6,
    lessonNumber: 11,
    title: "Lesson L-86: Calendar Years, Historical Dates & Milestones",
    instructions: "Type four-digit years, months, and milestone dates naturally within prose.",
    targetWpm: 32,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
    text: "In 1995, we began. By 2010, we grew. In 2024, our team won.",
    learn: {
      concept: "Historical Date & Year Formatting",
      explanation: "Typing years like 1995 or 2024 requires seamless transitions between words, capital month names, and four-digit number sequences. Maintain steady forward momentum.",
      tips: [
        "Do not slow down when transitioning into four-digit years.",
        "Strike the comma and space cleanly after each year."
      ]
    },
    demonstration: {
      activeKeys: ["1", "9", "2", "0", "4", "5"],
      primaryFinger: "Multi-Digit Chronological Sequences",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover comfortably; eyes track one full word ahead."
    },
    guidedDrills: [
      { id: "86-g1", title: "Decade Milestones", text: "In 1995, we began." },
      { id: "86-g2", title: "Recent Milestones", text: "By 2010, we grew. In 2024, our team won." }
    ],
    independentDrills: [
      { id: "86-i1", title: "Full Timeline Flow", text: "In 1995, we began. By 2010, we grew. In 2024, our team won. March 15, 2026." }
    ],
    finalChallenge: {
      text: "In 1995, we began. By 2010, we grew. In 2024, our team won.",
      targetWpm: 32,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 87
  // ==========================================
  {
    id: 87,
    stageId: 6,
    lessonNumber: 12,
    title: "Lesson L-87: Phone Numbers & Postal Codes",
    instructions: "Type grouped numerical sequences including phone numbers, area codes, and zip codes.",
    targetWpm: 32,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
    text: "Call 555 0192 or 800 234 5678. Zip code 90210, Area 10001.",
    learn: {
      concept: "Grouped Digits & Contact Records",
      explanation: "Phone numbers and zip codes require sustained numerical accuracy across 3-to-5 digit clusters. Train your hands to rhythmically chunk numbers without checking the keyboard.",
      tips: [
        "Chunk numbers in groups of 3 and 4 digits.",
        "Strike the spacebar smoothly between digit blocks."
      ]
    },
    demonstration: {
      activeKeys: ["5", "0", "1", "9", "2", "8", "3", "4", "6", "7"],
      primaryFinger: "Grouped Number Cadence",
      anchorKeys: ["f", "j"],
      postureTip: "Fingers tap grouped digits in rapid, light succession."
    },
    guidedDrills: [
      { id: "87-g1", title: "Phone Sequences", text: "Call 555 0192 or 800 234 5678." },
      { id: "87-g2", title: "Postal Codes", text: "Zip code 90210, Area 10001." }
    ],
    independentDrills: [
      { id: "87-i1", title: "Contact & Postal Flow", text: "Call 555 0192 or 800 234 5678. Zip code 90210, Area 10001. Box 450." }
    ],
    finalChallenge: {
      text: "Call 555 0192 or 800 234 5678. Zip code 90210, Area 10001.",
      targetWpm: 32,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 88
  // ==========================================
  {
    id: 88,
    stageId: 6,
    lessonNumber: 13,
    title: "Lesson L-88: Street Addresses & Building Units",
    instructions: "Combine building numbers, street names, suite numbers, and floor units.",
    targetWpm: 33,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
    text: "Meet at 404 Market Street, Suite 12, on Floor 8.",
    learn: {
      concept: "Real-World Address Syntax",
      explanation: "Typing street addresses requires immediate alternation between leading building numbers, capitalized street names, suite designations, and floor levels.",
      tips: [
        "Hit the leading number, space, then capitalize the street name immediately.",
        "Keep your wrist elevation constant throughout."
      ]
    },
    demonstration: {
      activeKeys: ["4", "0", "1", "2", "8", "m", "s", "f"],
      primaryFinger: "Address & Unit Coordination",
      anchorKeys: ["f", "j"],
      postureTip: "Transition smoothly between numerical addresses and capitalized proper names."
    },
    guidedDrills: [
      { id: "88-g1", title: "Street Address", text: "Meet at 404 Market Street," },
      { id: "88-g2", title: "Suite & Unit Detail", text: "Suite 12, on Floor 8. 742 Evergreen Terrace." }
    ],
    independentDrills: [
      { id: "88-i1", title: "Address Synthesis", text: "Meet at 404 Market Street, Suite 12, on Floor 8. 742 Evergreen Terrace." }
    ],
    finalChallenge: {
      text: "Meet at 404 Market Street, Suite 12, on Floor 8.",
      targetWpm: 33,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 89
  // ==========================================
  {
    id: 89,
    stageId: 6,
    lessonNumber: 14,
    title: "Lesson L-89: Mixed Numerical Prose & Inventory Logs",
    instructions: "Type high-density commercial inventory logs with mixed quantities, units, and hours.",
    targetWpm: 34,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
    text: "We shipped 150 laptops, 45 monitors, and 200 cables in 48 hours.",
    learn: {
      concept: "High-Density Commercial Inventory",
      explanation: "In business environments, you will frequently type sentences with dense numerical facts. This drill conditions your fingers to weave numbers into sentences without interrupting your flow.",
      tips: [
        "Treat numbers like regular words; do not pause before striking them.",
        "Breathe calmly and maintain an even cadence."
      ]
    },
    demonstration: {
      activeKeys: ["1", "5", "0", "4", "2", "8"],
      primaryFinger: "High-Density Numerical Cadence",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover lightly as fingers move effortlessly between words and numbers."
    },
    guidedDrills: [
      { id: "89-g1", title: "Inventory Half 1", text: "We shipped 150 laptops, 45 monitors," },
      { id: "89-g2", title: "Inventory Half 2", text: "and 200 cables in 48 hours. Batch 99 passed." }
    ],
    independentDrills: [
      { id: "89-i1", title: "Full Commercial Log", text: "We shipped 150 laptops, 45 monitors, and 200 cables in 48 hours. Batch 99 passed." }
    ],
    finalChallenge: {
      text: "We shipped 150 laptops, 45 monitors, and 200 cables in 48 hours.",
      targetWpm: 34,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 90
  // ==========================================
  {
    id: 90,
    stageId: 6,
    lessonNumber: 15,
    title: "Lesson L-90: Stage 6 Certification Exam (Number Row Mastery)",
    instructions: "Pass the Stage 6 Gateway Exam combining numbers 0-9, capital letters, and punctuation in business prose.",
    targetWpm: 35,
    minAccuracy: 95,
    isExam: true,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
    text: "On July 14, 2025, our team completed 120 projects with 98 percent accuracy. We managed 45 clients across 10 global offices.",
    learn: {
      concept: "Stage 6 Gateway Certification",
      explanation: "This assessment certifies complete fluency across the top Number Row (0 through 9) combined with capital letters, commas, and periods in authentic business prose. Achieving 35 WPM with >= 95% accuracy unlocks Stage 7: Advanced Symbols, Code & Developer Syntax.",
      tips: [
        "Rely 100% on touch memory without looking down at the number row.",
        "Maintain a steady, continuous rhythm across dates, numbers, and words.",
        "Prioritize precision over raw speed."
      ]
    },
    demonstration: {
      activeKeys: [
        "1", "2", "3", "4", "5", "6", "7", "8", "9", "0",
        "Shift", ",", "."
      ],
      primaryFinger: "Complete 40-Key Keyboard & Numerical Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Sit upright, breathe calmly, and strike each key with crisp, centered taps."
    },
    guidedDrills: [
      { id: "90-g1", title: "Exam Warmup 1", text: "On July 14, 2025, our team completed 120 projects with 98 percent accuracy." },
      { id: "90-g2", title: "Exam Warmup 2", text: "We managed 45 clients across 10 global offices." }
    ],
    independentDrills: [
      { id: "90-i1", title: "Pre-Exam Simulation", text: "On July 14, 2025, our team completed 120 projects with 98 percent accuracy. We managed 45 clients across 10 global offices." }
    ],
    finalChallenge: {
      text: "On July 14, 2025, our team completed 120 projects with 98 percent accuracy. We managed 45 clients across 10 global offices.",
      targetWpm: 35,
      minAccuracy: 95
    }
  }
];
