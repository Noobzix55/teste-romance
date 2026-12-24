export type LocationId =
  | 'courtyard'
  | 'library'
  | 'rooftop'
  | 'studio'
  | 'atelier'
  | 'greenhouse'
  | 'festival';

export type MusicMood =
  | 'menu'
  | 'morning'
  | 'sunset'
  | 'tension'
  | 'romance'
  | 'festival'
  | 'ending';

export type CharacterId =
  | 'amora'
  | 'hana'
  | 'bia'
  | 'kira'
  | 'renato'
  | 'teo'
  | 'maite'
  | 'dalia'
  | 'iara'
  | 'clarice'
  | 'soraia'
  | 'scarlett'
  | 'livia';

export type Emotion = 'calm' | 'happy' | 'blush' | 'surprised' | 'sad' | 'tease';

export type CharacterPosition = 'left' | 'center' | 'right';

export type StatKey = 'courage' | 'sensitivity' | 'mystery';

export type ScreenMode =
  | 'title'
  | 'name_input'
  | 'playing'
  | 'map'
  | 'festival_select'
  | 'ending';

export interface CharacterProfile {
  id: CharacterId;
  name: string;
  shortName: string;
  className: string;
  club: string;
  archetype: string;
  accent: string;
  accentSoft: string;
  image: string;
  objectPosition: string;
  cropScale?: number;
  voicePitch: number;
  favoriteLocation: LocationId;
  personality: string[];
  artStyleNote: string;
  quote: string;
  backstory: string;
  giftHint: string;
}

export interface StageCharacter {
  id: CharacterId;
  position: CharacterPosition;
  emotion?: Emotion;
}

export interface StatDelta {
  courage?: number;
  sensitivity?: number;
  mystery?: number;
}

export interface ChoiceEffect {
  affinity?: Partial<Record<CharacterId, number>>;
  stats?: StatDelta;
  flag?: string;
}

export interface DialogueChoice {
  id: string;
  text: string;
  sublabel?: string;
  effect?: ChoiceEffect;
  response: DialogueLine[];
  requiresStat?: { stat: StatKey; min: number };
}

export interface DialogueLine {
  speaker: CharacterId | 'player' | 'narrator';
  text: string;
  emotion?: Emotion;
  stage?: StageCharacter[];
  location?: LocationId;
  mood?: MusicMood;
  sfx?: 'chime' | 'heart' | 'tension' | 'page';
  choices?: DialogueChoice[];
}

export interface SceneDefinition {
  id: string;
  title: string;
  location: LocationId;
  mood: MusicMood;
  day: number;
  period: 'Manhã' | 'Tarde' | 'Entardecer' | 'Noite';
  lines: DialogueLine[];
  featuredCharacter?: CharacterId;
}

export interface EndingDefinition {
  id: string;
  title: string;
  subtitle: string;
  characterId?: CharacterId;
  kind: 'romance' | 'true' | 'solo';
  location: LocationId;
  mood: MusicMood;
  accent: string;
  epilogue: string[];
  unlockHint: string;
}

export interface PlayerStats {
  courage: number;
  sensitivity: number;
  mystery: number;
}

export interface BacklogEntry {
  speakerName: string;
  speakerAccent: string;
  text: string;
}

export interface SaveStateData {
  id: string;
  label: string;
  timestamp: number;
  playerName: string;
  day: number;
  phase: 'prologue' | 'morning' | 'map' | 'evening' | 'festival' | 'ending';
  sceneId: string;
  lineIndex: number;
  affinities: Record<CharacterId, number>;
  stats: PlayerStats;
  flags: string[];
  visitedCharacters: CharacterId[];
  metCharacters: CharacterId[];
  mapVisitsLeft: number;
  currentSceneTitle: string;
  currentLocation: LocationId;
  activeMood: MusicMood;
}

export interface ToastNotice {
  id: number;
  text: string;
  accent: string;
}
