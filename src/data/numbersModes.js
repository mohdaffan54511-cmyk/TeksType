// src/data/numbersModes.js

export const NUMBER_MODES = [
  {
    id: "warmup",
    label: "Warmup",
    shortLabel: "1. Warmup",
    hint: "Shuffled double-tap sweeps & mirror pairs (no repeats)",
    chimeEveryClean: 2,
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

// Structured Warmup pools (always switched randomly with zero back-to-back repeats)
const SWEEP_FULL_POOL = [
  "112233445566778899",
  "998877665544332211",
  "11223344556677889900",
  "00998877665544332211",
];

const SPLIT_HAND_POOL = [
  "1122334455",
  "5544332211",
  "6677889900",
  "0099887766",
  "2233445566",
  "8877665544",
];

const INDEX_DRILL_POOL = ["44554455", "66776677", "45456767", "54547676"];
const MIRROR_DRILL_POOL = ["1029384756", "5647382910"];
const SINGLE_SWEEP_POOL = [
  "1234567890",
  "0987654321",
  "1234554321",
  "6789009876",
];
const SKIP_JUMP_POOL = ["13579", "24680", "97531", "08642"];

const MIRROR_PAIRS = ["10", "29", "38", "47", "56", "65", "74", "83", "92", "01"];
const INDEX_ANCHOR_PAIRS = ["44", "55", "66", "77", "45", "54", "67", "76", "11", "00"];

const MIRROR_PAIR_SET = new Set(MIRROR_PAIRS);
const INDEX_PAIR_SET = new Set(INDEX_ANCHOR_PAIRS);
const HAND_SPLIT_5_5 = new Set(SINGLE_SWEEP_POOL);

const WARMUP_BUCKETS = ["sweep", "split", "index", "mirror", "single", "skip", "short"];

const SEED_BANK = {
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

// Session-persistent anti-repeat state (survives Tab restart & mode switches)
const RECENT_LIMIT = 40;
const bags = new Map();
const recentHistory = new Map();
const lastStarter = new Map();
const lastBucketByMode = new Map();

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickFromBag(bagKey, pool, forbiddenSet = new Set(), lastValue = "") {
  if (!pool.length) return "";
  let bag = bags.get(bagKey);
  if (!bag || !bag.length) {
    bag = shuffle(pool);
    if (bag.length > 1 && bag[bag.length - 1] === lastValue) {
      const swapIdx = randInt(0, bag.length - 2);
      [bag[bag.length - 1], bag[swapIdx]] = [bag[swapIdx], bag[bag.length - 1]];
    }
    bags.set(bagKey, bag);
  }

  for (let i = bag.length - 1; i >= 0; i--) {
    const candidate = bag[i];
    if (candidate !== lastValue && !forbiddenSet.has(candidate)) {
      bag.splice(i, 1);
      return candidate;
    }
  }

  const fresh = shuffle(pool);
  for (let i = fresh.length - 1; i >= 0; i--) {
    const candidate = fresh[i];
    if (candidate !== lastValue && !forbiddenSet.has(candidate)) {
      fresh.splice(i, 1);
      bags.set(bagKey, fresh);
      return candidate;
    }
  }

  const fallback = shuffle(pool.filter((item) => item !== lastValue));
  return fallback[0] || pool[0];
}

function randomDigits(length) {
  let out = "";
  for (let i = 0; i < length; i++) {
    out += String(randInt(0, 9));
  }
  return out;
}

function randomDistinctDigits(length) {
  const digits = shuffle(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]);
  return digits.slice(0, Math.min(length, 10)).join("");
}

function generateUniquePairString(pairs, pairCount = 4) {
  const pool = shuffle(pairs);
  const chosen = [];
  const used = new Set();

  while (chosen.length < pairCount && used.size < pool.length) {
    const prevLastChar = chosen.length ? chosen[chosen.length - 1].slice(-1) : "";
    const idx = pool.findIndex(
      (pair) => !used.has(pair) && pair[0] !== prevLastChar
    );
    const pickIdx =
      idx !== -1 ? idx : pool.findIndex((pair) => !used.has(pair));
    if (pickIdx === -1) break;
    const picked = pool[pickIdx];
    used.add(picked);
    chosen.push(picked);
  }

  return chosen.join("");
}

function generateWarmupFromBucket(bucket, forbiddenSet, prevToken) {
  switch (bucket) {
    case "sweep":
      return pickFromBag("warmup-sweep", SWEEP_FULL_POOL, forbiddenSet, prevToken);
    case "split":
      return pickFromBag("warmup-split", SPLIT_HAND_POOL, forbiddenSet, prevToken);
    case "index":
      return Math.random() < 0.45
        ? pickFromBag("warmup-index", INDEX_DRILL_POOL, forbiddenSet, prevToken)
        : generateUniquePairString(INDEX_ANCHOR_PAIRS, 4);
    case "mirror":
      return Math.random() < 0.4
        ? pickFromBag("warmup-mirror", MIRROR_DRILL_POOL, forbiddenSet, prevToken)
        : generateUniquePairString(MIRROR_PAIRS, 4);
    case "single":
      return pickFromBag("warmup-single", SINGLE_SWEEP_POOL, forbiddenSet, prevToken);
    case "skip":
      return pickFromBag("warmup-skip", SKIP_JUMP_POOL, forbiddenSet, prevToken);
    case "short":
    default:
      return randomDistinctDigits(Math.random() < 0.6 ? 2 : 3);
  }
}

function generateRealToken() {
  const kind = Math.random();
  if (kind < 0.2) {
    const start = ["9", "8", "7", "6"][randInt(0, 3)];
    return start + randomDigits(9);
  }
  if (kind < 0.38) {
    const d = String(randInt(1, 28)).padStart(2, "0");
    const m = String(randInt(1, 12)).padStart(2, "0");
    const y = randInt(2020, 2027);
    return `${d}/${m}/${y}`;
  }
  if (kind < 0.56) {
    return `${randInt(10, 999)}.${String(randInt(0, 99)).padStart(2, "0")}`;
  }
  if (kind < 0.72) {
    if (Math.random() < 0.4) {
      const lakhs = randInt(1, 9);
      const thousands = String(randInt(10, 99));
      const rest = String(randInt(0, 999)).padStart(3, "0");
      return `${lakhs},${thousands},${rest}`;
    }
    const thousands = randInt(1, 95);
    const rest = String(randInt(0, 999)).padStart(3, "0");
    return `${thousands},${rest}`;
  }
  if (kind < 0.87) {
    return Math.random() < 0.5
      ? `${randInt(5, 99)}%`
      : `${randInt(1, 99)}.${randInt(1, 9)}%`;
  }
  return `${randInt(1, 8)}${randomDigits(5)}`;
}

function generateOneCandidate(mode, forbiddenSet, prevToken) {
  if (mode === "warmup") {
    const prevBucket = lastBucketByMode.get("warmup") || "";
    const bucket = pickFromBag(
      "warmup-buckets",
      WARMUP_BUCKETS,
      prevBucket ? new Set([prevBucket]) : new Set(),
      prevBucket
    );
    lastBucketByMode.set("warmup", bucket);
    return generateWarmupFromBucket(bucket, forbiddenSet, prevToken);
  }
  if (mode === "flow") {
    return randomDigits(randInt(4, 6));
  }
  if (mode === "beast") {
    return randomDigits(randInt(10, 12));
  }
  return generateRealToken();
}

function getRecentList(mode) {
  if (!recentHistory.has(mode)) recentHistory.set(mode, []);
  return recentHistory.get(mode);
}

function rememberToken(mode, token) {
  const list = getRecentList(mode);
  list.push(token);
  if (list.length > RECENT_LIMIT) {
    list.shift();
  }
}

function pickUniqueToken(mode, extraForbidden = new Set(), forcedBucket = null) {
  const recent = getRecentList(mode);
  const prevToken = recent.length ? recent[recent.length - 1] : "";
  const fullForbidden = new Set([...recent, ...extraForbidden]);

  for (let attempt = 0; attempt < 30; attempt++) {
    const candidate = forcedBucket
      ? generateWarmupFromBucket(forcedBucket, fullForbidden, prevToken)
      : generateOneCandidate(mode, fullForbidden, prevToken);

    if (candidate && candidate !== prevToken && !fullForbidden.has(candidate)) {
      rememberToken(mode, candidate);
      return candidate;
    }
  }

  // Relax window if a compact drill pool is saturated, still blocking recent & adjacent repeats
  const tightForbidden = new Set([...recent.slice(-4), ...extraForbidden]);
  const fallback = forcedBucket
    ? generateWarmupFromBucket(forcedBucket, tightForbidden, prevToken)
    : generateOneCandidate(mode, tightForbidden, prevToken);
  rememberToken(mode, fallback);
  return fallback;
}

function isEveryPairIn(token, checkFn) {
  if (token.length < 6 || token.length % 2 !== 0 || !/^\d+$/.test(token)) {
    return false;
  }
  for (let i = 0; i < token.length; i += 2) {
    if (!checkFn(token[i], token[i + 1], token.slice(i, i + 2))) return false;
  }
  return true;
}

function groupBySizes(token, sizes) {
  const groups = [];
  let offset = 0;
  for (const size of sizes) {
    groups.push({ start: offset, text: token.slice(offset, offset + size) });
    offset += size;
  }
  return groups;
}

// Purely visual grouping so users read rhythms effortlessly WITHOUT typing spaces
// Warmup: "112233445566778899" -> ["11", "22", ..., "99"], "1234567890" -> ["12345", "67890"]
// Beast:  "13220481810" -> ["132", "2048", "1810"]
export function splitVisualGroups(token, mode) {
  if (mode === "warmup") {
    if (HAND_SPLIT_5_5.has(token)) {
      return groupBySizes(token, [5, 5]);
    }
    const shouldPair =
      isEveryPairIn(token, (a, b) => a === b) ||
      isEveryPairIn(token, (_, __, pair) => MIRROR_PAIR_SET.has(pair)) ||
      isEveryPairIn(token, (_, __, pair) => INDEX_PAIR_SET.has(pair));

    if (shouldPair) {
      return groupBySizes(token, Array(token.length / 2).fill(2));
    }
    return [{ start: 0, text: token }];
  }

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
  return groupBySizes(token, pattern);
}

let tokenUid = 1;

function wrapToken(text, mode) {
  return {
    id: `num-${tokenUid++}`,
    text,
    groups: splitVisualGroups(text, mode),
  };
}

export function generateNumberTokens(mode, count = 14, includeSeed = false) {
  const result = [];
  const prevStarter = lastStarter.get(mode) || "";

  if (includeSeed) {
    const startForbidden = prevStarter ? new Set([prevStarter]) : new Set();

    if (mode === "warmup") {
      // Always kick off with a shuffled full sweep (never repeating the last session's starter)
      const firstText = pickUniqueToken("warmup", startForbidden, "sweep");
      lastBucketByMode.set("warmup", "sweep");
      result.push(wrapToken(firstText, mode));
    } else if (SEED_BANK[mode]?.length) {
      // Shuffle 2 seeds into the batch so every session starts fresh
      const seedPool = SEED_BANK[mode];
      const seedCount = Math.min(2, count);
      for (let s = 0; s < seedCount; s++) {
        const recent = getRecentList(mode);
        const forbidden = new Set([
          ...recent,
          ...(s === 0 && prevStarter ? [prevStarter] : []),
        ]);
        const seed = pickFromBag(
          `seed-${mode}`,
          seedPool,
          forbidden,
          recent[recent.length - 1] || prevStarter
        );
        rememberToken(mode, seed);
        result.push(wrapToken(seed, mode));
      }
    }
  }

  while (result.length < count) {
    const extraForbidden =
      result.length === 0 && prevStarter ? new Set([prevStarter]) : new Set();
    const text = pickUniqueToken(mode, extraForbidden);
    result.push(wrapToken(text, mode));
  }

  if (includeSeed && result.length) {
    lastStarter.set(mode, result[0].text);
  }

  return result;
}
