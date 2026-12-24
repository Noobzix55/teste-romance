import { BookOpen, FastForward, Home, Save, Users, Volume2, VolumeX } from 'lucide-react';
import { CHARACTERS } from '../data/characters';
import type { CharacterId, DialogueChoice, PlayerStats } from '../types/game';

interface DialogueBoxProps {
  speaker: CharacterId | 'player' | 'narrator';
  playerName: string;
  displayedText: string;
  isTyping: boolean;
  choices?: DialogueChoice[];
  stats: PlayerStats;
  autoPlay: boolean;
  muted: boolean;
  onAdvance: () => void;
  onChoose: (choice: DialogueChoice) => void;
  onToggleAuto: () => void;
  onOpenBacklog: () => void;
  onOpenSave: () => void;
  onOpenCast: () => void;
  onToggleMute: () => void;
  onBackTitle: () => void;
}

export function DialogueBox({
  speaker,
  playerName,
  displayedText,
  isTyping,
  choices,
  stats,
  autoPlay,
  muted,
  onAdvance,
  onChoose,
  onToggleAuto,
  onOpenBacklog,
  onOpenSave,
  onOpenCast,
  onToggleMute,
  onBackTitle,
}: DialogueBoxProps) {
  const isCharacter = speaker !== 'narrator' && speaker !== 'player';
  const char = isCharacter ? CHARACTERS[speaker] : null;
  const speakerName = char ? char.name : speaker === 'player' ? playerName : '';
  const speakerAccent = char ? char.accent : '#d4a359';
  const showChoices = !isTyping && choices && choices.length > 0;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex flex-col items-center px-3 pb-3 sm:px-6 sm:pb-5">
      {/* Impactful Branching Choices */}
      {showChoices && (
        <div
          className="mb-3 flex w-full max-w-3xl flex-col gap-2.5 sm:mb-4"
          role="group"
          aria-label="Escolhas de diálogo"
        >
          {choices.map((choice, idx) => {
            const locked =
              choice.requiresStat && stats[choice.requiresStat.stat] < choice.requiresStat.min;
            return (
              <button
                key={choice.id}
                type="button"
                disabled={locked}
                onClick={() => onChoose(choice)}
                className="group relative flex w-full flex-col items-start rounded-xl border border-[#f5efe6]/20 bg-[#111420]/90 px-5 py-3.5 text-left backdrop-blur-md shadow-[0_14px_38px_-14px_rgba(0,0,0,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d4a359]/80 hover:bg-[#191d2e]/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a359] disabled:opacity-45 disabled:hover:translate-y-0"
                style={{
                  animation: `titleSlideUp 320ms cubic-bezier(0.16, 1, 0.3, 1) ${idx * 65}ms both`,
                }}
              >
                <div className="flex w-full items-center justify-between gap-4">
                  <span className="text-[14px] font-medium leading-snug text-[#f5efe6] group-hover:text-[#fffaf2] sm:text-[15px]">
                    {choice.text}
                  </span>
                  <span className="font-mono-num text-[11px] text-[#d4a359]/80 shrink-0">
                    0{idx + 1}
                  </span>
                </div>
                {choice.sublabel && (
                  <span className="mt-1 text-[11px] tracking-wide text-[#f5efe6]/58 group-hover:text-[#d4a359]">
                    {choice.sublabel}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Main Dialogue Panel */}
      <div className="relative w-full max-w-4xl">
        {/* Speaker Nameplate */}
        {speakerName && (
          <div className="relative z-10 ml-4 -mb-3 inline-flex items-baseline gap-2.5 rounded-t-lg border border-b-0 border-[#f5efe6]/18 bg-[#121523]/96 px-4 py-1.5 backdrop-blur-md">
            <span
              className="font-display text-base font-medium sm:text-lg"
              style={{ color: char ? '#fff8f0' : '#d4a359' }}
            >
              {speakerName}
            </span>
            {char && (
              <span className="hidden text-[11px] sm:inline" style={{ color: char.accent }}>
                {char.archetype}
              </span>
            )}
          </div>
        )}

        <div
          role="button"
          tabIndex={0}
          onClick={() => {
            if (!showChoices) onAdvance();
          }}
          onKeyDown={(e) => {
            if ((e.key === ' ' || e.key === 'Enter') && !showChoices) {
              e.preventDefault();
              onAdvance();
            }
          }}
          className="relative min-h-[126px] w-full rounded-2xl border border-[#f5efe6]/16 bg-[#0f121e]/90 px-5 pt-5 pb-3.5 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.92)] backdrop-blur-md transition-colors hover:border-[#f5efe6]/26 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a359] sm:min-h-[138px] sm:px-7 sm:pt-6"
          style={{
            borderTopColor: char ? `${speakerAccent}80` : 'rgba(212,163,89,0.45)',
          }}
        >
          <p
            className={`min-h-[58px] text-[15px] leading-[1.68] sm:min-h-[64px] sm:text-[16px] ${
              speaker === 'narrator' ? 'italic text-[#f5efe6]/84' : 'text-[#f5efe6]'
            }`}
          >
            {displayedText}
            {isTyping && (
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-4 w-[2px] align-middle bg-[#d4a359]"
              />
            )}
          </p>

          {/* Subtle Footer Strip inside Dialogue Box */}
          <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#f5efe6]/10 pt-2">
            <div
              className="flex flex-wrap items-center gap-x-1 gap-y-1 sm:gap-x-2"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={onToggleAuto}
                className={`inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[11px] transition-colors whitespace-nowrap ${
                  autoPlay
                    ? 'bg-[#d4a359]/22 text-[#f6d59b]'
                    : 'text-[#f5efe6]/62 hover:bg-[#f5efe6]/8 hover:text-[#f5efe6]'
                }`}
              >
                <FastForward className="h-3 w-3" />
                Auto
              </button>
              <button
                type="button"
                onClick={onOpenBacklog}
                className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[11px] text-[#f5efe6]/62 transition-colors hover:bg-[#f5efe6]/8 hover:text-[#f5efe6] whitespace-nowrap"
              >
                <BookOpen className="h-3 w-3" />
                Histórico
              </button>
              <button
                type="button"
                onClick={onOpenSave}
                className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[11px] text-[#f5efe6]/62 transition-colors hover:bg-[#f5efe6]/8 hover:text-[#f5efe6] whitespace-nowrap"
              >
                <Save className="h-3 w-3" />
                Salvar
              </button>
              <button
                type="button"
                onClick={onOpenCast}
                className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[11px] text-[#f5efe6]/62 transition-colors hover:bg-[#f5efe6]/8 hover:text-[#f5efe6] whitespace-nowrap"
              >
                <Users className="h-3 w-3" />
                Elenco
              </button>
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={muted ? 'Ativar som' : 'Silenciar som'}
                className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[11px] text-[#f5efe6]/62 transition-colors hover:bg-[#f5efe6]/8 hover:text-[#f5efe6] whitespace-nowrap"
              >
                {muted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
              </button>
              <button
                type="button"
                onClick={onBackTitle}
                className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[11px] text-[#f5efe6]/62 transition-colors hover:bg-[#f5efe6]/8 hover:text-[#f5efe6] whitespace-nowrap"
              >
                <Home className="h-3 w-3" />
                Início
              </button>
            </div>

            {!showChoices && (
              <span className="flex items-center gap-1.5 text-[11px] text-[#d4a359] whitespace-nowrap shrink-0">
                {isTyping ? 'Revelar' : 'Avançar'}
                <span className={!isTyping ? 'anim-caret' : ''}>▸</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
