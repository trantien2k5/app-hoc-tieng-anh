import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Clock,
  Play,
  Volume2,
  XCircle,
} from 'lucide-react';
import { CORE_LESSONS } from '../data/coreLessons';
import { playSound } from '../lib/soundFx';
import { speakText, stopSpeech } from '../lib/speech';
import { CoreLesson, ToeicPart } from '../types';

interface Props {
  completedLessonIds: string[];
  initialLessonId?: string | null;
  soundEnabled: boolean;
  onCompleteLesson: (lessonId: string, minutes: number) => void;
  onGoToDrillPart: (part: ToeicPart) => void;
}

const CATEGORIES: Array<'Tất cả' | CoreLesson['category']> = [
  'Tất cả',
  'Ngữ pháp 5 giây',
  'Kỹ thuật Nghe',
  'Đọc & Công sở',
];

export const CoreLessonsView: React.FC<Props> = ({
  completedLessonIds,
  initialLessonId,
  soundEnabled,
  onCompleteLesson,
  onGoToDrillPart,
}) => {
  const [cat, setCat] = useState<'Tất cả' | CoreLesson['category']>('Tất cả');
  const [activeLesson, setActiveLesson] = useState<CoreLesson | null>(() =>
    initialLessonId ? CORE_LESSONS.find((l) => l.id === initialLessonId) || null : null
  );
  const [checkAnswers, setCheckAnswers] = useState<Record<number, number>>({});

  useEffect(() => {
    if (initialLessonId) {
      const found = CORE_LESSONS.find((l) => l.id === initialLessonId);
      if (found) {
        setActiveLesson(found);
        setCheckAnswers({});
      }
    }
  }, [initialLessonId]);

  const filtered = useMemo(
    () => (cat === 'Tất cả' ? CORE_LESSONS : CORE_LESSONS.filter((l) => l.category === cat)),
    [cat]
  );

  const completedSet = useMemo(() => new Set(completedLessonIds), [completedLessonIds]);
  const completionPct = Math.round((completedLessonIds.length / CORE_LESSONS.length) * 100);

  if (activeLesson) {
    const allChecksAnswered =
      Object.keys(checkAnswers).length >= activeLesson.checks.length;
    const isAlreadyDone = completedSet.has(activeLesson.id);
    const activeIdx = CORE_LESSONS.findIndex((l) => l.id === activeLesson.id);
    const nextLesson = CORE_LESSONS[(activeIdx + 1) % CORE_LESSONS.length];

    const finishAndGoNext = () => {
      stopSpeech();
      if (!isAlreadyDone) {
        onCompleteLesson(activeLesson.id, activeLesson.durationMin);
      }
      setActiveLesson(nextLesson);
      setCheckAnswers({});
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
      <div className="mx-auto max-w-3xl space-y-5 animate-fade-up">
        <button
          onClick={() => {
            stopSpeech();
            setActiveLesson(null);
            setCheckAnswers({});
          }}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" /> Quay lại danh sách 15 bài cốt lõi
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
              {activeLesson.category} · Part {activeLesson.relatedPart}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
              <Clock className="h-3.5 w-3.5" /> {activeLesson.durationMin} phút học nhanh
            </span>
          </div>

          <div>
            <h1 className="text-xl font-extrabold text-slate-900">{activeLesson.title}</h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{activeLesson.summary}</p>
          </div>

          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
              ⚡ Công thức chốt nhanh 5 giây
            </p>
            <p className="mt-1.5 font-mono text-xs font-bold leading-relaxed text-indigo-950 sm:text-sm">
              {activeLesson.formula}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4 text-xs">
              <p className="font-bold text-rose-800">❌ Hay bị mất điểm ở đây</p>
              <p className="mt-1.5 leading-relaxed text-rose-950">{activeLesson.commonMistake}</p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-xs">
              <p className="font-bold text-emerald-800">✅ Cách làm đúng chuẩn 850+</p>
              <p className="mt-1.5 leading-relaxed text-emerald-950">{activeLesson.correctWay}</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
            <div className="flex items-center justify-between">
              <p className="font-bold text-slate-800">💼 Áp dụng ngay khi giao tiếp / viết mail</p>
              <button
                onClick={() => speakText(activeLesson.workplaceExample)}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 font-bold text-blue-700 border border-slate-200 hover:bg-blue-50"
              >
                <Volume2 className="h-3.5 w-3.5" /> Nghe câu mẫu
              </button>
            </div>
            <p className="mt-2 text-sm font-semibold text-slate-900">
              "{activeLesson.workplaceExample}"
            </p>
            <p className="mt-1 text-slate-600">{activeLesson.workplaceExampleVi}</p>
          </div>

          <div className="space-y-4 border-t border-slate-100 pt-4">
            <h2 className="text-sm font-bold text-slate-900">
              Kiểm tra nhanh tại chỗ ({activeLesson.checks.length} câu — làm xong để lưu tiến độ)
            </h2>
            {activeLesson.checks.map((chk, idx) => {
              const picked = checkAnswers[idx];
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-2.5"
                >
                  <p className="text-sm font-bold text-slate-900">
                    Câu {idx + 1}: {chk.prompt}
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {chk.options.map((opt, oIdx) => {
                      const isCorrect = oIdx === chk.correctIndex;
                      const isChoice = picked === oIdx;
                      let cls = 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
                      if (picked !== undefined) {
                        if (isCorrect)
                          cls = 'border-emerald-500 bg-emerald-50 font-bold text-emerald-950';
                        else if (isChoice) cls = 'border-rose-400 bg-rose-50 text-rose-950';
                      }
                      return (
                        <button
                          key={oIdx}
                          disabled={picked !== undefined}
                          onClick={() => {
                            setCheckAnswers((prev) => ({ ...prev, [idx]: oIdx }));
                            playSound(isCorrect ? 'correct' : 'wrong', soundEnabled);
                          }}
                          className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs ${cls}`}
                        >
                          <span>
                            <strong>{['A', 'B', 'C', 'D'][oIdx]}.</strong> {opt}
                          </span>
                          {picked !== undefined && isCorrect && (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          )}
                          {picked !== undefined && isChoice && !isCorrect && (
                            <XCircle className="h-4 w-4 text-rose-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {picked !== undefined && (
                    <p className="text-xs font-medium text-slate-700">💡 {chk.explainVi}</p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-100 pt-4">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  stopSpeech();
                  if (!isAlreadyDone) {
                    onCompleteLesson(activeLesson.id, activeLesson.durationMin);
                  }
                  setActiveLesson(null);
                  setCheckAnswers({});
                }}
                disabled={!allChecksAnswered && !isAlreadyDone}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
              >
                <CheckCircle2 className="h-4 w-4" />
                {isAlreadyDone
                  ? 'Đã thuộc bài · Danh sách'
                  : allChecksAnswered
                    ? 'Hoàn thành bài này'
                    : 'Làm 2 câu trên để hoàn thành'}
              </button>

              {(allChecksAnswered || isAlreadyDone) && (
                <button
                  onClick={finishAndGoNext}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
                >
                  Bài tiếp theo <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              onClick={() => onGoToDrillPart(activeLesson.relatedPart)}
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              Thực hành ngay Part {activeLesson.relatedPart} →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-bold text-slate-900">
              15 Bài Học Cốt Lõi 80/20 (Mỗi bài chỉ 2–3 phút)
            </h1>
            <p className="mt-0.5 text-xs text-slate-500">
              Tóm gọn đúng quy tắc ăn điểm nhiều nhất — học xong kiểm tra tại chỗ để nhớ ngay.
            </p>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
            Đã học: {completedLessonIds.length}/{CORE_LESSONS.length} bài ({completionPct}%)
          </span>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{ width: `${completionPct}%` }}
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
              cat === c
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((lesson) => {
          const done = completedSet.has(lesson.id);
          return (
            <button
              key={lesson.id}
              onClick={() => {
                setActiveLesson(lesson);
                setCheckAnswers({});
              }}
              className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                done
                  ? 'border-emerald-200 bg-emerald-50/40 hover:bg-emerald-50'
                  : 'border-slate-200 bg-white hover:border-blue-300 hover:shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                    Part {lesson.relatedPart} · {lesson.durationMin}p
                  </span>
                  {done ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Đã thuộc
                    </span>
                  ) : (
                    <BookMarked className="h-4 w-4 text-slate-300 group-hover:text-blue-500" />
                  )}
                </div>
                <h3 className="mt-2.5 text-sm font-bold text-slate-900">{lesson.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 line-clamp-2">
                  {lesson.summary}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs font-bold text-blue-600">
                <span>{done ? 'Xem lại công thức' : 'Học bài này (2p)'}</span>
                <Play className="h-3.5 w-3.5" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
