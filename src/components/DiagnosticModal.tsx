import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Headphones,
  Square,
  Target,
  Volume2,
  X,
} from 'lucide-react';
import {
  DIAGNOSTIC_QUESTION_IDS,
  PART_STRATEGIES,
  TOEIC_QUESTIONS,
} from '../data/toeicQuestions';
import {
  AudioStage,
  speakDialogue,
  speakStructuredChoices,
  speakText,
  stopSpeech,
} from '../lib/speech';
import { estimateScoresFromStats } from '../lib/storage';
import { ExamResult, PartAccuracy, ToeicPart } from '../types';
import { Part1Scene } from './Part1Scene';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (result: ExamResult) => void;
}

export const DiagnosticModal: React.FC<Props> = ({ isOpen, onClose, onComplete }) => {
  const diagnosticQuestions = useMemo(
    () =>
      DIAGNOSTIC_QUESTION_IDS.map((id) => TOEIC_QUESTIONS.find((q) => q.id === id)).filter(
        (q): q is NonNullable<typeof q> => Boolean(q)
      ),
    []
  );

  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [startedAt] = useState(() => Date.now());
  const [playing, setPlaying] = useState(false);
  const [audioStage, setAudioStage] = useState<AudioStage>(null);
  const [result, setResult] = useState<ExamResult | null>(null);
  const [confirmExit, setConfirmExit] = useState(false);

  if (!isOpen) return null;

  const current = diagnosticQuestions[idx];

  const handlePlay = () => {
    if (!current) return;
    if (playing) {
      stopSpeech();
      setPlaying(false);
      setAudioStage(null);
      return;
    }
    setPlaying(true);
    if (current.audioOptions && current.audioOptions.length > 0) {
      speakStructuredChoices({
        introText: current.audioQuestion,
        choices: current.audioOptions,
        accent: current.speakerAccent || 'US',
        rate: 1.0,
        onStageChange: (st) => setAudioStage(st),
        onDone: () => {
          setPlaying(false);
          setAudioStage(null);
        },
      });
    } else if (current.dialogueLines && current.dialogueLines.length > 0) {
      speakDialogue(current.dialogueLines, {
        rate: 1.0,
        onDone: () => setPlaying(false),
      });
    } else if (current.audioScript) {
      speakText(current.audioScript, {
        accent: current.speakerAccent || 'US',
        rate: 1.0,
        onEnd: () => setPlaying(false),
      });
    } else {
      setPlaying(false);
    }
  };

  const handleSelectOption = (optionIdx: number) => {
    stopSpeech();
    setPlaying(false);
    setAudioStage(null);

    const nextAnswers = { ...answers, [current.id]: optionIdx };
    setAnswers(nextAnswers);

    if (idx < diagnosticQuestions.length - 1) {
      setIdx(idx + 1);
      return;
    }

    const accuracyByPart: Record<ToeicPart, PartAccuracy> = {
      1: { correct: 0, total: 0 },
      2: { correct: 0, total: 0 },
      3: { correct: 0, total: 0 },
      4: { correct: 0, total: 0 },
      5: { correct: 0, total: 0 },
      6: { correct: 0, total: 0 },
      7: { correct: 0, total: 0 },
    };
    const missedIds: string[] = [];

    for (const q of diagnosticQuestions) {
      const ok = nextAnswers[q.id] === q.correctIndex;
      accuracyByPart[q.part].total += 1;
      if (ok) accuracyByPart[q.part].correct += 1;
      else missedIds.push(q.id);
    }

    const scores = estimateScoresFromStats(accuracyByPart);
    const examResult: ExamResult = {
      id: `diag-${Date.now()}`,
      date: new Date().toISOString(),
      mode: 'diagnostic',
      scoreListening: scores.listening ?? 0,
      scoreReading: scores.reading ?? 0,
      totalEstimated: scores.total ?? 0,
      accuracyByPart,
      missedIds,
      durationSec: Math.max(30, Math.round((Date.now() - startedAt) / 1000)),
    };

    setResult(examResult);
    onComplete(examResult);
  };

  const handleCloseModal = () => {
    stopSpeech();
    setPlaying(false);
    setAudioStage(null);
    setIdx(0);
    setAnswers({});
    setResult(null);
    setConfirmExit(false);
    onClose();
  };

  const requestClose = () => {
    if (!result && Object.keys(answers).length >= 2) {
      setConfirmExit(true);
    } else {
      handleCloseModal();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-pop rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Target className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Kiểm tra nhanh 5 phút (14 câu · Đủ 7 Part)
              </h2>
              <p className="text-xs text-slate-500">
                Xác định đúng lỗ hổng để không phải học lại phần bạn đã giỏi
              </p>
            </div>
          </div>
          <button
            onClick={requestClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {confirmExit && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200 bg-amber-50 px-5 py-2.5 text-xs">
            <span className="font-semibold text-amber-900">
              Bạn đang làm dở ({idx}/{diagnosticQuestions.length} câu). Chắc chắn muốn thoát?
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setConfirmExit(false)}
                className="rounded-lg border border-amber-300 bg-white px-3 py-1 font-bold text-amber-900"
              >
                Làm tiếp
              </button>
              <button
                onClick={handleCloseModal}
                className="rounded-lg bg-rose-600 px-3 py-1 font-bold text-white"
              >
                Thoát
              </button>
            </div>
          </div>
        )}

        {/* Result View */}
        {result ? (
          <div className="space-y-5 p-6">
            <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-100">
                Điểm TOEIC ước lượng hiện tại
              </p>
              <div className="mt-1 flex items-baseline gap-3">
                <span className="text-4xl font-extrabold">{result.totalEstimated}</span>
                <span className="text-sm text-blue-100">/ 990 điểm</span>
              </div>
              <div className="mt-3 flex gap-4 text-xs font-medium text-blue-50">
                <span>🎧 Listening: {result.scoreListening}/495</span>
                <span>📖 Reading: {result.scoreReading}/495</span>
                <span>❌ Sai {result.missedIds.length}/14 câu</span>
              </div>
            </div>

            <div>
              <h3 className="mb-2.5 text-sm font-bold text-slate-900">
                Bản đồ điểm mạnh & lỗ hổng của bạn:
              </h3>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {([1, 2, 3, 4, 5, 6, 7] as ToeicPart[]).map((p) => {
                  const st = result.accuracyByPart[p];
                  const pct = st.total ? Math.round((st.correct / st.total) * 100) : 0;
                  const weak = pct < 100;
                  return (
                    <div
                      key={p}
                      className={`rounded-xl border p-2.5 text-xs ${
                        weak
                          ? 'border-amber-200 bg-amber-50 text-amber-900'
                          : 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      }`}
                    >
                      <div className="font-bold">{PART_STRATEGIES[p].shortLabel}</div>
                      <div className="mt-0.5 text-[11px]">
                        Đúng {st.correct}/{st.total} ({pct}%)
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>
                  Toàn bộ câu sai đã tự động đưa vào <strong>Sổ lỗi sai</strong> để bạn sửa nhanh nhất.
                </span>
              </div>
              <button
                onClick={handleCloseModal}
                className="shrink-0 rounded-xl bg-slate-900 px-4 py-2 font-bold text-white hover:bg-slate-800"
              >
                Vào lộ trình ngay
              </button>
            </div>
          </div>
        ) : (
          current && (
            <div className="space-y-4 p-5">
              {/* Progress */}
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-500">
                  <span>
                    Câu {idx + 1}/{diagnosticQuestions.length} ·{' '}
                    <span className="font-semibold text-blue-700">
                      {PART_STRATEGIES[current.part].shortLabel}
                    </span>
                  </span>
                  <span>{Math.round(((idx + 1) / diagnosticQuestions.length) * 100)}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all"
                    style={{ width: `${((idx + 1) / diagnosticQuestions.length) * 100}%` }}
                  />
                </div>
              </div>

              {current.part === 1 && (
                <Part1Scene
                  sceneType={current.sceneType}
                  description={current.sceneDescription}
                />
              )}

              {(current.audioOptions || current.audioScript || current.dialogueLines) && (
                <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 px-4 py-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 text-xs text-indigo-900">
                      <Headphones className="h-4 w-4 text-indigo-600" />
                      <span className="font-semibold">
                        Bấm nghe đoạn audio Part {current.part}
                      </span>
                    </div>
                    <button
                      onClick={handlePlay}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white ${
                        playing ? 'bg-rose-600 hover:bg-rose-700' : 'bg-indigo-600 hover:bg-indigo-700'
                      }`}
                    >
                      {playing ? (
                        <>
                          <Square className="h-3.5 w-3.5 fill-current" /> Dừng
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-4 w-4" /> Nghe Audio
                        </>
                      )}
                    </button>
                  </div>
                  {audioStage && (
                    <div className="flex items-center gap-1.5 text-[11px] font-bold">
                      {(current.audioQuestion ? ['Q', 'A', 'B', 'C'] : ['A', 'B', 'C', 'D']).map((st) => (
                        <span
                          key={st}
                          className={`rounded px-2 py-0.5 ${
                            audioStage === st ? 'bg-indigo-600 text-white' : 'bg-white text-slate-500'
                          }`}
                        >
                          {st === 'Q' ? 'Câu hỏi' : st}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {current.passage && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 whitespace-pre-line">
                  {current.passageTitle && (
                    <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">
                      {current.passageTitle}
                    </p>
                  )}
                  {current.passage}
                </div>
              )}

              <p className="text-sm font-bold text-slate-900">{current.prompt}</p>

              <div className="space-y-2">
                {current.options.map((opt, oIdx) => {
                  if (current.part === 2 && oIdx === 3) return null;
                  return (
                    <button
                      key={oIdx}
                      onClick={() => handleSelectOption(oIdx)}
                      className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm text-slate-800 transition-all hover:border-blue-400 hover:bg-blue-50/50"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-700">
                        {['A', 'B', 'C', 'D'][oIdx]}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};
