export type StarRating = 0 | 1 | 2 | 3 | 4;

export type PerformanceTier =
  | "Mastery"
  | "Proficient"
  | "Developing"
  | "Needs Practice";

export interface WeakKeyStat {
  key: string;
  count: number;
}

export interface PerformanceAnalysis {
  grossWpm: number;
  netWpm: number;
  accuracy: number;
  stars: StarRating;
  tier: PerformanceTier;
  targetWpm: number;
  masteryWpm: number;
  minAccuracy: number;
  nextStarTip: string;
  weakestKeys: WeakKeyStat[];
}

export const STAGE_TARGETS: Record<number, number> = {
  1: 10,
  2: 15,
  3: 20,
  4: 25,
  5: 30,
  6: 35,
  7: 40,
  8: 45,
  9: 50,
  10: 60,
};

const MASTERY_SPEED_MULTIPLIER = 1.1;
const MASTERY_ACCURACY = 98;
const MIN_TWO_STAR_ACCURACY = 85;

function toSafeNonNegative(value: number): number {
  return Number.isFinite(value) && value > 0 ? value : 0;
}

/**
 * Standard Gross WPM: (total characters / 5) / elapsed minutes
 */
export function calculateGrossWpm(
  totalChars: number,
  durationSeconds: number
): number {
  const safeChars = toSafeNonNegative(totalChars);
  const safeSeconds = toSafeNonNegative(durationSeconds);
  if (safeSeconds === 0 || safeChars === 0) return 0;

  const elapsedMinutes = safeSeconds / 60;
  return Math.round(safeChars / 5 / elapsedMinutes);
}

/**
 * Standard Net WPM: Gross WPM minus error penalty per minute
 */
export function calculateNetWpm(
  totalChars: number,
  errors: number,
  durationSeconds: number
): number {
  const safeChars = toSafeNonNegative(totalChars);
  const safeErrors = toSafeNonNegative(errors);
  const safeSeconds = toSafeNonNegative(durationSeconds);
  if (safeSeconds === 0 || safeChars === 0) return 0;

  const elapsedMinutes = safeSeconds / 60;
  const gross = safeChars / 5 / elapsedMinutes;
  const penalty = safeErrors / elapsedMinutes;
  return Math.max(0, Math.round(gross - penalty));
}

/**
 * Unambiguous Accuracy:
 * Always expects (totalTypedChars, totalErrors).
 * Uses (totalTyped / (totalTyped + extraErrors)) style clamping when errors exceed length.
 */
export function calculateAccuracy(
  totalTypedChars: number,
  totalErrors: number
): number {
  const safeTyped = toSafeNonNegative(totalTypedChars);
  const safeErrors = toSafeNonNegative(totalErrors);

  if (safeTyped === 0) return 100;
  if (safeErrors === 0) return 100;

  // If errors exceed typed length (due to repeated backspaces), calculate against total attempts
  const denominator = safeErrors > safeTyped ? safeTyped + safeErrors : safeTyped;
  const correct = Math.max(0, denominator - safeErrors);
  return Math.max(0, Math.min(100, Math.round((correct / denominator) * 100)));
}

/**
 * 4-Star Mastery System:
 * 4★ Mastery:    Net WPM >= Target + 10% AND Accuracy >= 98%
 * 3★ Proficient: Net WPM >= Target       AND Accuracy >= MinAccuracy
 * 2★ Developing: (Net WPM >= Target AND Accuracy >= 85%) OR Accuracy >= MinAccuracy
 * 1★ Completed:  Lesson finished
 * 0★ Incomplete: 0 WPM and 0% Accuracy
 */
