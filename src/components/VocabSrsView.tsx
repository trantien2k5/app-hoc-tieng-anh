import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Headphones,
  Layers,
  Loader2,
  PenLine,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { aiGenerateVocabCards } from '../lib/aiClient';
import { playSound } from '../lib/soundFx';
import { speakText } from '../lib/speech';
import {
  getDailyNewCardCap,
  getTodaySrsQueue,
  getVocabStats,
  previewNextIntervalLabel,
  ReviewQuality,
} from '../lib/srs';
import { UxPrefs } from '../lib/uxPrefs';
import { AccentType, AiConfig, SrsProgress, VocabCard, VocabTopic } from '../types';

interface Props {
  cards: VocabCard[];
  srsMap: Record<string, SrsProgress>;
  focusTopics: VocabTopic[];
  dailyMinutes: 10 | 15 | 25;
  newCardsDoneToday: number;
  aiConfig: AiConfig | null;
  uxPrefs: UxPrefs;
  onUpdateUxPrefs: (next: UxPrefs) => void;
  onReviewCard: (cardId: string, quality: ReviewQuality, isNewCard: boolean) => void;
  onUndoReviewCard: (
    cardId: string,
    prevProgress: SrsProgress | undefined,
    wasNewCard: boolean
  ) => void;
  onAddCustomCards: (newCards: VocabCard[]) => void;
}

interface UndoSnapshot {
  cardId: string;
  prevProgress: SrsProgress | undefined;
  wasNewCard: boolean;
}

const TOPICS: Array<'Tất cả' | VocabTopic> = [
  'Tất cả',
  'Họp & Lịch trình',
  'Email & Hợp đồng',
  'Tài chính & Báo cáo',
  'Nhân sự & Tuyển dụng',
  'Logistics & Khách hàng',
  'Công nghệ & Dự án',
  'Bẫy Paraphrase Part 7',
];

function buildClozeText(card: VocabCard): string {
  if (card.clozeSentence) return card.clozeSentence;
  const baseTerm = card.term.split('/')[0].trim();
  const escaped = baseTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const replaced = card.toeicExample.replace(new RegExp(escaped, 'i'), '_______');
  return replaced !== card.toeicExample ? replaced : card.toeicExample;
}

