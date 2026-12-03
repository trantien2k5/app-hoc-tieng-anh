import { AccentType, DialogueLine } from '../types';

const ACCENT_LANG_MAP: Record<AccentType, string[]> = {
  US: ['en-US', 'en_US'],
  UK: ['en-GB', 'en_GB'],
  AU: ['en-AU', 'en_AU'],
  CA: ['en-CA', 'en_CA', 'en-US'],
};

let cancelled = false;
let playbackToken = 0;

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function pickVoice(accent: AccentType = 'US', preferFemale = false): SpeechSynthesisVoice | null {
  if (!isSpeechSynthesisSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const targets = ACCENT_LANG_MAP[accent] || ['en-US'];
  const matching = voices.filter((v) =>
    targets.some((lang) => v.lang.toLowerCase().startsWith(lang.toLowerCase().slice(0, 5)))
  );
  const pool = matching.length > 0 ? matching : voices.filter((v) => v.lang.startsWith('en'));
  if (!pool.length) return null;

  if (preferFemale) {
    const female = pool.find((v) =>
      /female|samantha|victoria|karen|zira|hazel|aria|jenny|sonia|google us/i.test(v.name)
    );
    if (female) return female;
  } else {
    const male = pool.find((v) => /male|daniel|david|alex|mark|george|ryan|guy/i.test(v.name));
    if (male) return male;
  }
  return pool[0];
}

export function stopSpeech(): void {
  cancelled = true;
  playbackToken += 1;
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(
  text: string,
  opts: {
    accent?: AccentType;
    rate?: number;
    pitch?: number;
    preferFemale?: boolean;
    onStart?: () => void;
    onEnd?: () => void;
  } = {}
): void {
  if (!isSpeechSynthesisSupported() || !text.trim()) {
    opts.onEnd?.();
    return;
  }
  cancelled = false;
  const token = ++playbackToken;
  window.speechSynthesis.cancel();

  const utter = new SpeechSynthesisUtterance(text);
  const accent = opts.accent || 'US';
  utter.lang = ACCENT_LANG_MAP[accent][0];
  utter.rate = opts.rate ?? 1.0;
  utter.pitch = opts.pitch ?? 1.0;

  const voice = pickVoice(accent, opts.preferFemale);
  if (voice) utter.voice = voice;

  utter.onstart = () => {
    if (token === playbackToken) opts.onStart?.();
  };
  utter.onend = () => {
    if (token === playbackToken) opts.onEnd?.();
  };
  utter.onerror = () => {
    if (token === playbackToken) opts.onEnd?.();
  };

  window.speechSynthesis.speak(utter);
}

export type AudioStage = 'Q' | 'A' | 'B' | 'C' | 'D' | null;

/**
 * Plays Part 1 / Part 2 audio cleanly with natural pauses between Question and A/B/C/D choices.
 */
export function speakStructuredChoices(params: {
  introText?: string;
  choices: string[];
  accent?: AccentType;
  rate?: number;
  onStageChange?: (stage: AudioStage) => void;
  onDone?: () => void;
}): void {
  if (!isSpeechSynthesisSupported() || params.choices.length === 0) {
    params.onStageChange?.(null);
    params.onDone?.();
    return;
  }

  cancelled = false;
  const token = ++playbackToken;
  window.speechSynthesis.cancel();

  const queue: Array<{ stage: Exclude<AudioStage, null>; text: string; pauseAfterMs: number; female: boolean }> = [];
  if (params.introText?.trim()) {
    queue.push({
      stage: 'Q',
      text: params.introText,
      pauseAfterMs: 650,
      female: true,
    });
  }

  const letters: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
  params.choices.forEach((choiceText, idx) => {
    if (idx < letters.length && choiceText.trim()) {
      queue.push({
        stage: letters[idx],
        text: `${letters[idx]}. ${choiceText}`,
        pauseAfterMs: 520,
        female: false,
      });
    }
  });

  const accent = params.accent || 'US';
  const rate = params.rate ?? 1.0;

  const playStep = (stepIdx: number) => {
    if (cancelled || token !== playbackToken || stepIdx >= queue.length) {
      if (token === playbackToken) {
        params.onStageChange?.(null);
        params.onDone?.();
      }
      return;
    }

    const item = queue[stepIdx];
    params.onStageChange?.(item.stage);

    const utter = new SpeechSynthesisUtterance(item.text);
    utter.lang = ACCENT_LANG_MAP[accent][0];
    utter.rate = rate;
    utter.pitch = item.female ? 1.04 : 0.96;
    const voice = pickVoice(accent, item.female);
    if (voice) utter.voice = voice;

    utter.onend = () => {
      if (cancelled || token !== playbackToken) return;
      setTimeout(() => playStep(stepIdx + 1), item.pauseAfterMs);
    };
    utter.onerror = () => {
      if (!cancelled && token === playbackToken) playStep(stepIdx + 1);
    };

    window.speechSynthesis.speak(utter);
  };

  playStep(0);
}

export function speakDialogue(
  lines: DialogueLine[],
  opts: {
    rate?: number;
    onLineIndex?: (idx: number) => void;
    onDone?: () => void;
  } = {}
): void {
  if (!isSpeechSynthesisSupported() || lines.length === 0) {
    opts.onDone?.();
    return;
  }

  cancelled = false;
  const token = ++playbackToken;
  window.speechSynthesis.cancel();

  const speakers = Array.from(new Set(lines.map((l) => l.speaker)));

  const playNext = (idx: number) => {
    if (cancelled || token !== playbackToken || idx >= lines.length) {
      if (token === playbackToken) {
        opts.onLineIndex?.(-1);
        opts.onDone?.();
      }
      return;
    }

    const line = lines[idx];
    opts.onLineIndex?.(idx);

    const speakerIdx = speakers.indexOf(line.speaker);
    const accent = line.accent || (speakerIdx % 2 === 1 ? 'UK' : 'US');
    const utter = new SpeechSynthesisUtterance(line.text);
    utter.lang = ACCENT_LANG_MAP[accent][0];
    utter.rate = opts.rate ?? 1.0;
    utter.pitch = speakerIdx % 2 === 0 ? 1.04 : 0.92;

    const voice = pickVoice(accent, speakerIdx % 2 === 0);
    if (voice) utter.voice = voice;

    utter.onend = () => {
      if (!cancelled && token === playbackToken) {
        setTimeout(() => playNext(idx + 1), 280);
      }
    };
    utter.onerror = () => {
      if (!cancelled && token === playbackToken) playNext(idx + 1);
    };

    window.speechSynthesis.speak(utter);
  };

  playNext(0);
}

// --- Speech Recognition (Shadowing) ---

interface SpeechRecLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((ev: unknown) => void) | null;
  onerror: ((ev: unknown) => void) | null;
  onend: (() => void) | null;
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as Record<string, unknown>;
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function startSpeechRecognition(callbacks: {
  onInterim?: (text: string) => void;
  onFinal: (text: string) => void;
  onError?: (err: string) => void;
  onEnd?: () => void;
}): (() => void) | null {
  if (!isSpeechRecognitionSupported()) {
    callbacks.onError?.(
      'Trình duyệt này chưa hỗ trợ nhận diện giọng nói. Hãy dùng Chrome/Edge hoặc tự gõ câu bạn đọc để kiểm tra.'
    );
    return null;
  }

  const w = window as unknown as Record<string, new () => SpeechRecLike>;
  const SpeechRec = w.SpeechRecognition || w.webkitSpeechRecognition;
  const rec = new SpeechRec();
  rec.lang = 'en-US';
  rec.interimResults = true;
  rec.continuous = false;
  rec.maxAlternatives = 1;

  let finalText = '';

  rec.onresult = (ev: unknown) => {
    const e = ev as {
      resultIndex: number;
      results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
    };
    let interim = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const transcript = e.results[i][0].transcript;
      if (e.results[i].isFinal) {
        finalText += ' ' + transcript;
      } else {
        interim += transcript;
      }
    }
    if (interim) callbacks.onInterim?.((finalText + ' ' + interim).trim());
    if (finalText.trim()) callbacks.onFinal(finalText.trim());
  };

  rec.onerror = (ev: unknown) => {
    const err = (ev as { error?: string })?.error || 'unknown';
    callbacks.onError?.(
      err === 'not-allowed'
        ? 'Bạn chưa cấp quyền Micro cho trình duyệt.'
        : `Lỗi nhận diện giọng nói (${err}).`
    );
  };

  rec.onend = () => {
    callbacks.onEnd?.();
  };

  rec.start();
  return () => {
    try {
      rec.stop();
    } catch {
      // ignore
    }
  };
}

export interface WordMatch {
  word: string;
  matched: boolean;
}

export function scoreShadowing(
  target: string,
  spoken: string
): { score: number; words: WordMatch[] } {
  const clean = (s: string) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9'\s]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);

  const targetRawWords = target.split(/\s+/).filter(Boolean);
  const targetClean = clean(target);
  const spokenCounts = new Map<string, number>();

  for (const w of clean(spoken)) {
    spokenCounts.set(w, (spokenCounts.get(w) || 0) + 1);
  }

  let matchedCount = 0;
  const words: WordMatch[] = targetRawWords.map((raw) => {
    const normalized = raw.toLowerCase().replace(/[^a-z0-9']/g, '');
    const rem = spokenCounts.get(normalized) || 0;
    const matched = Boolean(normalized) && rem > 0;
    if (matched) {
      spokenCounts.set(normalized, rem - 1);
      matchedCount++;
    }
    return { word: raw, matched };
  });

  const denom = Math.max(1, targetClean.length);
  const score = Math.min(100, Math.round((matchedCount / denom) * 100));
  return { score, words };
}
