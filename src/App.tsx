import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  BookOpen,
  Flame,
  GraduationCap,
  LayoutDashboard,
  Mic,
  Moon,
  Settings,
  Sun,
  Target,
  Timer,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AiConnectModal } from './components/AiConnectModal';
import { DashboardView } from './components/DashboardView';
import { DiagnosticModal } from './components/DiagnosticModal';
import { MistakesModal } from './components/MistakesModal';
import { OnboardingModal } from './components/OnboardingModal';
import { ProfileSettingsModal } from './components/ProfileSettingsModal';
import { ToastContainer, ToastItem } from './components/ToastContainer';
import { TOEIC_QUESTIONS } from './data/toeicQuestions';
import { VOCAB_8020_CARDS } from './data/vocab8020';
import { playSound } from './lib/soundFx';
import { stopSpeech } from './lib/speech';
import { reviewCard, ReviewQuality } from './lib/srs';
import {
  addStudyMinutes,
  estimateScoresFromStats,
  importStateJson,
  loadState,
  recordQuestionOutcome,
  resetAppState,
  saveState,
} from './lib/storage';
import {
  applyUxPrefsToDom,
  cycleTheme,
  loadUxPrefs,
  saveUxPrefs,
  UxPrefs,
} from './lib/uxPrefs';
import {
  ActiveTab,
  AiConfig,
  AppState,
  ExamResult,
  SrsProgress,
  ToeicPart,
  ToeicQuestion,
  UserProfile,
  VocabCard,
} from './types';

// Lazy-load secondary views for instant first paint & smaller chunks
const CoreLessonsView = lazy(() =>
  import('./components/CoreLessonsView').then((m) => ({ default: m.CoreLessonsView }))
);
const VocabSrsView = lazy(() =>
  import('./components/VocabSrsView').then((m) => ({ default: m.VocabSrsView }))
);
const TacticalDrillView = lazy(() =>
  import('./components/TacticalDrillView').then((m) => ({ default: m.TacticalDrillView }))
);
const MiniTestView = lazy(() =>
  import('./components/MiniTestView').then((m) => ({ default: m.MiniTestView }))
);
const RealWorldView = lazy(() =>
  import('./components/RealWorldView').then((m) => ({ default: m.RealWorldView }))
);

const NAV_ITEMS: Array<{ id: ActiveTab; label: string; short: string; icon: React.ElementType }> = [
  { id: 'dashboard', label: 'Hôm nay', short: 'Hôm nay', icon: LayoutDashboard },
  { id: 'lessons', label: 'Học nhanh 80/20', short: 'Bài học', icon: BookMarked },
  { id: 'vocab', label: 'Từ vựng SRS', short: 'Từ vựng', icon: BookOpen },
  { id: 'drill', label: 'Luyện Part 1–7', short: 'Part 1–7', icon: Target },
  { id: 'minitest', label: 'Thi Mini-Test', short: 'Mini-Test', icon: Timer },
  { id: 'realworld', label: 'Dùng thực tế', short: 'Thực tế', icon: Mic },
];

function ViewSkeleton() {
  return (
    <div className="space-y-4 animate-pulse-soft">
      <div className="h-24 rounded-2xl border border-slate-200 bg-white" />
      <div className="h-64 rounded-2xl border border-slate-200 bg-white" />
    </div>
  );
}

