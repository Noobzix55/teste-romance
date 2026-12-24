import { useState } from 'react';
import { Heart, Lock, Play, Save, Sparkles, X } from 'lucide-react';
import { CHARACTER_LIST, CHARACTERS } from '../data/characters';
import { ENDING_LIST, ENDINGS } from '../data/endings';
import type {
  BacklogEntry,
  CharacterId,
  EndingDefinition,
  SaveStateData,
} from '../types/game';
import { CharacterPortraitImg } from './CharacterStage';

/* ── Shared Modal Shell ─────────────────────────────────────────────────── */
function ModalShell({
  title,
  subtitle,
  onClose,
  children,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07080f]/82 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#f5efe6]/16 bg-[#10131f] shadow-[0_32px_96px_-16px_rgba(0,0,0,0.95)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#f5efe6]/12 px-6 py-5">
          <div>
            <h2 className="font-display text-2xl text-[#f5efe6] sm:text-3xl">{title}</h2>
            {subtitle && <p className="mt-1 text-xs text-[#f5efe6]/62">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#f5efe6]/16 text-[#f5efe6]/75 transition-colors hover:border-[#d4a359]/60 hover:text-[#fff9f2]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="vn-scroll flex-1 overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  );
}

/* ── Cast Dossier (All 13 Characters) ──────────────────────────────────── */
export function CastDossierModal({
  initialChar,
  affinities,
  onClose,
}: {
  initialChar?: CharacterId | null;
  affinities: Record<CharacterId, number>;
  onClose: () => void;
}) {
  const [selected, setSelected] = useState<CharacterId>(initialChar ?? 'amora');
  const char = CHARACTERS[selected];
  const aff = affinities[selected] ?? 0;

  return (
    <ModalShell
      title="Elenco do Colégio Mirante"
      subtitle="13 personagens ilustrados · nomes, personalidades, histórias e afinidade atual"
      onClose={onClose}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Character selector grid */}
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-3 lg:content-start">
          {CHARACTER_LIST.map((c) => {
            const active = c.id === selected;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelected(c.id)}
                className={`group overflow-hidden rounded-xl border text-left transition-all ${
                  active
                    ? 'border-[#d4a359] bg-[#1a1f32]'
                    : 'border-[#f5efe6]/12 bg-[#141725] hover:border-[#f5efe6]/30'
                }`}
              >
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <CharacterPortraitImg
                    characterId={c.id}
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="px-2 py-1.5">
                  <p className="truncate text-[11px] font-medium text-[#f5efe6]">{c.shortName}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Detailed Dossier */}
        <div className="flex flex-col gap-5 lg:col-span-7">
          <div className="flex flex-col gap-5 sm:flex-row">
            <div
              className="h-72 w-full shrink-0 overflow-hidden rounded-2xl bg-[#151827] sm:w-52"
              style={{ boxShadow: `0 0 0 1px ${char.accent}66` }}
            >
              <CharacterPortraitImg characterId={char.id} />
            </div>
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <p className="text-xs text-[#f5efe6]/62">
                  {char.className} · {char.club} · {char.archetype}
                </p>
                <h3 className="font-display mt-1 text-3xl text-[#f5efe6]">{char.name}</h3>
                <p className="mt-2.5 text-sm italic text-[#f5efe6]/82">“{char.quote}”</p>
                <p className="mt-3 text-xs text-[#f5efe6]/60">
                  Personalidade: {char.personality.join(' · ')}
                </p>
              </div>
              <div className="mt-4 border-t border-[#f5efe6]/10 pt-3">
                <div className="flex items-center justify-between text-xs text-[#f5efe6]/75">
                  <span>Afinidade atual</span>
                  <span className="font-mono-num" style={{ color: char.accent }}>
                    {aff} / 10
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#f5efe6]/12">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(100, aff * 10)}%`,
                      backgroundColor: char.accent,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-[#f5efe6]/10 pt-4">
            <h4 className="font-display text-lg text-[#f5efe6]">História</h4>
            <p className="mt-2 text-sm leading-relaxed text-[#f5efe6]/78">{char.backstory}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-[#f5efe6]/10 pt-4 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold text-[#d4a359]">Como conquistar</h4>
              <p className="mt-1 text-xs leading-relaxed text-[#f5efe6]/70">{char.giftHint}</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-[#d4a359]">Estilo de ilustração</h4>
              <p className="mt-1 text-xs leading-relaxed text-[#f5efe6]/70">{char.artStyleNote}</p>
            </div>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

/* ── Endings Gallery (15 Endings) ──────────────────────────────────────── */
export function EndingsGalleryModal({
  unlockedEndings,
  onReplayEnding,
  onClose,
}: {
  unlockedEndings: string[];
  onReplayEnding: (ending: EndingDefinition) => void;
  onClose: () => void;
}) {
  return (
    <ModalShell
      title="Galeria de Finais"
      subtitle={`${unlockedEndings.length} de ${ENDING_LIST.length} finais desbloqueados`}
      onClose={onClose}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ENDING_LIST.map((end) => {
          const unlocked = unlockedEndings.includes(end.id);
          return (
            <div
              key={end.id}
              className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                unlocked
                  ? 'border-[#d4a359]/45 bg-[#161a2a]'
                  : 'border-[#f5efe6]/10 bg-[#121521]/70 opacity-75'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-[#0d0f18]">
                  {unlocked && end.characterId ? (
                    <CharacterPortraitImg characterId={end.characterId} />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[#f5efe6]/35">
                      {unlocked ? (
                        <Sparkles className="h-5 w-5 text-[#d4a359]" />
                      ) : (
                        <Lock className="h-4 w-4" />
                      )}
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] text-[#f5efe6]/55">
                    {end.kind === 'true'
                      ? 'Final verdadeiro'
                      : end.kind === 'solo'
                      ? 'Final alternativo'
                      : 'Final romântico'}
                  </p>
                  <h3 className="font-display mt-0.5 text-base text-[#f5efe6]">
                    {unlocked ? end.title : 'Capítulo bloqueado'}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#f5efe6]/62">
                    {unlocked ? end.subtitle : end.unlockHint}
                  </p>
                </div>
              </div>
              {unlocked && (
                <button
                  type="button"
                  onClick={() => onReplayEnding(end)}
                  className="mt-3 inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-lg border border-[#d4a359]/45 text-xs text-[#f5efe6] transition-colors hover:bg-[#d4a359]/18"
                >
                  <Play className="h-3 w-3" />
                  Rever epílogo
                </button>
              )}
            </div>
          );
        })}
      </div>
    </ModalShell>
  );
}

/* ── Visual Style Guide (2D vs 3D vs Sprites) ──────────────────────────── */
export function StyleGuideModal({ onClose }: { onClose: () => void }) {
  return (
    <ModalShell
      title="Guia Visual: 2D, 3D ou Sprites?"
      subtitle="Análise técnica e artística específica para o elenco e proposta de Entre Linhas"
      onClose={onClose}
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-[#d4a359]/40 bg-[#171b2d] p-5">
          <p className="text-xs font-semibold text-[#d4a359]">Recomendação ideal para este projeto</p>
          <h3 className="font-display mt-1 text-2xl text-[#f5efe6]">
            Sprites 2D Ilustrados com Animação (estilo Live2D / Parallax)
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#f5efe6]/78">
            Como os seus 13 personagens possuem traços artísticos únicos e expressivos (anime,
            aquarela, pintura digital e nanquim), usar <strong>Sprites 2D animados</strong> preserva
            100% da personalidade original de cada rosto sem perder identidade emocional. Em cima
            deles aplicamos respiração contínua, inclinação parallax com o mouse, reações de emoção e
            cenários em camadas iluminadas a 60fps.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-[#d4a359]/35 bg-[#151929] p-5">
            <h4 className="font-display text-lg text-[#f5efe6]">Sprites 2D Animados</h4>
            <p className="mt-1 text-xs text-[#d4a359]">Melhor escolha · Adotado no jogo</p>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#f5efe6]/76">
              <li>Preserva fielmente as ilustrações enviadas e os detalhes dos olhos, cabelo e roupa.</li>
              <li>Animações fluidas de respiração, susto, rubor, provocação e foco no falante.</li>
              <li>Carregamento instantâneo e ótimo desempenho em PC e celular.</li>
              <li>Permite criar um elenco grande (13 rotas) com alta qualidade artística.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#f5efe6]/12 bg-[#131623] p-5">
            <h4 className="font-display text-lg text-[#f5efe6]">2D Estático Tradicional</h4>
            <p className="mt-1 text-xs text-[#f5efe6]/52">Bom, porém mais rígido</p>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#f5efe6]/70">
              <li>Fidelidade artística idêntica às artes originais.</li>
              <li>Sensação menos viva se não houver movimento nos cenários, partículas ou reação.</li>
              <li>Ideal para histórias curtas; evolui muito ao ganhar micro-animações tipo sprite vivo.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#f5efe6]/12 bg-[#131623] p-5">
            <h4 className="font-display text-lg text-[#f5efe6]">3D Completo</h4>
            <p className="mt-1 text-xs text-[#f5efe6]/52">Inviável para 13 estilos diferentes</p>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#f5efe6]/70">
              <li>Exigiria modelar, rigar e texturizar 13 personagens do zero para cada roupa e expressão.</li>
              <li>Achataria a riqueza do traço de aquarela, mangá e pintura em bonecos genéricos.</li>
              <li>Mais pesado no navegador e distrai da leitura intimista de um romance escolar.</li>
            </ul>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-[#f5efe6]/62">
          Dica de produção futura: se quiser expandir o jogo ainda mais, o próximo passo natural é
          separar cabelo, olhos e boca de cada arte em camadas PNG e animar no Live2D Cubism ou Spine
          — mantendo o mesmo charme editorial que já guia a tela inicial e os cenários de{' '}
          <em>Entre Linhas</em>.
        </p>
      </div>
    </ModalShell>
  );
}

/* ── Save / Load Modal ─────────────────────────────────────────────────── */
export function SaveLoadModal({
  manualSlots,
  canSave,
  onSaveSlot,
  onLoadSlot,
  onClose,
}: {
  manualSlots: (SaveStateData | null)[];
  canSave: boolean;
  onSaveSlot: (idx: number) => void;
  onLoadSlot: (data: SaveStateData) => void;
  onClose: () => void;
}) {
  return (
    <ModalShell
      title="Salvar & Carregar"
      subtitle="Use os 3 espaços para guardar decisões importantes e explorar todos os 15 finais"
      onClose={onClose}
    >
      <div className="space-y-3">
        {[0, 1, 2].map((idx) => {
          const slot = manualSlots[idx];
          return (
            <div
              key={idx}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#f5efe6]/14 bg-[#151827] px-5 py-4"
            >
              <div>
                <p className="font-mono-num text-[11px] text-[#d4a359]">Espaço 0{idx + 1}</p>
                {slot ? (
                  <>
                    <h4 className="font-display text-lg text-[#f5efe6]">
                      Dia {slot.day} · {slot.currentSceneTitle}
                    </h4>
                    <p className="text-xs text-[#f5efe6]/58">
                      {slot.playerName} · {new Date(slot.timestamp).toLocaleString('pt-BR')}
                    </p>
                  </>
                ) : (
                  <p className="text-sm text-[#f5efe6]/45">Espaço vazio</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                {canSave && (
                  <button
                    type="button"
                    onClick={() => onSaveSlot(idx)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#c85a4a] px-4 text-xs font-medium text-[#fff9f2] transition-colors hover:bg-[#d66656]"
                  >
                    <Save className="h-3.5 w-3.5" />
                    {slot ? 'Sobrescrever' : 'Salvar'}
                  </button>
                )}
                {slot && (
                  <button
                    type="button"
                    onClick={() => onLoadSlot(slot)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#d4a359]/50 px-4 text-xs font-medium text-[#f5efe6] transition-colors hover:bg-[#d4a359]/18"
                  >
                    Carregar
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </ModalShell>
  );
}

/* ── Backlog Modal ─────────────────────────────────────────────────────── */
export function BacklogModal({
  entries,
  onClose,
}: {
  entries: BacklogEntry[];
  onClose: () => void;
}) {
  return (
    <ModalShell
      title="Histórico de Diálogos"
      subtitle={`${entries.length} falas registradas nesta sessão`}
      onClose={onClose}
    >
      {entries.length === 0 ? (
        <p className="text-sm text-[#f5efe6]/55">Nenhuma fala registrada ainda.</p>
      ) : (
        <div className="space-y-4">
          {entries.map((e, i) => (
            <div key={i} className="border-b border-[#f5efe6]/8 pb-3 last:border-b-0">
              {e.speakerName && (
                <p className="font-display text-sm font-medium" style={{ color: e.speakerAccent }}>
                  {e.speakerName}
                </p>
              )}
              <p
                className={`mt-1 text-sm leading-relaxed ${
                  e.speakerName ? 'text-[#f5efe6]/85' : 'italic text-[#f5efe6]/62'
                }`}
              >
                {e.text}
              </p>
            </div>
          ))}
        </div>
      )}
    </ModalShell>
  );
}

/* ── Festival Selection Screen (Day 5 Climax) ──────────────────────────── */
export function FestivalSelectScreen({
  affinities,
  onPickCharacter,
  onPickEnsemble,
  onPickSolo,
}: {
  affinities: Record<CharacterId, number>;
  onPickCharacter: (id: CharacterId) => void;
  onPickEnsemble: () => void;
  onPickSolo: () => void;
}) {
  const sorted = [...CHARACTER_LIST].sort((a, b) => (affinities[b.id] ?? 0) - (affinities[a.id] ?? 0));
  const bondedCount = CHARACTER_LIST.filter((c) => (affinities[c.id] ?? 0) >= 3).length;
  const ensembleUnlocked = bondedCount >= 4;

  return (
    <div className="relative z-20 flex h-full w-full flex-col px-5 pt-20 pb-6 sm:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col overflow-hidden">
        <div className="border-b border-[#f5efe6]/14 pb-5">
          <p className="text-xs tracking-wide text-[#d4a359]">Dia 5 · Noite do Festival das Lanternas</p>
          <h2 className="font-display mt-1 text-3xl text-[#f5efe6] sm:text-4xl">
            Quem você procura sob as lanternas?
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#f5efe6]/74">
            Sua escolha define o final desta história. Personagens com afinidade 3 ou maior desbloqueiam
            o próprio final romântico completo.
          </p>
        </div>

        <div className="vn-scroll mt-5 grid flex-1 grid-cols-2 gap-3.5 overflow-y-auto pr-1 sm:grid-cols-3 lg:grid-cols-5">
          {sorted.map((char) => {
            const aff = affinities[char.id] ?? 0;
            const ready = aff >= 3;
            return (
              <button
                key={char.id}
                type="button"
                onClick={() => onPickCharacter(char.id)}
                className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-200 hover:-translate-y-1 ${
                  ready
                    ? 'border-[#d4a359]/65 bg-[#171b2d]'
                    : 'border-[#f5efe6]/14 bg-[#111420]/85 opacity-80 hover:opacity-100'
                }`}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <CharacterPortraitImg
                    characterId={char.id}
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f18]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[11px]">
                    <span className="font-mono-num inline-flex items-center gap-1 text-[#d4a359]">
                      <Heart className="h-3 w-3 fill-current" />
                      {aff}
                    </span>
                    {ready && <span className="text-[#f5efe6]/90">Final aberto</span>}
                  </div>
                </div>
                <div className="p-2.5">
                  <p className="truncate font-display text-sm text-[#f5efe6]">{char.shortName}</p>
                  <p className="truncate text-[11px] text-[#f5efe6]/56">{char.archetype}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#f5efe6]/14 pt-4">
          <button
            type="button"
            disabled={!ensembleUnlocked}
            onClick={onPickEnsemble}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#d4a359] px-5 text-xs font-semibold text-[#11131d] transition-colors hover:bg-[#e1b46e] disabled:cursor-not-allowed disabled:bg-[#f5efe6]/12 disabled:text-[#f5efe6]/45"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {ensembleUnlocked
              ? 'Entre Nós — Final Verdadeiro Coletivo'
              : `Final Coletivo (laço 3+ com ${bondedCount}/4)`}
          </button>

          <button
            type="button"
            onClick={onPickSolo}
            className="inline-flex h-11 items-center rounded-lg border border-[#f5efe6]/22 px-5 text-xs text-[#f5efe6]/76 transition-colors hover:border-[#f5efe6]/45 hover:text-[#fff9f2]"
          >
            Assistir às lanternas sozinho
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Ending Epilogue Showcase ──────────────────────────────────────────── */
export function EndingShowcase({
  ending,
  unlockedCount,
  onRestart,
  onOpenGallery,
  onBackTitle,
}: {
  ending: EndingDefinition;
  unlockedCount: number;
  onRestart: () => void;
  onOpenGallery: () => void;
  onBackTitle: () => void;
}) {
  return (
    <div className="relative z-30 flex h-full w-full items-center justify-center px-6 py-10">
      <div className="anim-scene-fade grid w-full max-w-5xl grid-cols-1 items-center gap-8 rounded-3xl border border-[#f5efe6]/16 bg-[#0d101b]/88 p-6 backdrop-blur-md shadow-[0_36px_100px_-20px_rgba(0,0,0,0.95)] sm:p-10 md:grid-cols-12">
        <div className="flex justify-center md:col-span-5">
          {ending.characterId ? (
            <div
              className="h-[340px] w-[260px] overflow-hidden rounded-2xl bg-[#151827] shadow-2xl sm:h-[400px] sm:w-[300px]"
              style={{ boxShadow: `0 0 0 1px ${ending.accent}88, 0 28px 65px -20px ${ending.accent}44` }}
            >
              <CharacterPortraitImg characterId={ending.characterId} />
            </div>
          ) : (
            <div
              className="flex h-[300px] w-full max-w-[280px] flex-col items-center justify-center rounded-2xl border border-[#d4a359]/35 bg-gradient-to-br from-[#1d2238] to-[#0f111c] p-6 text-center"
            >
              <Sparkles className="h-10 w-10 text-[#d4a359]" />
              <p className="font-display mt-4 text-xl text-[#f5efe6]">
                {ending.kind === 'true' ? 'Todas as Luzes' : 'Céu Aberto'}
              </p>
              <p className="mt-2 font-mono-num text-xs text-[#f5efe6]/60">
                {unlockedCount} / {ENDING_LIST.length} finais
              </p>
            </div>
          )}
        </div>

        <div className="md:col-span-7">
          <p className="text-xs tracking-wide" style={{ color: ending.accent }}>
            {ending.subtitle} · Final desbloqueado ({unlockedCount}/{ENDING_LIST.length})
          </p>
          <h2 className="font-display mt-2 text-3xl text-[#f5efe6] sm:text-4xl">
            {ending.title}
          </h2>
          <div
            className="mt-3 h-[2px] w-24 rounded-full"
            style={{ backgroundColor: ending.accent }}
          />
          <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#f5efe6]/84 sm:text-[15px]">
            {ending.epilogue.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onRestart}
              className="h-11 rounded-lg bg-[#c85a4a] px-6 text-xs font-semibold text-[#fff9f2] transition-colors hover:bg-[#d66656]"
            >
              Jogar novamente
            </button>
            <button
              type="button"
              onClick={onOpenGallery}
              className="h-11 rounded-lg border border-[#d4a359]/50 px-5 text-xs font-medium text-[#f5efe6] transition-colors hover:bg-[#d4a359]/18"
            >
              Galeria de finais
            </button>
            <button
              type="button"
              onClick={onBackTitle}
              className="h-11 rounded-lg border border-[#f5efe6]/18 px-5 text-xs text-[#f5efe6]/75 transition-colors hover:text-[#fff9f2]"
            >
              Menu inicial
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* helper re-export for quick preview lookup */
export { ENDINGS };
