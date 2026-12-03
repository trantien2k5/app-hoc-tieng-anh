// Zero-dependency Universal AI Auto-Detect & Chat Proxy Router (Node 24+ native fetch)

const PROVIDERS = {
  gemini: {
    id: 'gemini',
    label: 'Google Gemini',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    fastPreferences: [
      'gemini-2.5-flash',
      'gemini-2.0-flash',
      'gemini-2.5-flash-lite',
      'gemini-2.0-flash-lite',
      'gemini-1.5-flash',
    ],
    smartPreferences: [
      'gemini-2.5-pro',
      'gemini-2.5-flash',
      'gemini-2.0-flash',
      'gemini-1.5-pro',
    ],
  },
  openai: {
    id: 'openai',
    label: 'OpenAI',
    baseUrl: 'https://api.openai.com/v1',
    fastPreferences: [
      'gpt-4.1-mini',
      'gpt-4o-mini',
      'gpt-4.1-nano',
      'gpt-4o',
      'gpt-4.1',
      'gpt-3.5-turbo',
    ],
    smartPreferences: [
      'gpt-4.1',
      'gpt-4o',
      'gpt-5',
      'gpt-4.1-mini',
      'gpt-4o-mini',
    ],
  },
  anthropic: {
    id: 'anthropic',
    label: 'Anthropic Claude',
    baseUrl: 'https://api.anthropic.com/v1',
    fastPreferences: [
      'claude-3-5-haiku',
      'claude-haiku-4-5',
      'claude-3-haiku',
      'claude-sonnet-4',
      'claude-3-5-sonnet',
    ],
    smartPreferences: [
      'claude-sonnet-4-5',
      'claude-sonnet-4',
      'claude-3-7-sonnet',
      'claude-3-5-sonnet',
      'claude-3-5-haiku',
    ],
  },
  groq: {
    id: 'groq',
    label: 'Groq',
    baseUrl: 'https://api.groq.com/openai/v1',
    fastPreferences: [
      'llama-3.3-70b-versatile',
      'llama-3.1-8b-instant',
      'meta-llama/llama-4-scout-17b-16e-instruct',
      'mixtral-8x7b-32768',
      'gemma2-9b-it',
    ],
    smartPreferences: [
      'llama-3.3-70b-versatile',
      'meta-llama/llama-4-maverick-17b-128e-instruct',
      'qwen/qwen3-32b',
      'llama-3.1-8b-instant',
    ],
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
      'anthropic/claude-3.5-haiku',
      'meta-llama/llama-3.3-70b-instruct',
      'deepseek/deepseek-chat',
    ],
    smartPreferences: [
      'anthropic/claude-sonnet-4',
      'google/gemini-2.5-pro',
      'openai/gpt-4.1',
      'openai/gpt-4o',
      'google/gemini-2.5-flash',
      'deepseek/deepseek-chat-v3',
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
    fastPreferences: ['grok-3-mini', 'grok-3-mini-fast', 'grok-2-latest', 'grok-3'],
    smartPreferences: ['grok-3', 'grok-3-latest', 'grok-2-latest', 'grok-3-mini'],
  },
};

const EXCLUDED_MODEL_REGEX =
  /(embed|embedding|whisper|tts|dall-e|moderation|imagen|veo|audio|transcribe|realtime|speech|sora|flux|stable-diffusion|rerank|babbage|davinci|omni-moderation|computer-use|robotics|deep-research|image-preview|image-generation|native-audio)/i;

export function classifyKeyProviders(apiKey, customBaseUrl) {
  const key = (apiKey || '').trim();
  if (customBaseUrl && customBaseUrl.trim()) {
    return ['custom'];
  }
  if (key.startsWith('AIza')) {
    return ['gemini'];
  }
  if (key.startsWith('sk-ant-')) {
    return ['anthropic'];
  }
  if (key.startsWith('gsk_')) {
    return ['groq'];
  }
  if (key.startsWith('sk-or-')) {
    return ['openrouter'];
  }
  if (key.startsWith('xai-')) {
    return ['xai'];
  }
  if (key.startsWith('sk-proj-')) {
    return ['openai'];
  }
  // Ambiguous keys (e.g. sk-...) could be OpenAI, DeepSeek, Mistral, or other proxies
  return ['openai', 'deepseek', 'mistral', 'openrouter', 'gemini', 'groq'];
}

