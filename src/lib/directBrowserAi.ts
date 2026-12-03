import { AiConfig } from '../types';

export interface DirectDetectResult {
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

interface ProviderDef {
  id: string;
  label: string;
  baseUrl: string;
  fastPreferences: string[];
  smartPreferences: string[];
}

const PROVIDERS: Record<string, ProviderDef> = {
  gemini: {
    id: 'gemini',
    label: 'Google Gemini',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    fastPreferences: ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-2.5-flash-lite', 'gemini-1.5-flash'],
    smartPreferences: ['gemini-2.5-pro', 'gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-pro'],
  },
  openai: {
    id: 'openai',
    label: 'OpenAI',
    baseUrl: 'https://api.openai.com/v1',
    fastPreferences: ['gpt-4.1-mini', 'gpt-4o-mini', 'gpt-4.1-nano', 'gpt-4o', 'gpt-4.1'],
    smartPreferences: ['gpt-4.1', 'gpt-4o', 'gpt-4.1-mini', 'gpt-4o-mini'],
  },
  anthropic: {
    id: 'anthropic',
    label: 'Anthropic Claude',
    baseUrl: 'https://api.anthropic.com/v1',
    fastPreferences: ['claude-3-5-haiku', 'claude-haiku-4-5', 'claude-sonnet-4', 'claude-3-5-sonnet'],
    smartPreferences: ['claude-sonnet-4-5', 'claude-sonnet-4', 'claude-3-7-sonnet', 'claude-3-5-sonnet'],
  },
  groq: {
    id: 'groq',
    label: 'Groq',
    baseUrl: 'https://api.groq.com/openai/v1',
    fastPreferences: ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant', 'gemma2-9b-it'],
    smartPreferences: ['llama-3.3-70b-versatile', 'qwen/qwen3-32b', 'llama-3.1-8b-instant'],
  },
  openrouter: {
    id: 'openrouter',
    label: 'OpenRouter',
    baseUrl: 'https://openrouter.ai/api/v1',
    fastPreferences: [
      'google/gemini-2.5-flash',
      'google/gemini-2.0-flash-001',
      'openai/gpt-4.1-mini',
      'openai/gpt-4o-mini',
      'meta-llama/llama-3.3-70b-instruct:free',
    ],
    smartPreferences: [
      'anthropic/claude-sonnet-4',
      'google/gemini-2.5-pro',
      'openai/gpt-4.1',
      'google/gemini-2.5-flash',
    ],
  },
  deepseek: {
    id: 'deepseek',
    label: 'DeepSeek',
    baseUrl: 'https://api.deepseek.com',
    fastPreferences: ['deepseek-chat', 'deepseek-reasoner'],
    smartPreferences: ['deepseek-chat', 'deepseek-reasoner'],
  },
  mistral: {
    id: 'mistral',
    label: 'Mistral AI',
    baseUrl: 'https://api.mistral.ai/v1',
    fastPreferences: ['mistral-small-latest', 'open-mistral-nemo', 'mistral-medium-latest'],
    smartPreferences: ['mistral-large-latest', 'mistral-medium-latest', 'mistral-small-latest'],
  },
  xai: {
    id: 'xai',
    label: 'xAI Grok',
    baseUrl: 'https://api.x.ai/v1',
    fastPreferences: ['grok-3-mini', 'grok-2-latest', 'grok-3'],
    smartPreferences: ['grok-3', 'grok-2-latest', 'grok-3-mini'],
  },
};

const EXCLUDED_REGEX =
  /(embed|embedding|whisper|tts|dall-e|moderation|imagen|veo|audio|transcribe|realtime|speech|sora|flux|stable-diffusion|rerank|babbage|davinci|omni-moderation|computer-use|robotics|deep-research|image-preview|image-generation|native-audio)/i;

function classifyKey(apiKey: string, customBaseUrl?: string): string[] {
  const key = apiKey.trim();
  if (customBaseUrl?.trim()) return ['custom'];
  if (key.startsWith('AIza')) return ['gemini'];
  if (key.startsWith('sk-ant-')) return ['anthropic'];
  if (key.startsWith('gsk_')) return ['groq'];
  if (key.startsWith('sk-or-')) return ['openrouter'];
  if (key.startsWith('xai-')) return ['xai'];
  if (key.startsWith('sk-proj-')) return ['openai'];
  return ['openai', 'deepseek', 'mistral', 'openrouter', 'gemini', 'groq'];
}

function filterModels(provider: string, rawModels: Array<string | { id?: string; name?: string; supportedGenerationMethods?: string[] }>): string[] {
  const cleaned: string[] = [];
  const seen = new Set<string>();
  for (const item of rawModels) {
    let id = typeof item === 'string' ? item : item?.id || item?.name || '';
    if (!id) continue;
    if (provider === 'gemini') {
      const methods = typeof item === 'object' ? item.supportedGenerationMethods : undefined;
      if (Array.isArray(methods) && !methods.includes('generateContent')) continue;
      id = id.replace(/^models\//, '');
    }
    if (EXCLUDED_REGEX.test(id)) continue;
    if (!seen.has(id)) {
      seen.add(id);
      cleaned.push(id);
    }
  }
  return cleaned;
}

function pickByPreferences(available: string[], prefs: string[]): string | null {
  for (const pref of prefs) {
    const exact = available.find((m) => m.toLowerCase() === pref.toLowerCase());
    if (exact) return exact;
  }
  for (const pref of prefs) {
    const partial = available.find((m) => m.toLowerCase().includes(pref.toLowerCase()));
    if (partial) return partial;
  }
  return available[0] || null;
}

function rankProviderModels(provider: string, available: string[]) {
  const cfg = PROVIDERS[provider];
  if (!cfg) {
    return {
      fastModel: available[0] || '',
      smartModel: available[0] || '',
      fallbackModels: available.slice(0, 5),
      availableModels: available.slice(0, 30),
    };
  }
  const fast = pickByPreferences(available, cfg.fastPreferences) || available[0];
  const smart = pickByPreferences(available, cfg.smartPreferences) || fast;
  const fallback: string[] = [];
  for (const m of [fast, smart, ...available]) {
    if (m && !fallback.includes(m)) fallback.push(m);
    if (fallback.length >= 6) break;
  }
  return {
    fastModel: fast,
    smartModel: smart,
    fallbackModels: fallback,
    availableModels: available.slice(0, 35),
  };
}

async function probeModels(provider: string, apiKey: string, customBaseUrl?: string) {
  if (provider === 'gemini') {
    const res = await fetch(
      `${PROVIDERS.gemini.baseUrl}/models?key=${encodeURIComponent(apiKey)}`,
      { signal: AbortSignal.timeout(8000) }
    );
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
    return { models: filterModels('gemini', data.models || []), baseUrl: undefined };
  }

  if (provider === 'anthropic') {
    const res = await fetch(`${PROVIDERS.anthropic.baseUrl}/models`, {
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      signal: AbortSignal.timeout(8000),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
    return { models: filterModels('anthropic', data.data || []), baseUrl: undefined };
  }

  const base = (customBaseUrl || PROVIDERS[provider]?.baseUrl || '').replace(/\/+$/, '');
  const headers: Record<string, string> = { Authorization: `Bearer ${apiKey}` };
  if (provider === 'openrouter') {
    headers['HTTP-Referer'] = window.location.origin;
    headers['X-Title'] = 'TOEIC Sprint 850+';
  }
  const res = await fetch(`${base}/models`, { headers, signal: AbortSignal.timeout(8000) });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
  const raw = Array.isArray(data.data) ? data.data : Array.isArray(data.models) ? data.models : [];
  return {
    models: filterModels(provider, raw),
    baseUrl: provider === 'custom' ? base : undefined,
  };
}

async function callSingleDirect(params: {
  apiKey: string;
  provider: string;
  model: string;
  baseUrl?: string;
  systemPrompt?: string;
  messages: { role: 'user' | 'assistant'; content: string }[];
  jsonMode?: boolean;
  temperature?: number;
  maxTokens?: number;
}): Promise<string> {
  const {
    apiKey,
    provider,
    model,
    baseUrl,
    systemPrompt,
    messages,
    jsonMode = false,
    temperature = 0.35,
    maxTokens = 1400,
  } = params;

  if (provider === 'gemini') {
    const url = `${PROVIDERS.gemini.baseUrl}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const body: Record<string, unknown> = {
      contents: messages.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      })),
      generationConfig: {
        temperature,
        maxOutputTokens: maxTokens,
        ...(jsonMode ? { responseMimeType: 'application/json' } : {}),
      },
    };
    if (systemPrompt) {
      body.systemInstruction = { parts: [{ text: systemPrompt }] };
    }
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(25000),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error?.message || `Gemini HTTP ${res.status}`);
    const text = data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text || '').join('');
    if (!text) throw new Error('Gemini không trả về nội dung.');
    return text;
  }

  if (provider === 'anthropic') {
    const res = await fetch(`${PROVIDERS.anthropic.baseUrl}/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model,
        max_tokens: maxTokens,
        temperature,
        ...(systemPrompt ? { system: systemPrompt } : {}),
        messages: messages.map((m) => ({
          role: m.role === 'assistant' ? 'assistant' : 'user',
          content: m.content,
        })),
      }),
      signal: AbortSignal.timeout(25000),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error?.message || `Claude HTTP ${res.status}`);
    const text = data?.content?.map((c: { text?: string }) => c.text || '').join('');
    if (!text) throw new Error('Claude không trả về nội dung.');
    return text;
  }

  const resolvedBase = (baseUrl || PROVIDERS[provider]?.baseUrl || '').replace(/\/+$/, '');
  const isReasoning = /^(o1|o3|o4|gpt-5|deepseek-reasoner)/i.test(model);
  const openAiMsgs: Array<{ role: string; content: string }> = [];
  if (systemPrompt) openAiMsgs.push({ role: 'system', content: systemPrompt });
  for (const m of messages) openAiMsgs.push({ role: m.role, content: m.content });

  const payload: Record<string, unknown> = {
    model,
    messages: openAiMsgs,
  };
  if (isReasoning) {
    payload.max_completion_tokens = maxTokens;
  } else {
    payload.max_tokens = maxTokens;
    payload.temperature = temperature;
  }
  if (jsonMode && ['openai', 'groq', 'deepseek', 'mistral', 'custom'].includes(provider)) {
    payload.response_format = { type: 'json_object' };
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
  };
  if (provider === 'openrouter') {
    headers['HTTP-Referer'] = window.location.origin;
    headers['X-Title'] = 'TOEIC Sprint 850+';
  }

  const res = await fetch(`${resolvedBase}/chat/completions`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(25000),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error('Model không trả về nội dung.');
  return text;
}

export async function directDetectAiKey(
  apiKey: string,
  customBaseUrl?: string
): Promise<DirectDetectResult> {
  const cleanKey = apiKey.trim();
  const startedAt = Date.now();
  const candidates = classifyKey(cleanKey, customBaseUrl);
  let lastFail = '';

  for (const provider of candidates) {
    try {
      const probed = await probeModels(provider, cleanKey, customBaseUrl);
      if (probed.models.length === 0) {
        lastFail = 'Không tìm thấy model chat khả dụng.';
        continue;
      }

      const ranked = rankProviderModels(provider, probed.models);
      let verifiedModel: string | null = null;
      const toVerify = [...ranked.fallbackModels];
      if (provider === 'openrouter') {
        const freeModels = probed.models.filter((m) => m.endsWith(':free')).slice(0, 3);
        for (const fm of freeModels) {
          if (!toVerify.includes(fm)) toVerify.push(fm);
        }
      }

      for (const cand of toVerify.slice(0, 5)) {
        try {
          await callSingleDirect({
            apiKey: cleanKey,
            provider,
            model: cand,
            baseUrl: probed.baseUrl,
            messages: [{ role: 'user', content: 'Reply OK' }],
            maxTokens: 10,
            temperature: 0,
          });
          verifiedModel = cand;
          break;
        } catch (err) {
          lastFail = err instanceof Error ? err.message : 'Ping thất bại.';
        }
      }

      if (!verifiedModel) continue;

      const label =
        provider === 'custom'
          ? 'Custom OpenAI Endpoint'
          : PROVIDERS[provider]?.label || provider;

      return {
        ok: true,
        provider,
        providerLabel: label,
        fastModel: verifiedModel,
        smartModel: ranked.smartModel || verifiedModel,
        fallbackModels: [
          verifiedModel,
          ...ranked.fallbackModels.filter((m) => m !== verifiedModel),
        ],
        availableModels: ranked.availableModels,
        availableCount: probed.models.length,
        verifiedModel,
        baseUrl: probed.baseUrl,
        latencyMs: Date.now() - startedAt,
      };
    } catch (err) {
      lastFail = err instanceof Error ? err.message : 'Lỗi kết nối trình duyệt.';
    }
  }

  return {
    ok: false,
    error: lastFail
      ? `Không thể kết nối trực tiếp từ trình duyệt (${lastFail}).`
      : 'Không nhận diện được API Key hợp lệ.',
  };
}

export async function directCallAi(params: {
  aiConfig: AiConfig;
  systemPrompt: string;
  messages: { role: 'user' | 'assistant'; content: string }[];
  chosenModel: string;
  jsonMode?: boolean;
  temperature?: number;
  maxTokens?: number;
}): Promise<{ text: string; usedModel: string }> {
  const { aiConfig, systemPrompt, messages, chosenModel, jsonMode, temperature, maxTokens } =
    params;

  const queue: string[] = [];
  for (const m of [chosenModel, ...aiConfig.fallbackModels]) {
    if (m && !queue.includes(m)) queue.push(m);
  }

  let lastErr: Error | null = null;
  for (const candidate of queue) {
    try {
      const text = await callSingleDirect({
        apiKey: aiConfig.apiKey,
        provider: aiConfig.provider,
        model: candidate,
        baseUrl: aiConfig.baseUrl,
        systemPrompt,
        messages,
        jsonMode,
        temperature,
        maxTokens,
      });
      return { text, usedModel: candidate };
    } catch (err) {
      lastErr = err instanceof Error ? err : new Error('Lỗi gọi AI.');
    }
  }

  throw lastErr || new Error('Không thể kết nối model AI lúc này.');
}
