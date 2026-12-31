export type ViewId =
  | 'home'
  | 'story'
  | 'prep'
  | 'episodes'
  | 'shoot'
  | 'scripts'
  | 'publish'
  | 'coverage';

export interface ViewSpec {
  id: ViewId;
  label: string;
  anchor: string;
}

export const VIEWS: ViewSpec[] = [
  { id: 'home', label: 'الرئيسية', anchor: 'guide' },
  { id: 'story', label: 'القصة', anchor: 'story-guide' },
  { id: 'prep', label: 'التجهيز', anchor: 'set-design' },
  { id: 'episodes', label: 'الحلقات', anchor: 'episodes-guide' },
  { id: 'shoot', label: 'التصوير', anchor: 'storyboard' },
  { id: 'scripts', label: 'السيناريو', anchor: 'scripts' },
  { id: 'publish', label: 'النشر', anchor: 'hooks' },
  { id: 'coverage', label: 'تغطية 3 أيام', anchor: 'coverage' },
];

const ANCHOR_TO_VIEW: Record<string, ViewId> = {
  guide: 'home',
  home: 'home',
  'story-guide': 'story',
  prep: 'prep',
  'set-design': 'prep',
  production: 'prep',
  'episodes-guide': 'episodes',
  shoot: 'shoot',
  storyboard: 'shoot',
  scripts: 'scripts',
  leaders: 'scripts',
  publish: 'publish',
  hooks: 'publish',
  poster: 'publish',
  coverage: 'coverage',
};

export const GUIDE_HASHES = new Set<string>(Object.keys(ANCHOR_TO_VIEW));

export function isGuideHash(rawHash: string): boolean {
  const clean = rawHash.replace(/^#/, '').trim();
  return GUIDE_HASHES.has(clean);
}

export function viewForHash(rawHash: string): ViewId {
  const clean = rawHash.replace(/^#/, '').trim();
  if (!clean) return 'home';
  return ANCHOR_TO_VIEW[clean] ?? 'home';
}

export const SHOT_STORAGE_KEY = 'mozaik_storyboard_checked_v2';
export const DECISIONS_STORAGE_KEY = 'mosaic_3day_decisions_v1';
export const SHOTS_UPDATED_EVENT = 'mosaic:shots-updated';

export function readCheckedMap(key: string): Record<string, boolean> {
  try {
    const saved = window.localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

export function writeCheckedMap(key: string, value: Record<string, boolean>): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    if (key === SHOT_STORAGE_KEY) {
      window.dispatchEvent(new Event(SHOTS_UPDATED_EVENT));
    }
  } catch {
    // Ignore storage quota errors
  }
}
