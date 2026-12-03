import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Sparkles,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { aiGenerateQuestions } from '../lib/aiClient';
import { speakStructuredChoices, speakText, stopSpeech } from '../lib/speech';
import { AiConfig, MistakeRecord, ToeicPart, ToeicQuestion } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  mistakes: Record<string, MistakeRecord>;
  aiConfig: AiConfig | null;
  onResolveMistakeAttempt: (question: ToeicQuestion, isCorrect: boolean, sec?: number) => void;
  onAddCustomQuestions: (qs: ToeicQuestion[]) => void;
  onNavigateToDrill: (part: ToeicPart) => void;
}

export const MistakesModal: React.FC<Props> = ({
  isOpen,
  onClose,
  mistakes,
  aiConfig,
  onResolveMistakeAttempt,
  onAddCustomQuestions,
  onNavigateToDrill,
}) => {
  const [filter, setFilter] = useState<'active' | 'mastered'>('active');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [generating, setGenerating] = useState(false);
  const [genMsg, setGenMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        stopSpeech();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const list = useMemo(() => {
    return Object.values(mistakes)
      .filter((m) => (filter === 'active' ? !m.mastered : m.mastered))
      .sort((a, b) => b.wrongCount - a.wrongCount);
  }, [mistakes, filter]);

  if (!isOpen) return null;

  const activeCount = Object.values(mistakes).filter((m) => !m.mastered).length;
  const masteredCount = Object.values(mistakes).filter((m) => m.mastered).length;

  const handleGenerateRemedial = async () => {
    if (!aiConfig) return;
    const top = Object.values(mistakes).filter((m) => !m.mastered)[0];
    if (!top) return;
    setGenerating(true);
    setGenMsg(null);
    try {
      const targetPart = top.questionSnapshot.part === 1 ? 5 : top.questionSnapshot.part;
      const qs = await aiGenerateQuestions(aiConfig, targetPart, top.questionSnapshot.skillTag, 3);
      if (qs.length > 0) {
        onAddCustomQuestions(qs);
        setGenMsg(`Đã tạo thêm ${qs.length} câu luyện bù "${top.questionSnapshot.skillTag}" ở Part ${targetPart}.`);
      }
    } catch (err) {
      setGenMsg(err instanceof Error ? err.message : 'Lỗi tạo bài bù.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div
      onClick={() => {
        stopSpeech();
        onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] flex flex-col animate-pop rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Sổ Lỗi Sai Thông Minh
            </h2>
            <p className="text-xs text-slate-500">
              Làm lại đúng 2 lần liên tiếp để xóa khỏi danh sách cần sửa
            </p>
          </div>
          <button
            onClick={() => {
              stopSpeech();
              onClose();
            }}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50 px-5 py-3">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
            <button
              onClick={() => setFilter('active')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                filter === 'active' ? 'bg-amber-600 text-white' : 'text-slate-600'
              }`}
            >
              Cần sửa ({activeCount})
            </button>
            <button
              onClick={() => setFilter('mastered')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                filter === 'mastered' ? 'bg-emerald-600 text-white' : 'text-slate-600'
              }`}
            >
              Đã làm chủ ({masteredCount})
            </button>
          </div>

          {aiConfig && activeCount > 0 && (
            <button
              onClick={handleGenerateRemedial}
              disabled={generating}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100"
            >
              {generating ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Đang tạo...
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" /> AI tạo thêm bài bù
                </>
              )}
            </button>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {genMsg && (
            <div className="flex items-center justify-between rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs text-blue-900">
              <span>{genMsg}</span>
              <button
                onClick={() => {
                  const first = Object.values(mistakes).find((m) => !m.mastered);
                  onClose();
                  onNavigateToDrill(first?.questionSnapshot.part || 5);
                }}
                className="font-bold underline"
              >
                Luyện ngay →
              </button>
            </div>
          )}

          {list.length === 0 ? (
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-8 text-center text-xs text-slate-500">
              {filter === 'active'
                ? 'Bạn chưa có câu sai nào cần khắc phục! Hãy làm Test chẩn đoán hoặc Luyện Part 1–7.'
                : 'Chưa có câu nào được đánh dấu đã làm chủ.'}
            </div>
          ) : (
            list.map((rec) => {
              const q = rec.questionSnapshot;
              const isOpenItem = activeId === rec.questionId;
              return (
                <div
                  key={rec.questionId}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-slate-900 px-2 py-0.5 font-bold text-white">
                        Part {q.part}
                      </span>
                      <span className="font-bold text-blue-700">{q.skillTag}</span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-rose-100 px-2 py-0.5 font-semibold text-rose-700">
                        <AlertTriangle className="h-3 w-3" /> Sai {rec.wrongCount} lần
                      </span>
                      {!rec.mastered && (
                        <span className="text-[11px] text-slate-500">
                          Chuỗi đúng: {rec.consecutiveCorrect}/2
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        stopSpeech();
                        setActiveId(isOpenItem ? null : rec.questionId);
                        setPicked(null);
                      }}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1 font-bold text-slate-800 hover:bg-slate-100"
                    >
                      {isOpenItem ? 'Đóng' : 'Làm lại'}
                    </button>
                  </div>

                  <p className="text-sm font-medium text-slate-800">{q.prompt}</p>

                  {isOpenItem && (
                    <div className="space-y-2.5 border-t border-slate-200 pt-3">
                      {q.audioOptions && (
                        <button
                          onClick={() =>
                            speakStructuredChoices({
                              introText: q.audioQuestion,
                              choices: q.audioOptions || [],
                              accent: q.speakerAccent || 'US',
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white"
                        >
                          <Volume2 className="h-3.5 w-3.5" /> Nghe lại audio
                        </button>
                      )}
                      {!q.audioOptions && q.audioScript && (
                        <button
                          onClick={() => speakText(q.audioScript || '', { accent: q.speakerAccent || 'US' })}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white"
                        >
                          <Volume2 className="h-3.5 w-3.5" /> Nghe lại audio
                        </button>
                      )}

                      {q.passage && (
                        <p className="rounded-lg bg-white p-3 text-xs text-slate-700 whitespace-pre-line">
                          {q.passage}
                        </p>
                      )}

                      <div className="grid gap-1.5">
                        {q.options.map((opt, idx) => {
                          if (q.part === 2 && idx === 3) return null;
                          const isCorrect = idx === q.correctIndex;
                          const isChoice = picked === idx;
                          const displayOpt =
                            picked !== null && q.audioOptions?.[idx]
                              ? `${q.audioOptions[idx]} (${q.audioOptionsVi?.[idx] || ''})`
                              : opt;
                          let cls = 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100';
                          if (picked !== null) {
                            if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 font-bold text-emerald-900';
                            else if (isChoice) cls = 'border-rose-400 bg-rose-50 text-rose-900';
                          }
                          return (
                            <button
                              key={idx}
                              disabled={picked !== null}
                              onClick={() => {
                                setPicked(idx);
                                onResolveMistakeAttempt(q, isCorrect, 15);
                              }}
                              className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs ${cls}`}
                            >
                              <span>
                                <strong>{['A', 'B', 'C', 'D'][idx]}.</strong> {displayOpt}
                              </span>
                              {picked !== null && isCorrect && (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                              )}
                              {picked !== null && isChoice && !isCorrect && (
                                <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {picked !== null && (
                        <div className="rounded-lg bg-white p-3 text-xs text-slate-700 space-y-1">
                          <p>
                            <strong>Giải thích:</strong> {q.explanationWhy}
                          </p>
                          <p className="text-amber-800">
                            <strong>Bẫy:</strong> {q.trapAlert}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
