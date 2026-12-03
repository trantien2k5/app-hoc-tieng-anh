import { WorkplaceScenario } from '../types';

export interface EmailCheckItem {
  label: string;
  passed: boolean;
  detail: string;
}

export interface ToneSuggestion {
  found: string;
  better: string;
  reasonVi: string;
}

export interface OfflineEmailAnalysis {
  score: number;
  wordCount: number;
  checks: EmailCheckItem[];
  matchedPhrases: string[];
  missingPhrases: string[];
  toneSuggestions: ToneSuggestion[];
}

const TONE_PATTERNS: Array<{ pattern: RegExp; found: string; better: string; reasonVi: string }> = [
  {
    pattern: /\bi want\b/i,
    found: 'I want...',
    better: 'I would like to... / Could you please...',
    reasonVi: '"I want" nghe khá thô trong email công sở; dùng "I would like to" sẽ lịch sự hơn nhiều.',
  },
  {
    pattern: /\b(give me|send me)\b/i,
    found: 'give me / send me',
    better: 'Could you please share / forward...',
    reasonVi: 'Dùng câu hỏi nhờ lịch sự thay cho mệnh lệnh trực tiếp.',
  },
  {
    pattern: /\breply fast\b|\basap\b/i,
    found: 'reply fast / asap',
    better: 'at your earliest convenience / by [specific time]',
    reasonVi: 'Nói "at your earliest convenience" hoặc nêu rõ hạn chót chuyên nghiệp hơn "ASAP".',
  },
  {
    pattern: /\b(pls|thx|u)\b/i,
    found: 'pls / thx / u',
    better: 'please / thank you / you',
    reasonVi: 'Tránh viết tắt kiểu chat trong email gửi khách hàng hoặc cấp trên.',
  },
  {
    pattern: /\bwhy did you\b/i,
    found: 'Why did you...',
    better: 'Could you clarify why... / I noticed that...',
    reasonVi: 'Hỏi "Why did you" nghe dễ gây phòng thủ; mở bằng "I noticed..." hoặc "Could you clarify..." khéo hơn.',
  },
];

export function analyzeBusinessEmail(
  scenario: WorkplaceScenario,
  draft: string
): OfflineEmailAnalysis {
  const clean = draft.trim();
  const lower = clean.toLowerCase();
  const words = clean.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  const hasGreeting = /^(hi|hello|dear|good morning|good afternoon)\b/im.test(clean);
  const hasPurposeAndLength = wordCount >= 24 && /[.!?]/.test(clean);
  const hasPoliteSoftener =
    /\b(please|could you|would you|appreciate|kindly|thank you|thanks|let me know|would it be possible)\b/i.test(
      clean
    );
  const hasSignOff =
    /\b(best regards|kind regards|regards|sincerely|best|thank you|thanks again|warm regards)\b/i.test(
      clean
    );

  // Match target phrases by stem (first 2 words or full phrase)
  const matchedPhrases: string[] = [];
  const missingPhrases: string[] = [];
  for (const phrase of scenario.targetPhrases) {
    const tokens = phrase.toLowerCase().split(/\s+/);
    const stem = tokens.slice(0, Math.min(2, tokens.length)).join(' ');
    if (lower.includes(phrase.toLowerCase()) || (stem.length >= 5 && lower.includes(stem))) {
      matchedPhrases.push(phrase);
    } else {
      missingPhrases.push(phrase);
    }
  }

  const toneSuggestions: ToneSuggestion[] = [];
  for (const rule of TONE_PATTERNS) {
    if (rule.pattern.test(clean)) {
      toneSuggestions.push({
        found: rule.found,
        better: rule.better,
        reasonVi: rule.reasonVi,
      });
    }
  }

  const checks: EmailCheckItem[] = [
    {
      label: 'Chào hỏi mở đầu chuẩn (Hi / Dear...)',
      passed: hasGreeting,
      detail: hasGreeting
        ? 'Có lời chào đúng ngữ cảnh.'
        : 'Nên mở đầu bằng "Hi [Tên]," hoặc "Dear [Tên],".',
    },
    {
      label: 'Đủ ý & độ dài rõ ràng (≥ 25 từ)',
      passed: hasPurposeAndLength,
      detail: hasPurposeAndLength
        ? `Độ dài tốt (${wordCount} từ), diễn đạt trọn ý.`
        : `Hiện mới ${wordCount} từ — hãy thêm lý do ngắn gọn và đề xuất bước tiếp theo.`,
    },
    {
      label: 'Văn phong lịch sự (Could you / Appreciate / Please)',
      passed: hasPoliteSoftener,
      detail: hasPoliteSoftener
        ? 'Có cụm làm mềm câu giúp người đọc dễ hợp tác.'
        : 'Thêm "Could you please..." hoặc "I would appreciate..." để tránh nghe quá cứng.',
    },
    {
      label: 'Kết thư chuyên nghiệp (Best regards / Thanks)',
      passed: hasSignOff,
      detail: hasSignOff
        ? 'Có lời kết thư chuẩn.'
        : 'Nên kết thúc bằng "Best regards," hoặc "Thank you,". ',
    },
  ];

  // Calculate honest rubric score out of 100
  let score = 0;
  if (hasGreeting) score += 15;
  if (hasPurposeAndLength) score += 25;
  if (hasPoliteSoftener) score += 20;
  if (hasSignOff) score += 15;
  const phraseRatio =
    scenario.targetPhrases.length > 0
      ? matchedPhrases.length / scenario.targetPhrases.length
      : 1;
  score += Math.round(phraseRatio * 25);
  score -= Math.min(15, toneSuggestions.length * 5);
  score = Math.max(0, Math.min(100, score));

  return {
    score,
    wordCount,
    checks,
    matchedPhrases,
    missingPhrases,
    toneSuggestions,
  };
}
