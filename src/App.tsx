import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { soundEngine } from './audio/soundEngine';
import { CampusMap } from './components/CampusMap';
import { CharacterStage } from './components/CharacterStage';
import { DialogueBox } from './components/DialogueBox';
import {
  BacklogModal,
  CastDossierModal,
  EndingShowcase,
  EndingsGalleryModal,
  FestivalSelectScreen,
  SaveLoadModal,
  StyleGuideModal,
} from './components/Overlays';
import { SceneCanvas } from './components/SceneCanvas';
import { TitleScreen } from './components/TitleScreen';
import { CHARACTERS, LOCATION_META } from './data/characters';
import { ENDING_LIST, ENDINGS, getCharacterEnding } from './data/endings';
import {
  EVENING_SCENES,
  FESTIVAL_INTRO_SCENE,
  getCharacterEncounterScene,
  MORNING_SCENES,
  PROLOGUE_SCENE,
} from './data/story';
import type {
  BacklogEntry,
  CharacterId,
  DialogueChoice,
  DialogueLine,
  EndingDefinition,
  LocationId,
  MusicMood,
  PlayerStats,
  SaveStateData,
  SceneDefinition,
  ScreenMode,
  StageCharacter,
  ToastNotice,
} from './types/game';
import {
  createInitialAffinities,
  loadAudioPrefs,
  loadAutoState,
  loadManualSlots,
  loadMetCharacters,
  loadUnlockedEndings,
  recordMetCharacters,
  saveAudioPrefs,
  saveAutoState,
  saveManualSlot,
  unlockEnding,
} from './utils/storage';

const DAY_VISITS_PER_AFTERNOON = 2;

