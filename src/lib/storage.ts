import { AppState, PartAccuracy, ToeicPart, ToeicQuestion, UserProfile } from '../types';

const STORAGE_KEY_V2 = 'toeic_sprint_850_state_v2';
const LEGACY_STORAGE_KEY_V1 = 'toeic_sprint_850_state_v1';

export function getTodayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getDateKeyOffset(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return getTodayKey(d);
}

function emptyPartStats(): Record<ToeicPart, PartAccuracy> {
  return {
    1: { correct: 0, total: 0 },
    2: { correct: 0, total: 0 },
    3: { correct: 0, total: 0 },
    4: { correct: 0, total: 0 },
    5: { correct: 0, total: 0 },
    6: { correct: 0, total: 0 },
    7: { correct: 0, total: 0 },
  };
}

export function createDefaultProfile(): UserProfile {
  return {
    displayName: 'Bạn',
    currentLevel: 'intermediate',
    targetScore: 850,
    dailyMinutes: 15,
    examWeeks: 8,
    focusTopics: ['Họp & Lịch trình', 'Email & Hợp đồng', 'Logistics & Khách hàng'],
    onboardingDone: false,
  };
}

export function computeStreakDays(history: Record<string, number>): number {
  const today = getTodayKey();
  const yesterday = getDateKeyOffset(1);
  // Start counting from today if active today, else from yesterday if active yesterday
  let offset = (history[today] || 0) > 0 ? 0 : (history[yesterday] || 0) > 0 ? 1 : -1;
  if (offset === -1) return 0;

  let streak = 0;
  while (true) {
    const key = getDateKeyOffset(offset + streak);
    if ((history[key] || 0) > 0) {
      streak += 1;
    } else {
      break;
    }
  }
  return streak;
}

export function createDefaultState(): AppState {
  const profile = createDefaultProfile();
  return {
    profile,
    diagnosticDone: false,
    estimatedListening: null,
    estimatedReading: null,
    targetScore: profile.targetScore,
    partStats: emptyPartStats(),
    questionHistory: {},
    completedLessonIds: [],
    masteredShadowIds: [],
    completedScenarioIds: [],
    srsMap: {},
    mistakes: {},
    examHistory: [],
    studyDaysHistory: {},
    dailyLog: {
      date: getTodayKey(),
      srsDone: 0,
      newCardsDone: 0,
      drillDone: 0,
      lessonsDone: 0,
      realWorldDone: 0,
      minutesStudied: 0,
      streakDays: 0,
    },
    aiConfig: null,
    customCards: [],
    customQuestions: [],
  };
}

function normalizeDailyLog(state: AppState): AppState {
  const today = getTodayKey();
  const realStreak = computeStreakDays(state.studyDaysHistory);

  if (state.dailyLog.date === today) {
    return {
      ...state,
      dailyLog: {
        ...state.dailyLog,
        streakDays: realStreak,
      },
    };
  }

  return {
    ...state,
    dailyLog: {
      date: today,
      srsDone: 0,
      newCardsDone: 0,
      drillDone: 0,
      lessonsDone: 0,
      realWorldDone: 0,
      minutesStudied: state.studyDaysHistory[today] || 0,
      streakDays: realStreak,
    },
  };
}

