export type ToeicPart = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type AccentType = 'US' | 'UK' | 'AU' | 'CA';

export type VocabTopic =
  | 'Họp & Lịch trình'
  | 'Email & Hợp đồng'
  | 'Tài chính & Báo cáo'
  | 'Nhân sự & Tuyển dụng'
  | 'Logistics & Khách hàng'
  | 'Bẫy Paraphrase Part 7'
  | 'Công nghệ & Dự án';

export type LearningLevel = 'beginner' | 'intermediate' | 'upper';

export interface UserProfile {
  displayName: string;
  currentLevel: LearningLevel;
  targetScore: number;
  dailyMinutes: 10 | 15 | 25;
  examWeeks: number;
  focusTopics: VocabTopic[];
  onboardingDone: boolean;
}

export interface VocabCard {
  id: string;
  term: string;
  ipa: string;
  pos: string;
  meaningVi: string;
  topic: VocabTopic;
  paraphrases: string[];
  toeicExample: string;
  workplaceUsage: string;
  memoryTip: string;
  clozeSentence?: string;
}

export interface SrsProgress {
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  nextReviewAt: number; // timestamp ms
  lastResult: 1 | 2 | 3 | 4;
}

export type Part1SceneType =
  | 'warehouse_forklift'
  | 'office_meeting'
  | 'cafe_laptop'
  | 'street_crosswalk'
  | 'printer_desk'
  | 'construction_ladder'
  | 'restaurant_dining'
  | 'airport_lounge';

export interface DialogueLine {
  speaker: string;
  text: string;
  accent?: AccentType;
}

export interface ParaphrasePair {
  source: string;
  answer: string;
}

export interface ToeicQuestion {
  id: string;
  part: ToeicPart;
  skillTag: string;
  difficulty: '500+' | '650+' | '750+' | '850+';
  prompt: string;
  audioScript?: string;
  audioQuestion?: string;
  audioOptions?: string[];
  audioOptionsVi?: string[];
  dialogueLines?: DialogueLine[];
  speakerAccent?: AccentType;
  passageTitle?: string;
  passage?: string;
  secondPassageTitle?: string;
  secondPassage?: string;
  blankNumber?: number;
  sceneType?: Part1SceneType;
  sceneDescription?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationWhy: string;
  trapAlert: string;
  realLifeTip: string;
  evidenceQuote?: string;
  paraphrasePairs?: ParaphrasePair[];
  targetSeconds: number;
}

export interface CoreLessonCheck {
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explainVi: string;
}

export interface CoreLesson {
  id: string;
  category: 'Ngữ pháp 5 giây' | 'Kỹ thuật Nghe' | 'Đọc & Công sở';
  title: string;
  durationMin: number;
  relatedPart: ToeicPart;
  summary: string;
  formula: string;
  commonMistake: string;
  correctWay: string;
  workplaceExample: string;
  workplaceExampleVi: string;
  checks: CoreLessonCheck[];
}

export interface PartAccuracy {
  correct: number;
  total: number;
}

export interface ExamResult {
  id: string;
  date: string;
  mode: 'diagnostic' | 'mini-full' | 'sprint-p56';
  scoreListening: number;
  scoreReading: number;
  totalEstimated: number;
  accuracyByPart: Record<ToeicPart, PartAccuracy>;
  missedIds: string[];
  durationSec: number;
}

export interface MistakeRecord {
  questionId: string;
  questionSnapshot: ToeicQuestion;
  wrongCount: number;
  consecutiveCorrect: number;
  mastered: boolean;
  lastMissedAt: string;
}

export interface QuestionProgress {
  seenCount: number;
  correctCount: number;
  lastSeenAt: number;
  avgSeconds: number;
}

export interface ShadowingDrill {
  id: string;
  category: 'Họp hành' | 'Báo cáo & Deadline' | 'Khách hàng' | 'Đàm phán';
  sentence: string;
  ipaTips: string;
  stressWords: string[];
  meaningVi: string;
  toeicLink: string;
  speedDefault: number;
}

export interface InteractiveDialogueChoice {
  textEn: string;
  toneLabel: 'Chưa tự nhiên' | 'Đạt (600+)' | 'Chuẩn công sở (850+)';
  isBest: boolean;
  feedbackVi: string;
}

export interface InteractiveDialogueTurn {
  speakerLineEn: string;
  speakerLineVi: string;
  choices: [InteractiveDialogueChoice, InteractiveDialogueChoice, InteractiveDialogueChoice];
}

export interface WorkplaceScenario {
  id: string;
  title: string;
  role: string;
  category: 'Email công sở' | 'Xử lý sự cố' | 'Họp & Đàm phán' | 'Báo cáo tiến độ';
  toeicTopic: string;
  promptVi: string;
  targetPhrases: string[];
  phraseBank: string[];
  sampleResponse: string;
  starterMessage: string;
  interactiveTurns: InteractiveDialogueTurn[];
}

export interface AiConfig {
  apiKey: string;
  provider: string;
  providerLabel: string;
  model: string;
  smartModel: string;
  fallbackModels: string[];
  availableModels: string[];
  baseUrl?: string;
  verifiedAt?: string;
  latencyMs?: number;
  autoMode: boolean;
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  srsDone: number;
  newCardsDone: number;
  drillDone: number;
  lessonsDone: number;
  realWorldDone: number;
  minutesStudied: number;
  streakDays: number;
}

export interface AppState {
  profile: UserProfile;
  diagnosticDone: boolean;
  estimatedListening: number | null;
  estimatedReading: number | null;
  targetScore: number;
  partStats: Record<ToeicPart, PartAccuracy>;
  questionHistory: Record<string, QuestionProgress>;
  completedLessonIds: string[];
  masteredShadowIds: string[];
  completedScenarioIds: string[];
  srsMap: Record<string, SrsProgress>;
  mistakes: Record<string, MistakeRecord>;
  examHistory: ExamResult[];
  studyDaysHistory: Record<string, number>;
  dailyLog: DailyLog;
  aiConfig: AiConfig | null;
  customCards: VocabCard[];
  customQuestions: ToeicQuestion[];
}

export type ActiveTab =
  | 'dashboard'
  | 'lessons'
  | 'vocab'
  | 'drill'
  | 'minitest'
  | 'realworld';