export function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [uxPrefs, setUxPrefs] = useState<UxPrefs>(() => {
    const loaded = loadUxPrefs();
    applyUxPrefsToDom(loaded);
    return loaded;
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [drillFocusPart, setDrillFocusPart] = useState<ToeicPart>(5);
  const [lessonFocusId, setLessonFocusId] = useState<string | null>(null);

  const [onboardingOpen, setOnboardingOpen] = useState(() => !loadState().profile.onboardingDone);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mistakesOpen, setMistakesOpen] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [diagnosticOpen, setDiagnosticOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    saveUxPrefs(uxPrefs);
    applyUxPrefsToDom(uxPrefs);
  }, [uxPrefs]);

  // Body scroll lock when any modal is open
  const anyModalOpen =
    onboardingOpen || settingsOpen || mistakesOpen || aiModalOpen || diagnosticOpen;
  useEffect(() => {
    if (anyModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [anyModalOpen]);

  // Stop speech cleanly on unmount
  useEffect(() => () => stopSpeech(), []);

  const pushToast = useCallback(
    (message: string, type: ToastItem['type'] = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3400);
    },
    []
  );

  const allCards = useMemo(
    () => [...state.customCards, ...VOCAB_8020_CARDS],
    [state.customCards]
  );

  const allQuestions = useMemo(
    () => [...TOEIC_QUESTIONS, ...state.customQuestions],
    [state.customQuestions]
  );

  const activeMistakeCount = useMemo(
    () => Object.values(state.mistakes).filter((m) => !m.mastered).length,
    [state.mistakes]
  );

  const currentTotalScore =
    state.estimatedListening !== null && state.estimatedReading !== null
      ? state.estimatedListening + state.estimatedReading
      : null;

  const handleNavigate = (tab: ActiveTab, focusPart?: ToeicPart) => {
    stopSpeech();
    if (focusPart) setDrillFocusPart(focusPart);
    if (tab !== 'lessons') setLessonFocusId(null);
    setActiveTab(tab);
  };

  const handleOpenLesson = (lessonId?: string) => {
    stopSpeech();
    setLessonFocusId(lessonId || null);
    setActiveTab('lessons');
  };

  const handleSaveProfile = (profile: UserProfile) => {
    setState((prev) => ({
      ...prev,
      profile,
      targetScore: profile.targetScore,
    }));
    setOnboardingOpen(false);
    pushToast('Đã cập nhật lộ trình cá nhân hóa của bạn!', 'success');
  };

  const handleSaveAiConfig = (cfg: AiConfig | null) => {
    setState((prev) => ({ ...prev, aiConfig: cfg }));
    if (cfg) {
      pushToast(`Đã kết nối ${cfg.providerLabel} (${cfg.model})`, 'success');
    }
  };

  const handleDiagnosticComplete = (result: ExamResult) => {
    playSound('complete', uxPrefs.soundEnabled);
    setState((prev) => {
      let next = { ...prev };
      const allQs = [...TOEIC_QUESTIONS, ...prev.customQuestions];
      for (const qId of result.missedIds) {
        const q = allQs.find((item) => item.id === qId);
        if (q) {
          next = recordQuestionOutcome(next, q, false, 15);
        }
      }

      const mergedParts = { ...prev.partStats };
      ([1, 2, 3, 4, 5, 6, 7] as ToeicPart[]).forEach((p) => {
        mergedParts[p] = {
          correct: (mergedParts[p]?.correct || 0) + result.accuracyByPart[p].correct,
          total: (mergedParts[p]?.total || 0) + result.accuracyByPart[p].total,
        };
      });

      const scores = estimateScoresFromStats(mergedParts);
      const withMinutes = addStudyMinutes(next, Math.max(1, Math.round(result.durationSec / 60)));

      return {
        ...withMinutes,
        diagnosticDone: true,
        partStats: mergedParts,
        estimatedListening: scores.listening,
        estimatedReading: scores.reading,
        examHistory: [...prev.examHistory, result],
      };
    });
    pushToast(`Đã hoàn thành Test chẩn đoán: ${result.totalEstimated}/990 điểm!`, 'success');
  };

  const handleCompleteLesson = (lessonId: string, minutes: number) => {
    playSound('complete', uxPrefs.soundEnabled);
    setState((prev) => {
      const already = prev.completedLessonIds.includes(lessonId);
      const withMin = addStudyMinutes(prev, minutes);
      return {
        ...withMin,
        completedLessonIds: already
          ? prev.completedLessonIds
          : [...prev.completedLessonIds, lessonId],
        dailyLog: {
          ...withMin.dailyLog,
          lessonsDone: withMin.dailyLog.lessonsDone + 1,
        },
      };
    });
    pushToast('Tuyệt vời! Đã lưu tiến độ bài học cốt lõi.', 'success');
  };

  const handleReviewCard = (cardId: string, quality: ReviewQuality, isNewCard: boolean) => {
    setState((prev) => {
      const withMin = addStudyMinutes(prev, 0.5);
      return {
        ...withMin,
        srsMap: {
          ...prev.srsMap,
          [cardId]: reviewCard(prev.srsMap[cardId], quality),
        },
        dailyLog: {
          ...withMin.dailyLog,
          srsDone: withMin.dailyLog.srsDone + 1,
          newCardsDone: withMin.dailyLog.newCardsDone + (isNewCard ? 1 : 0),
        },
      };
    });
  };

  const handleUndoReviewCard = (
    cardId: string,
    prevProgress: SrsProgress | undefined,
    wasNewCard: boolean
  ) => {
    setState((prev) => {
      const nextMap = { ...prev.srsMap };
      if (prevProgress === undefined) {
        delete nextMap[cardId];
      } else {
        nextMap[cardId] = prevProgress;
      }
      return {
        ...prev,
        srsMap: nextMap,
        dailyLog: {
          ...prev.dailyLog,
          srsDone: Math.max(0, prev.dailyLog.srsDone - 1),
          newCardsDone: Math.max(0, prev.dailyLog.newCardsDone - (wasNewCard ? 1 : 0)),
        },
      };
    });
    pushToast('Đã hoàn tác thẻ vừa chấm.', 'info');
  };

  const handleAnswerOutcome = (question: ToeicQuestion, isCorrect: boolean, secondsSpent = 20) => {
    setState((prev) => recordQuestionOutcome(prev, question, isCorrect, secondsSpent));
  };

  const handleCompleteExam = (
    result: ExamResult,
    outcomes: Array<{ question: ToeicQuestion; ok: boolean; sec: number }>
  ) => {
    playSound('complete', uxPrefs.soundEnabled);
    setState((prev) => {
      let next = prev;
      for (const item of outcomes) {
        next = recordQuestionOutcome(next, item.question, item.ok, item.sec);
      }
      return {
        ...next,
        examHistory: [...next.examHistory, result],
      };
    });
    pushToast(`Hoàn thành bài thi: ${result.totalEstimated}/990 điểm!`, 'success');
  };

  const handleRealWorldPractice = (minutes = 1.5) => {
    setState((prev) => {
      const withMin = addStudyMinutes(prev, minutes);
      return {
        ...withMin,
        dailyLog: {
          ...withMin.dailyLog,
          realWorldDone: withMin.dailyLog.realWorldDone + 1,
        },
      };
    });
  };

  const handleMarkShadowMastered = (id: string) => {
    playSound('complete', uxPrefs.soundEnabled);
    setState((prev) =>
      prev.masteredShadowIds.includes(id)
        ? prev
        : { ...prev, masteredShadowIds: [...prev.masteredShadowIds, id] }
    );
    pushToast('Đã đánh dấu thuần thục mẫu câu giao tiếp!', 'success');
  };

  const handleMarkScenarioDone = (id: string) => {
    playSound('complete', uxPrefs.soundEnabled);
    setState((prev) =>
      prev.completedScenarioIds.includes(id)
        ? prev
        : { ...prev, completedScenarioIds: [...prev.completedScenarioIds, id] }
    );
    pushToast('Hoàn thành tình huống công sở!', 'success');
  };

  const handleAddCustomCards = (newCards: VocabCard[]) => {
    setState((prev) => ({
      ...prev,
      customCards: [...newCards, ...prev.customCards],
    }));
    pushToast(`Đã thêm ${newCards.length} thẻ từ vựng mới!`, 'success');
  };

  const handleAddCustomQuestions = (newQs: ToeicQuestion[]) => {
    setState((prev) => ({
      ...prev,
      customQuestions: [...prev.customQuestions, ...newQs],
    }));
  };

  const ThemeIcon =
    uxPrefs.theme === 'dark' ? Moon : uxPrefs.theme === 'sepia' ? BookOpen : Sun;
  const themeLabel =
    uxPrefs.theme === 'dark' ? 'Tối' : uxPrefs.theme === 'sepia' ? 'Giấy ấm' : 'Sáng';

  return (
    <div className="min-h-screen bg-slate-50 pb-24 lg:pb-0">
      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />

      {/* Calm, Ergonomic Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6 sm:py-3">
          <button
            onClick={() => handleNavigate('dashboard')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-base">
                  TOEIC Sprint 850+
                </span>
                <span className="hidden rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 md:inline-block">
                  Học ít · Nhớ lâu · Dùng thật
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                {currentTotalScore !== null ? (
                  <>
                    Điểm hiện tại:{' '}
                    <strong className="text-slate-800">{currentTotalScore}/990</strong>
                  </>
                ) : (
                  <span>Mục tiêu: {state.profile.targetScore}+ · Chưa đo điểm</span>
                )}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="hidden items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-bold text-orange-700 md:inline-flex">
              <Flame className="h-3.5 w-3.5" /> {state.dailyLog.streakDays} ngày
            </div>

            {/* Quick Theme Switcher */}
            <button
              onClick={() => {
                const nextTheme = cycleTheme(uxPrefs.theme);
                setUxPrefs((p) => ({ ...p, theme: nextTheme }));
                pushToast(
                  `Chế độ đọc: ${nextTheme === 'dark' ? 'Ban đêm' : nextTheme === 'sepia' ? 'Giấy ấm bảo vệ mắt' : 'Sáng'}`,
                  'info'
                );
              }}
              className="inline-flex h-9 items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
              title={`Đổi giao diện (Hiện tại: ${themeLabel})`}
            >
              <ThemeIcon className="h-3.5 w-3.5 text-blue-600" />
              <span className="hidden sm:inline">{themeLabel}</span>
            </button>

            {/* Quick Sound Mute/Unmute */}
            <button
              onClick={() =>
                setUxPrefs((p) => ({ ...p, soundEnabled: !p.soundEnabled }))
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              title={uxPrefs.soundEnabled ? 'Tắt âm thanh hiệu ứng' : 'Bật âm thanh hiệu ứng'}
              aria-label="Bật tắt âm thanh"
            >
              {uxPrefs.soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-slate-400" />
              )}
            </button>

            {/* Mistake Bank */}
            <button
              onClick={() => {
                stopSpeech();
                setMistakesOpen(true);
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 sm:px-3 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <AlertTriangle
                className={`h-3.5 w-3.5 ${
                  activeMistakeCount > 0 ? 'text-amber-500' : 'text-slate-400'
                }`}
              />
              <span className="hidden sm:inline">Lỗi sai</span>
              {activeMistakeCount > 0 && (
                <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-800">
                  {activeMistakeCount}
                </span>
              )}
            </button>

            {/* Settings */}
            <button
              onClick={() => {
                stopSpeech();
                setSettingsOpen(true);
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 sm:px-3 text-xs font-bold text-slate-700 hover:bg-slate-100"
              title="Hồ sơ cá nhân hóa & Cài đặt"
            >
              <Settings className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Cài đặt</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-5 sm:px-6 sm:py-6">
        {/* Desktop Sidebar */}
        <aside className="hidden w-60 shrink-0 lg:block">
          <nav className="sticky top-24 space-y-1.5 rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition-all ${
                    active
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main View */}
        <main className="min-w-0 flex-1 animate-fade-up" key={activeTab}>
          {activeTab === 'dashboard' && (
            <DashboardView
              state={state}
              allCards={allCards}
              onNavigate={handleNavigate}
              onOpenLesson={handleOpenLesson}
              onOpenDiagnostic={() => {
                stopSpeech();
                setDiagnosticOpen(true);
              }}
              onOpenSettings={() => {
                stopSpeech();
                setSettingsOpen(true);
              }}
              onOpenMistakes={() => {
                stopSpeech();
                setMistakesOpen(true);
              }}
            />
          )}

          <Suspense fallback={<ViewSkeleton />}>
            {activeTab === 'lessons' && (
              <CoreLessonsView
                completedLessonIds={state.completedLessonIds}
                initialLessonId={lessonFocusId}
                soundEnabled={uxPrefs.soundEnabled}
                onCompleteLesson={handleCompleteLesson}
                onGoToDrillPart={(part) => handleNavigate('drill', part)}
              />
            )}

            {activeTab === 'vocab' && (
              <VocabSrsView
                cards={allCards}
                srsMap={state.srsMap}
                focusTopics={state.profile.focusTopics}
                dailyMinutes={state.profile.dailyMinutes}
                newCardsDoneToday={state.dailyLog.newCardsDone}
                aiConfig={state.aiConfig}
                uxPrefs={uxPrefs}
                onUpdateUxPrefs={setUxPrefs}
                onReviewCard={handleReviewCard}
                onUndoReviewCard={handleUndoReviewCard}
                onAddCustomCards={handleAddCustomCards}
              />
            )}

            {activeTab === 'drill' && (
              <TacticalDrillView
                questions={allQuestions}
                appState={state}
                initialPart={drillFocusPart}
                aiConfig={state.aiConfig}
                uxPrefs={uxPrefs}
                onUpdateUxPrefs={setUxPrefs}
                onAnswerOutcome={handleAnswerOutcome}
                onAddCustomQuestions={handleAddCustomQuestions}
              />
            )}

            {activeTab === 'minitest' && (
              <MiniTestView
                questions={allQuestions}
                appState={state}
                examHistory={state.examHistory}
                soundEnabled={uxPrefs.soundEnabled}
                onCompleteExam={handleCompleteExam}
                onOpenDiagnostic={() => {
                  stopSpeech();
                  setDiagnosticOpen(true);
                }}
              />
            )}

            {activeTab === 'realworld' && (
              <RealWorldView
                aiConfig={state.aiConfig}
                masteredShadowIds={state.masteredShadowIds}
                completedScenarioIds={state.completedScenarioIds}
                soundEnabled={uxPrefs.soundEnabled}
                onPracticeDone={handleRealWorldPractice}
                onMarkShadowMastered={handleMarkShadowMastered}
                onMarkScenarioDone={handleMarkScenarioDone}
              />
            )}
          </Suspense>
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="pb-safe fixed inset-x-0 bottom-0 z-30 grid grid-cols-6 border-t border-slate-200 bg-white/95 px-1 pt-1.5 backdrop-blur-xs lg:hidden">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.id)}
              className={`flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-lg py-1 text-[10px] font-bold ${
                active ? 'text-blue-600' : 'text-slate-500'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="truncate max-w-full px-0.5">{item.short}</span>
            </button>
          );
        })}
      </nav>

      {/* Modals */}
      <OnboardingModal
        isOpen={onboardingOpen}
        initialProfile={state.profile}
        onSaveProfile={handleSaveProfile}
        onSkip={() =>
          handleSaveProfile({ ...state.profile, onboardingDone: true })
        }
      />

      <ProfileSettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        state={state}
        uxPrefs={uxPrefs}
        onUpdateUxPrefs={setUxPrefs}
        onSaveProfile={handleSaveProfile}
        onOpenAiModal={() => setAiModalOpen(true)}
        onImportJson={(raw) => {
          setState(importStateJson(raw));
          pushToast('Đã khôi phục tiến độ học từ file!', 'success');
        }}
        onResetAll={() => {
          setState(resetAppState());
          setOnboardingOpen(true);
          pushToast('Đã đặt lại dữ liệu học.', 'info');
        }}
      />

      <MistakesModal
        isOpen={mistakesOpen}
        onClose={() => setMistakesOpen(false)}
        mistakes={state.mistakes}
        aiConfig={state.aiConfig}
        onResolveMistakeAttempt={handleAnswerOutcome}
        onAddCustomQuestions={handleAddCustomQuestions}
        onNavigateToDrill={(part) => handleNavigate('drill', part)}
      />

      <AiConnectModal
        isOpen={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
        aiConfig={state.aiConfig}
        onSaveConfig={handleSaveAiConfig}
      />

      <DiagnosticModal
        isOpen={diagnosticOpen}
        onClose={() => setDiagnosticOpen(false)}
        onComplete={handleDiagnosticComplete}
      />
    </div>
  );
}

export default App;