export default function App() {
  const [screen, setScreen] = useState<ScreenMode>('title');
  const [playerName, setPlayerName] = useState('Você');
  const [draftName, setDraftName] = useState('');

  // Campaign progression
  const [day, setDay] = useState(1);
  const [phase, setPhase] = useState<SaveStateData['phase']>('prologue');
  const [currentScene, setCurrentScene] = useState<SceneDefinition>(PROLOGUE_SCENE);
  const [lineQueue, setLineQueue] = useState<DialogueLine[]>(PROLOGUE_SCENE.lines);
  const [lineIndex, setLineIndex] = useState(0);
  const [stageChars, setStageChars] = useState<StageCharacter[]>([]);
  const [location, setLocation] = useState<LocationId>('festival');
  const [mood, setMood] = useState<MusicMood>('menu');

  // RPG / Dating Sim state
  const [affinities, setAffinities] = useState<Record<CharacterId, number>>(createInitialAffinities);
  const [stats, setStats] = useState<PlayerStats>({ courage: 1, sensitivity: 1, mystery: 1 });
  const [flags, setFlags] = useState<string[]>([]);
  const [visitedCharacters, setVisitedCharacters] = useState<CharacterId[]>([]);
  const [metCharacters, setMetCharacters] = useState<CharacterId[]>(() => loadMetCharacters());
  const [mapVisitsLeft, setMapVisitsLeft] = useState(DAY_VISITS_PER_AFTERNOON);

  // Meta persistence
  const [autoSave, setAutoSave] = useState<SaveStateData | null>(() => loadAutoState());
  const [manualSlots, setManualSlots] = useState<(SaveStateData | null)[]>(() => loadManualSlots());
  const [unlockedEndings, setUnlockedEndings] = useState<string[]>(() => loadUnlockedEndings());
  const [activeEnding, setActiveEnding] = useState<EndingDefinition | null>(null);

  // Typewriter & UX
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [backlog, setBacklog] = useState<BacklogEntry[]>([]);
  const [toasts, setToasts] = useState<ToastNotice[]>([]);
  const toastIdRef = useRef(0);

  // Modals
  const [openModal, setOpenModal] = useState<
    null | 'cast' | 'endings' | 'style' | 'save' | 'backlog'
  >(null);
  const [castFocus, setCastFocus] = useState<CharacterId | null>(null);

  // Audio prefs
  const [muted, setMuted] = useState<boolean>(() => loadAudioPrefs().muted);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const currentLine = useMemo(() => lineQueue[lineIndex] ?? null, [lineQueue, lineIndex]);

  // Smooth global mouse parallax
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setPointer({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Sync audio mood when state changes
  useEffect(() => {
    soundEngine.setMood(mood);
  }, [mood]);

  const pushToast = useCallback((text: string, accent = '#d4a359') => {
    const id = ++toastIdRef.current;
    setToasts((prev) => [...prev.slice(-2), { id, text, accent }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 1900);
  }, []);

  const toggleMute = useCallback(() => {
    soundEngine.unlockAndStart(mood);
    setMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      saveAudioPrefs({ muted: next, volume: soundEngine.getVolume() });
      return next;
    });
  }, [mood]);

  const buildSaveSnapshot = useCallback(
    (overrides?: Partial<SaveStateData>): SaveStateData => ({
      id: 'auto',
      label: `Dia ${day} · ${currentScene.title}`,
      timestamp: Date.now(),
      playerName,
      day,
      phase,
      sceneId: currentScene.id,
      lineIndex,
      affinities,
      stats,
      flags,
      visitedCharacters,
      metCharacters,
      mapVisitsLeft,
      currentSceneTitle: currentScene.title,
      currentLocation: location,
      activeMood: mood,
      ...overrides,
    }),
    [
      affinities,
      currentScene.id,
      currentScene.title,
      day,
      flags,
      lineIndex,
      location,
      mapVisitsLeft,
      metCharacters,
      mood,
      phase,
      playerName,
      stats,
      visitedCharacters,
    ]
  );

  // Start a specific scene cleanly
  const startScene = useCallback(
    (
      scene: SceneDefinition,
      nextPhase: SaveStateData['phase'],
      nextDay = scene.day,
      nextVisitsLeft = mapVisitsLeft
    ) => {
      setCurrentScene(scene);
      setLineQueue(scene.lines);
      setLineIndex(0);
      setStageChars(scene.lines[0]?.stage ?? []);
      setLocation(scene.lines[0]?.location ?? scene.location);
      setMood(scene.lines[0]?.mood ?? scene.mood);
      setPhase(nextPhase);
      setDay(nextDay);
      setScreen('playing');
      setAutoPlay(false);

      // Save checkpoint automatically
      const snap = buildSaveSnapshot({
        day: nextDay,
        phase: nextPhase,
        sceneId: scene.id,
        lineIndex: 0,
        currentSceneTitle: scene.title,
        currentLocation: scene.location,
        activeMood: scene.mood,
        mapVisitsLeft: nextVisitsLeft,
      });
      saveAutoState(snap);
      setAutoSave(snap);
    },
    [buildSaveSnapshot, mapVisitsLeft]
  );

  // Update stage, mood, SFX, and backlog whenever current line changes
  useEffect(() => {
    if (screen !== 'playing' || !currentLine) return;

    if (currentLine.stage) {
      setStageChars(currentLine.stage);
      const ids = currentLine.stage.map((s) => s.id);
      if (ids.length) {
        setMetCharacters((prev) => {
          const updated = recordMetCharacters([...prev, ...ids]);
          return updated;
        });
      }
    }
    if (currentLine.location) setLocation(currentLine.location);
    if (currentLine.mood) setMood(currentLine.mood);
    if (currentLine.sfx) soundEngine.playSfx(currentLine.sfx);

    const char =
      currentLine.speaker !== 'narrator' && currentLine.speaker !== 'player'
        ? CHARACTERS[currentLine.speaker]
        : null;
    setBacklog((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.text === currentLine.text) return prev;
      return [
        ...prev.slice(-60),
        {
          speakerName: char ? char.name : currentLine.speaker === 'player' ? playerName : '',
          speakerAccent: char ? char.accent : '#d4a359',
          text: currentLine.text,
        },
      ];
    });
  }, [currentLine, playerName, screen]);

  // Typewriter reveal effect
  useEffect(() => {
    if (screen !== 'playing' || !currentLine) return;
    const fullText = currentLine.text;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayedText(fullText);
      setIsTyping(false);
      return;
    }

    setDisplayedText('');
    setIsTyping(true);
    let idx = 0;
    const pitch =
      currentLine.speaker !== 'narrator' && currentLine.speaker !== 'player'
        ? CHARACTERS[currentLine.speaker].voicePitch
        : 0.95;

    const timer = window.setInterval(() => {
      idx += 1;
      setDisplayedText(fullText.slice(0, idx));
      if (idx % 3 === 0 && fullText[idx - 1] !== ' ') {
        soundEngine.playTextTick(pitch);
      }
      if (idx >= fullText.length) {
        window.clearInterval(timer);
        setIsTyping(false);
      }
    }, 21);

    return () => window.clearInterval(timer);
  }, [currentLine, lineIndex, screen]);

  const finishCurrentScene = useCallback(() => {
    if (phase === 'prologue') {
      setMapVisitsLeft(DAY_VISITS_PER_AFTERNOON);
      setPhase('map');
      setLocation('courtyard');
      setMood('sunset');
      setScreen('map');
      return;
    }
    if (phase === 'morning') {
      setMapVisitsLeft(DAY_VISITS_PER_AFTERNOON);
      setPhase('map');
      setMood('sunset');
      setScreen('map');
      return;
    }
    if (phase === 'map') {
      // Returned from a character encounter scene
      if (mapVisitsLeft > 0) {
        setScreen('map');
        setMood('sunset');
      } else {
        const evScene = EVENING_SCENES[day];
        if (evScene) {
          startScene(evScene, 'evening', day, 0);
        } else {
          startScene(FESTIVAL_INTRO_SCENE, 'festival', 5, 0);
        }
      }
      return;
    }
    if (phase === 'evening') {
      const nextDay = day + 1;
      if (nextDay <= 4) {
        const mScene = MORNING_SCENES[nextDay];
        startScene(mScene, 'morning', nextDay, DAY_VISITS_PER_AFTERNOON);
      } else {
        startScene(FESTIVAL_INTRO_SCENE, 'festival', 5, 0);
      }
      return;
    }
    if (phase === 'festival') {
      setLocation('festival');
      setMood('festival');
      setScreen('festival_select');
    }
  }, [day, mapVisitsLeft, phase, startScene]);

  const handleAdvance = useCallback(() => {
    if (screen !== 'playing' || !currentLine || openModal) return;
    soundEngine.unlockAndStart(mood);

    if (isTyping) {
      setDisplayedText(currentLine.text);
      setIsTyping(false);
      return;
    }
    if (currentLine.choices && currentLine.choices.length > 0) {
      return;
    }
    soundEngine.playPageFlip();
    if (lineIndex + 1 < lineQueue.length) {
      setLineIndex((i) => i + 1);
    } else {
      finishCurrentScene();
    }
  }, [currentLine, finishCurrentScene, isTyping, lineIndex, lineQueue.length, mood, openModal, screen]);

  // Auto-play progression
  useEffect(() => {
    if (!autoPlay || screen !== 'playing' || isTyping || openModal) return;
    if (currentLine?.choices && currentLine.choices.length > 0) return;
    const t = window.setTimeout(() => {
      handleAdvance();
    }, 1800);
    return () => window.clearTimeout(t);
  }, [autoPlay, currentLine, handleAdvance, isTyping, openModal, screen]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && openModal) {
        setOpenModal(null);
        return;
      }
      if (screen === 'playing' && !openModal && (e.key === ' ' || e.key === 'Enter')) {
        if (document.activeElement?.tagName === 'BUTTON') return;
        e.preventDefault();
        handleAdvance();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleAdvance, openModal, screen]);

  const handleChoose = useCallback(
    (choice: DialogueChoice) => {
      soundEngine.unlockAndStart(mood);
      soundEngine.playUiClick();

      // Apply effects
      if (choice.effect?.affinity) {
        setAffinities((prev) => {
          const next = { ...prev };
          Object.entries(choice.effect!.affinity!).forEach(([id, delta]) => {
            const cId = id as CharacterId;
            next[cId] = Math.max(0, (next[cId] ?? 0) + (delta ?? 0));
            if (delta && delta > 0) {
              pushToast(`+${delta} Afeto · ${CHARACTERS[cId].shortName}`, CHARACTERS[cId].accent);
            }
          });
          return next;
        });
      }
      if (choice.effect?.stats) {
        setStats((prev) => {
          const next = {
            courage: prev.courage + (choice.effect!.stats!.courage ?? 0),
            sensitivity: prev.sensitivity + (choice.effect!.stats!.sensitivity ?? 0),
            mystery: prev.mystery + (choice.effect!.stats!.mystery ?? 0),
          };
          if (choice.effect!.stats!.courage) {
            pushToast(`+${choice.effect!.stats!.courage} Coragem`, '#d97706');
          }
          if (choice.effect!.stats!.sensitivity) {
            pushToast(`+${choice.effect!.stats!.sensitivity} Sensibilidade`, '#c85a4a');
          }
          if (choice.effect!.stats!.mystery) {
            pushToast(`+${choice.effect!.stats!.mystery} Mistério`, '#4e79a7');
          }
          return next;
        });
      }
      if (choice.effect?.flag) {
        setFlags((prev) => (prev.includes(choice.effect!.flag!) ? prev : [...prev, choice.effect!.flag!]));
      }

      // Inject response lines right after the current choice line
      const before = lineQueue.slice(0, lineIndex + 1);
      const after = lineQueue.slice(lineIndex + 1);
      const merged = [...before, ...choice.response, ...after];
      setLineQueue(merged);
      setLineIndex(lineIndex + 1);
    },
    [lineIndex, lineQueue, mood, pushToast]
  );

  const handleStartNewGame = () => {
    soundEngine.unlockAndStart('morning');
    soundEngine.playUiClick();
    setScreen('name_input');
  };

  const confirmStartNewGame = () => {
    const cleanName = draftName.trim() || 'Você';
    setPlayerName(cleanName);
    setAffinities(createInitialAffinities());
    setStats({ courage: 1, sensitivity: 1, mystery: 1 });
    setFlags([]);
    setVisitedCharacters([]);
    setBacklog([]);
    setMapVisitsLeft(DAY_VISITS_PER_AFTERNOON);
    setActiveEnding(null);
    startScene(PROLOGUE_SCENE, 'prologue', 1, DAY_VISITS_PER_AFTERNOON);
  };

  const restoreSave = useCallback((save: SaveStateData) => {
    soundEngine.unlockAndStart(save.activeMood);
    soundEngine.playUiClick();
    setPlayerName(save.playerName);
    setDay(save.day);
    setPhase(save.phase);
    setAffinities(save.affinities);
    setStats(save.stats);
    setFlags(save.flags);
    setVisitedCharacters(save.visitedCharacters);
    setMetCharacters(save.metCharacters);
    setMapVisitsLeft(save.mapVisitsLeft);
    setLocation(save.currentLocation);
    setMood(save.activeMood);
    setOpenModal(null);

    if (save.phase === 'map') {
      setScreen('map');
      return;
    }
    if (save.phase === 'festival') {
      startScene(FESTIVAL_INTRO_SCENE, 'festival', 5, 0);
      return;
    }
    if (save.phase === 'prologue') {
      startScene(PROLOGUE_SCENE, 'prologue', 1, save.mapVisitsLeft);
      return;
    }
    if (save.phase === 'morning' && MORNING_SCENES[save.day]) {
      startScene(MORNING_SCENES[save.day], 'morning', save.day, save.mapVisitsLeft);
      return;
    }
    if (save.phase === 'evening' && EVENING_SCENES[save.day]) {
      startScene(EVENING_SCENES[save.day], 'evening', save.day, 0);
      return;
    }
    startScene(PROLOGUE_SCENE, 'prologue', 1, DAY_VISITS_PER_AFTERNOON);
  }, [startScene]);

  const handleVisitLocation = (locId: LocationId, charId: CharacterId) => {
    soundEngine.unlockAndStart('sunset');
    soundEngine.playUiClick();
    const already = visitedCharacters.includes(charId);
    const nextLeft = Math.max(0, mapVisitsLeft - 1);
    setMapVisitsLeft(nextLeft);
    if (!already) {
      setVisitedCharacters((prev) => [...prev, charId]);
    }
    const scene = getCharacterEncounterScene(charId, day, locId, already);
    startScene(scene, 'map', day, nextLeft);
  };

  const handleSkipToEvening = () => {
    soundEngine.playUiClick();
    const evScene = EVENING_SCENES[day];
    if (evScene) {
      startScene(evScene, 'evening', day, 0);
    } else {
      startScene(FESTIVAL_INTRO_SCENE, 'festival', 5, 0);
    }
  };

  const triggerEnding = (ending: EndingDefinition) => {
    soundEngine.playSfx('chime');
    const nextUnlocked = unlockEnding(ending.id);
    setUnlockedEndings(nextUnlocked);
    setActiveEnding(ending);
    setLocation(ending.location);
    setMood(ending.mood);
    setScreen('ending');
    setOpenModal(null);
  };

  const handlePickFestivalChar = (charId: CharacterId) => {
    const aff = affinities[charId] ?? 0;
    if (aff >= 3) {
      triggerEnding(getCharacterEnding(charId));
    } else {
      triggerEnding(ENDINGS.end_solo);
    }
  };

  const handleSaveManual = (slotIndex: number) => {
    const snap = buildSaveSnapshot();
    const nextSlots = saveManualSlot(slotIndex, snap);
    setManualSlots(nextSlots);
    pushToast(`Jogo salvo no espaço 0${slotIndex + 1}`, '#d4a359');
  };

  const locMeta = LOCATION_META[location];

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#0d0f18] text-[#f5efe6]">
      {/* Animated Canvas Backdrop */}
      <SceneCanvas location={location} pointerX={pointer.x} pointerY={pointer.y} />

      {/* Subtle Paper Grain Texture */}
      <div aria-hidden="true" className="paper-grain pointer-events-none fixed inset-0 z-[2]" />

      {/* Floating Affinity / Stat Toast Feedback */}
      <div className="pointer-events-none fixed right-6 top-16 z-40 flex flex-col items-end gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="anim-toast rounded-lg border border-[#f5efe6]/18 bg-[#121523]/92 px-3.5 py-2 text-xs font-medium shadow-lg backdrop-blur-md"
            style={{ color: t.accent }}
          >
            {t.text}
          </div>
        ))}
      </div>

      {/* Minimal Top HUD (Active Gameplay, Map, Festival Select) */}
      {(screen === 'playing' || screen === 'map' || screen === 'festival_select') && (
        <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-4 border-b border-[#f5efe6]/10 bg-[#0d0f18]/52 px-5 py-3 backdrop-blur-md sm:px-8">
          <div className="flex min-w-0 items-center gap-2.5 text-xs text-[#f5efe6]/82">
            <span className="font-mono-num text-[#d4a359] whitespace-nowrap">Dia {day}/5</span>
            <span aria-hidden="true">·</span>
            <span className="truncate font-display text-sm text-[#f5efe6]">
              {screen === 'map'
                ? 'Tempo Livre'
                : screen === 'festival_select'
                ? 'Noite das Lanternas'
                : currentScene.title}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden truncate text-[#f5efe6]/56 sm:inline">{locMeta.name}</span>
          </div>

          <div className="hidden items-center gap-4 text-[11px] text-[#f5efe6]/68 md:flex">
            <span>
              Coragem <strong className="font-mono-num text-[#f5efe6]">{stats.courage}</strong>
            </span>
            <span>
              Sensibilidade{' '}
              <strong className="font-mono-num text-[#f5efe6]">{stats.sensitivity}</strong>
            </span>
            <span>
              Mistério <strong className="font-mono-num text-[#f5efe6]">{stats.mystery}</strong>
            </span>
          </div>
        </header>
      )}

      {/* Screens */}
      {screen === 'title' && (
        <TitleScreen
          hasSave={autoSave !== null}
          unlockedEndingsCount={unlockedEndings.length}
          totalEndingsCount={ENDING_LIST.length}
          muted={muted}
          pointerX={pointer.x}
          pointerY={pointer.y}
          onNewGame={handleStartNewGame}
          onContinue={() => autoSave && restoreSave(autoSave)}
          onOpenCast={(focusChar) => {
            setCastFocus(focusChar ?? null);
            setOpenModal('cast');
          }}
          onOpenEndings={() => setOpenModal('endings')}
          onOpenStyleGuide={() => setOpenModal('style')}
          onToggleMute={toggleMute}
        />
      )}

      {screen === 'name_input' && (
        <div className="relative z-30 flex h-full w-full items-center justify-center px-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              confirmStartNewGame();
            }}
            className="anim-scene-fade w-full max-w-md rounded-2xl border border-[#f5efe6]/18 bg-[#0f121e]/88 p-8 backdrop-blur-md shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)]"
          >
            <p className="text-xs text-[#d4a359]">Novo começo · Colégio Mirante</p>
            <h2 className="font-display mt-1.5 text-3xl text-[#f5efe6]">
              Qual é o seu nome?
            </h2>
            <p className="mt-2 text-sm text-[#f5efe6]/68">
              É assim que os colegas e o caderno do festival vão se lembrar de você.
            </p>
            <input
              type="text"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              maxLength={24}
              placeholder="Digite seu nome (ou deixe em branco)"
              autoFocus
              className="mt-5 h-12 w-full rounded-lg border border-[#f5efe6]/20 bg-[#171b2d] px-4 text-sm text-[#f5efe6] placeholder:text-[#f5efe6]/38 focus:border-[#d4a359] focus:outline-none focus:ring-2 focus:ring-[#d4a359]/35"
            />
            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setScreen('title')}
                className="h-11 rounded-lg border border-[#f5efe6]/18 px-5 text-xs text-[#f5efe6]/76 transition-colors hover:text-[#fff9f2]"
              >
                Voltar
              </button>
              <button
                type="submit"
                className="h-11 flex-1 rounded-lg bg-[#c85a4a] px-6 text-sm font-semibold text-[#fff9f2] transition-colors hover:bg-[#d66656]"
              >
                Entrar no pátio
              </button>
            </div>
          </form>
        </div>
      )}

      {screen === 'playing' && currentLine && (
        <>
          <CharacterStage
            characters={stageChars}
            speaker={currentLine.speaker}
            speakerEmotion={currentLine.emotion}
            pointerX={pointer.x}
            pointerY={pointer.y}
          />
          <DialogueBox
            speaker={currentLine.speaker}
            playerName={playerName}
            displayedText={displayedText}
            isTyping={isTyping}
            choices={currentLine.choices}
            stats={stats}
            autoPlay={autoPlay}
            muted={muted}
            onAdvance={handleAdvance}
            onChoose={handleChoose}
            onToggleAuto={() => setAutoPlay((a) => !a)}
            onOpenBacklog={() => setOpenModal('backlog')}
            onOpenSave={() => setOpenModal('save')}
            onOpenCast={() => {
              setCastFocus(
                currentLine.speaker !== 'narrator' && currentLine.speaker !== 'player'
                  ? currentLine.speaker
                  : null
              );
              setOpenModal('cast');
            }}
            onToggleMute={toggleMute}
            onBackTitle={() => {
              setMood('menu');
              setLocation('festival');
              setScreen('title');
            }}
          />
        </>
      )}

      {screen === 'map' && (
        <CampusMap
          day={day}
          visitsLeft={mapVisitsLeft}
          affinities={affinities}
          visitedCharacters={visitedCharacters}
          onVisit={handleVisitLocation}
          onSkipToEvening={handleSkipToEvening}
        />
      )}

      {screen === 'festival_select' && (
        <FestivalSelectScreen
          affinities={affinities}
          onPickCharacter={handlePickFestivalChar}
          onPickEnsemble={() => triggerEnding(ENDINGS.end_true_ensemble)}
          onPickSolo={() => triggerEnding(ENDINGS.end_solo)}
        />
      )}

      {screen === 'ending' && activeEnding && (
        <EndingShowcase
          ending={activeEnding}
          unlockedCount={unlockedEndings.length}
          onRestart={() => {
            setScreen('name_input');
            setActiveEnding(null);
          }}
          onOpenGallery={() => setOpenModal('endings')}
          onBackTitle={() => {
            setLocation('festival');
            setMood('menu');
            setScreen('title');
          }}
        />
      )}

      {/* Modals */}
      {openModal === 'cast' && (
        <CastDossierModal
          initialChar={castFocus}
          affinities={affinities}
          onClose={() => setOpenModal(null)}
        />
      )}
      {openModal === 'endings' && (
        <EndingsGalleryModal
          unlockedEndings={unlockedEndings}
          onReplayEnding={(end) => {
            setActiveEnding(end);
            setLocation(end.location);
            setMood(end.mood);
            setScreen('ending');
            setOpenModal(null);
          }}
          onClose={() => setOpenModal(null)}
        />
      )}
      {openModal === 'style' && <StyleGuideModal onClose={() => setOpenModal(null)} />}
      {openModal === 'save' && (
        <SaveLoadModal
          manualSlots={manualSlots}
          canSave={screen === 'playing' || screen === 'map'}
          onSaveSlot={handleSaveManual}
          onLoadSlot={restoreSave}
          onClose={() => setOpenModal(null)}
        />
      )}
      {openModal === 'backlog' && (
        <BacklogModal entries={backlog} onClose={() => setOpenModal(null)} />
      )}
    </div>
  );
}
