import { useState } from 'react';
import { CHARACTERS } from '../data/characters';
import type { CharacterId, Emotion, StageCharacter } from '../types/game';

interface CharacterPortraitCardProps {
  characterId: CharacterId;
  active?: boolean;
  emotion?: Emotion;
  enterClass?: string;
  pointerX?: number;
  pointerY?: number;
  className?: string;
  showCaption?: boolean;
}

export function CharacterPortraitImg({
  characterId,
  className = '',
}: {
  characterId: CharacterId;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const char = CHARACTERS[characterId];

  if (failed) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-[#232638] to-[#12141f] font-display text-4xl text-[#f5efe6]/70 ${className}`}
      >
        {char.shortName.slice(0, 2)}
      </div>
    );
  }

  return (
    <img
      src={char.image}
      alt={char.name}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover select-none ${className}`}
      style={{
        objectPosition: char.objectPosition,
        transform: char.cropScale ? `scale(${char.cropScale})` : undefined,
        transformOrigin: char.objectPosition,
      }}
    />
  );
}

function CharacterSpriteSlot({
  characterId,
  active,
  emotion = 'calm',
  enterClass = 'anim-enter-center',
  pointerX = 0,
  pointerY = 0,
  multiCount = 1,
}: CharacterPortraitCardProps & { multiCount?: number }) {
  const char = CHARACTERS[characterId];
  const emoClass =
    emotion === 'happy'
      ? 'anim-emo-happy'
      : emotion === 'surprised'
      ? 'anim-emo-surprised'
      : emotion === 'sad'
      ? 'anim-emo-sad'
      : emotion === 'tease'
      ? 'anim-emo-tease'
      : emotion === 'blush'
      ? 'anim-emo-blush'
      : '';

  const tiltX = active ? pointerX * 9 : pointerX * 4;
  const tiltY = active ? pointerY * 5 : pointerY * 2.5;
  const scaleFactor = active ? (multiCount === 1 ? 1.02 : 1.0) : 0.91;

  return (
    <div
      className={`relative transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${enterClass}`}
      style={{
        transform: `translate3d(${tiltX}px, ${tiltY}px, 0) scale(${scaleFactor})`,
        opacity: active ? 1 : 0.56,
        filter: active ? 'none' : 'brightness(0.76) saturate(0.78)',
        zIndex: active ? 20 : 10,
      }}
    >
      <div className="anim-breathe">
        <div className={emoClass}>
          {/* Atmospheric colored rim glow behind portrait plate */}
          <div
            className="pointer-events-none absolute -inset-6 rounded-[28px] opacity-60 blur-3xl transition-opacity duration-500"
            style={{
              background: `radial-gradient(circle, ${char.accentSoft} 0%, transparent 72%)`,
              opacity: active ? 0.95 : 0.25,
            }}
          />

          {/* Editorial Zine Portrait Frame */}
          <div
            className="relative overflow-hidden rounded-[22px] bg-[#161926] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.85)]"
            style={{
              width:
                multiCount === 1
                  ? 'clamp(250px, 28vw, 390px)'
                  : multiCount === 2
                  ? 'clamp(190px, 23vw, 320px)'
                  : 'clamp(150px, 19vw, 255px)',
              height:
                multiCount === 1
                  ? 'clamp(330px, 58vh, 520px)'
                  : multiCount === 2
                  ? 'clamp(270px, 52vh, 455px)'
                  : 'clamp(230px, 46vh, 390px)',
              boxShadow: active
                ? `0 28px 70px -18px rgba(0,0,0,0.85), 0 0 0 1px ${char.accent}66`
                : '0 18px 45px -18px rgba(0,0,0,0.75), 0 0 0 1px rgba(245,239,230,0.12)',
            }}
          >
            <CharacterPortraitImg characterId={characterId} />

            {/* Subtle blush atmospheric overlay */}
            {emotion === 'blush' && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 42%, rgba(226, 98, 120, 0.24) 0%, transparent 65%)',
                }}
              />
            )}

            {/* Subtle bottom vignette matching editorial aesthetic */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(13,15,24,0.06) 0%, rgba(13,15,24,0) 48%, rgba(13,15,24,0.68) 100%)',
              }}
            />

            {/* Minimal unboxed name imprint at bottom of active portrait when multi-character */}
            <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
              <span className="font-display text-sm tracking-tight text-[#f5efe6]/90 drop-shadow">
                {char.shortName}
              </span>
              <span className="text-[11px] text-[#f5efe6]/65 drop-shadow whitespace-nowrap">
                {char.className}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CharacterStageProps {
  characters: StageCharacter[];
  speaker: CharacterId | 'player' | 'narrator';
  speakerEmotion?: Emotion;
  pointerX: number;
  pointerY: number;
}

export function CharacterStage({
  characters,
  speaker,
  speakerEmotion,
  pointerX,
  pointerY,
}: CharacterStageProps) {
  if (!characters.length) return null;

  const sorted = [...characters].sort((a, b) => {
    const order = { left: 0, center: 1, right: 2 };
    return order[a.position] - order[b.position];
  });

  return (
    <div className="pointer-events-none fixed inset-x-0 top-14 bottom-48 z-10 flex items-end justify-center gap-4 px-4 sm:bottom-52 sm:gap-8 sm:px-8">
      {sorted.map((item) => {
        const isSpeaking = speaker === item.id;
        const emotion = isSpeaking ? speakerEmotion ?? item.emotion ?? 'calm' : item.emotion ?? 'calm';
        const enterClass =
          item.position === 'left'
            ? 'anim-enter-left'
            : item.position === 'right'
            ? 'anim-enter-right'
            : 'anim-enter-center';
        return (
          <CharacterSpriteSlot
            key={item.id}
            characterId={item.id}
            active={isSpeaking || speaker === 'narrator' || speaker === 'player'}
            emotion={emotion}
            enterClass={enterClass}
            pointerX={pointerX}
            pointerY={pointerY}
            multiCount={sorted.length}
          />
        );
      })}
    </div>
  );
}
