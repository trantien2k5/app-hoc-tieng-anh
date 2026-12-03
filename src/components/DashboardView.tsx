import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookMarked,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  Mic,
  Play,
  PlayCircle,
  Sliders,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { CORE_LESSONS } from '../data/coreLessons';
import { PART_STRATEGIES } from '../data/toeicQuestions';
import {
  getDailyTargets,
  getNextRecommendedLesson,
  getWeakestParts,
} from '../lib/adaptiveEngine';
import { getDailyNewCardCap, getVocabStats } from '../lib/srs';
import { getDateKeyOffset } from '../lib/storage';
import { ActiveTab, AppState, ToeicPart, VocabCard } from '../types';

interface Props {
  state: AppState;
  allCards: VocabCard[];
  onNavigate: (tab: ActiveTab, focusPart?: ToeicPart) => void;
  onOpenLesson: (lessonId?: string) => void;
  onOpenDiagnostic: () => void;
  onOpenSettings: () => void;
  onOpenMistakes: () => void;
}

const WEEKDAY_VI = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

export const DashboardView: React.FC<Props> = ({
  state,
  allCards,
  onNavigate,
  onOpenLesson,
  onOpenDiagnostic,
  onOpenSettings,
  onOpenMistakes,
}) => {
  const { profile } = state;
  const hasListening = state.estimatedListening !== null;
  const hasReading = state.estimatedReading !== null;
  const totalScore =
    hasListening && hasReading
      ? (state.estimatedListening || 0) + (state.estimatedReading || 0)
      : null;

  const dailyNewCap = getDailyNewCardCap(profile.dailyMinutes);
  const vocabStats = getVocabStats(
    allCards,
    state.srsMap,
    dailyNewCap,
    state.dailyLog.newCardsDone
  );
  const targets = getDailyTargets(profile.dailyMinutes);
  const activeMistakes = Object.values(state.mistakes).filter((m) => !m.mastered).length;
  const weakestList = getWeakestParts(state.partStats);
  const weakestPart: ToeicPart = weakestList[0]?.part || 5;
  const nextLesson = getNextRecommendedLesson(CORE_LESSONS, state);

  const parts: ToeicPart[] = [1, 2, 3, 4, 5, 6, 7];
  const partAccuracies = parts.map((p) => {
    const st = state.partStats[p] || { correct: 0, total: 0 };
    const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : null;
    return { part: p, ...st, pct };
  });

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const offset = 6 - i;
    const key = getDateKeyOffset(offset);
    const d = new Date();
    d.setDate(d.getDate() - offset);
    const mins = state.studyDaysHistory[key] || 0;
    return {
      key,
      label: offset === 0 ? 'Nay' : WEEKDAY_VI[d.getDay()],
      mins,
      active: mins > 0,
    };
  });

  const missions = [
    {
      id: 'srs',
      title: `Ôn từ vựng 80/20 (${vocabStats.todayQueueTotal > 0 ? `còn ${vocabStats.todayQueueTotal}` : 'đã xong'} hôm nay)`,
      subtitle: `Giới hạn ${dailyNewCap} từ mới/ngày ưu tiên: ${profile.focusTopics.slice(0, 2).join(', ')}`,
      done: state.dailyLog.srsDone >= targets.vocabTarget || vocabStats.todayQueueTotal === 0,
      progress: `${Math.min(state.dailyLog.srsDone, targets.vocabTarget)}/${targets.vocabTarget} lượt`,
      actionLabel: 'Ôn từ ngay',
      onClick: () => onNavigate('vocab'),
      icon: BookOpen,
    },
    {
      id: 'lesson',
      title: nextLesson
        ? `Học nhanh: ${nextLesson.title}`
        : 'Ôn lại công thức cốt lõi 80/20',
      subtitle: nextLesson
        ? `Bài 2–3 phút · Chạm đúng kỹ năng Part ${nextLesson.relatedPart}`
        : 'Bạn đã hoàn thành toàn bộ 15 bài học nền tảng!',
      done: state.dailyLog.lessonsDone >= targets.lessonTarget || !nextLesson,
      progress: `${Math.min(state.dailyLog.lessonsDone, targets.lessonTarget)}/${targets.lessonTarget} bài`,
      actionLabel: 'Học 2 phút',
      onClick: () => onOpenLesson(nextLesson?.id),
      icon: BookMarked,
    },
    {
      id: 'drill',
      title:
        weakestList.length > 0
          ? `Sửa điểm yếu Part ${weakestPart} (${weakestList[0].accuracy}% đúng)`
          : 'Luyện phản xạ nhanh Part 5 (Mẹo 5 giây)',
      subtitle: 'Ưu tiên câu bạn từng sai và câu mới đúng trình độ hiện tại',
      done: state.dailyLog.drillDone >= targets.drillTarget,
      progress: `${Math.min(state.dailyLog.drillDone, targets.drillTarget)}/${targets.drillTarget} câu`,
      actionLabel: `Vào Part ${weakestPart}`,
      onClick: () => onNavigate('drill', weakestPart),
      icon: Target,
    },
    {
      id: 'realworld',
      title: '1 bài Phản xạ Nói / Email Công sở',
      subtitle: 'Nhại phát âm chuẩn hoặc xử lý tình huống đi làm thực tế',
      done: state.dailyLog.realWorldDone >= targets.realWorldTarget,
      progress: `${Math.min(state.dailyLog.realWorldDone, targets.realWorldTarget)}/${targets.realWorldTarget} bài`,
      actionLabel: 'Thực hành',
      onClick: () => onNavigate('realworld'),
      icon: Mic,
    },
  ];

  const completedMissions = missions.filter((m) => m.done).length;
  const nextPendingMission = missions.find((m) => !m.done) || missions[0];
  const allDoneToday = completedMissions === missions.length;

  const levelLabel =
    profile.currentLevel === 'beginner'
      ? 'Nền tảng (<450)'
      : profile.currentLevel === 'intermediate'
        ? 'Trung bình (450–650)'
        : 'Khá (>650)';

  return (
    <div className="space-y-6">
      {/* Top Hero Row */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Chào {profile.displayName} · Mục tiêu {profile.targetScore}+ ({profile.examWeeks} tuần)
                </span>
                <button
                  onClick={onOpenSettings}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <Sliders className="h-3 w-3" /> {profile.dailyMinutes}p/ngày · {levelLabel}
                </button>
              </div>

              {totalScore !== null ? (
                <>
                  <div className="mt-3 flex items-baseline gap-2.5">
                    <span className="text-4xl font-extrabold tracking-tight text-slate-900 tabular-nums">
                      {totalScore}
                    </span>
                    <span className="text-sm font-semibold text-slate-400">
                      / 990 (ước lượng từ bài đã làm)
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    {totalScore < profile.targetScore
                      ? `Còn ${profile.targetScore - totalScore} điểm nữa đạt mục tiêu ${profile.targetScore}+.`
                      : `Bạn đang đạt ngưỡng mục tiêu ${profile.targetScore}+!`}
                  </p>
                </>
              ) : (
                <>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold tracking-tight text-slate-900">
                      Chưa đo trình độ
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Làm bài <strong>Test chẩn đoán 5 phút (14 câu)</strong> hoặc bấm{' '}
                    <strong>Bắt đầu phiên học hôm nay</strong> — điểm thật sẽ tự động cập nhật.
                  </p>
                </>
              )}
            </div>

            <div className="flex gap-2.5">
              <div className="rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-center min-w-[78px]">
                <p className="text-[11px] font-semibold text-slate-500">Listening</p>
                <p className="text-lg font-extrabold text-indigo-700 tabular-nums">
                  {hasListening ? state.estimatedListening : '—'}
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-center min-w-[78px]">
                <p className="text-[11px] font-semibold text-slate-500">Reading</p>
                <p className="text-lg font-extrabold text-emerald-700 tabular-nums">
                  {hasReading ? state.estimatedReading : '—'}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Calendar className="h-4 w-4 text-blue-600" />
              <span className="font-semibold">7 ngày:</span>
              <div className="flex items-center gap-1.5">
                {last7Days.map((d) => (
                  <div
                    key={d.key}
                    title={`${d.key}: ${d.mins} phút`}
                    className={`flex h-7 w-7 items-center justify-center rounded-lg text-[10px] font-bold ${
                      d.active
                        ? 'bg-emerald-500 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-400'
                    }`}
                  >
                    {d.label}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                <Flame className="h-4 w-4 text-orange-500" />
                {state.dailyLog.streakDays} ngày
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                <Clock className="h-4 w-4 text-blue-500" />
                {state.dailyLog.minutesStudied}/{profile.dailyMinutes}p
              </span>
              {activeMistakes > 0 && (
                <button
                  onClick={onOpenMistakes}
                  className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 font-bold text-amber-800 hover:bg-amber-200"
                >
                  <AlertTriangle className="h-3.5 w-3.5" /> {activeMistakes} lỗi cần sửa
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Diagnostic Card */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-5 text-white shadow-sm">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-amber-300">
              ⚡ Tối ưu thời gian 80/20
            </span>
            <h3 className="mt-2.5 text-base font-bold">
              {state.diagnosticDone
                ? 'Đo lại phong độ 7 Part TOEIC'
                : 'Test 5 phút để học đúng chỗ yếu'}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              {state.diagnosticDone
                ? 'Làm lại test chẩn đoán bất kỳ lúc nào để cập nhật bản đồ điểm số mới nhất.'
                : 'Chỉ 14 câu đại diện đủ 7 Part để đo ngay điểm thật và cắt bỏ những phần bạn đã nắm vững.'}
            </p>
          </div>
          <button
            onClick={onOpenDiagnostic}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-500 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-400"
          >
            <PlayCircle className="h-4 w-4" />
            {state.diagnosticDone ? 'Làm lại Test chẩn đoán (5p)' : 'Bắt đầu Test chẩn đoán (5p)'}
          </button>
        </div>
      </div>

      {/* Personalized Daily Mission with 1-Click Guided CTA */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Kế hoạch {profile.dailyMinutes} phút hôm nay ({completedMissions}/4 mục tiêu)
            </h2>
            <p className="text-xs text-slate-500">
              Bấm nút bên phải để đi thẳng vào bước tiếp theo mà không phải suy nghĩ hôm nay học gì
            </p>
          </div>

          <button
            onClick={nextPendingMission.onClick}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-sm ${
              allDoneToday ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {allDoneToday ? (
              <>
                <Sparkles className="h-4 w-4" /> Đã xong mục tiêu hôm nay!
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" /> Tiếp tục: {nextPendingMission.actionLabel} →
              </>
            )}
          </button>
        </div>

        {/* Daily Progress Bar */}
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all"
            style={{ width: `${Math.round((completedMissions / missions.length) * 100)}%` }}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {missions.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.id}
                className={`flex flex-col justify-between rounded-xl border p-4 transition-all ${
                  m.done
                    ? 'border-emerald-200 bg-emerald-50/50'
                    : 'border-slate-200 bg-slate-50/50 hover:border-blue-200 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${
                        m.done ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {m.done ? <CheckCircle2 className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                    </span>
                    <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600 shadow-2xs">
                      {m.progress}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-slate-900 leading-snug">{m.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{m.subtitle}</p>
                </div>

                <button
                  onClick={m.onClick}
                  className={`mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-bold ${
                    m.done
                      ? 'border border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-50'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {m.done ? 'Làm thêm' : m.actionLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 7-Part Mastery Grid */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">Bản đồ 7 Part TOEIC</h2>
            <p className="text-xs text-slate-500">
              Số liệu thực tế từ những câu bạn đã làm — bấm vào từng Part để luyện ngay
            </p>
          </div>
          <button
            onClick={() => onNavigate('minitest')}
            className="text-xs font-bold text-blue-600 hover:text-blue-700"
          >
            Thi thử Mini-Test →
          </button>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {partAccuracies.map((item) => {
            const info = PART_STRATEGIES[item.part];
            const isWeak = item.pct !== null && item.pct < 65;
            return (
              <button
                key={item.part}
                onClick={() => onNavigate('drill', item.part)}
                className="group rounded-xl border border-slate-200 bg-slate-50/40 p-3.5 text-left transition-all hover:border-blue-300 hover:bg-white hover:shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">{info.shortLabel}</span>
                  {item.pct !== null ? (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                        isWeak
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {item.pct}%
                    </span>
                  ) : (
                    <span className="rounded-full bg-slate-200/80 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      Chưa làm
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-[11px] text-slate-500 line-clamp-1">{info.timeBudget}</p>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full ${
                      isWeak ? 'bg-amber-500' : 'bg-blue-600'
                    }`}
                    style={{ width: `${item.pct ?? 0}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                  <span>
                    {item.total > 0 ? `${item.correct}/${item.total} câu đúng` : 'Bấm để bắt đầu'}
                  </span>
                  <span className="font-semibold text-blue-600 opacity-0 transition-opacity group-hover:opacity-100">
                    Luyện →
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
