import {
  AppState,
  CoreLesson,
  LearningLevel,
  PartAccuracy,
  ToeicPart,
  ToeicQuestion,
} from '../types';

export interface DailyTargets {
  vocabTarget: number;
  drillTarget: number;
  lessonTarget: number;
  realWorldTarget: number;
}

export function getDailyTargets(dailyMinutes: 10 | 15 | 25): DailyTargets {
  if (dailyMinutes === 10) {
    return { vocabTarget: 5, drillTarget: 4, lessonTarget: 1, realWorldTarget: 1 };
  }
  if (dailyMinutes === 25) {
    return { vocabTarget: 12, drillTarget: 10, lessonTarget: 2, realWorldTarget: 1 };
  }
  return { vocabTarget: 8, drillTarget: 6, lessonTarget: 1, realWorldTarget: 1 };
}

export function getWeakestParts(
  partStats: Record<ToeicPart, PartAccuracy>
): Array<{ part: ToeicPart; accuracy: number; total: number }> {
  const parts: ToeicPart[] = [1, 2, 3, 4, 5, 6, 7];
  return parts
    .map((part) => {
      const st = partStats[part] || { correct: 0, total: 0 };
      return {
        part,
        total: st.total,
        accuracy: st.total > 0 ? Math.round((st.correct / st.total) * 100) : -1,
      };
    })
    .filter((item) => item.total > 0)
    .sort((a, b) => a.accuracy - b.accuracy);
}

function difficultyMatchesLevel(
  diff: ToeicQuestion['difficulty'],
  level: LearningLevel
): number {
  if (level === 'beginner') {
    return diff === '500+' ? 3 : diff === '650+' ? 2 : 0;
  }
  if (level === 'intermediate') {
    return diff === '650+' || diff === '750+' ? 3 : 1;
  }
  return diff === '750+' || diff === '850+' ? 3 : 1;
}

/**
 * Adaptive queue sorting:
 * 1) Unmastered mistakes in this Part
 * 2) Unseen questions matching learner's current level
 * 3) Low-accuracy / slow questions
 * 4) Already-mastered questions sorted oldest first
 */
export function sortQuestionsAdaptively(
  questions: ToeicQuestion[],
  state: AppState
): ToeicQuestion[] {
  const level = state.profile.currentLevel;

  const scoreItem = (q: ToeicQuestion): number => {
    const mistake = state.mistakes[q.id];
    const prog = state.questionHistory[q.id];
    let priority = 0;

    if (mistake && !mistake.mastered) {
      priority += 1000 + mistake.wrongCount * 50;
    } else if (!prog) {
      priority += 500 + difficultyMatchesLevel(q.difficulty, level) * 30;
    } else {
      const acc = prog.correctCount / Math.max(1, prog.seenCount);
      const speedPenalty = prog.avgSeconds > q.targetSeconds * 1.4 ? 80 : 0;
      priority += Math.round((1 - acc) * 300) + speedPenalty;
    }

    return priority;
  };

  return [...questions].sort((a, b) => {
    const diff = scoreItem(b) - scoreItem(a);
    if (diff !== 0) return diff;
    const aLast = state.questionHistory[a.id]?.lastSeenAt || 0;
    const bLast = state.questionHistory[b.id]?.lastSeenAt || 0;
    return aLast - bLast;
  });
}

/**
 * Assembles a non-repeating Mini-Test prioritizing unseen & weak items.
 */
export function buildAdaptiveMiniTest(
  allQuestions: ToeicQuestion[],
  state: AppState,
  mode: 'mini-full' | 'sprint-p56'
): ToeicQuestion[] {
  const pickFromPart = (part: ToeicPart, count: number): ToeicQuestion[] => {
    const pool = sortQuestionsAdaptively(
      allQuestions.filter((q) => q.part === part),
      state
    );
    return pool.slice(0, count);
  };

  if (mode === 'sprint-p56') {
    return [...pickFromPart(5, 12), ...pickFromPart(6, 4)];
  }

  return [
    ...pickFromPart(1, 2),
    ...pickFromPart(2, 4),
    ...pickFromPart(3, 3),
    ...pickFromPart(4, 2),
    ...pickFromPart(5, 4),
    ...pickFromPart(6, 2),
    ...pickFromPart(7, 3),
  ];
}

export function getNextRecommendedLesson(
  lessons: CoreLesson[],
  state: AppState
): CoreLesson | null {
  const completed = new Set(state.completedLessonIds);
  const uncompleted = lessons.filter((l) => !completed.has(l.id));
  if (uncompleted.length === 0) return null;

  const weakest = getWeakestParts(state.partStats);
  for (const w of weakest) {
    const match = uncompleted.find((l) => l.relatedPart === w.part);
    if (match) return match;
  }

  return uncompleted[0];
}
