import { SrsProgress, VocabCard, VocabTopic } from '../types';

export type ReviewQuality = 1 | 2 | 3 | 4; // 1: Quên, 2: Khó, 3: Tốt, 4: Dễ

const MINUTE_MS = 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

export function createInitialSrs(): SrsProgress {
  return {
    easeFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    nextReviewAt: 0,
    lastResult: 3,
  };
}

export function getDailyNewCardCap(dailyMinutes: 10 | 15 | 25): number {
  if (dailyMinutes === 10) return 5;
  if (dailyMinutes === 25) return 12;
  return 8;
}

export function reviewCard(
  prev: SrsProgress | undefined,
  quality: ReviewQuality,
  now = Date.now()
): SrsProgress {
  const base = prev ? { ...prev } : createInitialSrs();

  // Quality 1 = Again (reset repetitions, re-show in 10 minutes)
  if (quality === 1) {
    return {
      easeFactor: Math.max(1.3, base.easeFactor - 0.2),
      intervalDays: 0,
      repetitions: 0,
      nextReviewAt: now + 10 * MINUTE_MS,
      lastResult: 1,
    };
  }

  const newReps = base.repetitions + 1;
  let newIntervalDays: number;

  if (base.repetitions === 0) {
    newIntervalDays = quality === 2 ? 0.5 : quality === 3 ? 1 : 3;
  } else if (base.repetitions === 1) {
    newIntervalDays = quality === 2 ? 2 : quality === 3 ? 4 : 7;
  } else {
    const multiplier =
      quality === 2 ? 0.8 : quality === 3 ? base.easeFactor : base.easeFactor * 1.3;
    newIntervalDays = Math.max(1, Math.round(base.intervalDays * multiplier));
  }

  const qScore = quality === 2 ? 3 : quality === 3 ? 4 : 5;
  const newEase = Math.max(
    1.3,
    Number((base.easeFactor + (0.1 - (5 - qScore) * (0.08 + (5 - qScore) * 0.02))).toFixed(2))
  );

  return {
    easeFactor: newEase,
    intervalDays: newIntervalDays,
    repetitions: newReps,
    nextReviewAt: now + Math.round(newIntervalDays * DAY_MS),
    lastResult: quality,
  };
}

export function previewNextIntervalLabel(
  prev: SrsProgress | undefined,
  quality: ReviewQuality
): string {
  if (quality === 1) return '10 phút';
  const next = reviewCard(prev, quality, 0);
  if (next.intervalDays < 1) return '12 giờ';
  if (next.intervalDays === 1) return '1 ngày';
  if (next.intervalDays < 30) return `${next.intervalDays} ngày`;
  const months = Math.round(next.intervalDays / 30);
  return `${months} tháng`;
}

/**
 * Returns today's balanced anti-burnout queue:
 * 1) Due review cards (seen before and nextReviewAt <= now)
 * 2) Capped unseen new cards (prioritizing user's focusTopics first)
 */
export function getTodaySrsQueue(
  cards: VocabCard[],
  srsMap: Record<string, SrsProgress>,
  focusTopics: VocabTopic[] = [],
  dailyNewCap = 8,
  newStudiedToday = 0,
  now = Date.now()
): { queue: VocabCard[]; dueReviewCount: number; newCapLeft: number } {
  const dueReviews: VocabCard[] = [];
  const unseenFocus: VocabCard[] = [];
  const unseenOther: VocabCard[] = [];
  const focusSet = new Set(focusTopics);

  for (const card of cards) {
    const prog = srsMap[card.id];
    if (!prog) {
      if (focusSet.has(card.topic)) unseenFocus.push(card);
      else unseenOther.push(card);
    } else if (prog.nextReviewAt <= now) {
      dueReviews.push(card);
    }
  }

  dueReviews.sort((a, b) => (srsMap[a.id]?.nextReviewAt || 0) - (srsMap[b.id]?.nextReviewAt || 0));

  const newCapLeft = Math.max(0, dailyNewCap - newStudiedToday);
  const newToday = [...unseenFocus, ...unseenOther].slice(0, newCapLeft);

  return {
    queue: [...dueReviews, ...newToday],
    dueReviewCount: dueReviews.length,
    newCapLeft,
  };
}

export function getDueCards(
  cards: VocabCard[],
  srsMap: Record<string, SrsProgress>,
  now = Date.now()
): VocabCard[] {
  return getTodaySrsQueue(cards, srsMap, [], cards.length, 0, now).queue;
}

export function getVocabStats(
  cards: VocabCard[],
  srsMap: Record<string, SrsProgress>,
  dailyNewCap = 8,
  newStudiedToday = 0,
  now = Date.now()
) {
  let mastered = 0;
  let learning = 0;
  let dueReviewCount = 0;
  let unseen = 0;

  for (const card of cards) {
    const prog = srsMap[card.id];
    if (!prog) {
      unseen++;
    } else {
      if (prog.nextReviewAt <= now) dueReviewCount++;
      if (prog.intervalDays >= 7 && prog.repetitions >= 2) {
        mastered++;
      } else {
        learning++;
      }
    }
  }

  const newRemainingToday = Math.min(unseen, Math.max(0, dailyNewCap - newStudiedToday));
  const todayQueueTotal = dueReviewCount + newRemainingToday;

  return {
    total: cards.length,
    mastered,
    learning,
    dueReviewCount,
    newRemainingToday,
    todayQueueTotal,
    unseen,
    dueToday: todayQueueTotal,
  };
}
