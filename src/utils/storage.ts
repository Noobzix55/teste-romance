import type { CharacterId, SaveStateData } from '../types/game';

const STORAGE_KEYS = {
  AUTO_SAVE: 'entre_linhas_auto_save_v1',
  MANUAL_SLOTS: 'entre_linhas_manual_slots_v1',
  UNLOCKED_ENDINGS: 'entre_linhas_endings_v1',
  MET_CHARACTERS: 'entre_linhas_met_v1',
  AUDIO: 'entre_linhas_audio_v1',
};

const ALL_IDS: CharacterId[] = [
  'amora',
  'hana',
  'bia',
  'kira',
  'renato',
  'teo',
  'maite',
  'dalia',
  'iara',
  'clarice',
  'soraia',
  'scarlett',
  'livia',
];

export const createInitialAffinities = (): Record<CharacterId, number> => {
  const map = {} as Record<CharacterId, number>;
  ALL_IDS.forEach((id) => {
    map[id] = 0;
  });
  return map;
};

export const saveAutoState = (data: SaveStateData): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.AUTO_SAVE, JSON.stringify(data));
  } catch {
    // ignore storage quota errors gracefully
  }
};

export const loadAutoState = (): SaveStateData | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.AUTO_SAVE);
    if (!raw) return null;
    return JSON.parse(raw) as SaveStateData;
  } catch {
    return null;
  }
};

export const loadManualSlots = (): (SaveStateData | null)[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MANUAL_SLOTS);
    if (!raw) return [null, null, null];
    const parsed = JSON.parse(raw) as (SaveStateData | null)[];
    return [parsed[0] ?? null, parsed[1] ?? null, parsed[2] ?? null];
  } catch {
    return [null, null, null];
  }
};

export const saveManualSlot = (slotIndex: number, data: SaveStateData): (SaveStateData | null)[] => {
  const slots = loadManualSlots();
  slots[slotIndex] = { ...data, id: `slot_${slotIndex}`, timestamp: Date.now() };
  try {
    localStorage.setItem(STORAGE_KEYS.MANUAL_SLOTS, JSON.stringify(slots));
  } catch {
    // ignore
  }
  return slots;
};

export const loadUnlockedEndings = (): string[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.UNLOCKED_ENDINGS);
    if (!raw) return [];
    return JSON.parse(raw) as string[];
  } catch {
    return [];
  }
};

export const unlockEnding = (endingId: string): string[] => {
  const current = new Set(loadUnlockedEndings());
  current.add(endingId);
  const next = Array.from(current);
  try {
    localStorage.setItem(STORAGE_KEYS.UNLOCKED_ENDINGS, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
};

export const loadMetCharacters = (): CharacterId[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MET_CHARACTERS);
    if (!raw) return [];
    return JSON.parse(raw) as CharacterId[];
  } catch {
    return [];
  }
};

export const recordMetCharacters = (ids: CharacterId[]): CharacterId[] => {
  const current = new Set(loadMetCharacters());
  ids.forEach((id) => current.add(id));
  const next = Array.from(current);
  try {
    localStorage.setItem(STORAGE_KEYS.MET_CHARACTERS, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
};

export const loadAudioPrefs = (): { muted: boolean; volume: number } => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.AUDIO);
    if (!raw) return { muted: false, volume: 0.55 };
    return JSON.parse(raw) as { muted: boolean; volume: number };
  } catch {
    return { muted: false, volume: 0.55 };
  }
};

export const saveAudioPrefs = (prefs: { muted: boolean; volume: number }): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.AUDIO, JSON.stringify(prefs));
  } catch {
    // ignore
  }
};
