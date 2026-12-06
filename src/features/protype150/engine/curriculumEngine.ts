import { Lesson, StageId } from "../types/lessonTypes";
import { STAGE_WORD_BANKS } from "../data/wordBank";
import { STAGE_TARGETS } from "./scoringEngine";

const STAGE_CONFIGS: Record<StageId, { title: string; minAcc: number; allowedKeys: string[] }> = {
  1: {
    title: "Home Row Mastery",
    minAcc: 95,
    allowedKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", " "]
  },
  2: {
    title: "Top Row Reach",
    minAcc: 94,
    allowedKeys: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "a", "s", "d", "f", "g", "h", "j", "k", "l", ";", " "]
  },
  3: {
    title: "Bottom Row Control",
    minAcc: 94,
    allowedKeys: ["z", "x", "c", "v", "b", "n", "m", ",", ".", " "]
  },
  4: {
    title: "Capitalization & Shift",
    minAcc: 94,
    allowedKeys: ["Shift", "A-Z", "a-z", " "]
  },
  5: {
    title: "N-Gram Rhythm Drills",
    minAcc: 93,
    allowedKeys: ["a-z", " "]
  },
  6: {
    title: "Number Row Accuracy",
    minAcc: 92,
    allowedKeys: ["0-9", "a-z", " "]
  },
  7: {
    title: "Punctuation & Syntax",
    minAcc: 92,
    allowedKeys: ["all-symbols"]
  },
  8: {
    title: "Cadence & Paragraph Flow",
    minAcc: 95,
    allowedKeys: ["standard-english"]
  },
  9: {
    title: "Production Speed Exams",
    minAcc: 96,
    allowedKeys: ["professional-prose"]
  },
  10: {
    title: "Grandmaster 60 WPM Assessment",
    minAcc: 98,
    allowedKeys: ["full-keyboard"]
  }
};

export function generate150Curriculum(): Lesson[] {
  const allLessons: Lesson[] = [];
  let globalId = 1;

  for (let stageNum = 1; stageNum <= 10; stageNum++) {
    const stageId = stageNum as StageId;
    const config = STAGE_CONFIGS[stageId];
    const words = STAGE_WORD_BANKS[stageId];
    const targetWpm = STAGE_TARGETS[stageNum] || 20;

    for (let lessonIndex = 1; lessonIndex <= 15; lessonIndex++) {
      const isExam = lessonIndex === 15;
      const lessonTitle = isExam
        ? `Stage ${stageId} Exam: ${config.title}`
        : `Stage ${stageId}.${lessonIndex} - ${config.title}`;

      // Pick words cyclically to form drill text
      let drillText = "";
      if (stageId >= 8) {
        // Stages 8-10 use complete sentences
        const sentenceIdx = (lessonIndex - 1) % words.length;
        drillText = words[sentenceIdx];
      } else {
        // Stages 1-7 use word combinations
        const wordCount = 12 + lessonIndex * 2;
        const selected: string[] = [];
        for (let i = 0; i < wordCount; i++) {
          selected.push(words[(lessonIndex * 3 + i) % words.length]);
        }
        drillText = selected.join(" ");
      }

      allLessons.push({
        id: globalId,
        stageId: stageId,
        lessonNumber: lessonIndex,
        title: lessonTitle,
        instructions: isExam
          ? `Stage ${stageId} Gateway Test. Maintain at least ${config.minAcc}% accuracy at ${targetWpm} WPM. Backspace is disabled.`
          : `Practice finger placement for ${config.title}. Aim for ${targetWpm} WPM with steady rhythm.`,
        targetWpm: isExam ? targetWpm : Math.max(10, targetWpm - 3),
        minAccuracy: config.minAcc,
        text: drillText,
        allowedKeys: config.allowedKeys,
        isExam: isExam,
        timeLimitSeconds: isExam ? 60 : undefined,
        allowBackspace: !isExam
      });

      globalId++;
    }
  }

  return allLessons;
}