export function filterChatModels(provider, rawModels) {
  const cleaned = [];
  const seen = new Set();

  for (const item of rawModels) {
    let id = typeof item === 'string' ? item : item?.id || item?.name || '';
    if (!id) continue;

    if (provider === 'gemini') {
      const methods = item?.supportedGenerationMethods;
      if (Array.isArray(methods) && !methods.includes('generateContent')) {
        continue;
      }
      id = id.replace(/^models\//, '');
      if (!/(gemini|gemma)/i.test(id)) continue;
    }

    if (provider === 'openai') {
      if (!/^(gpt-|o1|o3|o4|chatgpt-)/i.test(id)) continue;
      if (/instruct|search-preview|codex/i.test(id)) continue;
    }

    if (EXCLUDED_MODEL_REGEX.test(id)) continue;

    if (!seen.has(id)) {
      seen.add(id);
      cleaned.push(id);
    }
  }

  return cleaned;
}

function matchPreferenceScore(modelId, preferences) {
  const lower = modelId.toLowerCase();
  for (let i = 0; i < preferences.length; i++) {
    const pref = preferences[i].toLowerCase();
    if (lower === pref) return i * 10;
    if (lower.startsWith(pref)) return i * 10 + 2;
    if (lower.includes(pref)) return i * 10 + 5;
  }
  // Deprioritize experimental / preview / dated if we have cleaner options
  let penalty = 1000;
  if (/free/i.test(lower)) penalty += 30;
  if (/preview|exp|beta|latest/i.test(lower)) penalty += 10;
  if (/pro|large|70b|405b|opus/i.test(lower)) penalty += 5;
  return penalty;
}

export function rankModels(provider, modelIds) {
  const meta = PROVIDERS[provider] || {
    fastPreferences: ['gpt-4.1-mini', 'gpt-4o-mini', 'gemini-2.5-flash', 'llama-3.3-70b', 'deepseek-chat'],
    smartPreferences: ['gpt-4.1', 'gpt-4o', 'claude-sonnet-4', 'gemini-2.5-pro', 'deepseek-chat'],
  };

  const fastSorted = [...modelIds].sort(
    (a, b) => matchPreferenceScore(a, meta.fastPreferences) - matchPreferenceScore(b, meta.fastPreferences)
  );
  const smartSorted = [...modelIds].sort(
    (a, b) => matchPreferenceScore(a, meta.smartPreferences) - matchPreferenceScore(b, meta.smartPreferences)
  );

  const fastModel = fastSorted[0] || modelIds[0];
  const smartModel = smartSorted[0] || fastModel;

  const fallbackModels = [];
  for (const id of [fastModel, smartModel, ...fastSorted.slice(0, 6)]) {
    if (id && !fallbackModels.includes(id)) {
      fallbackModels.push(id);
    }
    if (fallbackModels.length >= 5) break;
  }

  if (provider === 'openrouter') {
    const freeModels = modelIds.filter((id) => /:free$/i.test(id));
    for (const id of freeModels.slice(0, 4)) {
      if (!fallbackModels.includes(id)) fallbackModels.push(id);
    }
  }

  const availableModels = [];
  for (const id of [fastModel, smartModel, ...fastSorted, ...modelIds]) {
    if (id && !availableModels.includes(id)) availableModels.push(id);
    if (availableModels.length >= 30) break;
  }

  return { fastModel, smartModel, fallbackModels, availableModels };
}

function normalizeCustomBaseUrl(rawUrl) {
  let url = rawUrl.trim().replace(/\/+$/, '');
  if (!/^https?:\/\//i.test(url)) {
    url = 'https://' + url;
  }
  return url;
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function probeProviderModels(provider, apiKey, customBaseUrl) {
  if (provider === 'gemini') {
    const url = `${PROVIDERS.gemini.baseUrl}/models?key=${encodeURIComponent(apiKey)}`;
    const res = await fetchWithTimeout(url, { method: 'GET' });
    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      return { ok: false, status: res.status, error: errText };
    }
    const data = await res.json();
    const models = filterChatModels('gemini', data.models || []);
    return { ok: models.length > 0, models, baseUrl: PROVIDERS.gemini.baseUrl };
  }

  if (provider === 'anthropic') {
    const url = `${PROVIDERS.anthropic.baseUrl}/models`;
    const res = await fetchWithTimeout(url, {
      method: 'GET',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      return { ok: false, status: res.status, error: errText };
    }
    const data = await res.json();
    const models = filterChatModels('anthropic', data.data || []);
    return { ok: models.length > 0, models, baseUrl: PROVIDERS.anthropic.baseUrl };
  }

  // OpenAI-compatible providers + custom
  const baseUrl =
    provider === 'custom'
      ? normalizeCustomBaseUrl(customBaseUrl)
      : PROVIDERS[provider].baseUrl;

  const headers = {
    Authorization: `Bearer ${apiKey}`,
  };
  if (provider === 'openrouter') {
    headers['HTTP-Referer'] = 'https://toeic-sprint.local';
    headers['X-Title'] = 'TOEIC Sprint 850+';
  }

  const candidateEndpoints =
    provider === 'custom' && !/\/v\d+$/i.test(baseUrl)
      ? [`${baseUrl}/v1/models`, `${baseUrl}/models`]
      : [`${baseUrl}/models`];

  let lastStatus = 0;
  let lastError = '';
  for (const endpoint of candidateEndpoints) {
    const res = await fetchWithTimeout(endpoint, { method: 'GET', headers });
    if (res.ok) {
      const data = await res.json();
      const rawList = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
      const models = filterChatModels(provider, rawList);
      const resolvedBase = endpoint.replace(/\/models$/, '');
      if (models.length > 0) {
        return { ok: true, models, baseUrl: resolvedBase };
      }
      lastStatus = 200;
      lastError = 'Không tìm thấy model chat phù hợp trong danh sách trả về.';
    } else {
      lastStatus = res.status;
      lastError = await res.text().catch(() => '');
    }
  }

  return { ok: false, status: lastStatus, error: lastError };
}

async function callSingleModel({
  apiKey,
  provider,
  model,
  baseUrl,
  systemPrompt,
  messages,
  jsonMode = false,
  temperature = 0.4,
  maxTokens = 1400,
}) {
  if (provider === 'gemini') {
    const url = `${PROVIDERS.gemini.baseUrl}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const contents = messages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    const body = {
      contents,
      generationConfig: {
        temperature,
        maxOutputTokens: maxTokens,
      },
    };
    if (systemPrompt) {
      body.systemInstruction = { parts: [{ text: systemPrompt }] };
    }
    if (jsonMode) {
      body.generationConfig.responseMimeType = 'application/json';
    }

    const res = await fetchWithTimeout(
      url,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      },
      30000
    );

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      const err = new Error(`Gemini HTTP ${res.status}: ${errText.slice(0, 240)}`);
      err.status = res.status;
      throw err;
    }

    const data = await res.json();
    const parts = data?.candidates?.[0]?.content?.parts || [];
    const text = parts.map((p) => p.text || '').join('').trim();
    if (!text) {
      throw new Error('Gemini trả về phản hồi rỗng.');
    }
    return text;
  }

  if (provider === 'anthropic') {
    const url = `${PROVIDERS.anthropic.baseUrl}/messages`;
    const body = {
      model,
      max_tokens: maxTokens,
      temperature,
      messages: messages.map((m) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content,
      })),
    };
    if (systemPrompt) {
      body.system = systemPrompt;
    }

    const res = await fetchWithTimeout(
      url,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify(body),
      },
      30000
    );

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      const err = new Error(`Anthropic HTTP ${res.status}: ${errText.slice(0, 240)}`);
      err.status = res.status;
      throw err;
    }

    const data = await res.json();
    const text = (data?.content || [])
      .filter((c) => c.type === 'text')
      .map((c) => c.text)
      .join('')
      .trim();
    if (!text) {
      throw new Error('Anthropic trả về phản hồi rỗng.');
    }
    return text;
  }

  // OpenAI-compatible
  const resolvedBase = baseUrl || PROVIDERS[provider]?.baseUrl;
  if (!resolvedBase) {
    throw new Error(`Thiếu baseUrl cho provider ${provider}`);
  }
  const url = `${resolvedBase.replace(/\/+$/, '')}/chat/completions`;

  const chatMessages = [];
  if (systemPrompt) {
    chatMessages.push({ role: 'system', content: systemPrompt });
  }
  for (const m of messages) {
    chatMessages.push({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: m.content,
    });
  }

  const isReasoningModel =
    provider === 'openai' && /^(o1|o3|o4|gpt-5)/i.test(model);
  const body = {
    model,
    messages: chatMessages,
  };
  if (isReasoningModel) {
    body.max_completion_tokens = maxTokens;
  } else {
    body.temperature = temperature;
    body.max_tokens = maxTokens;
  }
  if (jsonMode && ['openai', 'deepseek', 'groq', 'mistral', 'openrouter'].includes(provider)) {
    body.response_format = { type: 'json_object' };
  }

  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
  };
  if (provider === 'openrouter') {
    headers['HTTP-Referer'] = 'https://toeic-sprint.local';
    headers['X-Title'] = 'TOEIC Sprint 850+';
  }

  const res = await fetchWithTimeout(
    url,
    {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    },
    30000
  );

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    const err = new Error(`${provider} HTTP ${res.status}: ${errText.slice(0, 240)}`);
    err.status = res.status;
    throw err;
  }

  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content?.trim();
  if (!text) {
    throw new Error('Model trả về phản hồi rỗng.');
  }
  return text;
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

export async function handleAiRequest(req, res) {
  const urlPath = (req.url || '').split('?')[0];

  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Phương thức không được hỗ trợ.' });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch {
    return sendJson(res, 400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
  }

  if (urlPath.endsWith('/detect')) {
    const apiKey = (body.apiKey || '').trim();
    const customBaseUrl = (body.customBaseUrl || '').trim();

    if (!apiKey || apiKey.length < 8) {
      return sendJson(res, 400, {
        ok: false,
        error: 'Vui lòng dán API Key hợp lệ (ít nhất 8 ký tự).',
      });
    }

    const candidates = classifyKeyProviders(apiKey, customBaseUrl);
    let lastFailReason = '';

    for (const provider of candidates) {
      try {
        const probe = await probeProviderModels(provider, apiKey, customBaseUrl);
        if (!probe.ok || probe.models.length === 0) {
          lastFailReason = probe.error || `HTTP ${probe.status || 'unknown'}`;
          continue;
        }

        const startedAt = Date.now();
        const { fastModel, smartModel, fallbackModels, availableModels } = rankModels(
          provider,
          probe.models
        );

        // Live ping up to 6 candidate models until one answers cleanly
        let verifiedModel = null;
        let pingError = '';
        for (const candidateModel of fallbackModels.slice(0, 6)) {
          try {
            await callSingleModel({
              apiKey,
              provider,
              model: candidateModel,
              baseUrl: probe.baseUrl,
              messages: [{ role: 'user', content: 'Reply with OK' }],
              temperature: 0,
              maxTokens: 16,
            });
            verifiedModel = candidateModel;
            break;
          } catch (err) {
            pingError = err.message || String(err);
          }
        }

        if (!verifiedModel) {
          lastFailReason = `Đã nhận diện ${provider} (${probe.models.length} model) nhưng key hết hạn mức hoặc bị chặn gọi thử: ${pingError}`;
          continue;
        }

        const finalFast = verifiedModel === fastModel ? fastModel : verifiedModel;
        const providerLabel =
          provider === 'custom'
            ? `Custom (${new URL(probe.baseUrl).hostname})`
            : PROVIDERS[provider].label;

        return sendJson(res, 200, {
          ok: true,
          provider,
          providerLabel,
          fastModel: finalFast,
          smartModel,
          fallbackModels: [
            verifiedModel,
            ...fallbackModels.filter((m) => m !== verifiedModel),
          ],
          availableModels,
          availableCount: probe.models.length,
          verifiedModel,
          baseUrl: probe.baseUrl,
          latencyMs: Date.now() - startedAt,
        });
      } catch (err) {
        lastFailReason = err.message || 'Lỗi kết nối mạng.';
      }
    }

    return sendJson(res, 401, {
      ok: false,
      error:
        lastFailReason && /401|403|invalid|expired|quota/i.test(lastFailReason)
          ? `Không thể kết nối với API Key này. Vui lòng kiểm tra lại key hoặc hạn mức (quota). Chi tiết: ${lastFailReason.slice(0, 180)}`
          : `Không nhận diện được nhà cung cấp AI phù hợp hoặc key không hợp lệ. ${lastFailReason ? `(${lastFailReason.slice(0, 160)})` : 'Nếu dùng proxy riêng, hãy nhập Custom Base URL.'}`,
    });
  }

  if (urlPath.endsWith('/chat') || urlPath.endsWith('/complete')) {
    const headerKey =
      typeof req.headers['x-user-api-key'] === 'string'
        ? req.headers['x-user-api-key'].trim()
        : '';
    const {
      apiKey: bodyKey,
      provider,
      model,
      fallbackModels = [],
      baseUrl,
      systemPrompt,
      messages = [],
      jsonMode = false,
      temperature = 0.4,
      maxTokens = 1400,
    } = body;
    const apiKey = (bodyKey || headerKey || '').trim();

    if (!apiKey || !provider || (!model && fallbackModels.length === 0)) {
      return sendJson(res, 400, {
        ok: false,
        error: 'Thiếu cấu hình AI (apiKey, provider hoặc model).',
      });
    }

    const tryQueue = [];
    for (const m of [model, ...fallbackModels]) {
      if (m && !tryQueue.includes(m)) tryQueue.push(m);
    }

    let lastError = null;
    for (const candidateModel of tryQueue) {
      try {
        const text = await callSingleModel({
          apiKey,
          provider,
          model: candidateModel,
          baseUrl,
          systemPrompt,
          messages,
          jsonMode,
          temperature,
          maxTokens,
        });
        return sendJson(res, 200, {
          ok: true,
          text,
          usedModel: candidateModel,
        });
      } catch (err) {
        lastError = err;
        // Stop retrying if auth completely invalid
        if (err.status === 401) break;
      }
    }

    return sendJson(res, lastError?.status || 502, {
      ok: false,
      error: lastError?.message || 'Không thể gọi model AI vào lúc này.',
    });
  }

  return sendJson(res, 404, { ok: false, error: 'Endpoint AI không tồn tại.' });
}
