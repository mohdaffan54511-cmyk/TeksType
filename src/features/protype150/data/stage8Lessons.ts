import { Lesson } from "../types/lessonTypes";

const BASE_ALPHABET = [
  "a", "s", "d", "f", "g", "h", "j", "k", "l", ";",
  "e", "i", "r", "u", "t", "y", "w", "o", "q", "p",
  "v", "m", "c", ",", "b", "n", ".", "x", "z", "/", " "
];

const ALL_CAPS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const DIGITS = "0123456789".split("");
const SYMBOLS_STAGE7 = "-()_:'\"!?@#$%&*=+[]{}<>".split("");

const BASE_KEYS = [...BASE_ALPHABET, ...ALL_CAPS, ...DIGITS, ...SYMBOLS_STAGE7];

export const STAGE_8_LESSONS: Lesson[] = [
  // ==========================================
  // LESSON 106
  // ==========================================
  {
    id: 106,
    stageId: 8,
    lessonNumber: 1,
    title: "Lesson L-106: Template Literals & Markdown (Backtick `)",
    instructions: "Reach left pinky up-left past 1 to strike the backtick (`) key, returning to A.",
    targetWpm: 35,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "`"],
    text: "const url = `https://api.domain.com/v1/users/${id}`; console.log(`Ready: ${port}`);",
    learn: {
      concept: "Template Literals & String Interpolation",
      explanation: "The backtick (`) key is located in the upper-left corner of the keyboard to the left of the 1 key. In JavaScript, TypeScript, and Markdown, backticks wrap template literals and inline code snippets.",
      tips: [
        "Reach with the left pinky upward and outward past 1.",
        "Keep the left index anchored near F so your hand stays centered.",
        "Return immediately to A after tapping the backtick."
      ]
    },
    demonstration: {
      activeKeys: ["`", "1", "a"],
      primaryFinger: "Left Pinky (Backtick)",
      anchorKeys: ["f", "j"],
      postureTip: "Left pinky extends up-left to the top corner and returns to A."
    },
    guidedDrills: [
      { id: "106-g1", title: "Backtick Isolation", text: "` ` ` ` `User: ${name}`" },
      { id: "106-g2", title: "Template String Snippet", text: "const msg = `Total: ${count}`;" }
    ],
    independentDrills: [
      { id: "106-i1", title: "API URL Interpolation", text: "const url = `https://api.domain.com/v1/users/${id}`; console.log(`Ready: ${port}`);" }
    ],
    finalChallenge: {
      text: "const url = `https://api.domain.com/v1/users/${id}`; console.log(`Ready: ${port}`);",
      targetWpm: 35,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 107
  // ==========================================
  {
    id: 107,
    stageId: 8,
    lessonNumber: 2,
    title: "Lesson L-107: Type Unions & Unix Pipelines (Pipe |)",
    instructions: "Hold Left Shift while reaching right pinky rightward past Enter to strike pipe (|).",
    targetWpm: 36,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "`", "|"],
    text: "if (isValid || isAdmin) { run(); } cat app.log | grep \"ERROR\" | wc -l;",
    learn: {
      concept: "Logical OR, Type Unions & Shell Pipelines",
      explanation: "The pipe symbol (|) is produced by holding Left Shift and striking the backslash key with your right pinky. It represents logical OR (||) in code, type unions in TypeScript (string | number), and command piping in Unix.",
      tips: [
        "Hold Left Shift firmly with the left pinky.",
        "Extend the right pinky rightward without twisting your wrist.",
        "Double pipe (||) requires two consecutive taps with Shift held."
      ]
    },
    demonstration: {
      activeKeys: ["|", "Shift", "Enter"],
      primaryFinger: "Left Shift + Right Pinky (Pipe)",
      anchorKeys: ["f", "j"],
      postureTip: "Right pinky reaches cleanly past Enter while left pinky anchors Shift."
    },
    guidedDrills: [
      { id: "107-g1", title: "Pipe Isolation", text: "| || | || a || b" },
      { id: "107-g2", title: "TypeScript Union Types", text: "type Status = \"active\" | \"pending\";" }
    ],
    independentDrills: [
      { id: "107-i1", title: "Logical & Pipeline Cadence", text: "if (isValid || isAdmin) { run(); } cat app.log | grep \"ERROR\" | wc -l;" }
    ],
    finalChallenge: {
      text: "if (isValid || isAdmin) { run(); } cat app.log | grep \"ERROR\" | wc -l;",
      targetWpm: 36,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 108
  // ==========================================
  {
    id: 108,
    stageId: 8,
    lessonNumber: 3,
    title: "Lesson L-108: Escape Sequences & Windows Paths (Backslash \\)",
    instructions: "Reach right pinky rightward past Enter to tap backslash (\\) without Shift.",
    targetWpm: 36,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "`", "|", "\\"],
    text: "const path = \"C:\\\\projects\\\\app\"; const text = \"Line 1\\nLine 2\\tTabbed\";",
    learn: {
      concept: "Escape Characters & File System Paths",
      explanation: "The backslash (\\) escapes control characters in strings (\\n for newlines, \\t for tabs, \\\" for literal quotes). On Windows systems, it separates folder directories.",
      tips: [
        "Tap the key directly above Enter with your right pinky without Shift.",
        "Double backslash (\\\\) represents an escaped backslash.",
        "Return the right hand immediately to home keys."
      ]
    },
    demonstration: {
      activeKeys: ["\\", "Enter", ";"],
      primaryFinger: "Right Pinky (Backslash)",
      anchorKeys: ["f", "j"],
      postureTip: "Right pinky extends past the home keys to tap backslash crisply."
    },
    guidedDrills: [
      { id: "108-g1", title: "Backslash Snap Isolation", text: "\\ \\n \\t \\\"" },
      { id: "108-g2", title: "File Path Strings", text: "const dir = \"src\\\\components\";" }
    ],
    independentDrills: [
      { id: "108-i1", title: "Escape Sequence Flow", text: "const path = \"C:\\\\projects\\\\app\"; const text = \"Line 1\\nLine 2\\tTabbed\";" }
    ],
    finalChallenge: {
      text: "const path = \"C:\\\\projects\\\\app\"; const text = \"Line 1\\nLine 2\\tTabbed\";",
      targetWpm: 36,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 109
  // ==========================================
  {
    id: 109,
    stageId: 8,
    lessonNumber: 4,
    title: "Lesson L-109: Home Directory, Bitwise & Git Pointers (Tilde ~ and Caret ^)",
    instructions: "Hold Left Shift + ` for tilde (~), and hold Right Shift + 6 for caret (^).",
    targetWpm: 37,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "`", "|", "\\", "~", "^"],
    text: "cd ~/projects; git reset --hard HEAD^; const approx = ~index; return x ^ y;",
    learn: {
      concept: "Tilde Navigation & Caret Anchors",
      explanation: "The tilde (~) represents the user home directory in Unix and bitwise NOT in code. The caret (^) denotes previous commits in Git (HEAD^), line start anchors in regex, and XOR operators.",
      tips: [
        "For tilde (~), hold Left Shift and reach left pinky to the backtick key.",
        "For caret (^), hold Right Shift and reach right index up-left to 6."
      ]
    },
    demonstration: {
      activeKeys: ["~", "^", "6", "`", "Shift"],
      primaryFinger: "Left Pinky (~) & Right Index (^)",
      anchorKeys: ["f", "j"],
      postureTip: "Bilateral Shift balancing for top-row corner and center reaches."
    },
    guidedDrills: [
      { id: "109-g1", title: "Tilde & Caret Snap", text: "~ ^ ~ ^ cd ~/app" },
      { id: "109-g2", title: "Git Rollbacks", text: "git checkout HEAD^2" }
    ],
    independentDrills: [
      { id: "109-i1", title: "Command & Operator Flow", text: "cd ~/projects; git reset --hard HEAD^; const approx = ~index; return x ^ y;" }
    ],
    finalChallenge: {
      text: "cd ~/projects; git reset --hard HEAD^; const approx = ~index; return x ^ y;",
      targetWpm: 37,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 110
  // ==========================================
  {
    id: 110,
    stageId: 8,
    lessonNumber: 5,
    title: "Lesson L-110: JavaScript Async/Await & Arrow Functions",
    instructions: "Type modern JavaScript arrow function expressions with async and await keywords.",
    targetWpm: 38,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "`", "|", "\\", "~", "^"],
    text: "const fetchUser = async (id) => { const res = await api.get(`/users/${id}`); return res.data; };",
    learn: {
      concept: "Asynchronous JavaScript Architecture",
      explanation: "Arrow functions with the fat arrow (=>), async, await, and template strings form the core syntax of modern web development and Node.js backend services.",
      tips: [
        "Type equals (=) followed immediately by greater-than (>) without pausing.",
        "Transition smoothly between parenthesis parameters and curly braces."
      ]
    },
    demonstration: {
      activeKeys: ["=", ">", "(", ")", "{", "}", "`"],
      primaryFinger: "Asynchronous Functional Syntax",
      anchorKeys: ["f", "j"],
      postureTip: "Keep typing cadence steady through operators and delimiters."
    },
    guidedDrills: [
      { id: "110-g1", title: "Arrow Function Basics", text: "const add = (a, b) => a + b;" },
      { id: "110-g2", title: "Async Wrapper", text: "const run = async () => { await load(); };" }
    ],
    independentDrills: [
      { id: "110-i1", title: "API Service Handler", text: "const fetchUser = async (id) => { const res = await api.get(`/users/${id}`); return res.data; };" }
    ],
    finalChallenge: {
      text: "const fetchUser = async (id) => { const res = await api.get(`/users/${id}`); return res.data; };",
      targetWpm: 38,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 111
  // ==========================================
  {
    id: 111,
    stageId: 8,
    lessonNumber: 6,
    title: "Lesson L-111: Python List Comprehensions & Mathematical Operators",
    instructions: "Type expressive Python list comprehensions with inline conditionals and exponentiation (**).",
    targetWpm: 38,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "`", "|", "\\", "~", "^"],
    text: "squares = [x ** 2 for x in numbers if x % 2 == 0]; clean = [s.strip() for s in lines];",
    learn: {
      concept: "Pythonic Functional Comprehensions",
      explanation: "Python list comprehensions combine brackets [], double asterisks for exponents (**), modulo (%), equality checks (==), and chained method calls (.strip()).",
      tips: [
        "Tap brackets crisply with the right pinky.",
        "Maintain rhythm through keywords (for, in, if)."
      ]
    },
    demonstration: {
      activeKeys: ["[", "]", "*", "%", "=", "."],
      primaryFinger: "Pythonic Data Structures",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover lightly as fingers move effortlessly across brackets and operators."
    },
    guidedDrills: [
      { id: "111-g1", title: "Filtered Comprehension", text: "filtered = [x for x in items if x > 10]" },
      { id: "111-g2", title: "Dictionary Summation", text: "total = sum(item[\"price\"] for item in cart)" }
    ],
    independentDrills: [
      { id: "111-i1", title: "Python Data Pipeline", text: "squares = [x ** 2 for x in numbers if x % 2 == 0]; clean = [s.strip() for s in lines];" }
    ],
    finalChallenge: {
      text: "squares = [x ** 2 for x in numbers if x % 2 == 0]; clean = [s.strip() for s in lines];",
      targetWpm: 38,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 112
  // ==========================================
  {
    id: 112,
    stageId: 8,
    lessonNumber: 7,
    title: "Lesson L-112: React Hooks & State Management",
    instructions: "Type React useState and useEffect declarations with array destructuring and dependencies.",
    targetWpm: 39,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "`", "|", "\\", "~", "^"],
    text: "const [state, setState] = useState({ count: 0, active: false }); useEffect(() => { init(); }, []);",
    learn: {
      concept: "React Component Lifecycle & State Hooks",
      explanation: "React components use array destructuring ([value, setValue]) for state hooks and dependency arrays ([]) inside useEffect callbacks.",
      tips: [
        "Flow naturally from array brackets [] into object curly braces {}.",
        "Do not pause when typing empty dependency arrays ([])."
      ]
    },
    demonstration: {
      activeKeys: ["[", "]", "{", "}", "(", ")", "=", ">"],
      primaryFinger: "React State & Effect Syntax",
      anchorKeys: ["f", "j"],
      postureTip: "Smooth transitions between array brackets and object braces."
    },
    guidedDrills: [
      { id: "112-g1", title: "State Hook", text: "const [data, setData] = useState(null);" },
      { id: "112-g2", title: "Effect Hook with ID", text: "useEffect(() => { load(); }, [id]);" }
    ],
    independentDrills: [
      { id: "112-i1", title: "Component Hook Definition", text: "const [state, setState] = useState({ count: 0, active: false }); useEffect(() => { init(); }, []);" }
    ],
    finalChallenge: {
      text: "const [state, setState] = useState({ count: 0, active: false }); useEffect(() => { init(); }, []);",
      targetWpm: 39,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 113
  // ==========================================
  {
    id: 113,
    stageId: 8,
    lessonNumber: 8,
    title: "Lesson L-113: HTML5 Markup & Tailwind CSS Properties",
    instructions: "Type real JSX elements featuring nested tags, className attributes, and utility styling.",
    targetWpm: 39,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "`", "|", "\\", "~", "^"],
    text: "<div className=\"flex flex-col p-4 bg-white rounded-2xl\"><h2 className=\"font-bold\">Title</h2></div>",
    learn: {
      concept: "Semantic Markup & Utility Classes",
      explanation: "Frontend web development requires typing angle brackets (< and >), attribute assignments (className=\"...\"), and closing tags (</div>) at high speed.",
      tips: [
        "Curl fingers cleanly for angle brackets (< >).",
        "Keep momentum through hyphens in utility class names."
      ]
    },
    demonstration: {
      activeKeys: ["<", ">", "/", "=", "\"", "-"],
      primaryFinger: "JSX & Component Markup Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover comfortably; eyes track one full token ahead."
    },
    guidedDrills: [
      { id: "113-g1", title: "Button Component", text: "<button onClick={handleClick}>Submit</button>" },
      { id: "113-g2", title: "Input Field", text: "<input type=\"text\" value={query} onChange={update} />" }
    ],
    independentDrills: [
      { id: "113-i1", title: "Full Card Layout Element", text: "<div className=\"flex flex-col p-4 bg-white rounded-2xl\"><h2 className=\"font-bold\">Title</h2></div>" }
    ],
    finalChallenge: {
      text: "<div className=\"flex flex-col p-4 bg-white rounded-2xl\"><h2 className=\"font-bold\">Title</h2></div>",
      targetWpm: 39,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 114
  // ==========================================
  {
    id: 114,
    stageId: 8,
    lessonNumber: 9,
    title: "Lesson L-114: Modern CSS Declarations (Flexbox & CSS Grid)",
    instructions: "Type standard CSS property-value declarations with colons, semicolons, rems, and percentages.",
    targetWpm: 40,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "`", "|", "\\", "~", "^"],
    text: "display: flex; flex-direction: column; justify-content: space-between; gap: 1.5rem; width: 100%;",
    learn: {
      concept: "Style Sheet Declarations & Units",
      explanation: "CSS rules follow a repetitive structure: property: value; where colons and semicolons dictate syntax validity. Hyphenated properties (flex-direction, justify-content) demand rhythmic accuracy.",
      tips: [
        "Strike colon (:), spacebar, then type the value immediately.",
        "Terminate every declaration with semicolon (;)."
      ]
    },
    demonstration: {
      activeKeys: [":", ";", "-", "%", "."],
      primaryFinger: "CSS Declaration Engine",
      anchorKeys: ["f", "j"],
      postureTip: "Right pinky alternates between colon and semicolon smoothly."
    },
    guidedDrills: [
      { id: "114-g1", title: "Grid Layout Rule", text: "display: grid; grid-template-columns: repeat(3, 1fr);" },
      { id: "114-g2", title: "Flex Centering", text: "align-items: center; justify-content: center;" }
    ],
    independentDrills: [
      { id: "114-i1", title: "Complete Flexbox Layout Rules", text: "display: flex; flex-direction: column; justify-content: space-between; gap: 1.5rem; width: 100%;" }
    ],
    finalChallenge: {
      text: "display: flex; flex-direction: column; justify-content: space-between; gap: 1.5rem; width: 100%;",
      targetWpm: 40,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 115
  // ==========================================
  {
    id: 115,
    stageId: 8,
    lessonNumber: 10,
    title: "Lesson L-115: TypeScript Types, Interfaces & Generics",
    instructions: "Type production TypeScript definitions featuring interfaces, optional keys (?), arrays, and Record types.",
    targetWpm: 41,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "`", "|", "\\", "~", "^"],
    text: "interface UserProfile { id: string; email: string; roles: string[]; metadata?: Record<string, any>; }",
    learn: {
      concept: "Static Typing & Generic Type Contracts",
      explanation: "TypeScript enforces type contracts with interface definitions, optional properties (?:), generic parameters (<T>), and utility types (Record<K, V>).",
      tips: [
        "Type question marks (?) before colons for optional properties.",
        "Coordinate angle brackets (< >) for generic wrappers."
      ]
    },
    demonstration: {
      activeKeys: ["{", "}", "<", ">", "?", ":", ";", "[", "]"],
      primaryFinger: "Type System Synthesizer",
      anchorKeys: ["f", "j"],
      postureTip: "Hands hover lightly over the keyboard as fingers alternate reaches."
    },
    guidedDrills: [
      { id: "115-g1", title: "Type Union Alias", text: "type ID = string | number;" },
      { id: "115-g2", title: "Generic API Response Contract", text: "interface Response<T> { data: T; status: number; ok: boolean; }" }
    ],
    independentDrills: [
      { id: "115-i1", title: "User Profile Contract", text: "interface UserProfile { id: string; email: string; roles: string[]; metadata?: Record<string, any>; }" }
    ],
    finalChallenge: {
      text: "interface UserProfile { id: string; email: string; roles: string[]; metadata?: Record<string, any>; }",
      targetWpm: 41,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 116
  // ==========================================
  {
    id: 116,
    stageId: 8,
    lessonNumber: 11,
    title: "Lesson L-116: Regular Expressions & Pattern Testing",
    instructions: "Type real validation regular expressions featuring character sets, quantifiers, and test methods.",
    targetWpm: 41,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "`", "|", "\\", "~", "^"],
    text: "const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/; const isMatch = pattern.test(val);",
    learn: {
      concept: "Regex Syntax & Quantifiers",
      explanation: "Regular expressions are wrapped in forward slashes (/pattern/) and use carets (^ for start), dollar signs ($ for end), character sets ([]), plus signs (+), and escaped dots (\\.).",
      tips: [
        "Strike the slashes cleanly without breaking rhythm.",
        "Keep Left Shift and Right Shift alternating smoothly through symbol clusters."
      ]
    },
    demonstration: {
      activeKeys: ["/", "^", "$", "[", "]", "+", "\\", "."],
      primaryFinger: "High-Density Pattern Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Sit upright, breathe calmly, and strike each key with crisp, centered taps."
    },
    guidedDrills: [
      { id: "116-g1", title: "Numeric Pattern", text: "const numRegex = /^[0-9]+$/;" },
      { id: "116-g2", title: "Case-Insensitive Tag", text: "const tagPattern = /<([a-z]+)>/i;" }
    ],
    independentDrills: [
      { id: "116-i1", title: "Email Validation Pattern", text: "const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/; const isMatch = pattern.test(val);" }
    ],
    finalChallenge: {
      text: "const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/; const isMatch = pattern.test(val);",
      targetWpm: 41,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 117
  // ==========================================
  {
    id: 117,
    stageId: 8,
    lessonNumber: 12,
    title: "Lesson L-117: Git Branching & CI/CD Pipelines",
    instructions: "Type real developer Git automation commands with branch switches, staged commits, and push flags.",
    targetWpm: 42,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "`", "|", "\\", "~", "^"],
    text: "git checkout -b feature/auth && git add . && git commit -m \"feat: add login\" && git push origin HEAD;",
    learn: {
      concept: "Production Version Control Pipelines",
      explanation: "Engineers run Git commands daily. This exercise strings branch creation (-b), staging (git add .), commit messages with flags (-m), and boolean command chaining (&&) into one fluid motion.",
      tips: [
        "Strike double ampersands (&&) cleanly without looking down.",
        "Keep momentum through quotes and hyphens."
      ]
    },
    demonstration: {
      activeKeys: ["-", "&", "/", "\"", ".", ";"],
      primaryFinger: "Version Control Automation",
      anchorKeys: ["f", "j"],
      postureTip: "Float your wrists lightly and sustain continuous forward momentum."
    },
    guidedDrills: [
      { id: "117-g1", title: "Branch Inspection", text: "git status && git branch -a" },
      { id: "117-g2", title: "Stash & Rebase", text: "git stash && git pull --rebase origin main" }
    ],
    independentDrills: [
      { id: "117-i1", title: "Feature Deployment Pipeline", text: "git checkout -b feature/auth && git add . && git commit -m \"feat: add login\" && git push origin HEAD;" }
    ],
    finalChallenge: {
      text: "git checkout -b feature/auth && git add . && git commit -m \"feat: add login\" && git push origin HEAD;",
      targetWpm: 42,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 118
  // ==========================================
  {
    id: 118,
    stageId: 8,
    lessonNumber: 13,
    title: "Lesson L-118: REST Endpoints & GraphQL Query Documents",
    instructions: "Type GraphQL query documents and RESTful query parameters with variable types and field sets.",
    targetWpm: 43,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "`", "|", "\\", "~", "^"],
    text: "query GetOrder($id: ID!) { order(id: $id) { total items { name price qty } status } }",
    learn: {
      concept: "GraphQL Operations & REST Query Params",
      explanation: "GraphQL queries combine operation keywords (query, mutation), typed variables ($id: ID!), and nested field selection sets ({ total items { name } }).",
      tips: [
        "Prepare Shift for the exclamation mark (!) after variable types.",
        "Maintain rhythm as braces open and close."
      ]
    },
    demonstration: {
      activeKeys: ["$", "!", "{", "}", "(", ")", ":"],
      primaryFinger: "GraphQL Operation Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Wrists hover comfortably; eyes track one full token ahead."
    },
    guidedDrills: [
      { id: "118-g1", title: "Mutation Signature", text: "mutation UpdateUser($input: UserInput!) { updateUser(input: $input) { id ok } }" },
      { id: "118-g2", title: "REST Pagination Query", text: "GET /api/v2/orders?limit=25&offset=50" }
    ],
    independentDrills: [
      { id: "118-i1", title: "Complete GraphQL Query Document", text: "query GetOrder($id: ID!) { order(id: $id) { total items { name price qty } status } }" }
    ],
    finalChallenge: {
      text: "query GetOrder($id: ID!) { order(id: $id) { total items { name price qty } status } }",
      targetWpm: 43,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 119
  // ==========================================
  {
    id: 119,
    stageId: 8,
    lessonNumber: 14,
    title: "Lesson L-119: Robust Error Handling (Try / Catch / Finally)",
    instructions: "Type production exception-handling blocks with logger calls and resource cleanup.",
    targetWpm: 44,
    minAccuracy: 95,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "`", "|", "\\", "~", "^"],
    text: "try { const result = await processBatch(queue); } catch (err) { logger.error(err); } finally { close(); }",
    learn: {
      concept: "Defensive Programming & Exception Handling",
      explanation: "Production applications must never crash silently. Try, catch, and finally blocks wrap critical operations to catch unexpected errors and release database locks.",
      tips: [
        "Keep spacing balanced around catch parameters.",
        "Strike the semicolon and closing brace in one confident reflex."
      ]
    },
    demonstration: {
      activeKeys: ["{", "}", "(", ")", ";", "."],
      primaryFinger: "Defensive Coding Cadence",
      anchorKeys: ["f", "j"],
      postureTip: "Breathe steadily and maintain an even cadence through code blocks."
    },
    guidedDrills: [
      { id: "119-g1", title: "Simple Fallback", text: "try { parseJSON(raw); } catch (e) { fallback(); }" },
      { id: "119-g2", title: "Cleanup Block", text: "finally { db.disconnect(); }" }
    ],
    independentDrills: [
      { id: "119-i1", title: "Full Async Error Handler", text: "try { const result = await processBatch(queue); } catch (err) { logger.error(err); } finally { close(); }" }
    ],
    finalChallenge: {
      text: "try { const result = await processBatch(queue); } catch (err) { logger.error(err); } finally { close(); }",
      targetWpm: 44,
      minAccuracy: 95
    }
  },

  // ==========================================
  // LESSON 120
  // ==========================================
  {
    id: 120,
    stageId: 8,
    lessonNumber: 15,
    title: "Lesson L-120: Stage 8 Certification Exam (Code & Multi-Language Mastery)",
    instructions: "Pass the Stage 8 Milestone Exam combining TypeScript handlers, promises, JSON payloads, and response constructors.",
    targetWpm: 45,
    minAccuracy: 95,
    isExam: true,
    allowBackspace: true,
    allowedKeys: [...BASE_KEYS, "`", "|", "\\", "~", "^"],
    text: "export const handler = async (event: Request): Promise<Response> => { const { id, action } = await event.json(); return new Response(JSON.stringify({ ok: true, id })); };",
    learn: {
      concept: "Stage 8 Gateway Certification",
      explanation: "This assessment certifies full mastery across modern developer syntax: TypeScript generics, async/await handlers, JSON methods, destructuring, and arrow functions. Achieving 45 WPM with >= 95% accuracy unlocks Stage 9: High-Speed Speed Sprint & Endurance Conditioning.",
      tips: [
        "Trust your muscle memory completely without glancing at the keys.",
        "Maintain continuous rhythm through symbols and code blocks.",
        "Speed flows naturally from uninterrupted precision."
      ]
    },
    demonstration: {
      activeKeys: ["<", ">", "{", "}", "(", ")", ":", "=", ";"],
      primaryFinger: "Complete Multi-Language Full-Stack Matrix",
      anchorKeys: ["f", "j"],
      postureTip: "Sit upright, breathe calmly, and strike each key with crisp, centered taps."
    },
    guidedDrills: [
      { id: "120-g1", title: "Exam Warmup: Typed Arrow Function", text: "export const check = (x: number): boolean => x >= 0;" },
      { id: "120-g2", title: "Exam Warmup: Fetch Request", text: "const res = await fetch(\"/api\", { method: \"POST\" });" }
    ],
    independentDrills: [
      { id: "120-i1", title: "Pre-Exam Simulation", text: "export const handler = async (event: Request): Promise<Response> => { const { id, action } = await event.json(); return new Response(JSON.stringify({ ok: true, id })); };" }
    ],
    finalChallenge: {
      text: "export const handler = async (event: Request): Promise<Response> => { const { id, action } = await event.json(); return new Response(JSON.stringify({ ok: true, id })); };",
      targetWpm: 45,
      minAccuracy: 95
    }
  }
];
