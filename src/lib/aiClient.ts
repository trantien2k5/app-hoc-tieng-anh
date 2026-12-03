import {
  AiConfig,
  ToeicPart,
  ToeicQuestion,
  VocabCard,
  WorkplaceScenario,
} from '../types';
import { directCallAi, directDetectAiKey } from './directBrowserAi';

export interface DetectResult {
  ok: boolean;
  provider?: string;
  providerLabel?: string;
  fastModel?: string;
  smartModel?: string;
  fallbackModels?: string[];
  availableModels?: string[];
  availableCount?: number;
  verifiedModel?: string;
  baseUrl?: string;
  latencyMs?: number;
  error?: string;
}

export async function detectAiKey(
  apiKey: string,
  customBaseUrl?: string
): Promise<DetectResult> {
  try {
    const res = await fetch('/api/ai/detect', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ apiKey: apiKey.trim(), customBaseUrl: customBaseUrl?.trim() }),
    });
    const ct = res.headers.get('content-type') || '';
    if (res.status === 404 || res.status === 405 || !ct.includes('application/json')) {
      return await directDetectAiKey(apiKey, customBaseUrl);
    }
    return (await res.json()) as DetectResult;
  } catch {
    // Fallback to direct browser calls on static hosting (e.g. GitHub Pages)
    return await directDetectAiKey(apiKey, customBaseUrl);
  }
}

export async function callAi(params: {
  aiConfig: AiConfig;
  systemPrompt: string;
  messages: { role: 'user' | 'assistant'; content: string }[];
  useSmartModel?: boolean;
  jsonMode?: boolean;
  temperature?: number;
  maxTokens?: number;
  onModelFallback?: (usedModel: string) => void;
}): Promise<{ text: string; usedModel: string }> {
  const {
    aiConfig,
    systemPrompt,
    messages,
    useSmartModel = false,
    jsonMode = false,
    temperature = 0.35,
    maxTokens = 1400,
    onModelFallback,
  } = params;

  const chosenModel = aiConfig.autoMode
    ? useSmartModel
      ? aiConfig.smartModel || aiConfig.model
      : aiConfig.model
    : aiConfig.model;

  try {
    const res = await fetch('/api/ai/complete', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-User-API-Key': aiConfig.apiKey,
      },
      body: JSON.stringify({
        provider: aiConfig.provider,
        model: chosenModel,
        fallbackModels: aiConfig.fallbackModels,
        baseUrl: aiConfig.baseUrl,
        systemPrompt,
        messages,
        jsonMode,
        temperature,
        maxTokens,
      }),
    });

    const ct = res.headers.get('content-type') || '';
    if (res.status === 404 || res.status === 405 || !ct.includes('application/json')) {
      const direct = await directCallAi({
        aiConfig,
        systemPrompt,
        messages,
        chosenModel,
        jsonMode,
        temperature,
        maxTokens,
      });
      if (direct.usedModel !== chosenModel) onModelFallback?.(direct.usedModel);
      return direct;
    }

    const data = (await res.json()) as {
      ok: boolean;
      text?: string;
      usedModel?: string;
      error?: string;
    };

    if (!res.ok || !data.ok || !data.text) {
      throw new Error(data.error || 'Không thể kết nối AI.');
    }

    if (data.usedModel && data.usedModel !== chosenModel) {
      onModelFallback?.(data.usedModel);
    }

    return { text: data.text, usedModel: data.usedModel || chosenModel };
  } catch (err) {
    // Only fall back to direct browser call on network/static-host failure, not explicit API auth errors
    if (err instanceof TypeError || (err instanceof Error && /Failed to fetch|NetworkError/i.test(err.message))) {
      const direct = await directCallAi({
        aiConfig,
        systemPrompt,
        messages,
        chosenModel,
        jsonMode,
        temperature,
        maxTokens,
      });
      if (direct.usedModel !== chosenModel) onModelFallback?.(direct.usedModel);
      return direct;
    }
    throw err;
  }
}

