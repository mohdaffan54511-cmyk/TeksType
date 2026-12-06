export interface WeakKeyAnalysis {
  weakKeys: string[];
  drillText: string;
}

export function detectWeakKeys(
  errorsByChar: Record<string, number>,
  threshold: number = 2
): string[] {
  return Object.entries(errorsByChar)
    .filter(([char, count]) => count >= threshold && char.trim().length > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([char]) => char.toLowerCase());
}

export function generateWeakKeyDrill(
  weakKeys: string[],
  baseWordPool: string[],
  targetLength: number = 20
): string {
  if (weakKeys.length === 0) {
    return "Great accuracy! Keep maintaining this steady cadence and clean posture.";
  }

  const matchingWords = baseWordPool.filter((word) =>
    weakKeys.some((k) => word.toLowerCase().includes(k))
  );

  const selectedWords: string[] = [];
  const pool = matchingWords.length > 0 ? matchingWords : weakKeys;

  for (let i = 0; i < targetLength; i++) {
    const picked = pool[i % pool.length];
    selectedWords.push(picked);
  }

  return selectedWords.join(" ");
}
