// src/data/numbersModes.js

export const NUMBER_MODES = [
  {
    id: "warmup",
    label: "Warmup",
    shortLabel: "1. Warmup",
    hint: "2–3 digit home-to-top-row reaches",
    chimeEveryClean: 3,
  },
  {
    id: "flow",
    label: "Flow",
    shortLabel: "2. Flow",
    hint: "4–6 digit rhythmic chunks",
    chimeEveryClean: 2,
  },
  {
    id: "beast",
    label: "Beast Mode",
    shortLabel: "3. Beast Mode",
    hint: "Continuous 10–12 digit runs with visual 3–4 grouping",
    chimeEveryClean: 1,
  },
  {
    id: "real",
    label: "Real Data",
    shortLabel: "4. Real Data",
    hint: "Phone numbers, PINs, dates, decimals & percentages",
    chimeEveryClean: 1,
  },
];

// 10-finger bar order (Left Pinky -> Right Pinky)
export const FINGER_PILLS = [
  { id: "LP", short: "LP", label: "Left Pinky", hand: "left" },
  { id: "LR", short: "LR", label: "Left Ring", hand: "left" },
  { id: "LM", short: "LM", label: "Left Middle", hand: "left" },
  { id: "LI", short: "LI", label: "Left Index", hand: "left" },
  { id: "LT", short: "LT", label: "Left Thumb", hand: "left" },
  { id: "RT", short: "RT", label: "Right Thumb", hand: "right" },
  { id: "RI", short: "RI", label: "Right Index", hand: "right" },
  { id: "RM", short: "RM", label: "Right Middle", hand: "right" },
  { id: "RR", short: "RR", label: "Right Ring", hand: "right" },
  { id: "RP", short: "RP", label: "Right Pinky", hand: "right" },
];

// Standard US QWERTY top-row touch-typing finger assignments
const CHAR_FINGER_MAP = {
  "1": { fingers: ["LP"], label: "Left Pinky" },
  "2": { fingers: ["LR"], label: "Left Ring" },
  "3": { fingers: ["LM"], label: "Left Middle" },
  "4": { fingers: ["LI"], label: "Left Index" },
  "5": { fingers: ["LI"], label: "Left Index" },
  "6": { fingers: ["RI"], label: "Right Index" },
  "7": { fingers: ["RI"], label: "Right Index" },
  "8": { fingers: ["RM"], label: "Right Middle" },
  "9": { fingers: ["RR"], label: "Right Ring" },
  "0": { fingers: ["RP"], label: "Right Pinky" },
  "-": { fingers: ["RP"], label: "Right Pinky" },
  "=": { fingers: ["RP"], label: "Right Pinky" },
  "/": { fingers: ["RP"], label: "Right Pinky" },
  ".": { fingers: ["RR"], label: "Right Ring" },
  ",": { fingers: ["RM"], label: "Right Middle" },
  "%": { fingers: ["LI"], shiftFinger: "RP", label: "Left Index + Right Shift" },
  " ": { fingers: ["LT", "RT"], label: "Thumbs (Space)" },
};

export function getFingerGuidance(char) {
  if (!char) return { fingers: [], shiftFinger: null, label: "" };
  return (
    CHAR_FINGER_MAP[char] || {
      fingers: [],
      shiftFinger: null,
      label: "",
    }
  );
}

// Curated openers matching each mode's exact progression
const SEED_BANK = {
  warmup: ["47", "38", "29", "10", "56", "74", "83", "19", "40", "62", "58", "317", "842", "905"],
  flow: ["4829", "1322", "0481", "910482", "7539", "60418", "2854", "391746"],
  beast: [
    "13220481810",
    "98765432104",
    "40291837465",
    "730192846512",
    "5820491736",
    "61948273051",
  ],
  real: [
    "9810452310",
    "15/08/2026",
    "132.20",
    "4,500",
    "18%",
    "226001",
    "1,24,750",
    "09/12/2026",
    "99.5%",
  ],
};

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomDigits(length) {
  let out = "";
  for (let i = 0; i < length; i++) {
    out += String(randInt(0, 9));
  }
  return out;
}

function generateOneToken(mode) {
  if (mode === "warmup") {
    return randomDigits(Math.random() < 0.7 ? 2 : 3);
  }
  if (mode === "flow") {
    return randomDigits(randInt(4, 6));
  }
  if (mode === "beast") {
    // 10 to 12 continuous digits
    return randomDigits(randInt(10, 12));
  }
  // Real Data (Pro): phones, PINs, dates, decimals, Indian/international commas, percentages
  const kind = Math.random();
  if (kind < 0.22) {
    const start = ["9", "8", "7", "6"][randInt(0, 3)];
    return start + randomDigits(9);
  }
  if (kind < 0.4) {
    const d = String(randInt(1, 28)).padStart(2, "0");
    const m = String(randInt(1, 12)).padStart(2, "0");
    const y = randInt(2020, 2027);
    return `${d}/${m}/${y}`;
  }
  if (kind < 0.58) {
    return `${randInt(10, 999)}.${String(randInt(0, 99)).padStart(2, "0")}`;
  }
  if (kind < 0.74) {
    const thousands = randInt(1, 95);
    const rest = String(randInt(0, 999)).padStart(3, "0");
    return `${thousands},${rest}`;
  }
  if (kind < 0.88) {
    return Math.random() < 0.5
      ? `${randInt(5, 99)}%`
      : `${randInt(1, 99)}.${randInt(1, 9)}%`;
  }
  // 6-digit PIN / OTP style
  return `${randInt(1, 8)}${randomDigits(5)}`;
}

// Purely visual grouping so users read long digits in 3-4 rhythm chunks without typing spaces
// e.g. "13220481810" (11 digits) -> ["132", "2048", "1810"]
export function splitVisualGroups(token, mode) {
  if (mode !== "beast" || token.length < 8 || !/^\d+$/.test(token)) {
    return [{ start: 0, text: token }];
  }

  let pattern;
  if (token.length === 10) pattern = [3, 3, 4];
  else if (token.length === 11) pattern = [3, 4, 4];
  else if (token.length === 12) pattern = [4, 4, 4];
  else {
    pattern = [];
    let rem = token.length;
    while (rem > 0) {
      const step = rem > 4 ? (rem % 4 === 1 ? 3 : 4) : rem;
      pattern.push(step);
      rem -= step;
    }
  }

  const groups = [];
  let offset = 0;
  for (const size of pattern) {
    groups.push({ start: offset, text: token.slice(offset, offset + size) });
    offset += size;
  }
  return groups;
}

let tokenUid = 1;

export function generateNumberTokens(mode, count = 14, includeSeed = false) {
  const result = [];
  if (includeSeed && SEED_BANK[mode]) {
    const seeds = SEED_BANK[mode].slice(0, count);
    for (const text of seeds) {
      result.push({
        id: `num-${tokenUid++}`,
        text,
        groups: splitVisualGroups(text, mode),
      });
    }
  }
  while (result.length < count) {
    const text = generateOneToken(mode);
    result.push({
      id: `num-${tokenUid++}`,
      text,
      groups: splitVisualGroups(text, mode),
    });
  }
  return result;
}