function extractJson<T>(raw: string): T {
  const trimmed = raw.trim();
  // Try direct parse
  try {
    return JSON.parse(trimmed) as T;
  } catch {
    // Strip markdown code blocks
    const blockMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (blockMatch?.[1]) {
      return JSON.parse(blockMatch[1].trim()) as T;
    }
    // Extract first {...} or [...]
    const firstObj = trimmed.indexOf('{');
    const firstArr = trimmed.indexOf('[');
    const start =
      firstObj === -1
        ? firstArr
        : firstArr === -1
          ? firstObj
          : Math.min(firstObj, firstArr);
    if (start >= 0) {
      const lastChar = trimmed[start] === '{' ? '}' : ']';
      const end = trimmed.lastIndexOf(lastChar);
      if (end > start) {
        return JSON.parse(trimmed.slice(start, end + 1)) as T;
      }
    }
    throw new Error('AI trả về định dạng chưa hợp lệ.');
  }
}

export async function aiExplainQuestion(
  aiConfig: AiConfig,
  question: ToeicQuestion,
  userChoiceIndex: number | null
): Promise<string> {
  const choiceLabel =
    userChoiceIndex !== null ? `${['A', 'B', 'C', 'D'][userChoiceIndex]} (${question.options[userChoiceIndex]})` : 'Chưa chọn';
  const correctLabel = `${['A', 'B', 'C', 'D'][question.correctIndex]} (${question.options[question.correctIndex]})`;

  const prompt = `Phân tích câu TOEIC Part ${question.part} (${question.skillTag}):
${question.passage ? `Đoạn văn:\n${question.passage}\n` : ''}
${question.audioScript ? `Audio script:\n${question.audioScript}\n` : ''}
Câu hỏi: ${question.prompt}
Đáp án: A) ${question.options[0]} | B) ${question.options[1]} | C) ${question.options[2]} | D) ${question.options[3]}
Người học chọn: ${choiceLabel}
Đáp án đúng: ${correctLabel}

Hãy trả lời ngắn gọn, súc tích bằng tiếng Việt gồm 3 mục:
1. ⚡ Mẹo nhận diện nhanh (<10 giây) nếu gặp lại dạng này
2. 🪤 Tại sao các đáp án nhiễu dễ bẫy (đặc biệt đáp án người học chọn)
3. 💼 1 câu ứng dụng thực tế ở công sở dùng đúng cấu trúc/từ vựng này (kèm dịch tiếng Việt).`;

  const res = await callAi({
    aiConfig,
    systemPrompt:
      'Bạn là gia sư TOEIC 990 thực chiến. Giải thích siêu ngắn gọn, đi thẳng vào mẹo 80/20 và ứng dụng công sở.',
    messages: [{ role: 'user', content: prompt }],
    useSmartModel: false,
    maxTokens: 700,
  });

  return res.text;
}