export function loadState(): AppState {
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2) as Partial<AppState>;
      const base = createDefaultState();
      const merged: AppState = {
        ...base,
        ...parsed,
        profile: { ...base.profile, ...(parsed.profile || {}) },
        partStats: { ...base.partStats, ...(parsed.partStats || {}) },
        dailyLog: { ...base.dailyLog, ...(parsed.dailyLog || {}) },
        studyDaysHistory: parsed.studyDaysHistory || {},
        questionHistory: parsed.questionHistory || {},
        completedLessonIds: parsed.completedLessonIds || [],
        masteredShadowIds: parsed.masteredShadowIds || [],
        completedScenarioIds: parsed.completedScenarioIds || [],
      };
      return normalizeDailyLog(merged);
    }

    // Migrate only aiConfig safely if v1 existed without leaking old fake baseline numbers
    const base = createDefaultState();
    const rawV1 = localStorage.getItem(LEGACY_STORAGE_KEY_V1);
    if (rawV1) {
      const parsedV1 = JSON.parse(rawV1) as Partial<AppState>;
      if (parsedV1.aiConfig) {
        base.aiConfig = parsedV1.aiConfig;
      }
    }
    return base;
  } catch {
    return createDefaultState();
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetAppState(): AppState {
  const fresh = createDefaultState();
  saveState(fresh);
  return fresh;
}

export function exportStateJson(state: AppState): string {
  return JSON.stringify(state, null, 2);
}

export function importStateJson(raw: string): AppState {
  const parsed = JSON.parse(raw) as Partial<AppState>;
  if (!parsed || typeof parsed !== 'object' || !parsed.partStats) {
    throw new Error('File sao lưu không đúng định dạng.');
  }
  const base = createDefaultState();
  const merged: AppState = {
    ...base,
    ...parsed,
    profile: { ...base.profile, ...(parsed.profile || {}) },
    partStats: { ...base.partStats, ...(parsed.partStats || {}) },
    dailyLog: { ...base.dailyLog, ...(parsed.dailyLog || {}) },
    studyDaysHistory: parsed.studyDaysHistory || {},
    questionHistory: parsed.questionHistory || {},
  };
  const normalized = normalizeDailyLog(merged);
  saveState(normalized);
  return normalized;
}

export function addStudyMinutes(state: AppState, minutes: number): AppState {
  const today = getTodayKey();
  const prevMin = state.studyDaysHistory[today] || 0;
  const nextMin = Number((prevMin + minutes).toFixed(1));
  const nextHistory = {
    ...state.studyDaysHistory,
    [today]: nextMin,
  };
  const streakDays = computeStreakDays(nextHistory);

  return {
    ...state,
    studyDaysHistory: nextHistory,
    dailyLog: {
      ...state.dailyLog,
      date: today,
      minutesStudied: nextMin,
      streakDays,
    },
  };
}

/**
 * Estimates TOEIC L & R bands (100..495 in steps of 5) ONLY from real answered questions.
 * Returns null for a section if zero questions in that section have been answered yet.
 */
export function estimateScoresFromStats(partStats: Record<ToeicPart, PartAccuracy>): {
  listening: number | null;
  reading: number | null;
  total: number | null;
} {
  const sumParts = (parts: ToeicPart[]) => {
    let correct = 0;
    let total = 0;
    for (const p of parts) {
      correct += partStats[p]?.correct || 0;
      total += partStats[p]?.total || 0;
    }
    return { correct, total };
  };

  const snap5 = (val: number) => Math.max(100, Math.min(495, Math.round(val / 5) * 5));

  const l = sumParts([1, 2, 3, 4]);
  const r = sumParts([5, 6, 7]);

  const listening =
    l.total > 0 ? snap5(110 + Math.pow(l.correct / l.total, 0.92) * 385) : null;
  const reading =
    r.total > 0 ? snap5(100 + Math.pow(r.correct / r.total, 0.95) * 395) : null;

  const total =
    listening !== null && reading !== null
      ? listening + reading
      : listening !== null
        ? listening * 2
        : reading !== null
          ? reading * 2
          : null;

  return { listening, reading, total };
}

export function recordQuestionOutcome(
  state: AppState,
  question: ToeicQuestion,
  isCorrect: boolean,
  secondsSpent = 20
): AppState {
  const prevPart = state.partStats[question.part] || { correct: 0, total: 0 };
  const nextPartStats: Record<ToeicPart, PartAccuracy> = {
    ...state.partStats,
    [question.part]: {
      correct: prevPart.correct + (isCorrect ? 1 : 0),
      total: prevPart.total + 1,
    },
  };

  const prevHist = state.questionHistory[question.id];
  const seenCount = (prevHist?.seenCount || 0) + 1;
  const avgSeconds = prevHist
    ? Math.round((prevHist.avgSeconds * prevHist.seenCount + secondsSpent) / seenCount)
    : Math.round(secondsSpent);

  const nextQuestionHistory = {
    ...state.questionHistory,
    [question.id]: {
      seenCount,
      correctCount: (prevHist?.correctCount || 0) + (isCorrect ? 1 : 0),
      lastSeenAt: Date.now(),
      avgSeconds,
    },
  };

  const nextMistakes = { ...state.mistakes };
  const existing = nextMistakes[question.id];

  if (!isCorrect) {
    nextMistakes[question.id] = {
      questionId: question.id,
      questionSnapshot: question,
      wrongCount: (existing?.wrongCount || 0) + 1,
      consecutiveCorrect: 0,
      mastered: false,
      lastMissedAt: new Date().toISOString(),
    };
  } else if (existing && !existing.mastered) {
    const newStreak = existing.consecutiveCorrect + 1;
    nextMistakes[question.id] = {
      ...existing,
      consecutiveCorrect: newStreak,
      mastered: newStreak >= 2,
    };
  }

  const scores = estimateScoresFromStats(nextPartStats);
  const minutesAdded = Math.max(0.3, Number((secondsSpent / 60).toFixed(1)));

  const withMinutes = addStudyMinutes(
    {
      ...state,
      partStats: nextPartStats,
      questionHistory: nextQuestionHistory,
      mistakes: nextMistakes,
      estimatedListening: scores.listening,
      estimatedReading: scores.reading,
    },
    minutesAdded
  );

  return {
    ...withMinutes,
    dailyLog: {
      ...withMinutes.dailyLog,
      drillDone: withMinutes.dailyLog.drillDone + 1,
    },
  };
}
