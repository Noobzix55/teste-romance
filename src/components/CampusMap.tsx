import { Heart, MapPin } from 'lucide-react';
import { CHARACTERS, getDayLocationRoster, LOCATION_META } from '../data/characters';
import type { CharacterId, LocationId } from '../types/game';
import { CharacterPortraitImg } from './CharacterStage';

interface CampusMapProps {
  day: number;
  visitsLeft: number;
  affinities: Record<CharacterId, number>;
  visitedCharacters: CharacterId[];
  onVisit: (location: LocationId, characterId: CharacterId) => void;
  onSkipToEvening: () => void;
}

const DAY_NAMES = ['', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira'];

export function CampusMap({
  day,
  visitsLeft,
  affinities,
  visitedCharacters,
  onVisit,
  onSkipToEvening,
}: CampusMapProps) {
  const roster = getDayLocationRoster(day);
  const locations = Object.keys(roster) as Exclude<LocationId, 'festival'>[];

  return (
    <div className="relative z-20 flex h-full w-full flex-col px-5 pt-20 pb-8 sm:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#f5efe6]/12 pb-5">
          <div>
            <p className="text-xs tracking-wide text-[#d4a359]">
              Dia {day} · {DAY_NAMES[day]} · Tempo Livre
            </p>
            <h2 className="font-display mt-1 text-3xl text-[#f5efe6] sm:text-4xl">
              Mapa do Colégio Mirante
            </h2>
            <p className="mt-1.5 text-sm text-[#f5efe6]/70">
              Escolha onde passar a tarde e com quem aprofundar seu vínculo antes do entardecer.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono-num text-xs text-[#f5efe6]/75">
              {visitsLeft} {visitsLeft === 1 ? 'encontro restante' : 'encontros restantes'}
            </span>
            <button
              type="button"
              onClick={onSkipToEvening}
              className="h-10 rounded-lg border border-[#f5efe6]/20 bg-[#121523]/75 px-4 text-xs font-medium text-[#f5efe6]/85 transition-colors hover:border-[#d4a359]/60 hover:text-[#fff9f2] whitespace-nowrap"
            >
              Ir para o entardecer
            </button>
          </div>
        </div>

        {/* Location Cards Grid */}
        <div className="vn-scroll mt-6 grid flex-1 grid-cols-1 gap-4 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((locId) => {
            const meta = LOCATION_META[locId];
            const chars = roster[locId];
            return (
              <div
                key={locId}
                className="flex flex-col justify-between rounded-2xl border border-[#f5efe6]/14 bg-[#0f121e]/82 p-5 backdrop-blur-md transition-colors hover:border-[#f5efe6]/28"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs" style={{ color: meta.color }}>
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span className="font-medium text-[#f5efe6]">{meta.name}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#f5efe6]/58">{meta.subtitle}</p>
                </div>

                {/* Characters waiting at this location */}
                <div className="mt-4 flex flex-col gap-2.5">
                  {chars.map((charId) => {
                    const char = CHARACTERS[charId];
                    const aff = affinities[charId] ?? 0;
                    const seen = visitedCharacters.includes(charId);
                    return (
                      <button
                        key={charId}
                        type="button"
                        onClick={() => onVisit(locId, charId)}
                        className="group flex items-center gap-3.5 rounded-xl border border-[#f5efe6]/12 bg-[#161a2a]/85 p-2.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d4a359]/65 hover:bg-[#1e2336]"
                      >
                        <div
                          className="h-14 w-12 shrink-0 overflow-hidden rounded-lg bg-[#0e1018]"
                          style={{ boxShadow: `0 0 0 1px ${char.accent}66` }}
                        >
                          <CharacterPortraitImg characterId={charId} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate font-display text-[15px] text-[#f5efe6] group-hover:text-[#fff9f2]">
                              {char.name}
                            </span>
                            <span className="font-mono-num inline-flex items-center gap-1 text-[11px] text-[#d4a359] shrink-0">
                              <Heart className="h-3 w-3 fill-current" />
                              {aff}
                            </span>
                          </div>
                          <p className="truncate text-[11px] text-[#f5efe6]/62">{char.club}</p>
                          <p className="mt-0.5 text-[11px]" style={{ color: char.accent }}>
                            {seen ? 'Cena de vínculo disponível' : 'Conhecer história'}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