export async function aiGenerateQuestions(
  aiConfig: AiConfig,
  part: ToeicPart,
  focusTopic: string,
  count = 3
): Promise<ToeicQuestion[]> {
  const effectivePart = part === 1 ? 5 : part; // Part 1 needs SVG scenes; default AI gen to 2-7
  const prompt = `Tạo ${count} câu hỏi luyện thi TOEIC Part ${effectivePart} trình độ 700-850+ tập trung vào: "${focusTopic}".
Trả về JSON thuần theo đúng cấu trúc:
{
  "questions": [
    {
      "skillTag": "tên kỹ năng ngắn gọn",
      "difficulty": "750+",
      "prompt": "câu hỏi tiếng Anh chuẩn format TOEIC",
      "audioScript": "${effectivePart <= 4 ? 'nội dung audio tiếng Anh tự nhiên' : ''}",
      "passageTitle": "${effectivePart >= 6 ? 'Tiêu đề email/thông báo tiếng Anh' : ''}",
      "passage": "${effectivePart >= 6 ? 'Nội dung đoạn văn tiếng Anh ngắn gọn có ngữ cảnh công sở' : ''}",
      "options": ["lựa chọn A", "lựa chọn B", "lựa chọn C", "lựa chọn D"],
      "correctIndex": 0,
      "explanationWhy": "giải thích tiếng Việt ngắn gọn vì sao đúng",
      "trapAlert": "cảnh báo bẫy TOEIC tiếng Việt",
      "realLifeTip": "cách áp dụng câu/cụm này khi đi làm",
      "evidenceQuote": "${effectivePart === 7 ? 'trích 1 cụm từ nguyên văn từ passage chứng minh đáp án' : ''}",
      "targetSeconds": ${effectivePart === 5 ? 12 : effectivePart <= 4 ? 25 : 40}
    }
  ]
}`;

  const res = await callAi({
    aiConfig,
    systemPrompt:
      'Bạn là chuyên gia ra đề TOEIC ETS chuẩn mực. Luôn trả về JSON hợp lệ không kèm chữ thừa.',
    messages: [{ role: 'user', content: prompt }],
    useSmartModel: true,
    jsonMode: true,
    maxTokens: 2000,
  });

  const parsed = extractJson<{ questions: Array<Omit<ToeicQuestion, 'id' | 'part'>> }>(res.text);
  const now = Date.now();
  return (parsed.questions || []).slice(0, count).map((q, idx) => ({
    id: `ai-p${effectivePart}-${now}-${idx}`,
    part: effectivePart,
    skillTag: q.skillTag || focusTopic,
    difficulty: q.difficulty || '750+',
    prompt: q.prompt,
    audioScript: q.audioScript || undefined,
    passageTitle: q.passageTitle || undefined,
    passage: q.passage || undefined,
    options: (q.options?.slice(0, 4) as [string, string, string, string]) || ['A', 'B', 'C', 'D'],
    correctIndex: ([0, 1, 2, 3].includes(Number(q.correctIndex)) ? Number(q.correctIndex) : 0) as
      | 0
      | 1
      | 2
      | 3,
    explanationWhy: q.explanationWhy || 'Xem lại ngữ cảnh và collocation trong câu.',
    trapAlert: q.trapAlert || 'Chú ý từ loại và bẫy đồng âm/paraphrase.',
    realLifeTip: q.realLifeTip || 'Dùng cụm này trong email hoặc họp công việc hàng ngày.',
    evidenceQuote: q.evidenceQuote || undefined,
    targetSeconds: q.targetSeconds || 20,
  }));
}

export async function aiGenerateVocabCards(
  aiConfig: AiConfig,
  topicPrompt: string,
  count = 5
): Promise<VocabCard[]> {
  const prompt = `Tạo ${count} thẻ từ vựng/collocation TOEIC 750-850+ thực dụng nhất về chủ đề: "${topicPrompt}".
Trả về JSON thuần:
{
  "cards": [
    {
      "term": "cụm từ tiếng Anh (ưu tiên collocation 2-3 từ)",
      "ipa": "/phiên âm IPA/",
      "pos": "v + n / adj + n / prep phrase",
      "meaningVi": "nghĩa tiếng Việt sát ngữ cảnh công sở",
      "paraphrases": ["từ đồng nghĩa hay ra trong đề Part 7"],
      "toeicExample": "1 câu ví dụ chuẩn đề TOEIC",
      "workplaceUsage": "1 câu dùng ngay khi nói/viết với sếp hoặc khách hàng",
      "memoryTip": "mẹo nhớ nhanh 1 dòng bằng tiếng Việt"
    }
  ]
}`;

  const res = await callAi({
    aiConfig,
    systemPrompt:
      'Bạn là chuyên gia từ vựng TOEIC 80/20. Chỉ chọn cụm từ tần suất cao và dùng được ngay ngoài đời. Trả về JSON thuần.',
    messages: [{ role: 'user', content: prompt }],
    useSmartModel: false,
    jsonMode: true,
    maxTokens: 1600,
  });

  const parsed = extractJson<{ cards: Array<Omit<VocabCard, 'id' | 'topic'>> }>(res.text);
  const now = Date.now();
  return (parsed.cards || []).slice(0, count).map((c, idx) => ({
    id: `ai-vocab-${now}-${idx}`,
    term: c.term,
    ipa: c.ipa || '/.../',
    pos: c.pos || 'collocation',
    meaningVi: c.meaningVi,
    topic: 'Email & Hợp đồng',
    paraphrases: Array.isArray(c.paraphrases) ? c.paraphrases : [],
    toeicExample: c.toeicExample,
    workplaceUsage: c.workplaceUsage,
    memoryTip: c.memoryTip || '',
  }));
}

