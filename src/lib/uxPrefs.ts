export type UxTheme = 'light' | 'sepia' | 'dark';
export type FontScale = 'normal' | 'large';

export interface UxPrefs {
  theme: UxTheme;
  fontScale: FontScale;
  soundEnabled: boolean;
  autoPlayVocabAudio: boolean;
  collapsedStrategyParts: number[];
}

const UX_PREFS_KEY = 'toeic_sprint_ux_prefs_v1';

export function createDefaultUxPrefs(): UxPrefs {
  return {
    theme: 'light',
    fontScale: 'normal',
    soundEnabled: true,
    autoPlayVocabAudio: false,
    collapsedStrategyParts: [],
  };
}

export function loadUxPrefs(): UxPrefs {
  try {
    const raw = localStorage.getItem(UX_PREFS_KEY);
    if (!raw) return createDefaultUxPrefs();
    const parsed = JSON.parse(raw) as Partial<UxPrefs>;
    return {
      ...createDefaultUxPrefs(),
      ...parsed,
      collapsedStrategyParts: Array.isArray(parsed.collapsedStrategyParts)
        ? parsed.collapsedStrategyParts
        : [],
    };
  } catch {
    return createDefaultUxPrefs();
  }
}

export function saveUxPrefs(prefs: UxPrefs): void {
  try {
    localStorage.setItem(UX_PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // ignore storage quota errors
  }
}

export function applyUxPrefsToDom(prefs: UxPrefs): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.dataset.theme = prefs.theme;
  root.dataset.fontScale = prefs.fontScale;
}

export function cycleTheme(current: UxTheme): UxTheme {
  if (current === 'light') return 'sepia';
  if (current === 'sepia') return 'dark';
  return 'light';
}
