import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import { CHARACTER_LIST } from '../data/characters';
import type { CharacterId } from '../types/game';
import { CharacterPortraitImg } from './CharacterStage';

interface TitleScreenProps {
  hasSave: boolean;
  unlockedEndingsCount: number;
  totalEndingsCount: number;
  muted: boolean;
  pointerX: number;
  pointerY: number;
  onNewGame: () => void;
  onContinue: () => void;
  onOpenCast: (focusChar?: CharacterId) => void;
  onOpenEndings: () => void;
  onOpenStyleGuide: () => void;
  onToggleMute: () => void;
}

export function TitleScreen({
  hasSave,
  unlockedEndingsCount,
  totalEndingsCount,
  muted,
  pointerX,
  pointerY,
  onNewGame,
  onContinue,
  onOpenCast,
  onOpenEndings,
  onOpenStyleGuide,
  onToggleMute,
}: TitleScreenProps) {
  const [index, setIndex] = useState(0);
  const activeChar = CHARACTER_LIST[index];

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % CHARACTER_LIST.length);
    }, 4600);
    return () => window.clearInterval(id);
  }, []);

  const prev = () => setIndex((i) => (i - 1 + CHARACTER_LIST.length) % CHARACTER_LIST.length);
  const next = () => setIndex((i) => (i + 1) % CHARACTER_LIST.length);

  return (
    <div className="relative z-10 flex h-full w-full flex-col justify-between px-6 py-6 sm:px-12 lg:px-16">
      {/* Subtle Top Controls */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs tracking-wide text-[#f5efe6]/70">
          <span>Colégio Mirante</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-num">
            {unlockedEndingsCount}/{totalEndingsCount} finais
          </span>
        </div>
        <button
          onClick={onToggleMute}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-[#f5efe6]/18 bg-[#0d0f18]/45 px-4 text-xs text-[#f5efe6]/85 backdrop-blur-sm transition-colors hover:border-[#d4a359]/60 hover:text-[#fff9f2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a359]"
          aria-label={muted ? 'Ativar trilha sonora' : 'Silenciar trilha sonora'}
        >
          {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          <span className="whitespace-nowrap">{muted ? 'Som desligado' : 'Trilha ativa'}</span>
        </button>
      </div>

      {/* Main Split Focal Anchor */}
      <div className="mx-auto grid w-full max-w-[1280px] flex-1 grid-cols-1 items-center gap-10 py-6 lg:grid-cols-12 lg:gap-12">
        {/* Left: Editorial Title + Clean Menu */}
        <div className="flex flex-col items-start lg:col-span-6">
          <p className="anim-title-up text-xs tracking-wide text-[#d4a359]">
            Romance escolar · Múltiplos finais
          </p>

          <h1
            className="anim-title-up font-display mt-3 text-[clamp(3.1rem,6.4vw,5.4rem)] leading-[0.98] font-medium tracking-tight text-[#f5efe6]"
            style={{ animationDelay: '90ms', textWrap: 'balance' }}
          >
            Entre Linhas
          </h1>

          {/* Animated gold calligraphy divider */}
          <div
            aria-hidden="true"
            className="anim-draw-line mt-4 h-[2px] w-40 rounded-full"
            style={{
              background: 'linear-gradient(90deg, #d4a359 0%, #c85a4a 65%, transparent 100%)',
            }}
          />

          <p
            className="anim-title-up mt-5 max-w-md text-[15px] leading-relaxed text-[#f5efe6]/76 sm:text-base"
            style={{ animationDelay: '180ms' }}
          >
            Cinco dias antes do Festival das Lanternas. Treze histórias escondidas pelos corredores
            do Colégio Mirante — e cada escolha reescreve quem segura sua mão no final.
          </p>

          {/* Primary Menu Buttons */}
          <div
            className="anim-title-up mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            style={{ animationDelay: '260ms' }}
          >
            <button
              onClick={onNewGame}
              className="inline-flex h-12 items-center justify-center rounded-lg bg-[#c85a4a] px-7 text-sm font-semibold text-[#fff9f2] shadow-[0_14px_34px_-12px_rgba(200,90,74,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d66656] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5efe6] whitespace-nowrap"
            >
              Novo Jogo
            </button>

            {hasSave && (
              <button
                onClick={onContinue}
                className="inline-flex h-12 items-center justify-center rounded-lg border border-[#d4a359]/55 bg-[#0d0f18]/55 px-6 text-sm font-medium text-[#f5efe6] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d4a359] hover:bg-[#191d2d]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a359] whitespace-nowrap"
              >
                Continuar
              </button>
            )}
          </div>

          {/* Quiet Text Navigation Links */}
          <nav
            className="anim-title-up mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#f5efe6]/72"
            style={{ animationDelay: '340ms' }}
            aria-label="Menu secundário"
          >
            <button
              onClick={() => onOpenCast()}
              className="border-b border-transparent pb-0.5 transition-colors hover:border-[#d4a359] hover:text-[#f5efe6] whitespace-nowrap"
            >
              Elenco (13)
            </button>
            <button
              onClick={onOpenEndings}
              className="border-b border-transparent pb-0.5 transition-colors hover:border-[#d4a359] hover:text-[#f5efe6] whitespace-nowrap"
            >
              Galeria de Finais
            </button>
            <button
              onClick={onOpenStyleGuide}
              className="border-b border-transparent pb-0.5 transition-colors hover:border-[#d4a359] hover:text-[#f5efe6] whitespace-nowrap"
            >
              Guia Visual (2D vs 3D)
            </button>
          </nav>
        </div>

        {/* Right: Living Parallax Character Showcase */}
        <div className="hidden flex-col items-center justify-center lg:col-span-6 lg:flex">
          <div
            className="relative"
            style={{
              transform: `translate3d(${pointerX * 14}px, ${pointerY * 10}px, 0)`,
              transition: 'transform 160ms ease-out',
            }}
          >
            {/* Ambient character aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-12 rounded-full blur-3xl transition-colors duration-700"
              style={{ background: `radial-gradient(circle, ${activeChar.accentSoft} 0%, transparent 70%)` }}
            />

            {/* Main Showcase Portrait Plate */}
            <button
              type="button"
              onClick={() => onOpenCast(activeChar.id)}
              className="group relative block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a359] rounded-[24px]"
              aria-label={`Ver perfil de ${activeChar.name}`}
            >
              <div
                key={activeChar.id}
                className="anim-showcase anim-float relative h-[430px] w-[320px] overflow-hidden rounded-[24px] bg-[#141724] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)] xl:h-[475px] xl:w-[350px]"
                style={{
                  boxShadow: `0 32px 90px -20px rgba(0,0,0,0.9), 0 0 0 1px ${activeChar.accent}66`,
                }}
              >
                <CharacterPortraitImg
                  characterId={activeChar.id}
                  className="transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d15]/92 via-[#0b0d15]/18 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-xs text-[#f5efe6]/70">
                    {activeChar.club} · {activeChar.className}
                  </p>
                  <p className="font-display mt-1 text-2xl text-[#f5efe6]">
                    {activeChar.name}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#f5efe6]/74 italic">
                    “{activeChar.quote}”
                  </p>
                </div>
              </div>
            </button>

            {/* Showcase Controls */}
            <div className="mt-5 flex items-center justify-between gap-4 px-1">
              <div className="flex items-center gap-1.5">
                {CHARACTER_LIST.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setIndex(idx)}
                    aria-label={`Destacar ${c.name}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === index ? 'w-6 bg-[#d4a359]' : 'w-1.5 bg-[#f5efe6]/28 hover:bg-[#f5efe6]/55'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Personagem anterior"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f5efe6]/18 bg-[#0d0f18]/50 text-[#f5efe6]/80 transition-colors hover:border-[#d4a359]/60 hover:text-[#fff9f2]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Próximo personagem"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f5efe6]/18 bg-[#0d0f18]/50 text-[#f5efe6]/80 transition-colors hover:border-[#d4a359]/60 hover:text-[#fff9f2]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Strip */}
      <div className="flex items-center justify-between gap-4 text-xs text-[#f5efe6]/50">
        <span>Use Espaço ou clique para avançar · Esc para fechar painéis</span>
        <span className="hidden sm:inline font-mono-num">
          {String(index + 1).padStart(2, '0')} / {CHARACTER_LIST.length}
        </span>
      </div>
    </div>
  );
}