export interface WritingGradeResult {
  score: number;
  strengths: string[];
  fixes: string[];
  upgradedVersion: string;
  toeicPhrasesUsed: string[];
}

export async function aiGradeWriting(
  aiConfig: AiConfig,
  scenario: WorkplaceScenario,
  draft: string
): Promise<WritingGradeResult> {
  const prompt = `Chấm bài viết công sở sau theo tiêu chí rõ ràng, lịch sự và dùng được cụm từ TOEIC 850+:
Tình huống: ${scenario.title} (${scenario.promptVi})
Cụm từ mục tiêu khuyến khích dùng: ${scenario.targetPhrases.join(', ')}

Bài viết của học viên:
"""
${draft}
"""

Trả về JSON thuần:
{
  "score": 82,
  "strengths": ["điểm tốt 1 bằng tiếng Việt"],
  "fixes": ["lỗi ngữ pháp/diễn đạt cần sửa cụ thể bằng tiếng Việt"],
  "upgradedVersion": "Bản viết lại tự nhiên, chuyên nghiệp chuẩn 850+ bằng tiếng Anh (giữ đúng ý học viên)",
  "toeicPhrasesUsed": ["những cụm TOEIC hay đã dùng được"]
}`;

  const res = await callAi({
    aiConfig,
    systemPrompt:
      'Bạn là mentor tiếng Anh công sở & TOEIC Writing. Chấm sát thực tế, sửa câu tự nhiên như người bản xứ ở văn phòng. Trả về JSON thuần.',
    messages: [{ role: 'user', content: prompt }],
    useSmartModel: true,
    jsonMode: true,
    maxTokens: 1200,
  });

  return extractJson<WritingGradeResult>(res.text);
}

export async function aiRoleplayReply(
  aiConfig: AiConfig,
  scenario: WorkplaceScenario,
  history: { role: 'user' | 'assistant'; content: string }[]
): Promise<{ replyEn: string; coachTipVi: string }> {
  const prompt = `Đang nhập vai tình huống công sở:
Vai của bạn: ${scenario.role}
Bối cảnh: ${scenario.title} — ${scenario.promptVi}
Cụm TOEIC nên gợi ý học viên dùng dần: ${scenario.targetPhrases.join(', ')}

Hãy trả lời tiếp đoạn hội thoại bằng tiếng Anh tự nhiên (2-3 câu ngắn gọn, thực tế) và kèm 1 dòng gợi ý sửa/nâng cấp câu vừa rồi cho học viên bằng tiếng Việt.
Trả về JSON thuần:
{
  "replyEn": "câu trả lời tiếng Anh của bạn trong vai ${scenario.role}",
  "coachTipVi": "nhận xét ngắn câu học viên vừa nói + gợi ý 1 cụm 800+ cho lượt sau"
}`;

  const res = await callAi({
    aiConfig,
    systemPrompt: prompt,
    messages: history,
    useSmartModel: false,
    jsonMode: true,
    maxTokens: 700,
  });

  return extractJson<{ replyEn: string; coachTipVi: string }>(res.text);
}

export async function aiShadowingFeedback(
  aiConfig: AiConfig,
  targetSentence: string,
  spokenText: string,
  score: number
): Promise<string> {
  const res = await callAi({
    aiConfig,
    systemPrompt:
      'Bạn là huấn luyện viên phát âm tiếng Anh công sở. Nhận xét cực ngắn gọn (tối đa 3 gạch đầu dòng tiếng Việt) để người Việt sửa nhanh trong 30 giây.',
    messages: [
      {
        role: 'user',
        content: `Câu mẫu: "${targetSentence}"\nMáy nghe được học viên đọc: "${spokenText}" (Độ khớp: ${score}%).\nChỉ ra âm cuối/nối âm/trọng âm cần chỉnh ngay.`,
      },
    ],
    useSmartModel: false,
    maxTokens: 350,
  });
  return res.text;
}
