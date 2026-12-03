import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eraser,
  Loader2,
  Mail,
  MessageSquare,
  Mic,
  MicOff,
  Plus,
  Send,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { SHADOWING_DRILLS, WORKPLACE_SCENARIOS } from '../data/workplaceDrills';
import {
  aiGradeWriting,
  aiRoleplayReply,
  aiShadowingFeedback,
  WritingGradeResult,
} from '../lib/aiClient';
import { playSound } from '../lib/soundFx';
import {
  isSpeechRecognitionSupported,
  scoreShadowing,
  speakText,
  startSpeechRecognition,
} from '../lib/speech';
import { analyzeBusinessEmail, OfflineEmailAnalysis } from '../lib/writingAnalyzer';
import { AiConfig } from '../types';

interface Props {
  aiConfig: AiConfig | null;
  masteredShadowIds: string[];
  completedScenarioIds: string[];
  soundEnabled: boolean;
  onPracticeDone: (minutes?: number) => void;
  onMarkShadowMastered: (id: string) => void;
  onMarkScenarioDone: (id: string) => void;
}

export const RealWorldView: React.FC<Props> = ({
  aiConfig,
  masteredShadowIds,
  completedScenarioIds,
  soundEnabled,
  onPracticeDone,
  onMarkShadowMastered,
  onMarkScenarioDone,
}) => {
  const [subTab, setSubTab] = useState<'shadowing' | 'writing' | 'dialogue'>('shadowing');

  // === SHADOWING ===
  const [drillIdx, setDrillIdx] = useState(0);
  const [listening, setListening] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [interimText, setInterimText] = useState('');
  const [speechErr, setSpeechErr] = useState<string | null>(null);
  const [aiCoachNote, setAiCoachNote] = useState<string | null>(null);
  const [loadingCoach, setLoadingCoach] = useState(false);
  const stopRecRef = useRef<(() => void) | null>(null);

  const currentDrill = SHADOWING_DRILLS[drillIdx];
  const recSupported = isSpeechRecognitionSupported();
  const shadowMasterSet = useMemo(() => new Set(masteredShadowIds), [masteredShadowIds]);

  const shadowResult = useMemo(() => {
    if (!spokenText.trim()) return null;
    return scoreShadowing(currentDrill.sentence, spokenText);
  }, [currentDrill.sentence, spokenText]);

  const handleSelectDrill = (i: number) => {
    setDrillIdx(i);
    setSpokenText('');
    setInterimText('');
    setAiCoachNote(null);
    setSpeechErr(null);
  };

  const handleToggleMic = () => {
    if (listening) {
      stopRecRef.current?.();
      setListening(false);
      return;
    }
    setSpeechErr(null);
    setAiCoachNote(null);
    setInterimText('');
    const stopper = startSpeechRecognition({
      onInterim: (t) => setInterimText(t),
      onFinal: (t) => {
        setSpokenText(t);
        setInterimText('');
        onPracticeDone(1);
        const res = scoreShadowing(currentDrill.sentence, t);
        if (res.score >= 75) onMarkShadowMastered(currentDrill.id);
        else playSound('click', soundEnabled);
      },
      onError: (e) => {
        setSpeechErr(e);
        setListening(false);
      },
      onEnd: () => setListening(false),
    });
    if (stopper) {
      stopRecRef.current = stopper;
      setListening(true);
    }
  };

  const handleGetShadowCoach = async () => {
    if (!aiConfig || !shadowResult) return;
    setLoadingCoach(true);
    try {
      const tip = await aiShadowingFeedback(
        aiConfig,
        currentDrill.sentence,
        spokenText,
        shadowResult.score
      );
      setAiCoachNote(tip);
    } catch (err) {
      setSpeechErr(err instanceof Error ? err.message : 'Lỗi phân tích AI.');
    } finally {
      setLoadingCoach(false);
    }
  };

  // === EMAIL WRITING ===
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [draft, setDraft] = useState('');
  const [offlineAnalysis, setOfflineAnalysis] = useState<OfflineEmailAnalysis | null>(null);
  const [showSample, setShowSample] = useState(false);
  const [gradingAi, setGradingAi] = useState(false);
  const [gradeAiResult, setGradeAiResult] = useState<WritingGradeResult | null>(null);
  const [workErr, setWorkErr] = useState<string | null>(null);

  // === OFFLINE INTERACTIVE DIALOGUE ===
  const [turnIdx, setTurnIdx] = useState(0);
  const [pickedChoiceIdx, setPickedChoiceIdx] = useState<number | null>(null);
  const [dialogueMode, setDialogueMode] = useState<'guided' | 'ai-free'>('guided');
  const [chatHistory, setChatHistory] = useState<
    Array<{ role: 'user' | 'assistant'; content: string; coachTipVi?: string }>
  >([]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  const scenario = WORKPLACE_SCENARIOS[scenarioIdx];
  const scenarioDoneSet = useMemo(() => new Set(completedScenarioIds), [completedScenarioIds]);

  const handleSelectScenario = (i: number) => {
    setScenarioIdx(i);
    setDraft('');
    setOfflineAnalysis(null);
    setGradeAiResult(null);
    setShowSample(false);
    setWorkErr(null);
    setTurnIdx(0);
    setPickedChoiceIdx(null);
    setChatHistory([{ role: 'assistant', content: WORKPLACE_SCENARIOS[i].starterMessage }]);
  };

  const handleInsertPhrase = (chunk: string) => {
    playSound('click', soundEnabled);
    setDraft((prev) => {
      if (!prev.trim()) return chunk + ' ';
      return prev.endsWith('\n') || prev.endsWith(' ')
        ? prev + chunk + ' '
        : prev + '\n' + chunk + ' ';
    });
  };

  const handleAnalyzeEmailOffline = () => {
    if (!draft.trim()) return;
    const analysis = analyzeBusinessEmail(scenario, draft);
    setOfflineAnalysis(analysis);
    onPracticeDone(2);
    if (analysis.score >= 70) {
      onMarkScenarioDone(scenario.id);
    } else {
      playSound('click', soundEnabled);
    }
  };

  const handleGradeAi = async () => {
    if (!aiConfig || !draft.trim()) return;
    setGradingAi(true);
    setWorkErr(null);
    try {
      const res = await aiGradeWriting(aiConfig, scenario, draft);
      setGradeAiResult(res);
      onPracticeDone(2);
      onMarkScenarioDone(scenario.id);
    } catch (err) {
      setWorkErr(err instanceof Error ? err.message : 'Không thể gọi AI lúc này.');
    } finally {
      setGradingAi(false);
    }
  };

  const handleSendFreeRoleplay = async () => {
    const msg = chatInput.trim();
    if (!msg || !aiConfig) return;
    const baseHistory =
      chatHistory.length > 0
        ? chatHistory
        : [{ role: 'assistant' as const, content: scenario.starterMessage }];
    const nextHistory = [...baseHistory, { role: 'user' as const, content: msg }];
    setChatHistory(nextHistory);
    setChatInput('');
    setChatLoading(true);
    setWorkErr(null);
    try {
      const res = await aiRoleplayReply(
        aiConfig,
        scenario,
        nextHistory.map((m) => ({ role: m.role, content: m.content }))
      );
      setChatHistory((prev) => [
        ...prev,
        { role: 'assistant', content: res.replyEn, coachTipVi: res.coachTipVi },
      ]);
      speakText(res.replyEn, { accent: 'US', rate: 0.98 });
      onPracticeDone(1.5);
    } catch (err) {
      setWorkErr(err instanceof Error ? err.message : 'Lỗi hội thoại AI.');
    } finally {
      setChatLoading(false);
    }
  };

  const currentTurn = scenario.interactiveTurns[turnIdx];

  return (
    <div className="space-y-4">
      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div>
          <h1 className="text-lg font-bold text-slate-900">
            Dùng Được Luôn — Luyện Nói & Viết Công Sở (100% Offline)
          </h1>
          <p className="text-xs text-slate-500">
            Chuyển thẳng kiến thức TOEIC thành câu nói phản xạ, email chuẩn bản xứ và đối thoại xử lý tình huống
          </p>
        </div>

        <div className="flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
          <button
            onClick={() => setSubTab('shadowing')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold ${
              subTab === 'shadowing' ? 'bg-slate-900 text-white' : 'text-slate-600'
            }`}
          >
            <Mic className="h-3.5 w-3.5" /> Shadowing ({masteredShadowIds.length}/{SHADOWING_DRILLS.length})
          </button>
          <button
            onClick={() => setSubTab('writing')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold ${
              subTab === 'writing' ? 'bg-slate-900 text-white' : 'text-slate-600'
            }`}
          >
            <Mail className="h-3.5 w-3.5" /> Viết Email chuẩn
          </button>
          <button
            onClick={() => setSubTab('dialogue')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold ${
              subTab === 'dialogue' ? 'bg-slate-900 text-white' : 'text-slate-600'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" /> Đối thoại tình huống
          </button>
        </div>
      </div>

      {/* === TAB 1: SHADOWING STUDIO === */}
      {subTab === 'shadowing' && (
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Mobile Compact Switcher (< lg) */}
          <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-3 lg:hidden">
            <button
              onClick={() =>
                handleSelectDrill((drillIdx - 1 + SHADOWING_DRILLS.length) % SHADOWING_DRILLS.length)
              }
              className="rounded-xl border border-slate-200 p-2 text-slate-700"
              aria-label="Mẫu trước"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <select
              value={drillIdx}
              onChange={(e) => handleSelectDrill(Number(e.target.value))}
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900"
            >
              {SHADOWING_DRILLS.map((d, i) => (
                <option key={d.id} value={i}>
                  {i + 1}/{SHADOWING_DRILLS.length} · {d.category}: {d.sentence.slice(0, 38)}...
                </option>
              ))}
            </select>
            <button
              onClick={() => handleSelectDrill((drillIdx + 1) % SHADOWING_DRILLS.length)}
              className="rounded-xl border border-slate-200 p-2 text-slate-700"
              aria-label="Mẫu sau"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Desktop Sidebar List */}
          <div className="hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-xs space-y-1.5 max-h-[540px] overflow-y-auto lg:block">
            <p className="px-2 py-1 text-xs font-bold uppercase tracking-wider text-slate-400">
              {SHADOWING_DRILLS.length} mẫu câu công sở hay dùng nhất
            </p>
            {SHADOWING_DRILLS.map((d, i) => {
              const isMastered = shadowMasterSet.has(d.id);
              return (
                <button
                  key={d.id}
                  onClick={() => handleSelectDrill(i)}
                  className={`w-full rounded-xl p-3 text-left text-xs transition-all ${
                    i === drillIdx
                      ? 'bg-blue-50 border border-blue-200 text-blue-950 font-semibold'
                      : 'hover:bg-slate-50 text-slate-700 border border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[10px] font-bold text-slate-700">
                      {d.category}
                    </span>
                    {isMastered && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
                  </div>
                  <p className="mt-1 line-clamp-2">{d.sentence}</p>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4 lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                  {currentDrill.category}
                </span>
                {shadowMasterSet.has(currentDrill.id) && (
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                    ✓ Đã thuần thục
                  </span>
                )}
              </div>
              <span className="text-xs text-slate-500">
                Mẫu {drillIdx + 1}/{SHADOWING_DRILLS.length}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-bold">
              <div className="rounded-lg bg-slate-100 py-1.5 text-slate-700">1. Nghe mẫu rõ</div>
              <div className="rounded-lg bg-slate-100 py-1.5 text-slate-700">2. Đọc nhại theo</div>
              <div className="rounded-lg bg-slate-100 py-1.5 text-slate-700">3. Sửa chữ đỏ</div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-lg font-bold leading-relaxed text-slate-900 sm:text-xl">
                {currentDrill.sentence.split(' ').map((word, wIdx) => {
                  const clean = word.replace(/[^a-zA-Z’']/g, '');
                  const isStress = currentDrill.stressWords.some(
                    (sw) => sw.toLowerCase() === clean.toLowerCase()
                  );
                  return (
                    <span
                      key={wIdx}
                      className={
                        isStress
                          ? 'mx-0.5 rounded bg-amber-100 px-1 text-amber-950 underline decoration-amber-400 decoration-2'
                          : 'mx-0.5'
                      }
                    >
                      {word}
                    </span>
                  );
                })}
              </p>
              <p className="mt-2.5 text-sm font-medium text-blue-800">{currentDrill.meaningVi}</p>
              <p className="mt-2 text-xs text-slate-600">
                🎯 <strong>Mẹo nhấn âm:</strong> {currentDrill.ipaTips}
              </p>
              <p className="mt-1 text-xs text-emerald-700">
                📌 <strong>Gắn với đề TOEIC:</strong> {currentDrill.toeicLink}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => speakText(currentDrill.sentence, { accent: 'US', rate: 1.0 })}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
              >
                <Volume2 className="h-4 w-4" /> Nghe chuẩn (1.0x)
              </button>
              <button
                onClick={() => speakText(currentDrill.sentence, { accent: 'US', rate: 0.78 })}
                className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100"
              >
                Nghe chậm (0.78x)
              </button>

              {recSupported && (
                <button
                  onClick={handleToggleMic}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-xs ${
                    listening
                      ? 'bg-rose-600 hover:bg-rose-700 animate-pulse-soft'
                      : 'bg-emerald-600 hover:bg-emerald-700'
                  }`}
                >
                  {listening ? (
                    <>
                      <MicOff className="h-4 w-4" /> Dừng ghi âm
                    </>
                  ) : (
                    <>
                      <Mic className="h-4 w-4" /> Nhại theo bằng Micro
                    </>
                  )}
                </button>
              )}

              {!shadowMasterSet.has(currentDrill.id) && (
                <button
                  onClick={() => {
                    onMarkShadowMastered(currentDrill.id);
                    onPracticeDone(1);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                >
                  <CheckCircle2 className="h-4 w-4" /> Tự đánh dấu đã thuần thục
                </button>
              )}
            </div>

            {interimText && (
              <p className="rounded-lg bg-slate-100 px-3 py-2 text-xs italic text-slate-600">
                Đang nghe: "{interimText}"
              </p>
            )}
            {speechErr && (
              <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">{speechErr}</p>
            )}

            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-500">
                Nội dung nhận diện giọng nói (hoặc gõ lại theo trí nhớ để tự kiểm tra):
              </label>
              <input
                type="text"
                value={spokenText}
                onChange={(e) => setSpokenText(e.target.value)}
                placeholder="Đọc to câu tiếng Anh ở trên hoặc tự gõ lại..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-800 outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>

            {shadowResult && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    Độ khớp từng từ:{' '}
                    <span
                      className={
                        shadowResult.score >= 80
                          ? 'text-emerald-600'
                          : shadowResult.score >= 55
                            ? 'text-amber-600'
                            : 'text-rose-600'
                      }
                    >
                      {shadowResult.score}%
                    </span>
                  </span>
                  {aiConfig && (
                    <button
                      onClick={handleGetShadowCoach}
                      disabled={loadingCoach}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-blue-700"
                    >
                      {loadingCoach ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5" />
                      )}
                      AI sửa phát âm
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {shadowResult.words.map((w, i) => (
                    <span
                      key={i}
                      className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                        w.matched
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-700 line-through'
                      }`}
                    >
                      {w.word}
                    </span>
                  ))}
                </div>

                {aiCoachNote && (
                  <div className="rounded-lg border border-blue-200 bg-white p-3 text-xs leading-relaxed text-slate-800 whitespace-pre-line">
                    {aiCoachNote}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* === TAB 2 & 3 SHARED SCENARIO AREA === */}
      {(subTab === 'writing' || subTab === 'dialogue') && (
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Mobile Compact Scenario Switcher (< lg) */}
          <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-3 lg:hidden">
            <button
              onClick={() =>
                handleSelectScenario(
                  (scenarioIdx - 1 + WORKPLACE_SCENARIOS.length) % WORKPLACE_SCENARIOS.length
                )
              }
              className="rounded-xl border border-slate-200 p-2 text-slate-700"
              aria-label="Tình huống trước"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <select
              value={scenarioIdx}
              onChange={(e) => handleSelectScenario(Number(e.target.value))}
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900"
            >
              {WORKPLACE_SCENARIOS.map((sc, i) => (
                <option key={sc.id} value={i}>
                  {i + 1}/{WORKPLACE_SCENARIOS.length} · {sc.title}
                </option>
              ))}
            </select>
            <button
              onClick={() =>
                handleSelectScenario((scenarioIdx + 1) % WORKPLACE_SCENARIOS.length)
              }
              className="rounded-xl border border-slate-200 p-2 text-slate-700"
              aria-label="Tình huống sau"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Desktop Sidebar List */}
          <div className="hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-xs space-y-1.5 max-h-[600px] overflow-y-auto lg:block">
            <p className="px-2 py-1 text-xs font-bold uppercase tracking-wider text-slate-400">
              8 tình huống công sở thực chiến
            </p>
            {WORKPLACE_SCENARIOS.map((sc, i) => (
              <button
                key={sc.id}
                onClick={() => handleSelectScenario(i)}
                className={`w-full rounded-xl p-3 text-left text-xs transition-all ${
                  i === scenarioIdx
                    ? 'bg-blue-50 border border-blue-200 text-blue-950 font-semibold'
                    : 'hover:bg-slate-50 text-slate-700 border border-transparent'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[10px] font-bold text-slate-700">
                    {sc.category}
                  </span>
                  {scenarioDoneSet.has(sc.id) && (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  )}
                </div>
                <p className="mt-1">{sc.title}</p>
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4 lg:col-span-2">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900">{scenario.title}</h2>
              <p className="text-xs text-slate-500">
                Đối tác: {scenario.role} · Chủ đề TOEIC: {scenario.toeicTopic}
              </p>
            </div>

            <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-3.5 text-xs text-blue-950 space-y-2">
              <p>
                <strong>Tình huống:</strong> {scenario.promptVi}
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-semibold">Từ khóa TOEIC mục tiêu:</span>
                {scenario.targetPhrases.map((p) => {
                  const used =
                    subTab === 'writing' && draft.toLowerCase().includes(p.toLowerCase());
                  return (
                    <span
                      key={p}
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                        used
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-white text-blue-800 border border-blue-200'
                      }`}
                    >
                      {used && <CheckCircle2 className="h-3 w-3" />} {p}
                    </span>
                  );
                })}
              </div>
            </div>

            {workErr && (
              <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">{workErr}</p>
            )}

            {subTab === 'writing' ? (
              <div className="space-y-3">
                <div>
                  <p className="mb-1.5 text-[11px] font-bold text-slate-500">
                    🧩 Bấm để chèn nhanh mẫu câu chuẩn (đỡ tốn công nghĩ từ):
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {scenario.phraseBank.map((chunk) => (
                      <button
                        key={chunk}
                        type="button"
                        onClick={() => handleInsertPhrase(chunk)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-blue-300 hover:bg-blue-50"
                      >
                        <Plus className="h-3 w-3 text-blue-600" /> {chunk}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  rows={6}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Viết email 3–6 câu ngắn gọn tại đây (hoặc bấm các cụm gợi ý ở trên để ghép nhanh)..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowSample(!showSample)}
                      className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      {showSample ? 'Ẩn bài mẫu 850+' : 'Xem bài mẫu 850+'}
                    </button>
                    {draft.trim() && (
                      <button
                        onClick={() => {
                          setDraft('');
                          setOfflineAnalysis(null);
                          setGradeAiResult(null);
                        }}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                      >
                        <Eraser className="h-3.5 w-3.5" /> Xóa nháp
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={handleAnalyzeEmailOffline}
                      disabled={!draft.trim()}
                      className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-50"
                    >
                      Kiểm tra cấu trúc & văn phong
                    </button>

                    {aiConfig && (
                      <button
                        onClick={handleGradeAi}
                        disabled={gradingAi || !draft.trim()}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100 disabled:opacity-50"
                      >
                        {gradingAi ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Sparkles className="h-3.5 w-3.5" />
                        )}
                        AI chấm nâng cao
                      </button>
                    )}
                  </div>
                </div>

                {offlineAnalysis && (
                  <div className="animate-fade-up rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-3 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900">
                        Đánh giá cấu trúc & văn phong:{' '}
                        <span className="text-emerald-700">{offlineAnalysis.score}/100</span>
                      </span>
                      <span className="text-slate-500">{offlineAnalysis.wordCount} từ</span>
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2">
                      {offlineAnalysis.checks.map((c) => (
                        <div
                          key={c.label}
                          className={`rounded-lg border p-2.5 ${
                            c.passed
                              ? 'border-emerald-200 bg-white'
                              : 'border-amber-200 bg-amber-50/60'
                          }`}
                        >
                          <p className="font-bold text-slate-800">
                            {c.passed ? '✅' : '⚠️'} {c.label}
                          </p>
                          <p className="mt-0.5 text-slate-600">{c.detail}</p>
                        </div>
                      ))}
                    </div>

                    {offlineAnalysis.toneSuggestions.length > 0 && (
                      <div className="rounded-lg border border-rose-200 bg-rose-50/60 p-3 space-y-1">
                        <p className="flex items-center gap-1 font-bold text-rose-800">
                          <AlertCircle className="h-3.5 w-3.5" /> Nên sửa cách diễn đạt cho tự nhiên hơn:
                        </p>
                        {offlineAnalysis.toneSuggestions.map((ts, i) => (
                          <p key={i} className="text-rose-950">
                            • Tránh <code className="font-bold">{ts.found}</code> ➔ đổi thành{' '}
                            <strong className="text-emerald-800">{ts.better}</strong> ({ts.reasonVi})
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {gradeAiResult && (
                  <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 space-y-2 text-xs">
                    <p className="font-bold text-indigo-900">
                      ✨ Gợi ý nâng cấp từ AI ({gradeAiResult.score}/100):
                    </p>
                    <p className="whitespace-pre-line rounded-lg bg-white p-3 text-slate-800">
                      {gradeAiResult.upgradedVersion}
                    </p>
                  </div>
                )}

                {showSample && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-slate-800">📄 Email mẫu chuẩn 850+:</p>
                      <button
                        onClick={() => speakText(scenario.sampleResponse)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-1.5 whitespace-pre-line leading-relaxed text-slate-700">
                      {scenario.sampleResponse}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {aiConfig && (
                  <div className="flex justify-end">
                    <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-bold">
                      <button
                        onClick={() => setDialogueMode('guided')}
                        className={`rounded-md px-2.5 py-1 ${
                          dialogueMode === 'guided' ? 'bg-slate-900 text-white' : 'text-slate-600'
                        }`}
                      >
                        Hội thoại 3 bước (Chuẩn)
                      </button>
                      <button
                        onClick={() => setDialogueMode('ai-free')}
                        className={`rounded-md px-2.5 py-1 ${
                          dialogueMode === 'ai-free' ? 'bg-slate-900 text-white' : 'text-slate-600'
                        }`}
                      >
                        Chat tự do với AI
                      </button>
                    </div>
                  </div>
                )}

                {dialogueMode === 'guided' ? (
                  currentTurn ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                        <span>
                          Lượt hội thoại {turnIdx + 1}/{scenario.interactiveTurns.length}
                        </span>
                        <div className="flex gap-1">
                          {scenario.interactiveTurns.map((_, i) => (
                            <span
                              key={i}
                              className={`h-2 w-6 rounded-full ${
                                i < turnIdx
                                  ? 'bg-emerald-500'
                                  : i === turnIdx
                                    ? 'bg-blue-600'
                                    : 'bg-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-blue-700">{scenario.role}:</span>
                          <button
                            onClick={() => speakText(currentTurn.speakerLineEn)}
                            className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-blue-700 border border-slate-200"
                          >
                            <Volume2 className="h-3.5 w-3.5" /> Nghe
                          </button>
                        </div>
                        <p className="mt-1.5 text-sm font-bold text-slate-900">
                          "{currentTurn.speakerLineEn}"
                        </p>
                        <p className="mt-1 text-xs text-slate-600">{currentTurn.speakerLineVi}</p>
                      </div>

                      <div className="space-y-2">
                        <p className="text-xs font-bold text-slate-700">
                          Chọn cách phản hồi khéo léo & chuẩn công sở nhất:
                        </p>
                        {currentTurn.choices.map((ch, idx) => {
                          const isPicked = pickedChoiceIdx === idx;
                          let cls = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                          if (pickedChoiceIdx !== null) {
                            if (ch.isBest) {
                              cls = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                            } else if (isPicked) {
                              cls = 'border-amber-400 bg-amber-50 text-amber-950';
                            } else {
                              cls = 'border-slate-100 bg-slate-50 text-slate-500';
                            }
                          }
                          return (
                            <button
                              key={idx}
                              onClick={() => {
                                setPickedChoiceIdx(idx);
                                playSound(ch.isBest ? 'correct' : 'click', soundEnabled);
                                speakText(ch.textEn);
                              }}
                              className={`w-full rounded-xl border p-3.5 text-left text-xs transition-all ${cls}`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <span className="text-sm font-semibold leading-snug">
                                  {ch.textEn}
                                </span>
                                {pickedChoiceIdx !== null && (
                                  <span
                                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                      ch.isBest
                                        ? 'bg-emerald-600 text-white'
                                        : ch.toneLabel.includes('Đạt')
                                          ? 'bg-blue-100 text-blue-800'
                                          : 'bg-rose-100 text-rose-800'
                                    }`}
                                  >
                                    {ch.toneLabel}
                                  </span>
                                )}
                              </div>
                              {pickedChoiceIdx !== null && (isPicked || ch.isBest) && (
                                <p className="mt-1.5 text-xs opacity-90">💡 {ch.feedbackVi}</p>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {pickedChoiceIdx !== null && (
                        <div className="flex justify-end">
                          <button
                            onClick={() => {
                              if (turnIdx < scenario.interactiveTurns.length - 1) {
                                setTurnIdx((t) => t + 1);
                                setPickedChoiceIdx(null);
                              } else {
                                onMarkScenarioDone(scenario.id);
                                onPracticeDone(2);
                                setTurnIdx(scenario.interactiveTurns.length);
                              }
                            }}
                            className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white"
                          >
                            {turnIdx < scenario.interactiveTurns.length - 1
                              ? 'Lượt tiếp theo →'
                              : 'Hoàn thành tình huống ✓'}
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="animate-fade-up rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center space-y-3">
                      <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-600" />
                      <h3 className="text-sm font-bold text-emerald-950">
                        Tuyệt vời! Bạn đã xử lý trọn vẹn tình huống "{scenario.title}"!
                      </h3>
                      <div className="flex flex-wrap justify-center gap-2">
                        <button
                          onClick={() => {
                            setTurnIdx(0);
                            setPickedChoiceIdx(null);
                          }}
                          className="rounded-xl border border-emerald-300 bg-white px-4 py-2 text-xs font-bold text-emerald-800"
                        >
                          Luyện lại hội thoại này
                        </button>
                        <button
                          onClick={() =>
                            handleSelectScenario((scenarioIdx + 1) % WORKPLACE_SCENARIOS.length)
                          }
                          className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white"
                        >
                          Tình huống tiếp theo →
                        </button>
                      </div>
                    </div>
                  )
                ) : (
                  <div className="space-y-3">
                    <div className="max-h-72 space-y-3 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-4">
                      {chatHistory.map((m, i) => (
                        <div
                          key={i}
                          className={`flex flex-col ${
                            m.role === 'user' ? 'items-end' : 'items-start'
                          }`}
                        >
                          <div
                            className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                              m.role === 'user'
                                ? 'bg-blue-600 text-white'
                                : 'border border-slate-200 bg-white text-slate-800'
                            }`}
                          >
                            <p>{m.content}</p>
                          </div>
                          {m.coachTipVi && (
                            <p className="mt-1 max-w-[85%] rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] text-amber-900">
                              💡 {m.coachTipVi}
                            </p>
                          )}
                        </div>
                      ))}
                      {chatLoading && (
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <Loader2 className="h-3.5 w-3.5 animate-spin" /> Đang phản hồi...
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleSendFreeRoleplay();
                        }}
                        placeholder="Nhập câu trả lời bằng tiếng Anh..."
                        className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs outline-none focus:border-blue-500 focus:bg-white"
                      />
                      <button
                        onClick={handleSendFreeRoleplay}
                        disabled={chatLoading || !chatInput.trim()}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white"
                      >
                        <Send className="h-3.5 w-3.5" /> Gửi
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
