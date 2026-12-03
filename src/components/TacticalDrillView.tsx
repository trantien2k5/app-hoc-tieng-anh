import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bot,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  Headphones,
  Lightbulb,
  Loader2,
  Sparkles,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { PART_STRATEGIES } from '../data/toeicQuestions';
import { sortQuestionsAdaptively } from '../lib/adaptiveEngine';
import { aiExplainQuestion, aiGenerateQuestions } from '../lib/aiClient';
import { playSound } from '../lib/soundFx';
import {
  AudioStage,
  speakDialogue,
  speakStructuredChoices,
  speakText,
  stopSpeech,
} from '../lib/speech';
import { UxPrefs } from '../lib/uxPrefs';
import { AccentType, AiConfig, AppState, ToeicPart, ToeicQuestion } from '../types';
import { Part1Scene } from './Part1Scene';

interface Props {
  questions: ToeicQuestion[];
  appState: AppState;
  initialPart?: ToeicPart;
  aiConfig: AiConfig | null;
  uxPrefs: UxPrefs;
  onUpdateUxPrefs: (next: UxPrefs) => void;
  onAnswerOutcome: (question: ToeicQuestion, isCorrect: boolean, secondsSpent: number) => void;
  onAddCustomQuestions: (qs: ToeicQuestion[]) => void;
}

