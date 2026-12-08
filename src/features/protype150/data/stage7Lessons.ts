import { Lesson } from "../types/lessonTypes";

const BASE_ALPHABET = [
  "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
  "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
  "v", "m", "c", ",", "b", "n", ".", "x", "z", "/", " "
];

const ALL_CAPS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const DIGITS = "0123456789".split("");

const BASE_KEYS = [...BASE_ALPHABET, ...ALL_CAPS, ...DIGITS];

export const STAGE_7_LESSONS: Lesson[] = [
  // ==========================================
  // LESSON 91
  // ==========================================
  {
    id: 91,
    stageId: 7,
    lessonNumber: 1,
    title: "Lesson L-91: Identifiers & Naming Conventions (Hyphen - and Underscore _)",
    instructions: "Reach right pinky up past P to strike hyphen (-), and hold Left Shift + hyphen for underscore (_).",
    targetWpm: 32,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "-", "_"],
    text: "item-id user_name first-class total_count pre-order sub_total",
    learn: {
      concept: "Kebab-Case vs Snake_Case",
      explanation: "Software variables and web URLs rely heavily on hyphens (-) and underscores (_). The hyphen key sits to the right of 0 on the number row. Tap it directly with your right pinky for hyphens, or hold Left Shift with your left pinky for underscores.",
      tips: [
        "Reach with the right pinky upward and slightly rightward from P.",
        "Use Left Shift (opposite hand) when capitalizing into an underscore.",
        "Snap back to home position immediately after each strike."
      ]
    },
    demonstration: {
      activeKeys: ["-", "_", "p", "Shift"],
      primaryFinger: "Right Pinky (Hyphen / Underscore)",
      anchorKeys: ["f", "j"],
      postureTip: "Right pinky articulates to the top-right corner while left hand anchors."
    },
    guidedDrills: [
      { id: "91-g1", title: "Delimiter Snap Isolation", text: "- _ - _ item-id user_name" },
      { id: "91-g2", title: "Identifier Pairs", text: "first-class total_count pre-order" }
    ],
    independentDrills: [
      { id: "91-i1", title: "Naming Convention Flow", text: "item-id user_name first-class total_count pre-order sub_total auto-save" }
    ],
    finalChallenge: {
      text: "item-id user_name first-class total_count pre-order sub_total",
      targetWpm: 32,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 92
  // ==========================================
  {
    id: 92,
    stageId: 7,
    lessonNumber: 2,
    title: "Lesson L-92: Function Arguments & Tuples (Parentheses ( and ))",
    instructions: "Hold Left Shift + 9 for open parenthesis (, and Left Shift + 0 for close parenthesis ).",
    targetWpm: 33,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "-", "_", "(", ")"],
    text: "calc(100) print(user) run(test) (order, 45) count(items) max(2025)",
    learn: {
      concept: "Function Invocations & Enclosures",
      explanation: "Parentheses () enclose function parameters in JavaScript, Python, and SQL. Hold Left Shift with your left pinky, then strike 9 (right ring) for '(' and 0 (right pinky) for ')'.",
      tips: [
        "Keep Left Shift held smoothly while striking 9 or 0.",
        "Do not pause when opening or closing argument lists."
      ]
    },
    demonstration: {
      activeKeys: ["(", ")", "9", "0", "Shift"],
      primaryFinger: "Left Shift + Right Ring (9) & Right Pinky (0)",
      anchorKeys: ["f", "j"],
      postureTip: "Left pinky holds Shift while right hand reaches smoothly to 9 and 0."
    },
    guidedDrills: [
      { id: "92-g1", title: "Parenthesis Isolation", text: "( ) ( ) calc(100) print(user)" },
      { id: "92-g2", title: "Function Calls", text: "run(test) (order, 45) count(items)" }
    ],
    independentDrills: [
      { id: "92-i1", title: "Function Signature Cadence", text: "calc(100) print(user) run(test) (order, 45) count(items) max(2025)" }
    ],
    finalChallenge: {
      text: "calc(100) print(user) run(test) (order, 45) count(items) max(2025)",
      targetWpm: 33,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 93
  // ==========================================
  {
    id: 93,
    stageId: 7,
    lessonNumber: 3,
    title: "Lesson L-93: Key-Value Notation & Quotes (Colon : and Quotes ' \")",
    instructions: "Hold Left Shift + semicolon for colon (:), and tap quote key (') or hold Left Shift + quote for (\").",
    targetWpm: 33,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "-", "_", "(", ")", ":", "'", "\""],
    text: "status: \"active\", 'user': 'admin', port: 8080, type: \"primary\"",
    learn: {
      concept: "Object Properties & String Literals",
      explanation: "Colons (:) define key-value mappings, while quotes (' or \") wrap string data. The quote key sits directly to the right of the semicolon on the home row.",
      tips: [
        "Reach your right pinky slightly to the right of semicolon for quotes.",
        "Hold Left Shift with the left hand when typing double quotes (\") or colons (:)."
      ]
    },
    demonstration: {
      activeKeys: [":", "'", "\"", ";"],
      primaryFinger: "Right Pinky (Colon & Quote Keys)",
      anchorKeys: ["f", "j"],
      postureTip: "Right pinky articulates between semicolon and the quote key naturally."
    },
    guidedDrills: [
      { id: "93-g1", title: "Colon & Quote Snap", text: ": ' \" status: \"active\"" },
      { id: "93-g2", title: "Key-Value Pairs", text: "'user': 'admin', port: 8080" }
    ],
    independentDrills: [
      { id: "93-i1", title: "Object Property Flow", text: "status: \"active\", 'user': 'admin', port: 8080, type: \"primary\"" }
    ],
    finalChallenge: {
      text: "status: \"active\", 'user': 'admin', port: 8080, type: \"primary\"",
      targetWpm: 33,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 94
  // ==========================================
  {
    id: 94,
    stageId: 7,
    lessonNumber: 4,
    title: "Lesson L-94: Alerts & Inquiries (Exclamation ! and Question ?)",
    instructions: "Hold Right Shift + 1 for exclamation (!), and hold Left Shift + slash for question (?).",
    targetWpm: 34,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "-", "_", "(", ")", ":", "'", "\"", "!", "?"],
    text: "Warning! Is the system ready? Alert! Do you confirm? Stop now!",
    learn: {
      concept: "Conditionals & Alert Statements",
      explanation: "Exclamation marks (!) denote warnings and assertions, while question marks (?) are used in conditionals and queries. Strike 1 with left pinky (holding Right Shift) and slash with right pinky (holding Left Shift).",
      tips: [
        "Always use the opposite-hand Shift key.",
        "Follow every terminal exclamation or question mark with an immediate space."
      ]
    },
    demonstration: {
      activeKeys: ["!", "?", "1", "/"],
      primaryFinger: "Opposite-Hand Shift + Outer Pinky Reaches",
      anchorKeys: ["f", "j"],
      postureTip: "Pinkies balance across opposite corners of the keyboard."
    },
    guidedDrills: [
      { id: "94-g1", title: "Punctuation Alert Snap", text: "! ? ! ? Warning! Ready?" },
      { id: "94-g2", title: "System Checks", text: "Alert! Do you confirm? Stop now!" }
    ],
    independentDrills: [
      { id: "94-i1", title: "Alert & Inquiry Flow", text: "Warning! Is the system ready? Alert! Do you confirm? Stop now!" }
    ],
    finalChallenge: {
      text: "Warning! Is the system ready? Alert! Do you confirm? Stop now!",
      targetWpm: 34,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 95
  // ==========================================
  {
    id: 95,
    stageId: 7,
    lessonNumber: 5,
    title: "Lesson L-95: Identifiers & Network Handles (At @ and Hash #)",
    instructions: "Hold Right Shift + 2 for at (@), and hold Right Shift + 3 for hash (#).",
    targetWpm: 34,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "-", "_", "(", ")", ":", "'", "\"", "!", "?", "@", "#"],
    text: "user@domain.com, #tag1, Order #450, admin@typeperfectly.com, #2025",
    learn: {
      concept: "Handles, Selectors & IDs",
      explanation: "The @ symbol (Shift + 2) is used in email addresses, decorator syntax, and mentions. The # symbol (Shift + 3) marks unique database IDs, preprocessor directives, and CSS selectors.",
      tips: [
        "Hold Right Shift with your right pinky while reaching left ring to 2 (@) and left middle to 3 (#).",
        "Keep your wrists steady without lunging forward."
      ]
    },
    demonstration: {
      activeKeys: ["@", "#", "2", "3", "Shift"],
      primaryFinger: "Right Shift + Left Ring (2) & Left Middle (3)",
      anchorKeys: ["f", "j"],
      postureTip: "Right pinky anchors Shift firmly while left fingers reach upward."
    },
    guidedDrills: [
      { id: "95-g1", title: "@ and # Snap Isolation", text: "@ # @ # user@domain.com" },
      { id: "95-g2", title: "Order & Tag Identifiers", text: "#tag1, Order #450, admin@domain.com" }
    ],
    independentDrills: [
      { id: "95-i1", title: "Email & ID Stream", text: "user@domain.com, #tag1, Order #450, admin@typeperfectly.com, #2025" }
    ],
    finalChallenge: {
      text: "user@domain.com, #tag1, Order #450, admin@typeperfectly.com, #2025",
      targetWpm: 34,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 96
  // ==========================================
  {
    id: 96,
    stageId: 7,
    lessonNumber: 6,
    title: "Lesson L-96: Financial & Percentage Formats (Dollar $ and Percent %)",
    instructions: "Hold Right Shift + 4 for dollar ($), and hold Right Shift + 5 for percent (%).",
    targetWpm: 35,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "-", "_", "(", ")", ":", "'", "\"", "!", "?", "@", "#", "$", "%"],
    text: "Price: $450, discount: 15%, total: $1200, tax: 8%, $50 bonus (20%)",
    learn: {
      concept: "Financial Metrics & Ratio Values",
      explanation: "The dollar sign ($) represents monetary figures and template variables. The percent sign (%) represents rates, discounts, and CSS styling ratios. Both are struck by the left index finger with Right Shift.",
      tips: [
        "Hold Right Shift; extend left index up to 4 for $ and up-right to 5 for %.",
        "Return immediately to the home row."
      ]
    },
    demonstration: {
      activeKeys: ["$", "%", "4", "5", "Shift"],
      primaryFinger: "Right Shift + Left Index (4 and 5)",
      anchorKeys: ["f", "j"],
      postureTip: "Hold Right Shift while left index articulates cleanly to $ and %."
    },
    guidedDrills: [
      { id: "96-g1", title: "$ and % Snap Isolation", text: "$ % $ % $450 15%" },
      { id: "96-g2", title: "Financial Pairs", text: "total: $1200, tax: 8%, bonus: $50" }
    ],
    independentDrills: [
      { id: "96-i1", title: "Commercial Metrics Flow", text: "Price: $450, discount: 15%, total: $1200, tax: 8%, $50 bonus (20%)" }
    ],
    finalChallenge: {
      text: "Price: $450, discount: 15%, total: $1200, tax: 8%, $50 bonus (20%)",
      targetWpm: 35,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 97
  // ==========================================
  {
    id: 97,
    stageId: 7,
    lessonNumber: 7,
    title: "Lesson L-97: Logical Conjunctions & Pointers (Ampersand & and Asterisk *)",
    instructions: "Hold Left Shift + 7 for ampersand (&), and hold Left Shift + 8 for asterisk (*).",
    targetWpm: 35,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "-", "_", "(", ")", ":", "'", "\"", "!", "?", "@", "#", "$", "%", "&", "*"],
    text: "Smith & Sons, pointer *ptr, 10 * 5, sales & marketing, count * 2",
    learn: {
      concept: "Bitwise Operators, Pointers & Multiplication",
      explanation: "The ampersand (&) handles logical AND operations, address references, and partnerships. The asterisk (*) serves as the universal multiplication operator, pointer dereference, and wildcard search.",
      tips: [
        "Hold Left Shift with left pinky.",
        "Strike 7 (&) with right index and 8 (*) with right middle finger."
      ]
    },
    demonstration: {
      activeKeys: ["&", "*", "7", "8", "Shift"],
      primaryFinger: "Left Shift + Right Index (7) & Right Middle (8)",
      anchorKeys: ["f", "j"],
      postureTip: "Left pinky holds Shift steadily while right hand executes top-row reach."
    },
    guidedDrills: [
      { id: "97-g1", title: "& and * Snap Isolation", text: "& * & * Smith & Sons" },
      { id: "97-g2", title: "Arithmetic & Pointers", text: "pointer *ptr, 10 * 5, sales & marketing" }
    ],
    independentDrills: [
      { id: "97-i1", title: "Syntax Integration", text: "Smith & Sons, pointer *ptr, 10 * 5, sales & marketing, count * 2" }
    ],
    finalChallenge: {
      text: "Smith & Sons, pointer *ptr, 10 * 5, sales & marketing, count * 2",
      targetWpm: 35,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 98
  // ==========================================
  {
    id: 98,
    stageId: 7,
    lessonNumber: 8,
    title: "Lesson L-98: Variable Assignment & Increments (Equals = and Plus +)",
    instructions: "Tap the key to the right of hyphen for equals (=), and hold Left Shift for plus (+).",
    targetWpm: 36,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "-", "_", "(", ")", ":", "'", "\"", "!", "?", "@", "#", "$", "%", "&", "*", "=", "+"],
    text: "count = 10; total = a + b; index += 1; price = $150 + tax;",
    learn: {
      concept: "Assignment & Arithmetic Syntax",
      explanation: "The equals key (=) assigns values and tests equality (==, ===). The plus sign (+) handles addition, string concatenation, and incrementing (+=, ++). Both reside on the key to the right of hyphen.",
      tips: [
        "Reach with the right pinky upward and rightward to tap = directly.",
        "Hold Left Shift with the left hand when typing +."
      ]
    },
    demonstration: {
      activeKeys: ["=", "+", "Shift"],
      primaryFinger: "Right Pinky (Equals / Plus)",
      anchorKeys: ["f", "j"],
      postureTip: "Right pinky extends to the far upper right while remaining balanced."
    },
    guidedDrills: [
      { id: "98-g1", title: "= and + Snap Isolation", text: "= + = + count = 10" },
      { id: "98-g2", title: "Expression Building", text: "total = a + b; index += 1;" }
    ],
    independentDrills: [
      { id: "98-i1", title: "Assignment Syntax Flow", text: "count = 10; total = a + b; index += 1; price = $150 + tax;" }
    ],
    finalChallenge: {
      text: "count = 10; total = a + b; index += 1; price = $150 + tax;",
      targetWpm: 36,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 99
  // ==========================================
  {
    id: 99,
    stageId: 7,
    lessonNumber: 9,
    title: "Lesson L-99: Array Indexing & Collections (Square Brackets [ and ])",
    instructions: "Reach right pinky rightward past P to strike [ and ].",
    targetWpm: 36,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "-", "_", "(", ")", ":", "'", "\"", "!", "?", "@", "#", "$", "%", "&", "*", "=", "+", "[", "]"],
    text: "items = [10, 20, 30]; list[0] = \"first\"; data[index] = true;",
    learn: {
      concept: "Array Declarations & Lookups",
      explanation: "Square brackets [] declare arrays and access values by numeric index. The [ key sits directly right of P; the ] key sits immediately next to it. Both are struck cleanly by your right pinky.",
      tips: [
        "No Shift is required for square brackets.",
        "Extend only the right pinky; do not drag your right forearm off the desk."
      ]
    },
    demonstration: {
      activeKeys: ["[", "]", "p"],
      primaryFinger: "Right Pinky (Square Bracket Keys)",
      anchorKeys: ["f", "j"],
      postureTip: "Right pinky reaches rightward from P to tap [ and ]."
    },
    guidedDrills: [
      { id: "99-g1", title: "Bracket Snap Isolation", text: "[ ] [ ] items = [10, 20]" },
      { id: "99-g2", title: "Array Lookup Expressions", text: "list[0] = \"first\"; data[index] = true;" }
    ],
    independentDrills: [
      { id: "99-i1", title: "Collection Indexing Flow", text: "items = [10, 20, 30]; list[0] = \"first\"; data[index] = true;" }
    ],
    finalChallenge: {
      text: "items = [10, 20, 30]; list[0] = \"first\"; data[index] = true;",
      targetWpm: 36,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 100
  // ==========================================
  {
    id: 100,
    stageId: 7,
    lessonNumber: 10,
    title: "Lesson L-100: Code Blocks & Object Literals (Curly Braces { and })",
    instructions: "Hold Left Shift + [ for open brace {, and Left Shift + ] for close brace }.",
    targetWpm: 37,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "-", "_", "(", ")", ":", "'", "\"", "!", "?", "@", "#", "$", "%", "&", "*", "=", "+", "[", "]", "{", "}"],
    text: "user = { id: 101, name: \"Affan\", role: \"admin\", active: true };",
    learn: {
      concept: "Scope Encapsulation & Dictionary Records",
      explanation: "Curly braces {} delimit functions, condition blocks, and dictionary/JSON payloads across every modern language. Hold Left Shift with your left pinky and strike [ ({) or ] (}) with your right pinky.",
      tips: [
        "Hold Left Shift firmly before the right pinky reaches for { or }.",
        "Maintain upright, arched knuckles on your right hand."
      ]
    },
    demonstration: {
      activeKeys: ["{", "}", "[", "]", "Shift"],
      primaryFinger: "Left Shift + Right Pinky ([ and ])",
      anchorKeys: ["f", "j"],
      postureTip: "Left pinky holds Shift while right pinky taps { and } with precision."
    },
    guidedDrills: [
      { id: "100-g1", title: "Brace Snap Isolation", text: "{ } { } user = { id: 101 }" },
      { id: "100-g2", title: "Object Literals", text: "{ name: \"Affan\", role: \"admin\" };" }
    ],
    independentDrills: [
      { id: "100-i1", title: "Data Record Flow", text: "user = { id: 101, name: \"Affan\", role: \"admin\", active: true };" }
    ],
    finalChallenge: {
      text: "user = { id: 101, name: \"Affan\", role: \"admin\", active: true };",
      targetWpm: 37,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 101
  // ==========================================
  {
    id: 101,
    stageId: 7,
    lessonNumber: 11,
    title: "Lesson L-101: Comparisons & Component Tags (Angle Brackets < and >)",
    instructions: "Hold Left Shift + comma for less than (<), and hold Left Shift + period for greater than (>).",
    targetWpm: 37,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "-", "_", "(", ")", ":", "'", "\"", "!", "?", "@", "#", "$", "%", "&", "*", "=", "+", "[", "]", "{", "}", "<", ">"],
    text: "if (x < 10 && y > 20) { count++; } const tag = <Button active={true} />;",
    learn: {
      concept: "Relational Operators & JSX / HTML Tags",
      explanation: "Angle brackets (< and >) handle comparison expressions (less than, greater than) and wrap markup components in HTML, XML, and React JSX. They are produced by holding Left Shift and striking comma (<) or period (>).",
      tips: [
        "Hold Left Shift with left pinky.",
        "Curl right middle down for < (comma) and right ring down for > (period)."
      ]
    },
    demonstration: {
      activeKeys: ["<", ">", ",", ".", "Shift"],
      primaryFinger: "Left Shift + Right Middle (<) & Right Ring (>)",
      anchorKeys: ["f", "j"],
      postureTip: "Downward curls of middle and ring fingers while left hand holds Shift."
    },
    guidedDrills: [
      { id: "101-g1", title: "Angle Bracket Isolation", text: "< > < > if (x < 10)" },
      { id: "101-g2", title: "Conditions & Tags", text: "if (y > 20) { return true; }" }
    ],
    independentDrills: [
      { id: "101-i1", title: "Logic & Markup Cadence", text: "if (x < 10 && y > 20) { count++; } const tag = <Button active={true} />;" }
    ],
    finalChallenge: {
      text: "if (x < 10 && y > 20) { count++; } const tag = <Button active={true} />;",
      targetWpm: 37,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 102
  // ==========================================
  {
    id: 102,
    stageId: 7,
    lessonNumber: 12,
    title: "Lesson L-102: Production API Payloads & JSON Data Structures",
    instructions: "Type real production JSON payloads featuring nested objects, arrays, and numerical status codes.",
    targetWpm: 38,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "-", "_", "(", ")", ":", "'", "\"", "!", "?", "@", "#", "$", "%", "&", "*", "=", "+", "[", "]", "{", "}", "<", ">"],
    text: "{\"status\": 200, \"data\": {\"total\": 150, \"items\": [\"laptops\", \"cables\"]}}",
    learn: {
      concept: "Structured Data Serialization (JSON)",
      explanation: "JSON is the universal language of web APIs. Typing quotes, colons, brackets, and braces in rapid succession without hesitation is what separates everyday typists from high-output developers.",
      tips: [
        "Keep your rhythm steady across quotes and colons.",
        "Look ahead to the closing brace and bracket."
      ]
    },
    demonstration: {
      activeKeys: ["{", "}", "[", "]", ":", "\"", ","],
      primaryFinger: "Developer Data Serialization Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover comfortably; eyes track one full word ahead."
    },
    guidedDrills: [
      { id: "102-g1", title: "Response Envelope", text: "{\"status\": 200, \"ok\": true}" },
      { id: "102-g2", title: "Nested Array Payload", text: "\"data\": {\"total\": 150, \"items\": [\"desk\", \"chair\"]}" }
    ],
    independentDrills: [
      { id: "102-i1", title: "Complete API Response", text: "{\"status\": 200, \"data\": {\"total\": 150, \"items\": [\"laptops\", \"cables\"]}}" }
    ],
    finalChallenge: {
      text: "{\"status\": 200, \"data\": {\"total\": 150, \"items\": [\"laptops\", \"cables\"]}}",
      targetWpm: 38,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 103
  // ==========================================
  {
    id: 103,
    stageId: 7,
    lessonNumber: 13,
    title: "Lesson L-103: Relational Database Queries & SQL Keywords",
    instructions: "Type production SQL query statements with capitalized keywords, snake_case columns, and string conditions.",
    targetWpm: 38,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "-", "_", "(", ")", ":", "'", "\"", "!", "?", "@", "#", "$", "%", "&", "*", "=", "+", "[", "]", "{", "}", "<", ">"],
    text: "SELECT id, user_name, total_amount FROM orders WHERE status = 'paid' ORDER BY id DESC;",
    learn: {
      concept: "Relational Query Synthesis",
      explanation: "SQL queries weave capitalized command keywords (SELECT, FROM, WHERE, ORDER BY) with lowercase snake_case columns, single-quoted strings, and trailing semicolons.",
      tips: [
        "Switch effortlessly between uppercase keywords and lowercase identifiers.",
        "Do not slow down when transitioning into quotes and equals signs."
      ]
    },
    demonstration: {
      activeKeys: ["Shift", "_", "=", "'", ";"],
      primaryFinger: "Database Query Synthesizer",
      anchorKeys: ["f", "j"],
      postureTip: "Maintain natural, relaxed posture as fingers alternate smoothly between tiers."
    },
    guidedDrills: [
      { id: "103-g1", title: "Base Select Query", text: "SELECT id, user_name FROM users;" },
      { id: "103-g2", title: "Filtered Order Query", text: "SELECT total FROM orders WHERE status = 'paid';" }
    ],
    independentDrills: [
      { id: "103-i1", title: "Full Production Query", text: "SELECT id, user_name, total_amount FROM orders WHERE status = 'paid' ORDER BY id DESC;" }
    ],
    finalChallenge: {
      text: "SELECT id, user_name, total_amount FROM orders WHERE status = 'paid' ORDER BY id DESC;",
      targetWpm: 38,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 104
  // ==========================================
  {
    id: 104,
    stageId: 7,
    lessonNumber: 14,
    title: "Lesson L-104: Terminal Shell Commands & DevOps Pipelines",
    instructions: "Type real command-line workflows including Git flags, package scripts, path directories, and chained commands.",
    targetWpm: 39,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "-", "_", "(", ")", ":", "'", "\"", "!", "?", "@", "#", "$", "%", "&", "*", "=", "+", "[", "]", "{", "}", "<", ">"],
    text: "git commit -m \"feat: update protype150\" && npm run build; cd /var/log && ls -la",
    learn: {
      concept: "Command-Line Dexterity",
      explanation: "DevOps workflows demand rapid, error-free typing of shell commands featuring flags (-m, -la), boolean chaining (&&), string arguments, directory slashes, and trailing command separators (;).",
      tips: [
        "Strike hyphen-flags without pausing your typing rhythm.",
        "Maintain high accuracy; a single typo in a terminal can fail a deployment."
      ]
    },
    demonstration: {
      activeKeys: ["-", "\"", "&", "/", ";"],
      primaryFinger: "Terminal & Shell Automation",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover lightly as fingers move effortlessly between words and symbols."
    },
    guidedDrills: [
      { id: "104-g1", title: "Git Workflow", text: "git add . && git commit -m \"update\"" },
      { id: "104-g2", title: "Build & Directory Inspection", text: "npm run build; cd /var/log && ls -la" }
    ],
    independentDrills: [
      { id: "104-i1", title: "Chained Pipeline Command", text: "git commit -m \"feat: update protype150\" && npm run build; cd /var/log && ls -la" }
    ],
    finalChallenge: {
      text: "git commit -m \"feat: update protype150\" && npm run build; cd /var/log && ls -la",
      targetWpm: 39,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 105
  // ==========================================
  {
    id: 105,
    stageId: 7,
    lessonNumber: 15,
    title: "Lesson L-105: Stage 7 Certification Exam (Developer & Code Syntax Mastery)",
    instructions: "Pass the Stage 7 Milestone Exam combining complex configuration objects, condition statements, and functions.",
    targetWpm: 40,
    minAccuracy: 95,
    isExam: true,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "-", "_", "(", ")", ":", "'", "\"", "!", "?", "@", "#", "$", "%", "&", "*", "=", "+", "[", "]", "{", "}", "<", ">"],
    text: "const config = { port: 8080, debug: false, env: \"prod\" }; if (status === 200) { runBackup(); }",
    learn: {
      concept: "Stage 7 Gateway Certification",
      explanation: "This assessment certifies complete mastery across modern software engineering syntax: objects, arrays, conditionals, mathematical symbols, and terminal pipelines. Achieving 40 WPM with >= 95% accuracy unlocks Stage 8: Advanced Code Patterns & Multi-Language Frameworks.",
      tips: [
        "Rely 100% on touch memory without looking at any symbol or number.",
        "Focus on smooth, continuous typing rhythm rather than rushed bursts.",
        "Prioritize precision; precision creates pure speed."
      ]
    },
    demonstration: {
      activeKeys: ["=", "{", "}", "(", ")", ":", "\"", ";"],
      primaryFinger: "Complete 60-Key Full-Stack Developer Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Sit upright, breathe calmly, and strike each key with crisp, centered taps."
    },
    guidedDrills: [
      { id: "105-g1", title: "Exam Warmup: Config Block", text: "const config = { port: 8080, debug: false, env: \"prod\" };" },
      { id: "105-g2", title: "Exam Warmup: Condition & Invocation", text: "if (status === 200) { runBackup(); } return total >= 100;" }
    ],
    independentDrills: [
      { id: "105-i1", title: "Pre-Exam Simulation", text: "const config = { port: 8080, debug: false, env: \"prod\" }; if (status === 200) { runBackup(); }" }
    ],
    finalChallenge: {
      text: "const config = { port: 8080, debug: false, env: \"prod\" }; if (status === 200) { runBackup(); }",
      targetWpm: 40,
      minAccuracy: 95
    }
  }
];