export const VocabSrsView: React.FC<Props> = ({
  cards,
  srsMap,
  focusTopics,
  dailyMinutes,
  newCardsDoneToday,
  aiConfig,
  uxPrefs,
  onUpdateUxPrefs,
  onReviewCard,
  onUndoReviewCard,
  onAddCustomCards,
}) => {
  const [selectedTopic, setSelectedTopic] = useState<'Tất cả' | VocabTopic>('Tất cả');
  const [mode, setMode] = useState<'srs' | 'cloze' | 'audio' | 'browse'>('srs');
  const [flipped, setFlipped] = useState(false);
  const [accent, setAccent] = useState<AccentType>('US');
  const [searchQuery, setSearchQuery] = useState('');
  const [ignoreCapToday, setIgnoreCapToday] = useState(false);
  const [lastUndo, setLastUndo] = useState<UndoSnapshot | null>(null);

  const [quizIndex, setQuizIndex] = useState(0);
  const [quizPicked, setQuizPicked] = useState<number | null>(null);

  const [aiTopicInput, setAiTopicInput] = useState('');
  const [generating, setGenerating] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const dailyNewCap = getDailyNewCardCap(dailyMinutes);

  const filteredCards = useMemo(
    () =>
      selectedTopic === 'Tất cả'
        ? cards
        : cards.filter((c) => c.topic === selectedTopic),
    [cards, selectedTopic]
  );

  const { queue: todayQueue, dueReviewCount } = useMemo(
    () =>
      getTodaySrsQueue(
        filteredCards,
        srsMap,
        focusTopics,
        ignoreCapToday ? filteredCards.length : dailyNewCap,
        ignoreCapToday ? 0 : newCardsDoneToday
      ),
    [filteredCards, srsMap, focusTopics, ignoreCapToday, dailyNewCap, newCardsDoneToday]
  );

  const stats = useMemo(
    () => getVocabStats(cards, srsMap, dailyNewCap, newCardsDoneToday),
    [cards, srsMap, dailyNewCap, newCardsDoneToday]
  );

  const currentCard = todayQueue[0];

  // Auto-play audio on newly presented SRS / Audio card when user enables it
  useEffect(() => {
    if (!uxPrefs.autoPlayVocabAudio) return;
    if (mode === 'srs' && currentCard && !flipped) {
      speakText(currentCard.term.split('/')[0], { accent });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentCard?.id, mode, uxPrefs.autoPlayVocabAudio]);

  const handleFlip = () => {
    if (flipped) return;
    playSound('flip', uxPrefs.soundEnabled);
    setFlipped(true);
  };

  const handleRate = (q: ReviewQuality) => {
    if (!currentCard) return;
    const prevProgress = srsMap[currentCard.id];
    const isNew = !prevProgress;
    setLastUndo({ cardId: currentCard.id, prevProgress, wasNewCard: isNew });
    playSound(q >= 3 ? 'correct' : 'click', uxPrefs.soundEnabled);
    onReviewCard(currentCard.id, q, isNew);
    setFlipped(false);
  };

  const handleUndo = () => {
    if (!lastUndo) return;
    playSound('flip', uxPrefs.soundEnabled);
    onUndoReviewCard(lastUndo.cardId, lastUndo.prevProgress, lastUndo.wasNewCard);
    setLastUndo(null);
    setFlipped(false);
  };

  useEffect(() => {
    if (mode !== 'srs' || !currentCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        if (!flipped) handleFlip();
      } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        handleRate(Number(e.key) as ReviewQuality);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, flipped, currentCard?.id]);

  const quizCards = useMemo(() => {
    const seen = filteredCards.filter((c) => Boolean(srsMap[c.id]));
    const rest = filteredCards.filter((c) => !srsMap[c.id]);
    return [...seen, ...rest];
  }, [filteredCards, srsMap]);

  const currentQuizCard = quizCards[quizIndex % Math.max(1, quizCards.length)];

  useEffect(() => {
    if (uxPrefs.autoPlayVocabAudio && mode === 'audio' && currentQuizCard && quizPicked === null) {
      speakText(currentQuizCard.term.split('/')[0], { accent });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQuizCard?.id, mode, uxPrefs.autoPlayVocabAudio]);

  const quizOptions = useMemo(() => {
    if (!currentQuizCard) return [];
    const sameTopic = cards.filter(
      (c) => c.id !== currentQuizCard.id && c.topic === currentQuizCard.topic
    );
    const others = cards.filter((c) => c.id !== currentQuizCard.id);
    const pool = sameTopic.length >= 3 ? sameTopic : others;
    const seed = currentQuizCard.id.charCodeAt(2) + quizIndex;
    const d1 = pool[seed % pool.length];
    const d2 = pool[(seed + 3) % pool.length];
    const d3 = pool[(seed + 7) % pool.length];
    const unique = Array.from(new Set([currentQuizCard, d1, d2, d3].filter(Boolean)));
    while (unique.length < 4 && others.length >= 4) {
      const candidate = others[unique.length];
      if (!unique.includes(candidate)) unique.push(candidate);
    }
    return unique.sort(
      (a, b) =>
        ((a.id.charCodeAt(a.id.length - 1) + quizIndex) % 11) -
        ((b.id.charCodeAt(b.id.length - 1) + quizIndex) % 11)
    );
  }, [cards, currentQuizCard, quizIndex]);

  const browseList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return filteredCards;
    return filteredCards.filter(
      (c) =>
        c.term.toLowerCase().includes(q) ||
        c.meaningVi.toLowerCase().includes(q) ||
        c.paraphrases.some((p) => p.toLowerCase().includes(q))
    );
  }, [filteredCards, searchQuery]);

  const handleAiGenerate = async () => {
    if (!aiConfig) return;
    const topic = aiTopicInput.trim() || 'Giao tiếp với sếp & báo cáo tiến độ';
    setGenerating(true);
    setAiError(null);
    try {
      const generated = await aiGenerateVocabCards(aiConfig, topic, 4);
      if (generated.length > 0) {
        onAddCustomCards(generated);
        setAiTopicInput('');
      }
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Không thể tạo thẻ lúc này.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header & Anti-Burnout Progress */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-bold text-slate-900">
              Từ Vựng 80/20 & Nhắc Ôn Thông Minh ({stats.total} cụm từ)
            </h1>
            <p className="text-xs text-slate-500">
              Giới hạn <strong>{dailyNewCap} từ mới/ngày</strong> theo quỹ {dailyMinutes} phút giúp nhớ sâu, không quá tải
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-lg bg-amber-50 px-2.5 py-1 font-bold text-amber-800">
              Ôn lại: {dueReviewCount}
            </span>
            <span className="rounded-lg bg-blue-50 px-2.5 py-1 font-bold text-blue-800">
              Mới hôm nay: {newCardsDoneToday}/{dailyNewCap}
            </span>
            <span className="rounded-lg bg-emerald-50 px-2.5 py-1 font-bold text-emerald-800">
              Thuộc sâu: {stats.mastered}
            </span>
          </div>
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-600 transition-all"
            style={{
              width: `${Math.min(100, Math.round((newCardsDoneToday / Math.max(1, dailyNewCap)) * 100))}%`,
            }}
          />
        </div>
      </div>

      {/* Mode & Audio Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1">
          <button
            onClick={() => {
              setMode('srs');
              setFlipped(false);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
              mode === 'srs' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Layers className="h-3.5 w-3.5" /> Flashcard SRS
          </button>
          <button
            onClick={() => {
              setMode('cloze');
              setQuizPicked(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
              mode === 'cloze' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <PenLine className="h-3.5 w-3.5" /> Điền vào câu
          </button>
          <button
            onClick={() => {
              setMode('audio');
              setQuizPicked(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
              mode === 'audio' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Headphones className="h-3.5 w-3.5" /> Nghe nhận diện
          </button>
          <button
            onClick={() => setMode('browse')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
              mode === 'browse' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Eye className="h-3.5 w-3.5" /> Tra cứu
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() =>
              onUpdateUxPrefs({
                ...uxPrefs,
                autoPlayVocabAudio: !uxPrefs.autoPlayVocabAudio,
              })
            }
            className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${
              uxPrefs.autoPlayVocabAudio
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            {uxPrefs.autoPlayVocabAudio ? '🔊 Tự đọc thẻ: Bật' : 'Tự đọc thẻ: Tắt'}
          </button>

          <div className="flex items-center gap-1">
            {(['US', 'UK', 'AU'] as AccentType[]).map((a) => (
              <button
                key={a}
                onClick={() => setAccent(a)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${
                  accent === a
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-slate-200 bg-white text-slate-600'
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Topic Chips */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {TOPICS.map((t) => (
          <button
            key={t}
            onClick={() => {
              setSelectedTopic(t);
              setFlipped(false);
              setQuizIndex(0);
              setQuizPicked(null);
            }}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
              selectedTopic === t
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* === MODE 1: FLASHCARD SRS === */}
      {mode === 'srs' && (
        <div className="mx-auto max-w-2xl space-y-4">
          {todayQueue.length === 0 ? (
            <div className="animate-fade-up rounded-2xl border border-emerald-200 bg-emerald-50 p-7 text-center space-y-3">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <h3 className="text-base font-bold text-emerald-950">
                Hoàn thành chỉ tiêu từ vựng hôm nay!
              </h3>
              <p className="text-xs text-emerald-800 max-w-md mx-auto">
                Não ghi nhớ tốt nhất khi học vừa đủ mỗi ngày. Bạn có thể chuyển sang{' '}
                <strong>Điền vào câu</strong> để kiểm tra phản xạ dùng thật.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                <button
                  onClick={() => {
                    setMode('cloze');
                    setQuizPicked(null);
                  }}
                  className="rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  Luyện Điền vào câu →
                </button>
                <button
                  onClick={() => setIgnoreCapToday(true)}
                  className="rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                >
                  Học thêm thẻ mới nữa
                </button>
                {lastUndo && (
                  <button
                    onClick={handleUndo}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Hoàn tác thẻ cuối
                  </button>
                )}
              </div>
            </div>
          ) : (
            currentCard && (
              <div
                key={currentCard.id}
                className="animate-fade-up overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50 px-5 py-2.5 text-xs text-slate-500">
                  <span className="font-semibold text-blue-700">
                    {currentCard.topic} {!srsMap[currentCard.id] && '· Từ mới'}
                  </span>
                  <div className="flex items-center gap-3">
                    {lastUndo && (
                      <button
                        onClick={handleUndo}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100"
                      >
                        <RotateCcw className="h-3 w-3" /> Hoàn tác
                      </button>
                    )}
                    <span>Còn {todayQueue.length} thẻ hôm nay</span>
                  </div>
                </div>

                {/* Tappable Front Card */}
                <div
                  onClick={() => {
                    if (!flipped) handleFlip();
                  }}
                  className={`p-6 text-center ${!flipped ? 'cursor-pointer hover:bg-slate-50/40' : ''}`}
                >
                  <span className="inline-block rounded-md bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                    {currentCard.pos}
                  </span>
                  <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                    {currentCard.term}
                  </h2>
                  <p className="mt-1 font-mono text-sm text-slate-500">{currentCard.ipa}</p>

                  <div
                    className="mt-4 flex flex-wrap justify-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => speakText(currentCard.term.split('/')[0], { accent })}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-bold text-blue-700 hover:bg-blue-100"
                    >
                      <Volume2 className="h-4 w-4" /> Nghe phát âm ({accent})
                    </button>
                    {!flipped && (
                      <button
                        onClick={handleFlip}
                        className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
                      >
                        Lật xem nghĩa (Space)
                      </button>
                    )}
                  </div>
                  {!flipped && (
                    <p className="mt-3 text-[11px] text-slate-400">
                      Mẹo: Chạm vào khoảng trống trên thẻ để lật nhanh
                    </p>
                  )}
                </div>

                {flipped && (
                  <div className="animate-fade-up border-t border-slate-100 bg-slate-50/70 p-6 space-y-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Nghĩa công sở chuẩn xác
                      </p>
                      <p className="mt-0.5 text-lg font-bold text-slate-900">
                        {currentCard.meaningVi}
                      </p>
                    </div>

                    {currentCard.paraphrases.length > 0 && (
                      <div>
                        <p className="text-xs font-bold text-indigo-700">
                          🔄 Paraphrase hay đổi trong đề TOEIC Part 3 & 7:
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {currentCard.paraphrases.map((p) => (
                            <span
                              key={p}
                              className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-800"
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-blue-700">
                            📝 Ví dụ đề TOEIC
                          </span>
                          <button
                            onClick={() => speakText(currentCard.toeicExample, { accent })}
                            className="text-slate-400 hover:text-blue-600"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                          {currentCard.toeicExample}
                        </p>
                      </div>

                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-emerald-800">
                            💼 Dùng ngay khi đi làm
                          </span>
                          <button
                            onClick={() => speakText(currentCard.workplaceUsage, { accent })}
                            className="text-emerald-600 hover:text-emerald-800"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-emerald-950">
                          {currentCard.workplaceUsage}
                        </p>
                      </div>
                    </div>

                    {currentCard.memoryTip && (
                      <div className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                        💡 <strong>Mẹo ghi nhớ & né bẫy:</strong> {currentCard.memoryTip}
                      </div>
                    )}

                    <div className="pt-2">
                      <p className="mb-2 text-center text-[11px] font-semibold text-slate-500">
                        Chọn mức độ nhớ (Phím 1–4):
                      </p>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {([
                          { q: 1 as ReviewQuality, label: '1. Quên', cls: 'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100' },
                          { q: 2 as ReviewQuality, label: '2. Khó', cls: 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100' },
                          { q: 3 as ReviewQuality, label: '3. Nhớ tốt', cls: 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100' },
                          { q: 4 as ReviewQuality, label: '4. Quá dễ', cls: 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100' },
                        ]).map((btn) => (
                          <button
                            key={btn.q}
                            onClick={() => handleRate(btn.q)}
                            className={`rounded-xl border py-2.5 text-center transition-all ${btn.cls}`}
                          >
                            <div className="text-xs font-bold">{btn.label}</div>
                            <div className="mt-0.5 text-[10px] opacity-80">
                              {previewNextIntervalLabel(srsMap[currentCard.id], btn.q)}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}

      {/* === MODE 2: CONTEXT CLOZE === */}
      {mode === 'cloze' && currentQuizCard && (
        <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4 animate-fade-up">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-bold text-blue-700">✍️ Điền cụm từ vào đúng ngữ cảnh công sở</span>
            <span>Câu {(quizIndex % quizCards.length) + 1}/{quizCards.length}</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-base font-bold leading-relaxed text-slate-900">
              {buildClozeText(currentQuizCard)}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Gợi ý nghĩa cần điền: <strong>{currentQuizCard.meaningVi}</strong>
            </p>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {quizOptions.map((opt, idx) => {
              const isCorrect = opt.id === currentQuizCard.id;
              const isPicked = quizPicked === idx;
              let style = 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
              if (quizPicked !== null) {
                if (isCorrect) style = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                else if (isPicked) style = 'border-rose-400 bg-rose-50 text-rose-900';
              }
              return (
                <button
                  key={opt.id}
                  disabled={quizPicked !== null}
                  onClick={() => {
                    setQuizPicked(idx);
                    playSound(isCorrect ? 'correct' : 'wrong', uxPrefs.soundEnabled);
                    onReviewCard(currentQuizCard.id, isCorrect ? 3 : 1, !srsMap[currentQuizCard.id]);
                  }}
                  className={`rounded-xl border px-4 py-3 text-left text-xs sm:text-sm transition-all ${style}`}
                >
                  {opt.term}
                </button>
              );
            })}
          </div>

          {quizPicked !== null && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
              <p className="text-xs text-slate-600">
                💼 <em>{currentQuizCard.workplaceUsage}</em>
              </p>
              <button
                onClick={() => {
                  setQuizPicked(null);
                  setQuizIndex((i) => i + 1);
                }}
                className="shrink-0 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white"
              >
                Câu tiếp →
              </button>
            </div>
          )}
        </div>
      )}

      {/* === MODE 3: AUDIO RECOGNITION === */}
      {mode === 'audio' && currentQuizCard && (
        <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4 animate-fade-up">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-bold text-indigo-700">🎧 Nghe tiếng Anh & chọn đúng nghĩa tiếng Việt</span>
            <span>Câu {(quizIndex % quizCards.length) + 1}/{quizCards.length}</span>
          </div>

          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-6 text-center space-y-3">
            <p className="text-xs font-semibold text-indigo-800">
              Bấm nút bên dưới để nghe cụm từ và câu ví dụ:
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <button
                onClick={() => speakText(currentQuizCard.term.split('/')[0], { accent })}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
              >
                <Volume2 className="h-4 w-4" /> Nghe cụm từ ({accent})
              </button>
              <button
                onClick={() => speakText(currentQuizCard.toeicExample, { accent })}
                className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-4 py-2.5 text-xs font-bold text-indigo-700 hover:bg-indigo-50"
              >
                <Volume2 className="h-4 w-4" /> Nghe câu ví dụ
              </button>
            </div>
            {quizPicked !== null && (
              <p className="pt-1 text-sm font-bold text-slate-900">
                {currentQuizCard.term}{' '}
                <span className="font-mono text-xs text-slate-500">{currentQuizCard.ipa}</span>
              </p>
            )}
          </div>

          <div className="grid gap-2.5">
            {quizOptions.map((opt, idx) => {
              const isCorrect = opt.id === currentQuizCard.id;
              const isPicked = quizPicked === idx;
              let style = 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
              if (quizPicked !== null) {
                if (isCorrect) style = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                else if (isPicked) style = 'border-rose-400 bg-rose-50 text-rose-900';
              }
              return (
                <button
                  key={opt.id}
                  disabled={quizPicked !== null}
                  onClick={() => {
                    setQuizPicked(idx);
                    playSound(isCorrect ? 'correct' : 'wrong', uxPrefs.soundEnabled);
                    onReviewCard(currentQuizCard.id, isCorrect ? 3 : 1, !srsMap[currentQuizCard.id]);
                  }}
                  className={`rounded-xl border px-4 py-3 text-left text-sm transition-all ${style}`}
                >
                  {opt.meaningVi}
                </button>
              );
            })}
          </div>

          {quizPicked !== null && (
            <div className="flex justify-end border-t border-slate-100 pt-3">
              <button
                onClick={() => {
                  setQuizPicked(null);
                  setQuizIndex((i) => i + 1);
                }}
                className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white"
              >
                Nghe từ tiếp theo →
              </button>
            </div>
          )}
        </div>
      )}

      {/* === MODE 4: BROWSE === */}
      {mode === 'browse' && (
        <div className="space-y-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm nhanh theo tiếng Anh, tiếng Việt hoặc paraphrase..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-xs text-slate-900 outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {browseList.map((c) => (
              <div key={c.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{c.term}</h3>
                    <p className="font-mono text-[11px] text-slate-500">{c.ipa}</p>
                  </div>
                  <button
                    onClick={() => speakText(c.term.split('/')[0], { accent })}
                    className="rounded-lg bg-slate-100 p-2 text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-blue-800">{c.meaningVi}</p>
                <p className="mt-1 text-xs text-slate-600">
                  <strong>Dùng thực tế:</strong> {c.workplaceUsage}
                </p>
                {c.paraphrases.length > 0 && (
                  <p className="mt-1 text-[11px] text-indigo-600">
                    Paraphrase: {c.paraphrases.join(' · ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {aiConfig && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <Sparkles className="h-4 w-4 text-blue-600" />
              Mở rộng thêm thẻ theo ngành riêng ({aiConfig.providerLabel}):
            </div>
            <div className="flex flex-1 min-w-[240px] max-w-md gap-2">
              <input
                type="text"
                value={aiTopicInput}
                onChange={(e) => setAiTopicInput(e.target.value)}
                placeholder="VD: Kế toán, Xuất nhập khẩu, IT..."
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-blue-500"
              />
              <button
                onClick={handleAiGenerate}
                disabled={generating}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white disabled:opacity-60"
              >
                {generating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : 'Tạo 4 thẻ'}
              </button>
            </div>
          </div>
          {aiError && <p className="mt-2 text-xs text-rose-600">{aiError}</p>}
        </div>
      )}
    </div>
  );
};