export const TacticalDrillView: React.FC<Props> = ({
  questions,
  appState,
  initialPart = 5,
  aiConfig,
  uxPrefs,
  onUpdateUxPrefs,
  onAnswerOutcome,
  onAddCustomQuestions,
}) => {
  const [selectedPart, setSelectedPart] = useState<ToeicPart>(initialPart);
  const [adaptiveOrder, setAdaptiveOrder] = useState(true);
  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);

  // Live session tracking
  const [sessionOutcomes, setSessionOutcomes] = useState<Record<string, boolean>>({});
  const [sessionSecondsList, setSessionSecondsList] = useState<number[]>([]);

  // Audio controls
  const [playing, setPlaying] = useState(false);
  const [audioStage, setAudioStage] = useState<AudioStage>(null);
  const [activeLineIdx, setActiveLineIdx] = useState(-1);
  const [rate, setRate] = useState<number>(1.0);
  const [accentOverride, setAccentOverride] = useState<AccentType | 'AUTO'>('AUTO');

  // Optional AI helpers
  const [aiDeepExplain, setAiDeepExplain] = useState<string | null>(null);
  const [explaining, setExplaining] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [aiMessage, setAiMessage] = useState<string | null>(null);

  const feedbackRef = useRef<HTMLDivElement | null>(null);

  const isStrategyOpen = useMemo(() => {
    if (uxPrefs.collapsedStrategyParts.includes(selectedPart)) return false;
    if (typeof window !== 'undefined' && window.innerWidth < 640) return false;
    return true;
  }, [uxPrefs.collapsedStrategyParts, selectedPart]);

  const toggleStrategy = () => {
    const collapsed = uxPrefs.collapsedStrategyParts.includes(selectedPart);
    const nextParts = collapsed
      ? uxPrefs.collapsedStrategyParts.filter((p) => p !== selectedPart)
      : [...uxPrefs.collapsedStrategyParts, selectedPart];
    onUpdateUxPrefs({ ...uxPrefs, collapsedStrategyParts: nextParts });
  };

  useEffect(() => {
    setSelectedPart(initialPart);
    setQIndex(0);
    setPicked(null);
    setElapsedSec(0);
    setShowTranscript(false);
    setAiDeepExplain(null);
    stopSpeech();
    setPlaying(false);
    setAudioStage(null);
  }, [initialPart]);

  const partQuestions = useMemo(() => {
    const raw = questions.filter((q) => q.part === selectedPart);
    return adaptiveOrder ? sortQuestionsAdaptively(raw, appState) : raw;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions, selectedPart, adaptiveOrder]);

  const current = partQuestions[qIndex % Math.max(1, partQuestions.length)];
  const strategy = PART_STRATEGIES[selectedPart];

  useEffect(() => {
    if (!current || picked !== null) return;
    const timer = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [current?.id, picked]);

  const handleSelectPart = (p: ToeicPart) => {
    stopSpeech();
    setPlaying(false);
    setAudioStage(null);
    setActiveLineIdx(-1);
    setSelectedPart(p);
    setQIndex(0);
    setPicked(null);
    setElapsedSec(0);
    setShowTranscript(false);
    setAiDeepExplain(null);
    setAiMessage(null);
  };

  const handlePickOption = (idx: number) => {
    if (!current || picked !== null) return;
    const isOk = idx === current.correctIndex;
    const sec = Math.max(2, elapsedSec);
    setPicked(idx);
    setSessionOutcomes((prev) => ({ ...prev, [current.id]: isOk }));
    setSessionSecondsList((prev) => [...prev, sec]);
    playSound(isOk ? 'correct' : 'wrong', uxPrefs.soundEnabled);
    onAnswerOutcome(current, isOk, sec);
    if (current.audioScript || current.dialogueLines || current.audioOptions) {
      setShowTranscript(true);
    }
    setTimeout(() => {
      feedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 80);
  };

  const handleNext = () => {
    stopSpeech();
    setPlaying(false);
    setAudioStage(null);
    setActiveLineIdx(-1);
    setQIndex((i) => (i + 1) % partQuestions.length);
    setPicked(null);
    setElapsedSec(0);
    setShowTranscript(false);
    setAiDeepExplain(null);
    setAiMessage(null);
  };

  const handlePlayAudio = () => {
    if (!current) return;
    if (playing) {
      stopSpeech();
      setPlaying(false);
      setAudioStage(null);
      setActiveLineIdx(-1);
      return;
    }

    const acc = accentOverride === 'AUTO' ? current.speakerAccent || 'US' : accentOverride;
    setPlaying(true);

    if (current.audioOptions && current.audioOptions.length > 0) {
      speakStructuredChoices({
        introText: current.audioQuestion,
        choices: current.audioOptions,
        accent: acc,
        rate,
        onStageChange: (st) => setAudioStage(st),
        onDone: () => {
          setPlaying(false);
          setAudioStage(null);
        },
      });
    } else if (current.dialogueLines && current.dialogueLines.length > 0) {
      speakDialogue(current.dialogueLines, {
        rate,
        onLineIndex: (idx) => setActiveLineIdx(idx),
        onDone: () => {
          setPlaying(false);
          setActiveLineIdx(-1);
        },
      });
    } else if (current.audioScript) {
      speakText(current.audioScript, {
        accent: acc,
        rate,
        onEnd: () => setPlaying(false),
      });
    } else {
      setPlaying(false);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (!current) return;
      if (picked === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (current.part === 2 && idx === 3) return;
        e.preventDefault();
        handlePickOption(idx);
      } else if (picked !== null && e.key === 'Enter') {
        e.preventDefault();
        handleNext();
      } else if (
        e.key.toLowerCase() === 'r' &&
        (current.audioOptions || current.audioScript || current.dialogueLines)
      ) {
        e.preventDefault();
        handlePlayAudio();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.id, picked, playing]);

  const handleAskAiExplain = async () => {
    if (!current || !aiConfig) return;
    setExplaining(true);
    setAiMessage(null);
    try {
      const res = await aiExplainQuestion(aiConfig, current, picked);
      setAiDeepExplain(res);
    } catch (err) {
      setAiMessage(err instanceof Error ? err.message : 'Lỗi gọi Gia sư AI.');
    } finally {
      setExplaining(false);
    }
  };

  const handleGenerateMore = async () => {
    if (!aiConfig) return;
    setGenerating(true);
    setAiMessage(null);
    try {
      const targetPart = selectedPart === 1 ? 5 : selectedPart;
      const newQs = await aiGenerateQuestions(
        aiConfig,
        targetPart,
        current?.skillTag || PART_STRATEGIES[targetPart].name,
        3
      );
      if (newQs.length > 0) {
        onAddCustomQuestions(newQs);
        if (selectedPart === 1) setSelectedPart(5);
        setQIndex(partQuestions.length);
        setPicked(null);
        setElapsedSec(0);
        setAiDeepExplain(null);
        setAiMessage(`Đã tạo thêm ${newQs.length} câu Part ${targetPart} mới!`);
      }
    } catch (err) {
      setAiMessage(err instanceof Error ? err.message : 'Không thể sinh thêm câu hỏi.');
    } finally {
      setGenerating(false);
    }
  };

  const renderPassageContent = (text: string, quote?: string, blankNumber?: number) => {
    if (blankNumber !== undefined) {
      const marker = `[${blankNumber}] -------`;
      const bIdx = text.indexOf(marker);
      if (bIdx !== -1) {
        return (
          <>
            {text.slice(0, bIdx)}
            <mark className="rounded bg-blue-100 px-1.5 py-0.5 font-mono font-bold text-blue-900 ring-1 ring-blue-300">
              {marker}
            </mark>
            {text.slice(bIdx + marker.length)}
          </>
        );
      }
    }

    if (picked !== null && quote) {
      const idx = text.toLowerCase().indexOf(quote.toLowerCase());
      if (idx !== -1) {
        return (
          <>
            {text.slice(0, idx)}
            <mark className="rounded bg-amber-200 px-1 py-0.5 font-semibold text-slate-900">
              {text.slice(idx, idx + quote.length)}
            </mark>
            {text.slice(idx + quote.length)}
          </>
        );
      }
    }
    return text;
  };

  const speedStatus = !current
    ? 'text-slate-600'
    : elapsedSec <= current.targetSeconds
      ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
      : elapsedSec <= current.targetSeconds * 1.5
        ? 'text-amber-700 bg-amber-50 border-amber-200'
        : 'text-rose-700 bg-rose-50 border-rose-200';

  const prevHist = current ? appState.questionHistory[current.id] : undefined;
  const sessionTotal = Object.keys(sessionOutcomes).length;
  const sessionCorrect = Object.values(sessionOutcomes).filter(Boolean).length;
  const avgSec =
    sessionSecondsList.length > 0
      ? Math.round(sessionSecondsList.reduce((a, b) => a + b, 0) / sessionSecondsList.length)
      : 0;

  return (
    <div className="space-y-4">
      {/* Part Tabs + Order Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {([1, 2, 3, 4, 5, 6, 7] as ToeicPart[]).map((p) => (
            <button
              key={p}
              onClick={() => handleSelectPart(p)}
              className={`shrink-0 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                selectedPart === p
                  ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              Part {p}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setAdaptiveOrder((v) => !v);
              setQIndex(0);
              setPicked(null);
            }}
            className={`rounded-xl border px-3 py-2 text-xs font-bold ${
              adaptiveOrder
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            {adaptiveOrder ? '🎯 Thứ tự thông minh' : 'Thứ tự tuần tự'}
          </button>

          {aiConfig && (
            <button
              onClick={handleGenerateMore}
              disabled={generating}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100 disabled:opacity-60"
            >
              {generating ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Đang tạo...
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" /> +3 câu AI
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Live Session Strip + Quick Jump Pills */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs">
        <div className="flex items-center gap-3 font-semibold text-slate-600">
          <span>
            Phiên này:{' '}
            <strong className="text-slate-900">
              {sessionCorrect}/{sessionTotal} đúng
            </strong>
          </span>
          {avgSec > 0 && (
            <span>
              Tốc độ TB: <strong className="text-blue-700">{avgSec}s/câu</strong>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 overflow-x-auto max-w-full py-0.5">
          {partQuestions.map((q, i) => {
            const out = sessionOutcomes[q.id];
            const isCur = i === qIndex % partQuestions.length;
            return (
              <button
                key={q.id}
                onClick={() => {
                  stopSpeech();
                  setPlaying(false);
                  setAudioStage(null);
                  setQIndex(i);
                  setPicked(null);
                  setElapsedSec(0);
                  setShowTranscript(false);
                  setAiDeepExplain(null);
                }}
                className={`h-6 min-w-[24px] rounded-md px-1.5 text-[11px] font-bold tabular-nums ${
                  isCur
                    ? 'bg-blue-600 text-white'
                    : out === true
                      ? 'bg-emerald-100 text-emerald-800'
                      : out === false
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>

      {aiMessage && (
        <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-medium text-blue-900">
          {aiMessage}
        </div>
      )}

      {/* Strategy Cheat-Sheet */}
      <div className="overflow-hidden rounded-2xl border border-amber-200 bg-amber-50/70">
        <button
          onClick={toggleStrategy}
          className="flex w-full items-center justify-between px-4 py-2.5 text-left"
        >
          <div className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-amber-600 shrink-0" />
            <span className="text-xs font-bold text-amber-950 sm:text-sm">
              Mẹo 5 giây — {strategy.name} ({strategy.timeBudget})
            </span>
          </div>
          {isStrategyOpen ? (
            <ChevronUp className="h-4 w-4 text-amber-700 shrink-0" />
          ) : (
            <ChevronDown className="h-4 w-4 text-amber-700 shrink-0" />
          )}
        </button>
        {isStrategyOpen && (
          <div className="border-t border-amber-200/70 px-4 py-3 text-xs text-amber-950 space-y-1.5">
            <p className="font-semibold">⚡ Quy tắc vàng: {strategy.fiveSecRule}</p>
            <ul className="list-disc pl-5 space-y-0.5 text-amber-900">
              {strategy.topTraps.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Question Card */}
      {current && (
        <div
          key={current.id}
          className="animate-fade-up rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
                Câu {(qIndex % partQuestions.length) + 1}/{partQuestions.length}
              </span>
              <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
                {current.skillTag}
              </span>
              <span className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600">
                Mức {current.difficulty}
              </span>
              {!prevHist ? (
                <span className="rounded-lg bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-700">
                  Mới
                </span>
              ) : appState.mistakes[current.id] && !appState.mistakes[current.id].mastered ? (
                <span className="rounded-lg bg-amber-100 px-2 py-1 text-[11px] font-bold text-amber-800">
                  Ôn lại câu từng sai
                </span>
              ) : null}
            </div>

            <div
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold tabular-nums ${speedStatus}`}
            >
              <Clock className="h-3.5 w-3.5" />
              {elapsedSec}s / {current.targetSeconds}s
            </div>
          </div>

          {current.part === 1 && (
            <Part1Scene
              sceneType={current.sceneType}
              description={current.sceneDescription}
            />
          )}

          {(current.audioOptions || current.audioScript || current.dialogueLines) && (
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Headphones className="h-5 w-5 text-indigo-600 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-indigo-950">
                      Audio chuẩn TOEIC (có ngắt nhịp từng đáp án)
                    </p>
                    <p className="text-[11px] text-indigo-700">
                      Phím R để nghe lại · Thử tốc độ 1.15x để tăng phản xạ tai
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex rounded-lg border border-indigo-200 bg-white p-0.5 text-[11px] font-bold">
                    {[0.85, 1.0, 1.15].map((r) => (
                      <button
                        key={r}
                        onClick={() => setRate(r)}
                        className={`rounded-md px-2 py-1 ${
                          rate === r ? 'bg-indigo-600 text-white' : 'text-slate-600'
                        }`}
                      >
                        {r}x
                      </button>
                    ))}
                  </div>

                  {!current.dialogueLines && (
                    <select
                      value={accentOverride}
                      onChange={(e) => setAccentOverride(e.target.value as AccentType | 'AUTO')}
                      className="rounded-lg border border-indigo-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-700"
                    >
                      <option value="AUTO">Giọng ({current.speakerAccent || 'US'})</option>
                      <option value="US">Mỹ (US)</option>
                      <option value="UK">Anh (UK)</option>
                      <option value="AU">Úc (AU)</option>
                      <option value="CA">Canada (CA)</option>
                    </select>
                  )}

                  <button
                    onClick={handlePlayAudio}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-xs ${
                      playing ? 'bg-rose-600 hover:bg-rose-700' : 'bg-indigo-600 hover:bg-indigo-700'
                    }`}
                  >
                    {playing ? (
                      <>
                        <Square className="h-3.5 w-3.5 fill-current" /> Dừng
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-4 w-4" /> Phát Audio
                      </>
                    )}
                  </button>
                </div>
              </div>

              {audioStage && (
                <div className="flex items-center gap-1.5 text-[11px] font-bold">
                  <span className="text-indigo-800">Đang phát:</span>
                  {(current.audioQuestion ? ['Q', 'A', 'B', 'C'] : ['A', 'B', 'C', 'D']).map((st) => (
                    <span
                      key={st}
                      className={`rounded-md px-2 py-0.5 ${
                        audioStage === st ? 'bg-indigo-600 text-white' : 'bg-white text-slate-500'
                      }`}
                    >
                      {st === 'Q' ? 'Câu hỏi' : st}
                    </span>
                  ))}
                </div>
              )}

              <div>
                <button
                  onClick={() => setShowTranscript(!showTranscript)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline"
                >
                  <FileText className="h-3.5 w-3.5" />
                  {showTranscript ? 'Ẩn lời thoại (Transcript)' : 'Hiện lời thoại để kiểm tra'}
                </button>
                {showTranscript && (
                  <div className="mt-2 rounded-lg border border-indigo-100 bg-white p-3 text-xs leading-relaxed text-slate-700 space-y-1.5">
                    {current.dialogueLines ? (
                      current.dialogueLines.map((line, i) => (
                        <p
                          key={i}
                          className={`rounded px-1.5 py-0.5 ${
                            activeLineIdx === i ? 'bg-indigo-100 font-semibold text-indigo-950' : ''
                          }`}
                        >
                          <span className="font-bold text-indigo-700">
                            {line.speaker} ({line.accent || 'US'}):
                          </span>{' '}
                          {line.text}
                        </p>
                      ))
                    ) : current.audioOptions ? (
                      <>
                        {current.audioQuestion && (
                          <p className="font-bold text-slate-900">Q: {current.audioQuestion}</p>
                        )}
                        {current.audioOptions.map((line, i) => (
                          <p key={i}>
                            <strong>{['A', 'B', 'C', 'D'][i]}.</strong> {line}{' '}
                            {current.audioOptionsVi?.[i] && (
                              <span className="text-slate-500">— {current.audioOptionsVi[i]}</span>
                            )}
                          </p>
                        ))}
                      </>
                    ) : (
                      <p>{current.audioScript}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {current.passage && (
            <div className={`grid gap-3 ${current.secondPassage ? 'lg:grid-cols-2' : ''}`}>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                {current.passageTitle && (
                  <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                    📄 {current.passageTitle}
                  </p>
                )}
                <div className="whitespace-pre-line text-sm leading-relaxed text-slate-800">
                  {renderPassageContent(current.passage, current.evidenceQuote, current.blankNumber)}
                </div>
              </div>

              {current.secondPassage && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  {current.secondPassageTitle && (
                    <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                      📄 {current.secondPassageTitle}
                    </p>
                  )}
                  <div className="whitespace-pre-line text-sm leading-relaxed text-slate-800">
                    {renderPassageContent(current.secondPassage, current.evidenceQuote)}
                  </div>
                </div>
              )}
            </div>
          )}

          {picked !== null && current.evidenceQuote && (
            <p className="text-[11px] font-semibold text-amber-800">
              🔎 Đoạn bôi vàng chính là bằng chứng trực tiếp trong văn bản!
            </p>
          )}

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-base font-bold text-slate-900">{current.prompt}</p>
              <span className="hidden text-[11px] text-slate-400 lg:inline">
                Phím tắt: 1–4 chọn · Enter tiếp
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {current.options.map((opt, idx) => {
                if (current.part === 2 && idx === 3) return null;
                const isCorrect = idx === current.correctIndex;
                const isUserChoice = picked === idx;

                const revealedAudioEn = picked !== null ? current.audioOptions?.[idx] : null;
                const revealedAudioVi = picked !== null ? current.audioOptionsVi?.[idx] : null;

                let cls =
                  'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-slate-50';
                if (picked !== null) {
                  if (isCorrect) {
                    cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                  } else if (isUserChoice) {
                    cls = 'border-rose-400 bg-rose-50 text-rose-950';
                  } else {
                    cls = 'border-slate-100 bg-slate-50 text-slate-500';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={picked !== null}
                    onClick={() => handlePickOption(idx)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all ${cls}`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        picked !== null && isCorrect
                          ? 'bg-emerald-600 text-white'
                          : picked !== null && isUserChoice
                            ? 'bg-rose-600 text-white'
                            : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {['A', 'B', 'C', 'D'][idx]}
                    </span>
                    <div className="flex-1">
                      {revealedAudioEn ? (
                        <div>
                          <p className="font-semibold">{revealedAudioEn}</p>
                          {revealedAudioVi && (
                            <p className="text-xs opacity-80">{revealedAudioVi}</p>
                          )}
                        </div>
                      ) : (
                        <span>{opt}</span>
                      )}
                    </div>
                    {picked !== null && isCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    )}
                    {picked !== null && isUserChoice && !isCorrect && (
                      <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {picked !== null && (
            <div
              ref={feedbackRef}
              className="animate-fade-up space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`text-sm font-bold ${
                    picked === current.correctIndex ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {picked === current.correctIndex
                    ? `✅ Chính xác (${elapsedSec}s)!`
                    : `❌ Chưa đúng — Đáp án đúng là ${['A', 'B', 'C', 'D'][current.correctIndex]}`}
                </span>

                <div className="flex flex-wrap gap-2">
                  {aiConfig && (
                    <button
                      onClick={handleAskAiExplain}
                      disabled={explaining}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-50"
                    >
                      {explaining ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" /> Đang phân tích...
                        </>
                      ) : (
                        <>
                          <Bot className="h-3.5 w-3.5" /> Hỏi thêm AI
                        </>
                      )}
                    </button>
                  )}
                  <button
                    onClick={handleNext}
                    className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
                  >
                    Câu tiếp theo (Enter) →
                  </button>
                </div>
              </div>

              {current.paraphrasePairs && current.paraphrasePairs.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs text-indigo-950">
                  <span className="font-bold">🔄 Paraphrase ăn điểm:</span>
                  {current.paraphrasePairs.map((pp, i) => (
                    <span key={i} className="rounded-md bg-white px-2 py-0.5 font-medium">
                      "{pp.source}" ➔ <strong>"{pp.answer}"</strong>
                    </span>
                  ))}
                </div>
              )}

              <div className="grid gap-2.5 md:grid-cols-3 text-xs">
                <div className="rounded-xl border border-emerald-200 bg-white p-3">
                  <p className="font-bold text-emerald-800">1. Lý do & Công thức</p>
                  <p className="mt-1 leading-relaxed text-slate-700">{current.explanationWhy}</p>
                </div>
                <div className="rounded-xl border border-amber-200 bg-white p-3">
                  <p className="flex items-center gap-1 font-bold text-amber-800">
                    <AlertTriangle className="h-3.5 w-3.5" /> 2. Cảnh báo bẫy đề
                  </p>
                  <p className="mt-1 leading-relaxed text-slate-700">{current.trapAlert}</p>
                </div>
                <div className="rounded-xl border border-blue-200 bg-white p-3">
                  <p className="flex items-center gap-1 font-bold text-blue-800">
                    <Briefcase className="h-3.5 w-3.5" /> 3. Dùng ngay đi làm
                  </p>
                  <p className="mt-1 leading-relaxed text-slate-700">{current.realLifeTip}</p>
                </div>
              </div>

              {aiDeepExplain && (
                <div className="rounded-xl border border-indigo-200 bg-white p-4 text-xs leading-relaxed text-slate-800 whitespace-pre-line">
                  <p className="mb-1.5 font-bold text-indigo-700">🤖 Giải thích mở rộng:</p>
                  {aiDeepExplain}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
