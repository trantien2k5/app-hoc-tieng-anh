import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Flag,
  Headphones,
  LogOut,
  Play,
  PlayCircle,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { buildAdaptiveMiniTest } from '../lib/adaptiveEngine';
import { playSound } from '../lib/soundFx';
import {
  AudioStage,
  speakDialogue,
  speakStructuredChoices,
  speakText,
  stopSpeech,
} from '../lib/speech';
import { estimateScoresFromStats } from '../lib/storage';
import { AppState, ExamResult, PartAccuracy, ToeicPart, ToeicQuestion } from '../types';
import { Part1Scene } from './Part1Scene';

interface Props {
  questions: ToeicQuestion[];
  appState: AppState;
  examHistory: ExamResult[];
  soundEnabled: boolean;
  onCompleteExam: (
    result: ExamResult,
    outcomes: Array<{ question: ToeicQuestion; ok: boolean; sec: number }>
  ) => void;
  onOpenDiagnostic: () => void;
}

type TestMode = 'mini-full' | 'sprint-p56';

export const MiniTestView: React.FC<Props> = ({
  questions,
  appState,
  examHistory,
  soundEnabled,
  onCompleteExam,
  onOpenDiagnostic,
}) => {
  const [activeMode, setActiveMode] = useState<TestMode | null>(null);
  const [testQuestions, setTestQuestions] = useState<ToeicQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [audioStage, setAudioStage] = useState<AudioStage>(null);
  const [submittedResult, setSubmittedResult] = useState<ExamResult | null>(null);
  const [confirmExit, setConfirmExit] = useState(false);
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);

  const startExam = (mode: TestMode) => {
    stopSpeech();
    const qs = buildAdaptiveMiniTest(questions, appState, mode);
    const duration = mode === 'mini-full' ? 15 * 60 : 8 * 60;
    setActiveMode(mode);
    setTestQuestions(qs);
    setIdx(0);
    setAnswers({});
    setFlagged({});
    setSecondsLeft(duration);
    setTotalDuration(duration);
    setPlaying(false);
    setAudioStage(null);
    setSubmittedResult(null);
    setConfirmExit(false);
    setMobilePaletteOpen(false);
  };

  useEffect(() => {
    if (!activeMode || submittedResult) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [activeMode, submittedResult]);

  useEffect(() => {
    if (activeMode && !submittedResult && secondsLeft === 0 && testQuestions.length > 0) {
      handleSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft]);

  const current = testQuestions[idx];

  // Keyboard shortcuts during active exam
  useEffect(() => {
    if (!activeMode || submittedResult || !current) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        const oIdx = Number(e.key) - 1;
        if (current.part === 2 && oIdx === 3) return;
        e.preventDefault();
        playSound('click', soundEnabled);
        setAnswers((prev) => ({ ...prev, [current.id]: oIdx }));
      } else if (e.key === 'ArrowLeft' && idx > 0) {
        stopSpeech();
        setPlaying(false);
        setAudioStage(null);
        setIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'ArrowRight' && idx < testQuestions.length - 1) {
        stopSpeech();
        setPlaying(false);
        setAudioStage(null);
        setIdx((i) => Math.min(testQuestions.length - 1, i + 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeMode, submittedResult, current, idx, testQuestions.length, soundEnabled]);

  const handlePlayAudio = () => {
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

  const handleSubmit = () => {
    if (!activeMode || submittedResult) return;
    stopSpeech();
    setPlaying(false);
    setAudioStage(null);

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
    const elapsedTotal = Math.max(10, totalDuration - secondsLeft);
    const avgSec = Math.max(5, Math.round(elapsedTotal / Math.max(1, testQuestions.length)));
    const outcomes: Array<{ question: ToeicQuestion; ok: boolean; sec: number }> = [];

    for (const q of testQuestions) {
      const ok = answers[q.id] === q.correctIndex;
      accuracyByPart[q.part].total += 1;
      if (ok) accuracyByPart[q.part].correct += 1;
      else missedIds.push(q.id);
      outcomes.push({ question: q, ok, sec: avgSec });
    }

    const scores = estimateScoresFromStats(accuracyByPart);
    const result: ExamResult = {
      id: `exam-${Date.now()}`,
      date: new Date().toISOString(),
      mode: activeMode,
      scoreListening: scores.listening ?? 0,
      scoreReading: scores.reading ?? 0,
      totalEstimated: scores.total ?? 0,
      accuracyByPart,
      missedIds,
      durationSec: elapsedTotal,
    };

    setSubmittedResult(result);
    onCompleteExam(result, outcomes);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const recentExams = useMemo(() => [...examHistory].reverse().slice(0, 6), [examHistory]);

  const PaletteGrid = () => (
    <div className="grid grid-cols-5 gap-1.5">
      {testQuestions.map((q, i) => {
        const isDone = answers[q.id] !== undefined;
        const isFlag = flagged[q.id];
        const isCur = i === idx;
        return (
          <button
            key={q.id}
            onClick={() => {
              stopSpeech();
              setPlaying(false);
              setAudioStage(null);
              setIdx(i);
              setMobilePaletteOpen(false);
            }}
            className={`relative rounded-lg border py-1.5 text-xs font-bold tabular-nums ${
              isCur
                ? 'border-blue-600 bg-blue-600 text-white'
                : isDone
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-slate-200 bg-slate-50 text-slate-600'
            }`}
          >
            {i + 1}
            {isFlag && (
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-amber-500" />
            )}
          </button>
        );
      })}
    </div>
  );

  // === LOBBY ===
  if (!activeMode) {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <h1 className="text-lg font-bold text-slate-900">
            Thi Thử Ngắn & Chẩn Đoán (Không trùng lặp đề)
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Hệ thống tự chọn các câu bạn chưa làm hoặc từng làm sai để mỗi lần thi thử đều mang lại giá trị tối đa.
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <div>
                <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-[11px] font-bold text-white">
                  Đo trình độ nhanh
                </span>
                <h2 className="mt-2.5 text-base font-bold text-slate-900">
                  Test Chẩn Đoán (14 câu · 5 phút)
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  2 câu cho mỗi Part 1–7. Đo nhanh điểm Listening & Reading và tìm ra Part yếu nhất.
                </p>
              </div>
              <button
                onClick={onOpenDiagnostic}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
              >
                <PlayCircle className="h-4 w-4" /> Làm Test Chẩn Đoán
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-blue-200 bg-blue-50/50 p-5">
              <div>
                <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                  Toàn diện 7 Part
                </span>
                <h2 className="mt-2.5 text-base font-bold text-slate-900">
                  Mini-Test Chuẩn (20 câu · 15 phút)
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Phối hợp Nghe (Part 1–4) và Đọc (Part 5–7) chọn lọc câu mới & câu yếu để luyện tâm lý thi.
                </p>
              </div>
              <button
                onClick={() => startExam('mini-full')}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
              >
                <Play className="h-4 w-4" /> Bắt đầu 15 phút
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
              <div>
                <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                  Ép tốc độ Reading
                </span>
                <h2 className="mt-2.5 text-base font-bold text-slate-900">
                  Sprint Part 5 & 6 (16 câu · 8 phút)
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Rèn tốc độ đọc – chọn đáp án 15 giây/câu để dư thời gian xử lý Part 7 dài khi thi thật.
                </p>
              </div>
              <button
                onClick={() => startExam('sprint-p56')}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
              >
                <Play className="h-4 w-4" /> Bắt đầu 8 phút
              </button>
            </div>
          </div>
        </div>

        {recentExams.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h2 className="text-sm font-bold text-slate-900">Lịch sử làm bài của bạn</h2>
            <div className="mt-3 divide-y divide-slate-100">
              {recentExams.map((ex) => (
                <div
                  key={ex.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-800">
                      {ex.mode === 'diagnostic'
                        ? 'Test chẩn đoán 14 câu'
                        : ex.mode === 'mini-full'
                          ? 'Mini-Test 7 Part'
                          : 'Sprint Part 5–6'}
                    </span>
                    <span className="ml-2 text-slate-400">
                      {new Date(ex.date).toLocaleString('vi-VN')}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-blue-700">
                      {ex.totalEstimated}/990
                    </span>
                    <span className="text-slate-500">
                      Sai {ex.missedIds.length} câu · {Math.max(1, Math.round(ex.durationSec / 60))}p
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // === RESULT ===
  if (submittedResult) {
    const correctTotal = testQuestions.length - submittedResult.missedIds.length;
    return (
      <div className="space-y-5 animate-fade-up">
        <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-900 p-6 text-white">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Kết quả bài thi thử
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold tabular-nums">
                  {submittedResult.totalEstimated}
                </span>
                <span className="text-sm text-blue-200">/ 990 quy đổi</span>
              </div>
              <p className="mt-1 text-xs text-slate-300">
                Đúng {correctTotal}/{testQuestions.length} câu · Thời gian:{' '}
                {formatTime(submittedResult.durationSec)}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => startExam(activeMode)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-4 py-2 text-xs font-bold text-white hover:bg-white/25"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Đề mới khác
              </button>
              <button
                onClick={() => setActiveMode(null)}
                className="rounded-xl bg-blue-500 px-4 py-2 text-xs font-bold text-white hover:bg-blue-400"
              >
                Quay lại
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-amber-500" />
            <h2 className="text-base font-bold text-slate-900">
              Chữa chi tiết từng câu (Các câu sai đã lưu vào Sổ lỗi sai)
            </h2>
          </div>

          <div className="space-y-3">
            {testQuestions.map((q, i) => {
              const userPick = answers[q.id];
              const isOk = userPick === q.correctIndex;
              const rightText = q.audioOptions?.[q.correctIndex] || q.options[q.correctIndex];
              return (
                <div
                  key={q.id}
                  className={`rounded-xl border p-4 text-xs ${
                    isOk ? 'border-emerald-200 bg-emerald-50/40' : 'border-rose-200 bg-rose-50/50'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-slate-900">
                      Câu {i + 1} · Part {q.part} ({q.skillTag})
                    </span>
                    {isOk ? (
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" /> Đúng
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-bold text-rose-700">
                        <XCircle className="h-4 w-4" /> Bạn chọn:{' '}
                        {userPick !== undefined ? ['A', 'B', 'C', 'D'][userPick] : 'Bỏ trống'} · Đúng:{' '}
                        {['A', 'B', 'C', 'D'][q.correctIndex]} ({rightText})
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 font-medium text-slate-800">{q.prompt}</p>
                  <p className="mt-1.5 text-slate-700">
                    <strong>Giải thích:</strong> {q.explanationWhy}
                  </p>
                  <p className="mt-1 text-amber-900">
                    <strong>Bẫy đề:</strong> {q.trapAlert}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // === ACTIVE TEST ===
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setConfirmExit(true)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            title="Thoát bài thi"
          >
            <LogOut className="h-3.5 w-3.5" /> Thoát
          </button>
          <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
            Câu {idx + 1}/{testQuestions.length}
          </span>
          <span className="text-xs font-bold text-blue-700">Part {current?.part}</span>
        </div>

        <div className="flex items-center gap-2">
          <div
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold tabular-nums ${
              secondsLeft < 60
                ? 'border-rose-300 bg-rose-50 text-rose-700 animate-pulse-soft'
                : 'border-slate-200 bg-slate-50 text-slate-800'
            }`}
          >
            <Clock className="h-4 w-4" /> {formatTime(secondsLeft)}
          </div>
          <button
            onClick={handleSubmit}
            className="rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
          >
            Nộp bài
          </button>
        </div>
      </div>

      {confirmExit && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs">
          <span className="font-semibold text-amber-950">
            Bạn đang thi dở ({Object.keys(answers).length}/{testQuestions.length} câu). Thoát sẽ không lưu bài này?
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setConfirmExit(false)}
              className="rounded-lg border border-amber-300 bg-white px-3 py-1 font-bold text-amber-900"
            >
              Làm tiếp
            </button>
            <button
              onClick={() => {
                stopSpeech();
                setPlaying(false);
                setActiveMode(null);
              }}
              className="rounded-lg bg-rose-600 px-3 py-1 font-bold text-white"
            >
              Thoát hẳn
            </button>
          </div>
        </div>
      )}

      {/* Mobile Collapsible Question Navigator */}
      <div className="rounded-xl border border-slate-200 bg-white lg:hidden">
        <button
          onClick={() => setMobilePaletteOpen((v) => !v)}
          className="flex w-full items-center justify-between px-4 py-2.5 text-xs font-bold text-slate-700"
        >
          <span>
            Bảng chọn nhanh ({Object.keys(answers).length}/{testQuestions.length} câu đã chọn)
          </span>
          {mobilePaletteOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {mobilePaletteOpen && (
          <div className="border-t border-slate-100 p-3">
            <PaletteGrid />
          </div>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4 lg:col-span-3">
          {current && (
            <>
              {current.part === 1 && (
                <Part1Scene
                  sceneType={current.sceneType}
                  description={current.sceneDescription}
                />
              )}

              {(current.audioOptions || current.audioScript || current.dialogueLines) && (
                <div className="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold text-indigo-950">
                      <Headphones className="h-4 w-4 text-indigo-600" />
                      Audio câu {idx + 1} (Part {current.part})
                    </div>
                    <button
                      onClick={handlePlayAudio}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold text-white ${
                        playing ? 'bg-rose-600' : 'bg-indigo-600'
                      }`}
                    >
                      {playing ? (
                        <>
                          <Square className="h-3.5 w-3.5 fill-current" /> Dừng
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-4 w-4" /> Nghe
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
                <div className={`grid gap-3 ${current.secondPassage ? 'md:grid-cols-2' : ''}`}>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    {current.passageTitle && (
                      <p className="mb-1.5 text-xs font-bold uppercase text-slate-500">
                        {current.passageTitle}
                      </p>
                    )}
                    <p className="whitespace-pre-line text-sm leading-relaxed text-slate-800">
                      {current.passage}
                    </p>
                  </div>
                  {current.secondPassage && (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      {current.secondPassageTitle && (
                        <p className="mb-1.5 text-xs font-bold uppercase text-slate-500">
                          {current.secondPassageTitle}
                        </p>
                      )}
                      <p className="whitespace-pre-line text-sm leading-relaxed text-slate-800">
                        {current.secondPassage}
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-base font-bold text-slate-900">{current.prompt}</p>
                  <button
                    onClick={() =>
                      setFlagged((prev) => ({ ...prev, [current.id]: !prev[current.id] }))
                    }
                    className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                      flagged[current.id]
                        ? 'border-amber-300 bg-amber-50 text-amber-800'
                        : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    <Flag className="h-3.5 w-3.5" /> Đánh dấu
                  </button>
                </div>

                <div className="mt-3 space-y-2">
                  {current.options.map((opt, oIdx) => {
                    if (current.part === 2 && oIdx === 3) return null;
                    const selected = answers[current.id] === oIdx;
                    return (
                      <button
                        key={oIdx}
                        onClick={() => {
                          playSound('click', soundEnabled);
                          setAnswers((prev) => ({ ...prev, [current.id]: oIdx }));
                        }}
                        className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                          selected
                            ? 'border-blue-600 bg-blue-50 font-semibold text-blue-950'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            selected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {['A', 'B', 'C', 'D'][oIdx]}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  disabled={idx === 0}
                  onClick={() => {
                    stopSpeech();
                    setPlaying(false);
                    setAudioStage(null);
                    setIdx((i) => Math.max(0, i - 1));
                  }}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 disabled:opacity-40"
                >
                  ← Câu trước
                </button>
                <button
                  disabled={idx === testQuestions.length - 1}
                  onClick={() => {
                    stopSpeech();
                    setPlaying(false);
                    setAudioStage(null);
                    setIdx((i) => Math.min(testQuestions.length - 1, i + 1));
                  }}
                  className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white disabled:opacity-40"
                >
                  Câu sau →
                </button>
              </div>
            </>
          )}
        </div>

        {/* Desktop Question Palette */}
        <div className="hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xs h-fit lg:block">
          <p className="text-xs font-bold text-slate-700">Bảng câu hỏi</p>
          <div className="mt-3">
            <PaletteGrid />
          </div>
          <p className="mt-3 text-[11px] text-slate-500">
            Đã làm: {Object.keys(answers).length}/{testQuestions.length} câu
          </p>
        </div>
      </div>
    </div>
  );
};