export function calculateStars(
  netWpm: number,
  accuracy: number,
  targetWpm: number = 25,
  minAccuracy: number = 95
): StarRating {
  const safeWpm = toSafeNonNegative(netWpm);
  const safeAcc = Math.min(100, toSafeNonNegative(accuracy));
  const safeTarget = targetWpm > 0 ? targetWpm : 25;
  const safeMinAcc = minAccuracy > 0 ? Math.min(100, minAccuracy) : 95;

  if (safeWpm === 0 && safeAcc === 0) return 0;

  const masteryWpm = Math.max(safeTarget + 1, Math.round(safeTarget * MASTERY_SPEED_MULTIPLIER));

  if (safeWpm >= masteryWpm && safeAcc >= MASTERY_ACCURACY) {
    return 4;
  }
  if (safeWpm >= safeTarget && safeAcc >= safeMinAcc) {
    return 3;
  }
  if ((safeWpm >= safeTarget && safeAcc >= MIN_TWO_STAR_ACCURACY) || safeAcc >= safeMinAcc) {
    return 2;
  }
  return 1;
}

/**
 * Full diagnostic analysis for ResultModal & analytics dashboards
 */
export function analyzePerformance(params: {
  totalChars: number;
  totalErrors: number;
  durationSeconds: number;
  targetWpm?: number;
  minAccuracy?: number;
  errorsByChar?: Record<string, number>;
}): PerformanceAnalysis {
  const targetWpm = params.targetWpm && params.targetWpm > 0 ? params.targetWpm : 25;
  const minAccuracy = params.minAccuracy && params.minAccuracy > 0 ? params.minAccuracy : 95;
  const masteryWpm = Math.max(targetWpm + 1, Math.round(targetWpm * MASTERY_SPEED_MULTIPLIER));

  const grossWpm = calculateGrossWpm(params.totalChars, params.durationSeconds);
  const netWpm = calculateNetWpm(params.totalChars, params.totalErrors, params.durationSeconds);
  const accuracy = calculateAccuracy(params.totalChars, params.totalErrors);
  const stars = calculateStars(netWpm, accuracy, targetWpm, minAccuracy);

  const tierMap: Record<StarRating, PerformanceTier> = {
    4: "Mastery",
    3: "Proficient",
    2: "Developing",
    1: "Needs Practice",
    0: "Needs Practice",
  };

  let nextStarTip = "Perfect mastery! Ready for the next lesson.";
  if (stars === 3) {
    const wpmGap = Math.max(0, masteryWpm - netWpm);
    const accGap = Math.max(0, MASTERY_ACCURACY - accuracy);
    if (wpmGap > 0 && accGap > 0) {
      nextStarTip = `Need +${wpmGap} WPM and +${accGap}% accuracy for 4★ Mastery.`;
    } else if (wpmGap > 0) {
      nextStarTip = `Push speed by +${wpmGap} WPM (${masteryWpm} WPM) for 4★ Mastery.`;
    } else {
      nextStarTip = `Raise accuracy by +${accGap}% (${MASTERY_ACCURACY}%+) for 4★ Mastery.`;
    }
  } else if (stars === 2) {
    const wpmGap = Math.max(0, targetWpm - netWpm);
    const accGap = Math.max(0, minAccuracy - accuracy);
    if (wpmGap > 0) {
      nextStarTip = `Reach ${targetWpm} WPM (+${wpmGap} WPM) for 3★.`;
    } else {
      nextStarTip = `Reach ${minAccuracy}% accuracy (+${accGap}%) for 3★.`;
    }
  } else if (stars <= 1) {
    nextStarTip = `Focus on clean keystrokes first: aim for ${minAccuracy}% accuracy or ${targetWpm} WPM with 85%+ accuracy for 2★.`;
  }

  const weakestKeys: WeakKeyStat[] = Object.entries(params.errorsByChar || {})
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([key, count]) => ({
      key: key === " " ? "Space" : key,
      count,
    }));

  return {
    grossWpm,
    netWpm,
    accuracy,
    stars,
    tier: tierMap[stars],
    targetWpm,
    masteryWpm,
    minAccuracy,
    nextStarTip,
    weakestKeys,
  };
}
