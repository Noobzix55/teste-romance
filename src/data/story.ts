import type { CharacterId, LocationId, SceneDefinition } from '../types/game';

export const PROLOGUE_SCENE: SceneDefinition = {
  id: 'prologue_day1',
  title: 'A Primeira Página',
  location: 'courtyard',
  mood: 'morning',
  day: 1,
  period: 'Manhã',
  lines: [
    {
      speaker: 'narrator',
      text: 'O Colégio Mirante se equilibra no alto de um penhasco voltado para o mar. Toda manhã de outono, o vento salgado sobe pelas escadarias de pedra carregando folhas douradas e o murmúrio distante do porto.',
      stage: [],
    },
    {
      speaker: 'narrator',
      text: 'Transferência no meio do semestre nunca é simples. É a semana que antecede o Festival das Lanternas, e cada corredor já pulsa como se todo mundo conhecesse o próprio papel — menos você.',
    },
    {
      speaker: 'amora',
      emotion: 'happy',
      stage: [{ id: 'amora', position: 'center', emotion: 'happy' }],
      sfx: 'chime',
      text: 'Ei! Aluno novo! Cuidado com a folha no degrau — esse pátio ama derrubar quem chega distraído!',
    },
    {
      speaker: 'amora',
      emotion: 'tease',
      stage: [{ id: 'amora', position: 'center', emotion: 'tease' }],
      text: 'Eu sou Amora, do 3º A. Antes que você pergunte: sim, as escadas são um treino olímpico disfarçado. Mas a vista lá de cima paga cada fôlego perdido.',
    },
    {
      speaker: 'bia',
      emotion: 'happy',
      stage: [
        { id: 'amora', position: 'left', emotion: 'calm' },
        { id: 'bia', position: 'right', emotion: 'happy' },
      ],
      text: 'Ignora a propaganda do grêmio! Eu sou a Bia. Regra número um do Mirante: escolha bem onde você senta no primeiro dia… ou acaba voluntário carregando madeira pro festival.',
    },
    {
      speaker: 'hana',
      emotion: 'blush',
      stage: [
        { id: 'hana', position: 'left', emotion: 'blush' },
        { id: 'bia', position: 'right', emotion: 'calm' },
      ],
      text: 'Desculpa interromper… mas alguém deixou um guia do campus cair perto do portão. Se quiser, eu anotei os horários tranquilos da biblioteca na contracapa.',
    },
    {
      speaker: 'narrator',
      text: 'Três olhares diferentes, uma mesma manhã brilhante. Como você decide responder ao seu primeiro convite no Colégio Mirante?',
      stage: [
        { id: 'amora', position: 'left', emotion: 'calm' },
        { id: 'hana', position: 'center', emotion: 'calm' },
        { id: 'bia', position: 'right', emotion: 'calm' },
      ],
      choices: [
        {
          id: 'p_amora',
          text: '“Valeu pela recepção, Amora. Me mostra a vista primeiro.”',
          sublabel: '+Coragem · +Afeto com Amora',
          effect: { affinity: { amora: 2 }, stats: { courage: 2 }, flag: 'first_amora' },
          response: [
            {
              speaker: 'amora',
              emotion: 'happy',
              sfx: 'heart',
              stage: [{ id: 'amora', position: 'center', emotion: 'happy' }],
              text: 'Aí sim! Gosto de quem começa o dia sem enrolação. Segura esse ritmo que eu te mostro o melhor ângulo da baía antes do primeiro sinal!',
            },
          ],
        },
        {
          id: 'p_hana',
          text: '“Obrigado, Hana. Adoraria conhecer a biblioteca depois.”',
          sublabel: '+Sensibilidade · +Afeto com Hana',
          effect: { affinity: { hana: 2 }, stats: { sensitivity: 2 }, flag: 'first_hana' },
          response: [
            {
              speaker: 'hana',
              emotion: 'blush',
              sfx: 'heart',
              stage: [{ id: 'hana', position: 'center', emotion: 'blush' }],
              text: 'S-sério? Que alívio! Eu separo a mesa da janela pra você… lá a luz da tarde entra igual cena de livro antigo.',
            },
          ],
        },
        {
          id: 'p_bia',
          text: '“Fechado, Bia — mas só se você não me filmar tropeçando.”',
          sublabel: '+Mistério · +Afeto com Bia',
          effect: { affinity: { bia: 2 }, stats: { mystery: 1, courage: 1 }, flag: 'first_bia' },
          response: [
            {
              speaker: 'bia',
              emotion: 'tease',
              sfx: 'heart',
              stage: [{ id: 'bia', position: 'center', emotion: 'tease' }],
              text: 'Prometo cortar a parte do tropeço na edição! Quer dizer… dependendo de quanto você me subornar com um salgado no recreio.',
            },
          ],
        },
      ],
    },
    {
      speaker: 'renato',
      emotion: 'calm',
      stage: [{ id: 'renato', position: 'center', emotion: 'calm' }],
      text: 'O primeiro sinal toca em três minutos. Sala 3º A no corredor leste, ao lado da escada.',
    },
    {
      speaker: 'narrator',
      text: 'Ele fala baixo, sem dramatizar — e ainda assim entrega o cartão provisório já com o seu nome escrito em letra firme. O resto da tarde no Colégio Mirante agora está aberto para você explorar.',
      stage: [{ id: 'renato', position: 'center', emotion: 'calm' }],
    },
  ],
};

export const MORNING_SCENES: Record<number, SceneDefinition> = {
  2: {
    id: 'morning_day2',
    title: 'Sinais nas Entrelinhas',
    location: 'courtyard',
    mood: 'morning',
    day: 2,
    period: 'Manhã',
    lines: [
      {
        speaker: 'narrator',
        text: 'Terça-feira amanhece coberta por uma névoa dourada vinda do mar. No mural central, o cartaz do Festival das Lanternas ganhou uma contagem regressiva pintada à mão.',
      },
      {
        speaker: 'maite',
        emotion: 'surprised',
        stage: [{ id: 'maite', position: 'center', emotion: 'surprised' }],
        sfx: 'tension',
        text: 'Você também notou? O orçamento da iluminação de palco sumiu da pasta do grêmio. Sem esses refletores, o meu projeto das lanternas vira só um monte de papel escuro.',
      },
      {
        speaker: 'dalia',
        emotion: 'tease',
        stage: [
          { id: 'maite', position: 'left', emotion: 'sad' },
          { id: 'dalia', position: 'right', emotion: 'tease' },
        ],
        text: 'Calma, engenheira. Antes de incendiar o conselho, talvez seja só burocracia. Ou talvez alguém queira um festival… menos brilhante.',
      },
      {
        speaker: 'livia',
        emotion: 'calm',
        stage: [{ id: 'livia', position: 'center', emotion: 'calm' }],
        text: 'Interessante como todo mundo entra em pânico quando a luz falha. Às vezes, na penumbra, as pessoas finalmente deixam de atuar.',
      },
      {
        speaker: 'narrator',
        text: 'As três te observam esperando uma posição. Qual lado da verdade você puxa primeiro?',
        choices: [
          {
            id: 'm2_maite',
            text: 'Oferecer ajuda direta a Maitê para refazer os prismas à mão.',
            sublabel: '+Coragem · +Afeto com Maitê',
            effect: { affinity: { maite: 2, amora: 1 }, stats: { courage: 2 }, flag: 'apoiou_maite' },
            response: [
              {
                speaker: 'maite',
                emotion: 'happy',
                sfx: 'heart',
                stage: [{ id: 'maite', position: 'center', emotion: 'happy' }],
                text: 'Sério mesmo? Pouca gente se oferece quando o trabalho dá medo… Me encontra no ateliê quando puder. Vou guardar os melhores óculos de proteção pra você.',
              },
            ],
          },
          {
            id: 'm2_dalia',
            text: 'Sugerir a Dália reaproveitar vidros e amuletos antigos como difusores.',
            sublabel: '+Sensibilidade · +Afeto com Dália',
            effect: { affinity: { dalia: 2, clarice: 1 }, stats: { sensitivity: 2 }, flag: 'ideia_dalia' },
            response: [
              {
                speaker: 'dalia',
                emotion: 'happy',
                sfx: 'heart',
                stage: [{ id: 'dalia', position: 'center', emotion: 'happy' }],
                text: 'Olha só… o aluno novo realmente enxerga beleza no caos. Fechado! Eu trago as peças da feira de domingo.',
              },
            ],
          },
          {
            id: 'm2_livia',
            text: 'Encarar Lívia e perguntar o que ela sabe sobre o sumiço da pasta.',
            sublabel: '+Mistério · +Afeto com Lívia',
            effect: { affinity: { livia: 2, soraia: 1 }, stats: { mystery: 2 }, flag: 'desafiou_livia' },
            response: [
              {
                speaker: 'livia',
                emotion: 'tease',
                sfx: 'chime',
                stage: [{ id: 'livia', position: 'center', emotion: 'tease' }],
                text: 'Oh… gostei. Ninguém aqui me pergunta nada sem tremer a voz. A pasta? Vai ver está com quem ainda decide se quer subir no palco.',
              },
            ],
          },
        ],
      },
    ],
  },
  3: {
    id: 'morning_day3',
    title: 'Chuva de Meio de Semana',
    location: 'library',
    mood: 'tension',
    day: 3,
    period: 'Manhã',
    lines: [
      {
        speaker: 'narrator',
        text: 'Quarta-feira traz chuva fina contra os vitrais altos da biblioteca. O cheiro de papel úmido e café quente torna qualquer confissão mais próxima da superfície.',
      },
      {
        speaker: 'scarlett',
        emotion: 'sad',
        stage: [{ id: 'scarlett', position: 'center', emotion: 'sad' }],
        sfx: 'tension',
        text: 'Ótimo. O amplificador principal resolveu queimar justo hoje. E a letra da música de abertura ainda tá pela metade no meu bolso.',
      },
      {
        speaker: 'teo',
        emotion: 'calm',
        stage: [
          { id: 'scarlett', position: 'left', emotion: 'sad' },
          { id: 'teo', position: 'right', emotion: 'calm' },
        ],
        text: 'Respira, Scarlett. A gente tem dois dias e uma guitarra acústica. Se tiver que tocar sem distorção, pelo menos todo mundo vai ouvir o que você escreveu.',
      },
      {
        speaker: 'scarlett',
        emotion: 'blush',
        stage: [{ id: 'scarlett', position: 'center', emotion: 'blush' }],
        text: 'E-esse é exatamente o problema! Não enche…',
      },
      {
        speaker: 'narrator',
        text: 'A chuva aumenta lá fora. Qual palavra muda o clima entre eles?',
        choices: [
          {
            id: 'm3_scarlett',
            text: 'Dizer a Scarlett que a vulnerabilidade na letra é o que mais brilha.',
            sublabel: '+Coragem · +Afeto com Scarlett',
            effect: { affinity: { scarlett: 2 }, stats: { courage: 1, sensitivity: 1 }, flag: 'apoiou_scarlett' },
            response: [
              {
                speaker: 'scarlett',
                emotion: 'blush',
                sfx: 'heart',
                stage: [{ id: 'scarlett', position: 'center', emotion: 'blush' }],
                text: '…Para de falar coisas assim do nada no meio da biblioteca. Mas… valeu. Passa no estúdio mais tarde que eu deixo você ouvir o refrão.',
              },
            ],
          },
          {
            id: 'm3_teo',
            text: 'Ajudar Téo a converter a gravação acústica para uma versão intimista.',
            sublabel: '+Sensibilidade · +Afeto com Téo',
            effect: { affinity: { teo: 2, hana: 1 }, stats: { sensitivity: 2 }, flag: 'apoiou_teo' },
            response: [
              {
                speaker: 'teo',
                emotion: 'happy',
                sfx: 'heart',
                stage: [{ id: 'teo', position: 'center', emotion: 'happy' }],
                text: 'Você tem bom ouvido. Com chuva no fundo do microfone, essa faixa vai soar melhor do que qualquer estúdio caro.',
              },
            ],
          },
          {
            id: 'm3_iara',
            text: 'Lembrar que Iara sabe usar a acústica da estufa como palco alternativo.',
            sublabel: '+Mistério · +Afeto com Iara & Soraia',
            effect: { affinity: { iara: 2, soraia: 1 }, stats: { mystery: 2 }, flag: 'plano_estufa' },
            response: [
              {
                speaker: 'narrator',
                sfx: 'chime',
                stage: [{ id: 'iara', position: 'center', emotion: 'happy' }],
                text: 'A ideia acende o olhar de todos na mesa. Quando você comenta isso mais tarde perto da estufa, Iara sorri com admiração silenciosa.',
              },
            ],
          },
        ],
      },
    ],
  },
  4: {
    id: 'morning_day4',
    title: 'Véspera das Lanternas',
    location: 'courtyard',
    mood: 'sunset',
    day: 4,
    period: 'Manhã',
    lines: [
      {
        speaker: 'narrator',
        text: 'Quinta-feira. O pátio está irreconhecível: fios de luz cruzam as copas das árvores, caixas de tinta repousam junto à escadaria e um burburinho elétrico mistura ansiedade e esperança.',
      },
      {
        speaker: 'clarice',
        emotion: 'calm',
        stage: [{ id: 'clarice', position: 'center', emotion: 'calm' }],
        text: 'Amanhã à noite cada um escolhe com quem soltar a última lanterna. Dizem que o desejo escrito nela se cumpre… mas eu sempre achei que o verdadeiro milagre é ter coragem de entregá-la.',
      },
      {
        speaker: 'soraia',
        emotion: 'tease',
        stage: [
          { id: 'clarice', position: 'left', emotion: 'calm' },
          { id: 'soraia', position: 'right', emotion: 'tease' },
        ],
        text: 'Ouviu isso? Todo mundo já tem alguém na cabeça. E você… já decidiu quem vai procurar quando o céu acender?',
      },
      {
        speaker: 'kira',
        emotion: 'happy',
        stage: [
          { id: 'kira', position: 'left', emotion: 'happy' },
          { id: 'soraia', position: 'right', emotion: 'calm' },
        ],
        text: 'Ei! Sem pressão no último dia! Primeiro temos que terminar os preparativos — depois eu aposto quem fica mais vermelho na hora da verdade!',
      },
      {
        speaker: 'narrator',
        text: 'Hoje é sua última tarde livre antes do festival. Antes de seguir para o mapa, o que você promete a si mesmo?',
        choices: [
          {
            id: 'm4_brave',
            text: '“Não vou esconder o que sinto quando a noite chegar.”',
            sublabel: '+2 Coragem · +1 Afeto geral',
            effect: { stats: { courage: 2 }, affinity: { amora: 1, kira: 1, scarlett: 1 } },
            response: [
              {
                speaker: 'kira',
                emotion: 'happy',
                sfx: 'heart',
                stage: [{ id: 'kira', position: 'center', emotion: 'happy' }],
                text: 'É assim que se fala! Coração na linha de frente — aposto que vai valer cada segundo.',
              },
            ],
          },
          {
            id: 'm4_heart',
            text: '“Quero ouvir cada pessoa com calma antes de escolher.”',
            sublabel: '+2 Sensibilidade · +1 Afeto geral',
            effect: { stats: { sensitivity: 2 }, affinity: { hana: 1, clarice: 1, iara: 1 } },
            response: [
              {
                speaker: 'clarice',
                emotion: 'blush',
                sfx: 'heart',
                stage: [{ id: 'clarice', position: 'center', emotion: 'blush' }],
                text: 'Uma resposta gentil… é raro encontrar alguém que ainda escute as entrelinhas desse jeito.',
              },
            ],
          },
          {
            id: 'm4_myst',
            text: '“Vou deixar o destino cruzar todas as linhas esta noite.”',
            sublabel: '+2 Mistério · +1 Afeto geral',
            effect: { stats: { mystery: 2 }, affinity: { soraia: 1, livia: 1, dalia: 1 } },
            response: [
              {
                speaker: 'soraia',
                emotion: 'tease',
                sfx: 'chime',
                stage: [{ id: 'soraia', position: 'center', emotion: 'tease' }],
                text: 'Mmm… misterioso até o penúltimo capítulo. Mal posso esperar para ver qual final você vai escrever.',
              },
            ],
          },
        ],
      },
    ],
  },
};

export const EVENING_SCENES: Record<number, SceneDefinition> = {
  1: {
    id: 'evening_day1',
    title: 'O Som do Terraço',
    location: 'rooftop',
    mood: 'sunset',
    day: 1,
    period: 'Entardecer',
    lines: [
      {
        speaker: 'narrator',
        text: 'Antes de voltar para casa, o céu tinge o oceano de cobre e lavanda. Um acorde solitário ecoa vindo do topo da escada metálica.',
      },
      {
        speaker: 'teo',
        emotion: 'calm',
        stage: [{ id: 'teo', position: 'center', emotion: 'calm' }],
        text: 'Ah… achei que ninguém mais subia aqui depois das cinco. Pode ficar. A vista melhora quando você para de olhar pro relógio.',
      },
      {
        speaker: 'kira',
        emotion: 'tease',
        stage: [
          { id: 'teo', position: 'left', emotion: 'calm' },
          { id: 'kira', position: 'right', emotion: 'tease' },
        ],
        text: 'Ei, Téo, para de roubar o aluno novo! Ele ainda me deve uma corrida até o portão antes que o zelador tranque tudo!',
      },
      {
        speaker: 'narrator',
        text: 'A brisa sopra as mangas enormes do cardigã de Kira e desarruma os fios cinza de Téo. Você ri por dentro: pela primeira vez em meses, uma escola nova parece um começo de verdade.',
        choices: [
          {
            id: 'e1_teo',
            text: 'Ficar cinco minutos ouvindo a fita de Téo em silêncio.',
            sublabel: '+Afeto com Téo · +Sensibilidade',
            effect: { affinity: { teo: 2 }, stats: { sensitivity: 1 } },
            response: [
              {
                speaker: 'teo',
                emotion: 'happy',
                sfx: 'heart',
                stage: [{ id: 'teo', position: 'center', emotion: 'happy' }],
                text: '…Valeu. Quase ninguém aguenta ficar em silêncio sem puxar o celular. Quando quiser fugir da barulheira, o lado B tá sempre tocando aqui.',
              },
            ],
          },
          {
            id: 'e1_kira',
            text: 'Aceitar o desafio de Kira até o portão principal.',
            sublabel: '+Afeto com Kira · +Coragem',
            effect: { affinity: { kira: 2 }, stats: { courage: 1 } },
            response: [
              {
                speaker: 'kira',
                emotion: 'happy',
                sfx: 'heart',
                stage: [{ id: 'kira', position: 'center', emotion: 'happy' }],
                text: 'Hah! Sabia que você não ia amarelar! Quem perder paga o sorvete amanhã!',
              },
            ],
          },
        ],
      },
    ],
  },
  2: {
    id: 'evening_day2',
    title: 'Perfume da Estufa',
    location: 'greenhouse',
    mood: 'romance',
    day: 2,
    period: 'Entardecer',
    lines: [
      {
        speaker: 'narrator',
        text: 'O atalho pelo jardim da estufa revela um silêncio verde atravessado por vagalumes precoces e o som suave de um leque cortando o ar.',
      },
      {
        speaker: 'iara',
        emotion: 'calm',
        stage: [{ id: 'iara', position: 'center', emotion: 'calm' }],
        text: 'Você pisa mais leve do que o resto da turma. As orquídeas gostam disso.',
      },
      {
        speaker: 'soraia',
        emotion: 'tease',
        stage: [
          { id: 'iara', position: 'left', emotion: 'calm' },
          { id: 'soraia', position: 'right', emotion: 'tease' },
        ],
        text: 'Ou será que está perdido procurando alguém? Eu sempre digo: quem se perde na estufa encontra exatamente o que estava evitando.',
      },
      {
        speaker: 'narrator',
        text: 'O entardecer tinge o vidro de dourado. A quem você oferece seu elogio sincero?',
        choices: [
          {
            id: 'e2_iara',
            text: 'Elogiar a calma precisa do ensaio de Iara.',
            sublabel: '+Afeto com Iara · +Sensibilidade',
            effect: { affinity: { iara: 2 }, stats: { sensitivity: 1 } },
            response: [
              {
                speaker: 'iara',
                emotion: 'blush',
                sfx: 'heart',
                stage: [{ id: 'iara', position: 'center', emotion: 'blush' }],
                text: 'Poucos reparam no tempo entre um movimento e outro. Obrigada por olhar de verdade.',
              },
            ],
          },
          {
            id: 'e2_soraia',
            text: 'Perguntar qual é o segredo que Soraia esconde no cachecol.',
            sublabel: '+Afeto com Soraia · +Mistério',
            effect: { affinity: { soraia: 2 }, stats: { mystery: 1 } },
            response: [
              {
                speaker: 'soraia',
                emotion: 'happy',
                sfx: 'heart',
                stage: [{ id: 'soraia', position: 'center', emotion: 'happy' }],
                text: 'Ora… finalmente alguém fez uma pergunta boa. Continua voltando que um dia eu conto.',
              },
            ],
          },
        ],
      },
    ],
  },
  3: {
    id: 'evening_day3',
    title: 'Quadro Sob a Chuva',
    location: 'atelier',
    mood: 'sunset',
    day: 3,
    period: 'Entardecer',
    lines: [
      {
        speaker: 'narrator',
        text: 'Quando a chuva finalmente vira neblina, a luz amarela da claraboia do ateliê atrai seu olhar. Clarice descansa sobre o sofá turquesa enquanto Dália pendura fitas metálicas no teto.',
      },
      {
        speaker: 'clarice',
        emotion: 'sad',
        stage: [{ id: 'clarice', position: 'center', emotion: 'sad' }],
        text: 'Às vezes me canso de ter que pintar tudo com harmonia perfeita. A vida lá fora parece bem mais viva quando as cores borram.',
      },
      {
        speaker: 'dalia',
        emotion: 'happy',
        stage: [
          { id: 'clarice', position: 'left', emotion: 'calm' },
          { id: 'dalia', position: 'right', emotion: 'happy' },
        ],
        text: 'Então passa o pincel azul por cima do dourado! Regras bonitinhas são só molduras com medo de quebrar.',
      },
      {
        speaker: 'narrator',
        text: 'Qual gesto você deixa registrado nessa tarde no ateliê?',
        choices: [
          {
            id: 'e3_clarice',
            text: 'Sentar ao lado de Clarice e pedir para ela pintar algo só para ela.',
            sublabel: '+Afeto com Clarice · +Sensibilidade',
            effect: { affinity: { clarice: 2 }, stats: { sensitivity: 1 } },
            response: [
              {
                speaker: 'clarice',
                emotion: 'blush',
                sfx: 'heart',
                stage: [{ id: 'clarice', position: 'center', emotion: 'blush' }],
                text: '…Você sempre diz exatamente o que eu não tinha coragem de pedir em voz alta. Obrigada.',
              },
            ],
          },
          {
            id: 'e3_dalia',
            text: 'Ajudar Dália a misturar tintas improváveis na paleta.',
            sublabel: '+Afeto com Dália · +Coragem',
            effect: { affinity: { dalia: 2 }, stats: { courage: 1 } },
            response: [
              {
                speaker: 'dalia',
                emotion: 'tease',
                sfx: 'heart',
                stage: [{ id: 'dalia', position: 'center', emotion: 'tease' }],
                text: 'Adoro mãos sujas de tinta. Sinal de que a pessoa não vive só olhando pela janela.',
              },
            ],
          },
        ],
      },
    ],
  },
  4: {
    id: 'evening_day4',
    title: 'Antes da Lua Cheia',
    location: 'studio',
    mood: 'romance',
    day: 4,
    period: 'Entardecer',
    lines: [
      {
        speaker: 'narrator',
        text: 'A última noite antes do festival chega devagar. Pelo corredor do estúdio, um violino grave dialoga com acordes lentos de guitarra — um dueto improvável entre Lívia e Scarlett.',
      },
      {
        speaker: 'livia',
        emotion: 'calm',
        stage: [
          { id: 'livia', position: 'left', emotion: 'calm' },
          { id: 'scarlett', position: 'right', emotion: 'calm' },
        ],
        text: 'Veja quem apareceu para o ensaio secreto. Nada mais justo do que o protagonista da semana assistir ao prelúdio.',
      },
      {
        speaker: 'scarlett',
        emotion: 'tease',
        stage: [
          { id: 'livia', position: 'left', emotion: 'calm' },
          { id: 'scarlett', position: 'right', emotion: 'tease' },
        ],
        text: 'Se você contar pra alguém que eu chorei na ponte da música, eu te expulso da escola no próximo riff.',
      },
      {
        speaker: 'narrator',
        text: 'Um último suspiro antes de amanhecer o grande dia. Que promessa você deixa no ar?',
        choices: [
          {
            id: 'e4_renato',
            text: 'Agradecer silenciosamente a Renato, que manteve as portas abertas até tarde.',
            sublabel: '+Afeto com Renato · +Mistério',
            effect: { affinity: { renato: 2 }, stats: { mystery: 1 } },
            response: [
              {
                speaker: 'renato',
                emotion: 'blush',
                sfx: 'heart',
                stage: [{ id: 'renato', position: 'center', emotion: 'blush' }],
                text: '…Não precisa agradecer. Só… aparece cedo amanhã, tá? Eu guardei uma lanterna extra.',
              },
            ],
          },
          {
            id: 'e4_scarlett',
            text: 'Prometer a Scarlett um lugar na primeira fila do show.',
            sublabel: '+Afeto com Scarlett · +Coragem',
            effect: { affinity: { scarlett: 2 }, stats: { courage: 1 } },
            response: [
              {
                speaker: 'scarlett',
                emotion: 'blush',
                sfx: 'heart',
                stage: [{ id: 'scarlett', position: 'center', emotion: 'blush' }],
                text: 'Vou cobrar isso… e olhar direto pra lá na última nota.',
              },
            ],
          },
          {
            id: 'e4_livia',
            text: 'Convidar Lívia para improvisar a última cena fora do roteiro.',
            sublabel: '+Afeto com Lívia · +Mistério',
            effect: { affinity: { livia: 2 }, stats: { mystery: 1 } },
            response: [
              {
                speaker: 'livia',
                emotion: 'happy',
                sfx: 'heart',
                stage: [{ id: 'livia', position: 'center', emotion: 'happy' }],
                text: 'Cuidado com o que pede. Quando eu saio do roteiro, costumo falar toda a verdade.',
              },
            ],
          },
        ],
      },
    ],
  },
};

export const FESTIVAL_INTRO_SCENE: SceneDefinition = {
  id: 'festival_intro',
  title: 'Noite das Lanternas',
  location: 'festival',
  mood: 'festival',
  day: 5,
  period: 'Noite',
  lines: [
    {
      speaker: 'narrator',
      text: 'Sexta-feira, oito da noite. O Colégio Mirante se transformou em um céu particular: centenas de lanternas âmbar oscilam sobre o pátio, espelhadas pela maré tranquila lá embaixo.',
    },
    {
      speaker: 'narrator',
      text: 'A banda começa um acorde macio ao fundo. As folhas de outono dançam entre projeções azuis, risadas e confissões sussurradas pelos cantos iluminados.',
    },
    {
      speaker: 'narrator',
      sfx: 'chime',
      text: 'Você segura uma lanterna morna nas mãos. O papel ainda está em branco — só falta escrever um nome e caminhar até quem acelerou o seu coração esta semana.',
    },
  ],
};

// Bespoke 1-on-1 character encounters reachable from the Campus Map
export const CHARACTER_SCENES: Record<CharacterId, { first: SceneDefinition; bond: SceneDefinition }> = {
  amora: {
    first: {
      id: 'char_amora_1',
      title: 'Entre Voltas e Cafés',
      location: 'courtyard',
      mood: 'sunset',
      day: 1,
      period: 'Tarde',
      featuredCharacter: 'amora',
      lines: [
        {
          speaker: 'amora',
          emotion: 'happy',
          stage: [{ id: 'amora', position: 'center', emotion: 'happy' }],
          text: 'Chegou na hora certa! Eu sempre trago dois pãezinhos da padaria do meu pai para depois do treino. Um deles tem recheio extra — quer arriscar?',
        },
        {
          speaker: 'amora',
          emotion: 'sad',
          stage: [{ id: 'amora', position: 'center', emotion: 'sad' }],
          text: 'Às vezes todo mundo acha que eu nunca canso… que a capitã sempre acorda pronta para salvar o dia. Mas tem manhã que eu só queria sentar e conversar sem ter que liderar nada.',
        },
        {
          speaker: 'narrator',
          text: 'Ela olha para o céu âmbar, esperando você responder sem clichês.',
          choices: [
            {
              id: 'am1_a',
              text: '“Comigo você nunca precisa fingir que é invencível.”',
              sublabel: '+3 Afeto · +1 Sensibilidade',
              effect: { affinity: { amora: 3 }, stats: { sensitivity: 1 }, flag: 'bond_amora' },
              response: [
                {
                  speaker: 'amora',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'amora', position: 'center', emotion: 'blush' }],
                  text: '…Puxa. Você não faz ideia do alívio que deu ouvir isso agora. Promete que vai sentar aqui comigo de novo?',
                },
              ],
            },
            {
              id: 'am1_b',
              text: '“Divide o pão comigo e deixa que hoje eu cuido das suas tarefas.”',
              sublabel: '+2 Afeto · +1 Coragem',
              effect: { affinity: { amora: 2 }, stats: { courage: 1 } },
              response: [
                {
                  speaker: 'amora',
                  emotion: 'happy',
                  sfx: 'chime',
                  stage: [{ id: 'amora', position: 'center', emotion: 'happy' }],
                  text: 'Ei, não me mima assim que eu fico mal acostumada! Mas obrigada… de verdade.',
                },
              ],
            },
          ],
        },
      ],
    },
    bond: {
      id: 'char_amora_2',
      title: 'No Seu Ritmo',
      location: 'rooftop',
      mood: 'romance',
      day: 2,
      period: 'Tarde',
      featuredCharacter: 'amora',
      lines: [
        {
          speaker: 'amora',
          emotion: 'blush',
          stage: [{ id: 'amora', position: 'center', emotion: 'blush' }],
          text: 'Sabe… eu costumava contar os segundos de cada volta. Agora eu só conto quanto falta até te encontrar no intervalo.',
        },
        {
          speaker: 'narrator',
          text: 'O vento balança seus cachos e ela estende o mindinho com um sorriso tímido.',
          choices: [
            {
              id: 'am2_a',
              text: 'Segurar a mão dela inteira em vez de só o mindinho.',
              sublabel: '+3 Afeto · +1 Coragem',
              effect: { affinity: { amora: 3 }, stats: { courage: 1 }, flag: 'promise_amora' },
              response: [
                {
                  speaker: 'amora',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'amora', position: 'center', emotion: 'blush' }],
                  text: 'Aí meu coração dispara mais rápido que na final estadual… Guarda a noite do festival pra mim?',
                },
              ],
            },
          ],
        },
      ],
    },
  },
  hana: {
    first: {
      id: 'char_hana_1',
      title: 'A Página Dobrada',
      location: 'library',
      mood: 'romance',
      day: 1,
      period: 'Tarde',
      featuredCharacter: 'hana',
      lines: [
        {
          speaker: 'hana',
          emotion: 'happy',
          stage: [{ id: 'hana', position: 'center', emotion: 'happy' }],
          text: 'Você veio mesmo! Olha o que achei dentro de um romance de 1984: um bilhete que diz “te espero depois da chuva”. Nunca descobriram quem escreveu.',
        },
        {
          speaker: 'hana',
          emotion: 'blush',
          stage: [{ id: 'hana', position: 'center', emotion: 'blush' }],
          text: 'É bobeira, né? Eu também escrevo coisas assim no jornal sob pseudônimo… mas tenho medo de assinar e rirem de mim.',
        },
        {
          speaker: 'narrator',
          text: 'Os óculos vermelhos escorregam levemente enquanto ela segura o caderno contra o peito.',
          choices: [
            {
              id: 'hn1_a',
              text: '“Eu adoraria ser o primeiro leitor quando você decidir assinar.”',
              sublabel: '+3 Afeto · +1 Sensibilidade',
              effect: { affinity: { hana: 3 }, stats: { sensitivity: 1 }, flag: 'bond_hana' },
              response: [
                {
                  speaker: 'hana',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'hana', position: 'center', emotion: 'blush' }],
                  text: 'N-não diz assim tão bonito sem avisar! Vou deixar o próximo capítulo separado só pra você…',
                },
              ],
            },
            {
              id: 'hn1_b',
              text: '“Vamos deixar a nossa própria mensagem nesse livro.”',
              sublabel: '+2 Afeto · +1 Mistério',
              effect: { affinity: { hana: 2 }, stats: { mystery: 1 } },
              response: [
                {
                  speaker: 'hana',
                  emotion: 'happy',
                  sfx: 'chime',
                  stage: [{ id: 'hana', position: 'center', emotion: 'happy' }],
                  text: 'Que ideia mágica! Toma a caneta vermelha — só promete não estragar a margem!',
                },
              ],
            },
          ],
        },
      ],
    },
    bond: {
      id: 'char_hana_2',
      title: 'Marcador Vermelho',
      location: 'library',
      mood: 'romance',
      day: 2,
      period: 'Tarde',
      featuredCharacter: 'hana',
      lines: [
        {
          speaker: 'hana',
          emotion: 'blush',
          stage: [{ id: 'hana', position: 'center', emotion: 'blush' }],
          text: 'Eu… escrevi um novo conto ontem à noite. Só que, sem querer, o personagem principal começou a falar exatamente igual a você.',
        },
        {
          speaker: 'narrator',
          text: 'Ela esconde o rosto atrás da pasta, sorrindo entre as frestas.',
          choices: [
            {
              id: 'hn2_a',
              text: '“Posso descobrir como esse capítulo termina na noite do festival?”',
              sublabel: '+3 Afeto · +1 Sensibilidade',
              effect: { affinity: { hana: 3 }, stats: { sensitivity: 1 }, flag: 'promise_hana' },
              response: [
                {
                  speaker: 'hana',
                  emotion: 'happy',
                  sfx: 'heart',
                  stage: [{ id: 'hana', position: 'center', emotion: 'happy' }],
                  text: 'Pode! Eu… eu vou esperar você na janela das lanternas.',
                },
              ],
            },
          ],
        },
      ],
    },
  },
  bia: {
    first: {
      id: 'char_bia_1',
      title: 'Ensaio Fotográfico Improvisado',
      location: 'courtyard',
      mood: 'morning',
      day: 1,
      period: 'Tarde',
      featuredCharacter: 'bia',
      lines: [
        {
          speaker: 'bia',
          emotion: 'tease',
          stage: [{ id: 'bia', position: 'center', emotion: 'tease' }],
          text: 'Tchanã! Achou que ia escapar da câmera? Toda semana eu monto um álbum de quem faz essa escola parecer menos assustadora.',
        },
        {
          speaker: 'bia',
          emotion: 'sad',
          stage: [{ id: 'bia', position: 'center', emotion: 'sad' }],
          text: 'Na real… como já mudei de cidade quatro vezes, aprendi a colecionar fotos rápido antes de ter que dizer tchau. Não gosto muito de começar coisa que acaba.',
        },
        {
          speaker: 'narrator',
          text: 'Por um raro segundo, as piadas silenciam.',
          choices: [
            {
              id: 'bi1_a',
              text: '“Então tira uma foto minha todo mês — eu não vou a lugar nenhum.”',
              sublabel: '+3 Afeto · +1 Coragem',
              effect: { affinity: { bia: 3 }, stats: { courage: 1 }, flag: 'bond_bia' },
              response: [
                {
                  speaker: 'bia',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'bia', position: 'center', emotion: 'blush' }],
                  text: 'Ei… isso é golpe baixo com uma cineasta amadora! Pronto, vou cobrar essa promessa no álbum do ano inteiro.',
                },
              ],
            },
            {
              id: 'bi1_b',
              text: '“Faz uma pose você também; alguém tem que estar no quadro.”',
              sublabel: '+2 Afeto · +1 Sensibilidade',
              effect: { affinity: { bia: 2 }, stats: { sensitivity: 1 } },
              response: [
                {
                  speaker: 'bia',
                  emotion: 'happy',
                  sfx: 'chime',
                  stage: [{ id: 'bia', position: 'center', emotion: 'happy' }],
                  text: 'Trato feito! Só não ri da minha franja se o vento estragar o ângulo!',
                },
              ],
            },
          ],
        },
      ],
    },
    bond: {
      id: 'char_bia_2',
      title: 'Câmera Sem Timer',
      location: 'studio',
      mood: 'romance',
      day: 2,
      period: 'Tarde',
      featuredCharacter: 'bia',
      lines: [
        {
          speaker: 'bia',
          emotion: 'happy',
          stage: [{ id: 'bia', position: 'center', emotion: 'happy' }],
          text: 'Cheguei à conclusão científica de que o melhor cenário do Mirante é literalmente onde você estiver.',
        },
        {
          speaker: 'narrator',
          text: 'Ela ergue a câmera em selfie, encostando a bochecha bem perto da sua.',
          choices: [
            {
              id: 'bi2_a',
              text: 'Sorrir e combinar de guardar uma foto só para o festival.',
              sublabel: '+3 Afeto',
              effect: { affinity: { bia: 3 }, flag: 'promise_bia' },
              response: [
                {
                  speaker: 'bia',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'bia', position: 'center', emotion: 'blush' }],
                  text: 'Clicado! Melhor cena da temporada, sem necessidade de regravar.',
                },
              ],
            },
          ],
        },
      ],
    },
  },
  kira: {
    first: {
      id: 'char_kira_1',
      title: 'Desafio nas Mangas Longas',
      location: 'rooftop',
      mood: 'morning',
      day: 1,
      period: 'Tarde',
      featuredCharacter: 'kira',
      lines: [
        {
          speaker: 'kira',
          emotion: 'tease',
          stage: [{ id: 'kira', position: 'center', emotion: 'tease' }],
          text: 'Aha! Caiu na minha armadilha! Regras simples: pedra, papel ou tesoura. Se eu ganhar, você me conta um segredo vergonhoso.',
        },
        {
          speaker: 'kira',
          emotion: 'calm',
          stage: [{ id: 'kira', position: 'center', emotion: 'calm' }],
          text: '…Tá bom, eu admito: esse cardigã enorme é do meu irmão que foi estudar fora. Fico inventando apostas bobas porque detesto voltar pro terraço sozinha.',
        },
        {
          speaker: 'narrator',
          text: 'Ela sorri largo, mas os olhos azuis brilham com uma honestidade inesperada.',
          choices: [
            {
              id: 'ki1_a',
              text: '“Não precisa de aposta nenhuma. Eu volto aqui sempre que você chamar.”',
              sublabel: '+3 Afeto · +1 Coragem',
              effect: { affinity: { kira: 3 }, stats: { courage: 1 }, flag: 'bond_kira' },
              response: [
                {
                  speaker: 'kira',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'kira', position: 'center', emotion: 'blush' }],
                  text: 'Uau… você jogou sujo demais com essa frase! Tá, ganhei a melhor dupla da escola sem nem jogar.',
                },
              ],
            },
            {
              id: 'ki1_b',
              text: '“Então melhor de três — quem perder paga dois sorvetes!”',
              sublabel: '+2 Afeto · +1 Mistério',
              effect: { affinity: { kira: 2 }, stats: { mystery: 1 } },
              response: [
                {
                  speaker: 'kira',
                  emotion: 'happy',
                  sfx: 'chime',
                  stage: [{ id: 'kira', position: 'center', emotion: 'happy' }],
                  text: 'YES! Esse é o espírito! Prepara a carteira!',
                },
              ],
            },
          ],
        },
      ],
    },
    bond: {
      id: 'char_kira_2',
      title: 'Última Aposta',
      location: 'rooftop',
      mood: 'romance',
      day: 2,
      period: 'Tarde',
      featuredCharacter: 'kira',
      lines: [
        {
          speaker: 'kira',
          emotion: 'blush',
          stage: [{ id: 'kira', position: 'center', emotion: 'blush' }],
          text: 'Quer saber qual é a única aposta que eu tô com medo de perder? Perguntar se você vem assistir às lanternas comigo.',
        },
        {
          speaker: 'narrator',
          text: 'As mangas compridas cobrem metade do sorriso dela enquanto espera sua resposta.',
          choices: [
            {
              id: 'ki2_a',
              text: '“Pode comemorar desde já — você acabou de vencer.”',
              sublabel: '+3 Afeto',
              effect: { affinity: { kira: 3 }, flag: 'promise_kira' },
              response: [
                {
                  speaker: 'kira',
                  emotion: 'happy',
                  sfx: 'heart',
                  stage: [{ id: 'kira', position: 'center', emotion: 'happy' }],
                  text: 'Aí sim!! Melhor prêmio que eu já levei!',
                },
              ],
            },
          ],
        },
      ],
    },
  },
  renato: {
    first: {
      id: 'char_renato_1',
      title: 'Café Depois do Sinal',
      location: 'library',
      mood: 'sunset',
      day: 1,
      period: 'Tarde',
      featuredCharacter: 'renato',
      lines: [
        {
          speaker: 'renato',
          emotion: 'calm',
          stage: [{ id: 'renato', position: 'center', emotion: 'calm' }],
          text: 'Você parece cansado. Peguei dois cafés na máquina antes de acabar o quente. Pode ficar com o menos amargo.',
        },
        {
          speaker: 'renato',
          emotion: 'sad',
          stage: [{ id: 'renato', position: 'center', emotion: 'sad' }],
          text: 'Todo mundo diz que eu sou frio ou distante. Só aprendi cedo que, quando alguém tem que manter a casa inteira de pé, falar demais só atrapalha.',
        },
        {
          speaker: 'narrator',
          text: 'A luz da janela desenha o perfil calmo dele em tons de grafite e âmbar.',
          choices: [
            {
              id: 're1_a',
              text: '“Eu reparo em cada coisa que você faz. Você não precisa carregar tudo calado.”',
              sublabel: '+3 Afeto · +1 Sensibilidade',
              effect: { affinity: { renato: 3 }, stats: { sensitivity: 1 }, flag: 'bond_renato' },
              response: [
                {
                  speaker: 'renato',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'renato', position: 'center', emotion: 'blush' }],
                  text: '…Faz muito tempo que ninguém me olha com essa calma. Obrigado. Mesmo.',
                },
              ],
            },
            {
              id: 're1_b',
              text: '“Fica comigo aqui cinco minutos antes de voltar ao conselho.”',
              sublabel: '+2 Afeto · +1 Mistério',
              effect: { affinity: { renato: 2 }, stats: { mystery: 1 } },
              response: [
                {
                  speaker: 'renato',
                  emotion: 'happy',
                  sfx: 'chime',
                  stage: [{ id: 'renato', position: 'center', emotion: 'happy' }],
                  text: 'Posso ficar dez. Os relatórios podem esperar um pouco.',
                },
              ],
            },
          ],
        },
      ],
    },
    bond: {
      id: 'char_renato_2',
      title: 'Sinal de Paz',
      location: 'courtyard',
      mood: 'romance',
      day: 2,
      period: 'Tarde',
      featuredCharacter: 'renato',
      lines: [
        {
          speaker: 'renato',
          emotion: 'calm',
          stage: [{ id: 'renato', position: 'center', emotion: 'calm' }],
          text: 'Não sou bom em criar expectativas… mas percebi que procuro você no corredor toda vez que chego na escola.',
        },
        {
          speaker: 'narrator',
          text: 'Ele tira do bolso um pequeno bilhete dobrado com seu nome e o horário das lanternas.',
          choices: [
            {
              id: 're2_a',
              text: 'Guardar o bilhete no bolso e sorrir: “Estarei lá.”',
              sublabel: '+3 Afeto',
              effect: { affinity: { renato: 3 }, flag: 'promise_renato' },
              response: [
                {
                  speaker: 'renato',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'renato', position: 'center', emotion: 'blush' }],
                  text: 'Então vai ser a melhor noite do ano pra mim.',
                },
              ],
            },
          ],
        },
      ],
    },
  },
  teo: {
    first: {
      id: 'char_teo_1',
      title: 'Frequência do Entardecer',
      location: 'rooftop',
      mood: 'sunset',
      day: 1,
      period: 'Tarde',
      featuredCharacter: 'teo',
      lines: [
        {
          speaker: 'teo',
          emotion: 'calm',
          stage: [{ id: 'teo', position: 'center', emotion: 'calm' }],
          text: 'Pega um lado do fone. Acabei de misturar o barulho das ondas ali embaixo com um riff de violão. Fica melhor de olhos fechados.',
        },
        {
          speaker: 'teo',
          emotion: 'sad',
          stage: [{ id: 'teo', position: 'center', emotion: 'sad' }],
          text: 'Recebi um e-mail ontem… bolsa de produção musical em outra cidade. Todo mundo me manda aceitar sem pensar. Mas e se a trilha mais importante estiver aqui?',
        },
        {
          speaker: 'narrator',
          text: 'O fio do fone balança devagar entre vocês dois.',
          choices: [
            {
              id: 'te1_a',
              text: '“Vai atrás do seu som — e grava um pedaço de mim junto com você.”',
              sublabel: '+3 Afeto · +1 Sensibilidade',
              effect: { affinity: { teo: 3 }, stats: { sensitivity: 1 }, flag: 'bond_teo' },
              response: [
                {
                  speaker: 'teo',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'teo', position: 'center', emotion: 'blush' }],
                  text: 'Caramba… ninguém tinha acertado o tom assim. Acho que você acabou de inspirar o lado B inteiro.',
                },
              ],
            },
            {
              id: 'te1_b',
              text: '“Toca mais uma música antes de decidir. O resto espera.”',
              sublabel: '+2 Afeto · +1 Mistério',
              effect: { affinity: { teo: 2 }, stats: { mystery: 1 } },
              response: [
                {
                  speaker: 'teo',
                  emotion: 'happy',
                  sfx: 'chime',
                  stage: [{ id: 'teo', position: 'center', emotion: 'happy' }],
                  text: 'Justo. Algumas decisões merecem uma trilha sonora decente.',
                },
              ],
            },
          ],
        },
      ],
    },
    bond: {
      id: 'char_teo_2',
      title: 'Faixa Secreta',
      location: 'studio',
      mood: 'romance',
      day: 2,
      period: 'Tarde',
      featuredCharacter: 'teo',
      lines: [
        {
          speaker: 'teo',
          emotion: 'happy',
          stage: [{ id: 'teo', position: 'center', emotion: 'happy' }],
          text: 'Terminei a demo da fita ontem. Coloquei o nome de “Entre Linhas”… mas na verdade é sobre você.',
        },
        {
          speaker: 'narrator',
          text: 'Ele olha para o chão com um meio sorriso raro, quase tímido.',
          choices: [
            {
              id: 'te2_a',
              text: '“Então vamos ouvir o final juntos no festival?”',
              sublabel: '+3 Afeto',
              effect: { affinity: { teo: 3 }, flag: 'promise_teo' },
              response: [
                {
                  speaker: 'teo',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'teo', position: 'center', emotion: 'blush' }],
                  text: 'Fechado. Vai ser a minha faixa favorita da vida inteira.',
                },
              ],
            },
          ],
        },
      ],
    },
  },
  maite: {
    first: {
      id: 'char_maite_1',
      title: 'Prisma Azul',
      location: 'atelier',
      mood: 'sunset',
      day: 1,
      period: 'Tarde',
      featuredCharacter: 'maite',
      lines: [
        {
          speaker: 'maite',
          emotion: 'calm',
          stage: [{ id: 'maite', position: 'center', emotion: 'calm' }],
          text: 'Olha só através dessa lente. Quando o ângulo acerta, uma lâmpada barata vira uma constelação inteira na parede.',
        },
        {
          speaker: 'maite',
          emotion: 'sad',
          stage: [{ id: 'maite', position: 'center', emotion: 'sad' }],
          text: 'Eu e meu antigo melhor amigo construíamos essas coisas juntos… até uma briga estúpida que nunca fechamos. Às vezes acho que vou fracassar sozinha nesse festival.',
        },
        {
          speaker: 'narrator',
          text: 'O pingente azul brilha fraco perto do rosto dela enquanto ela encosta a mão nos cachos.',
          choices: [
            {
              id: 'ma1_a',
              text: '“Você não está sozinha nisso. Me ensina a ajustar os espelhos.”',
              sublabel: '+3 Afeto · +1 Coragem',
              effect: { affinity: { maite: 3 }, stats: { courage: 1 }, flag: 'bond_maite' },
              response: [
                {
                  speaker: 'maite',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'maite', position: 'center', emotion: 'blush' }],
                  text: '…Nossa, obrigado. Fazia anos que ninguém falava “me ensina” sem achar meus projetos impossíveis.',
                },
              ],
            },
            {
              id: 'ma1_b',
              text: '“O brilho que você cria agora vai abrir espaço para novos começos.”',
              sublabel: '+2 Afeto · +1 Sensibilidade',
              effect: { affinity: { maite: 2 }, stats: { sensitivity: 1 } },
              response: [
                {
                  speaker: 'maite',
                  emotion: 'happy',
                  sfx: 'chime',
                  stage: [{ id: 'maite', position: 'center', emotion: 'happy' }],
                  text: 'Acho que você tem razão… obrigada por me lembrar disso.',
                },
              ],
            },
          ],
        },
      ],
    },
    bond: {
      id: 'char_maite_2',
      title: 'Primeira Luz Acesa',
      location: 'atelier',
      mood: 'romance',
      day: 2,
      period: 'Tarde',
      featuredCharacter: 'maite',
      lines: [
        {
          speaker: 'maite',
          emotion: 'happy',
          stage: [{ id: 'maite', position: 'center', emotion: 'happy' }],
          text: 'Consegui! E ajustei um prisma menor só para refletir dourado perto da escada onde você vai estar na sexta.',
        },
        {
          speaker: 'narrator',
          text: 'Ela toca o medalhão azul e respira fundo com um brilho novo nos olhos.',
          choices: [
            {
              id: 'ma2_a',
              text: '“Quero estar bem ao seu lado quando o céu inteiro acender.”',
              sublabel: '+3 Afeto',
              effect: { affinity: { maite: 3 }, flag: 'promise_maite' },
              response: [
                {
                  speaker: 'maite',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'maite', position: 'center', emotion: 'blush' }],
                  text: 'Promessa fechada! Vai ser a nossa noite mais luminosa.',
                },
              ],
            },
          ],
        },
      ],
    },
  },
  dalia: {
    first: {
      id: 'char_dalia_1',
      title: 'Colar de Coisas Perdidas',
      location: 'atelier',
      mood: 'sunset',
      day: 1,
      period: 'Tarde',
      featuredCharacter: 'dalia',
      lines: [
        {
          speaker: 'dalia',
          emotion: 'tease',
          stage: [{ id: 'dalia', position: 'center', emotion: 'tease' }],
          text: 'Vem cá, estende a mão. Escolhe um amuleto desta caixa: uma chave enferrujada, um dado gasto ou um botão azul de casaco.',
        },
        {
          speaker: 'dalia',
          emotion: 'calm',
          stage: [{ id: 'dalia', position: 'center', emotion: 'calm' }],
          text: 'As pessoas riem do meu estilo e acham que eu só quero chocar. A verdade é que eu só não suporto viver dentro de uma vitrine igual para todo mundo.',
        },
        {
          speaker: 'narrator',
          text: 'O olhar verde-acinzentado dela é mais gentil do que qualquer rumor da escola.',
          choices: [
            {
              id: 'da1_a',
              text: '“É justamente por não caber em vitrine que todo mundo te olha — inclusive eu.”',
              sublabel: '+3 Afeto · +1 Mistério',
              effect: { affinity: { dalia: 3 }, stats: { mystery: 1 }, flag: 'bond_dalia' },
              response: [
                {
                  speaker: 'dalia',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'dalia', position: 'center', emotion: 'blush' }],
                  text: 'Olha você… sabendo desmontar minhas defesas numa frase só. Toma a chave. Guarda com cuidado.',
                },
              ],
            },
            {
              id: 'da1_b',
              text: '“Adoro o seu jeito. Posso ler o próximo número do seu zine?”',
              sublabel: '+2 Afeto · +1 Sensibilidade',
              effect: { affinity: { dalia: 2 }, stats: { sensitivity: 1 } },
              response: [
                {
                  speaker: 'dalia',
                  emotion: 'happy',
                  sfx: 'chime',
                  stage: [{ id: 'dalia', position: 'center', emotion: 'happy' }],
                  text: 'Claro! Só não conta pro diretor onde fica o mimeógrafo.',
                },
              ],
            },
          ],
        },
      ],
    },
    bond: {
      id: 'char_dalia_2',
      title: 'Edição Única',
      location: 'atelier',
      mood: 'romance',
      day: 2,
      period: 'Tarde',
      featuredCharacter: 'dalia',
      lines: [
        {
          speaker: 'dalia',
          emotion: 'happy',
          stage: [{ id: 'dalia', position: 'center', emotion: 'happy' }],
          text: 'Eu costumo fugir de festas barulhentas. Mas se você for… até que eu aceito brilhar um pouquinho entre as lanternas.',
        },
        {
          speaker: 'narrator',
          text: 'Ela segura a sua mão por um segundo a mais do que o necessário.',
          choices: [
            {
              id: 'da2_a',
              text: '“Eu encontro você em qualquer multidão, Dália.”',
              sublabel: '+3 Afeto',
              effect: { affinity: { dalia: 3 }, flag: 'promise_dalia' },
              response: [
                {
                  speaker: 'dalia',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'dalia', position: 'center', emotion: 'blush' }],
                  text: 'Então vou vestir o meu melhor caos só para você.',
                },
              ],
            },
          ],
        },
      ],
    },
  },
  iara: {
    first: {
      id: 'char_iara_1',
      title: 'O Tempo da Flor',
      location: 'greenhouse',
      mood: 'romance',
      day: 1,
      period: 'Tarde',
      featuredCharacter: 'iara',
      lines: [
        {
          speaker: 'iara',
          emotion: 'calm',
          stage: [{ id: 'iara', position: 'center', emotion: 'calm' }],
          text: 'Senta sem fazer pressa. Essa orquídea levou três estações para abrir um único botão. Hoje em dia quase ninguém tem paciência para esperar uma beleza crescer.',
        },
        {
          speaker: 'iara',
          emotion: 'calm',
          stage: [{ id: 'iara', position: 'center', emotion: 'calm' }],
          text: 'As marcas douradas no meu rosto vêm das histórias que minha avó me contou. Quando danço aqui com o leque, sinto que trago a voz dela para dentro do colégio.',
        },
        {
          speaker: 'narrator',
          text: 'A flor laranja no cabelo dela se destaca contra a folhagem esmeralda da estufa.',
          choices: [
            {
              id: 'ia1_a',
              text: '“É a coisa mais bonita e verdadeira que vi nesse colégio. Conta mais sobre ela.”',
              sublabel: '+3 Afeto · +1 Sensibilidade',
              effect: { affinity: { iara: 3 }, stats: { sensitivity: 1 }, flag: 'bond_iara' },
              response: [
                {
                  speaker: 'iara',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'iara', position: 'center', emotion: 'blush' }],
                  text: 'O seu coração sabe ouvir em silêncio. Isso é raro… e me deixa muito feliz.',
                },
              ],
            },
            {
              id: 'ia1_b',
              text: '“Posso assistir ao seu ensaio antes de ir embora?”',
              sublabel: '+2 Afeto · +1 Coragem',
              effect: { affinity: { iara: 2 }, stats: { courage: 1 } },
              response: [
                {
                  speaker: 'iara',
                  emotion: 'happy',
                  sfx: 'chime',
                  stage: [{ id: 'iara', position: 'center', emotion: 'happy' }],
                  text: 'Será uma honra. Só acompanha a respiração do vento comigo.',
                },
              ],
            },
          ],
        },
      ],
    },
    bond: {
      id: 'char_iara_2',
      title: 'Brisa da Noite',
      location: 'greenhouse',
      mood: 'romance',
      day: 2,
      period: 'Tarde',
      featuredCharacter: 'iara',
      lines: [
        {
          speaker: 'iara',
          emotion: 'happy',
          stage: [{ id: 'iara', position: 'center', emotion: 'happy' }],
          text: 'A primeira pétala da orquídea começou a ceder hoje. Acho que ela também sente quando alguém especial volta sempre ao mesmo jardim.',
        },
        {
          speaker: 'narrator',
          text: 'Os olhos verdes dela sustentam os seus com serenidade intensa.',
          choices: [
            {
              id: 'ia2_a',
              text: '“Na noite do festival, quero ver ela abrir junto com você.”',
              sublabel: '+3 Afeto',
              effect: { affinity: { iara: 3 }, flag: 'promise_iara' },
              response: [
                {
                  speaker: 'iara',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'iara', position: 'center', emotion: 'blush' }],
                  text: 'Então vou guardar a estufa e o meu sorriso para você.',
                },
              ],
            },
          ],
        },
      ],
    },
  },
  clarice: {
    first: {
      id: 'char_clarice_1',
      title: 'O Sofá Turquesa',
      location: 'atelier',
      mood: 'sunset',
      day: 1,
      period: 'Tarde',
      featuredCharacter: 'clarice',
      lines: [
        {
          speaker: 'clarice',
          emotion: 'calm',
          stage: [{ id: 'clarice', position: 'center', emotion: 'calm' }],
          text: 'Você entrou sem bater… gostei. Todo mundo bate, pede licença e fala comigo como se eu fosse feita de porcelana.',
        },
        {
          speaker: 'clarice',
          emotion: 'sad',
          stage: [{ id: 'clarice', position: 'center', emotion: 'sad' }],
          text: 'Sabe qual é o problema de ganhar medalha em pintura desde criança? As pessoas param de perguntar o que você quer viver e só esperam o próximo quadro perfeito.',
        },
        {
          speaker: 'narrator',
          text: 'Os cabelos ruivos brilham como cobre quente sob a claraboia aberta.',
          choices: [
            {
              id: 'cl1_a',
              text: '“Esquece a perfeição hoje. Me mostra um rabisco torto que você ame.”',
              sublabel: '+3 Afeto · +1 Sensibilidade',
              effect: { affinity: { clarice: 3 }, stats: { sensitivity: 1 }, flag: 'bond_clarice' },
              response: [
                {
                  speaker: 'clarice',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'clarice', position: 'center', emotion: 'blush' }],
                  text: '…Você acabou de fazer eu sorrir de verdade. Toma um pincel — vamos estragar uma tela em branco juntos?',
                },
              ],
            },
            {
              id: 'cl1_b',
              text: '“Eu gosto justamente do que existe por trás dos retratos.”',
              sublabel: '+2 Afeto · +1 Mistério',
              effect: { affinity: { clarice: 2 }, stats: { mystery: 1 } },
              response: [
                {
                  speaker: 'clarice',
                  emotion: 'happy',
                  sfx: 'chime',
                  stage: [{ id: 'clarice', position: 'center', emotion: 'happy' }],
                  text: 'Que curioso… parece que você consegue enxergar minhas rascunhos escondidos.',
                },
              ],
            },
          ],
        },
      ],
    },
    bond: {
      id: 'char_clarice_2',
      title: 'Tinta nas Mãos',
      location: 'atelier',
      mood: 'romance',
      day: 2,
      period: 'Tarde',
      featuredCharacter: 'clarice',
      lines: [
        {
          speaker: 'clarice',
          emotion: 'blush',
          stage: [{ id: 'clarice', position: 'center', emotion: 'blush' }],
          text: 'Tentei pintar o pôr do sol para o festival… mas toda vez que olho para o dourado, acabo pensando na forma como você me ouve.',
        },
        {
          speaker: 'narrator',
          text: 'Uma pequena mancha laranja no pulso dela denuncia a tarde inteira de ensaio.',
          choices: [
            {
              id: 'cl2_a',
              text: '“Me convida para ver o quadro pronto na sexta à noite?”',
              sublabel: '+3 Afeto',
              effect: { affinity: { clarice: 3 }, flag: 'promise_clarice' },
              response: [
                {
                  speaker: 'clarice',
                  emotion: 'happy',
                  sfx: 'heart',
                  stage: [{ id: 'clarice', position: 'center', emotion: 'happy' }],
                  text: 'Com uma condição: que você não saia de perto antes de assinarmos o céu de lanternas.',
                },
              ],
            },
          ],
        },
      ],
    },
  },
  soraia: {
    first: {
      id: 'char_soraia_1',
      title: 'Constelação Partida',
      location: 'greenhouse',
      mood: 'tension',
      day: 1,
      period: 'Tarde',
      featuredCharacter: 'soraia',
      lines: [
        {
          speaker: 'soraia',
          emotion: 'tease',
          stage: [{ id: 'soraia', position: 'center', emotion: 'tease' }],
          text: 'Ora, ora… não esperava visitas antes de escurecer. Está aqui atrás das fofocas do colégio ou só queria companhia?',
        },
        {
          speaker: 'soraia',
          emotion: 'calm',
          stage: [{ id: 'soraia', position: 'center', emotion: 'calm' }],
          text: 'Gosto de saber dos segredos dos outros porque assim ninguém me pega desprevenida. É bem solitário quando você percebe que todo mundo só quer respostas — nunca te perguntar como você está.',
        },
        {
          speaker: 'narrator',
          text: 'Ela puxa o cachecol marrom até o queixo, fingindo leveza.',
          choices: [
            {
              id: 'so1_a',
              text: '“Então sem segredos agora: como você está hoje de verdade, Soraia?”',
              sublabel: '+3 Afeto · +1 Mistério',
              effect: { affinity: { soraia: 3 }, stats: { mystery: 1 }, flag: 'bond_soraia' },
              response: [
                {
                  speaker: 'soraia',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'soraia', position: 'center', emotion: 'blush' }],
                  text: '…Olha só. Que pergunta perigosa. Acho que… agora estou bem melhor do que há cinco minutos.',
                },
              ],
            },
            {
              id: 'so1_b',
              text: '“Vim mesmo só pela companhia — o silêncio aqui é ótimo.”',
              sublabel: '+2 Afeto · +1 Sensibilidade',
              effect: { affinity: { soraia: 2 }, stats: { sensitivity: 1 } },
              response: [
                {
                  speaker: 'soraia',
                  emotion: 'happy',
                  sfx: 'chime',
                  stage: [{ id: 'soraia', position: 'center', emotion: 'happy' }],
                  text: 'Aí você acertou em cheio. Pode se sentar do meu lado.',
                },
              ],
            },
          ],
        },
      ],
    },
    bond: {
      id: 'char_soraia_2',
      title: 'Metade do Cachecol',
      location: 'greenhouse',
      mood: 'romance',
      day: 2,
      period: 'Tarde',
      featuredCharacter: 'soraia',
      lines: [
        {
          speaker: 'soraia',
          emotion: 'tease',
          stage: [{ id: 'soraia', position: 'center', emotion: 'tease' }],
          text: 'As estrelas dizem que sexta-feira vai fazer frio. Por pura coincidência, costurei uma fita dourada extra só para nós dois.',
        },
        {
          speaker: 'narrator',
          text: 'O olhar astuto cede espaço a uma ternura suave.',
          choices: [
            {
              id: 'so2_a',
              text: '“Guarda um espaço sob as estrelas pra mim, Soraia.”',
              sublabel: '+3 Afeto',
              effect: { affinity: { soraia: 3 }, flag: 'promise_soraia' },
              response: [
                {
                  speaker: 'soraia',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'soraia', position: 'center', emotion: 'blush' }],
                  text: 'Guardado. E dessa vez… sem nenhum mistério no caminho.',
                },
              ],
            },
          ],
        },
      ],
    },
  },
  scarlett: {
    first: {
      id: 'char_scarlett_1',
      title: 'Caderno de Letras',
      location: 'studio',
      mood: 'sunset',
      day: 1,
      period: 'Tarde',
      featuredCharacter: 'scarlett',
      lines: [
        {
          speaker: 'scarlett',
          emotion: 'surprised',
          stage: [{ id: 'scarlett', position: 'center', emotion: 'surprised' }],
          text: 'Ei! Fecha a porta antes que alguém ouça — eu estava só testando o refrão novo!',
        },
        {
          speaker: 'scarlett',
          emotion: 'blush',
          stage: [{ id: 'scarlett', position: 'center', emotion: 'blush' }],
          text: 'Todo mundo espera que eu cante raiva e guitarra estourada. Só que a letra que mais importa pra mim é… calma. E assustadoramente sincera.',
        },
        {
          speaker: 'narrator',
          text: 'Os cabelos vermelho-cereja balançam enquanto ela aperta a palheta entre os dedos.',
          choices: [
            {
              id: 'sc1_a',
              text: '“Toca pra mim. Prometo ouvir cada palavra sem rir.”',
              sublabel: '+3 Afeto · +1 Coragem',
              effect: { affinity: { scarlett: 3 }, stats: { courage: 1 }, flag: 'bond_scarlett' },
              response: [
                {
                  speaker: 'scarlett',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'scarlett', position: 'center', emotion: 'blush' }],
                  text: '…Tá bom. Mas não fica me encarando tão de perto ou eu erro o primeiro acorde!',
                },
              ],
            },
            {
              id: 'sc1_b',
              text: '“As melhores bandas sempre têm uma faixa que corta o coração.”',
              sublabel: '+2 Afeto · +1 Sensibilidade',
              effect: { affinity: { scarlett: 2 }, stats: { sensitivity: 1 } },
              response: [
                {
                  speaker: 'scarlett',
                  emotion: 'happy',
                  sfx: 'chime',
                  stage: [{ id: 'scarlett', position: 'center', emotion: 'happy' }],
                  text: 'Hah… gostei de você. Finalmente alguém que entende música de verdade.',
                },
              ],
            },
          ],
        },
      ],
    },
    bond: {
      id: 'char_scarlett_2',
      title: 'Primeira Fila',
      location: 'studio',
      mood: 'romance',
      day: 2,
      period: 'Tarde',
      featuredCharacter: 'scarlett',
      lines: [
        {
          speaker: 'scarlett',
          emotion: 'blush',
          stage: [{ id: 'scarlett', position: 'center', emotion: 'blush' }],
          text: 'Eu… escrevi um verso novo pensando na gente. Se você aparecer na primeira fila sexta à noite, eu canto ele direto pra você.',
        },
        {
          speaker: 'narrator',
          text: 'Ela ajeita os óculos na cabeça tentando parecer durona, falhando do jeito mais fofo possível.',
          choices: [
            {
              id: 'sc2_a',
              text: '“Estarei bem na frente da caixa de som, olhando só pra você.”',
              sublabel: '+3 Afeto',
              effect: { affinity: { scarlett: 3 }, flag: 'promise_scarlett' },
              response: [
                {
                  speaker: 'scarlett',
                  emotion: 'happy',
                  sfx: 'heart',
                  stage: [{ id: 'scarlett', position: 'center', emotion: 'happy' }],
                  text: 'Então vou fazer o melhor show da minha vida.',
                },
              ],
            },
          ],
        },
      ],
    },
  },
  livia: {
    first: {
      id: 'char_livia_1',
      title: 'Bastidores Sem Plateia',
      location: 'studio',
      mood: 'tension',
      day: 1,
      period: 'Tarde',
      featuredCharacter: 'livia',
      lines: [
        {
          speaker: 'livia',
          emotion: 'tease',
          stage: [{ id: 'livia', position: 'center', emotion: 'tease' }],
          text: 'Que surpresa deliciosa. A maioria foge quando as cortinas se fecham — você resolveu entrar direto no palco escuro.',
        },
        {
          speaker: 'livia',
          emotion: 'sad',
          stage: [{ id: 'livia', position: 'center', emotion: 'sad' }],
          text: 'É exaustivo quando aplaudem um personagem que você inventou para não se machucar. Às vezes só queria alguém que me olhasse nos olhos e dissesse: “chega de atuar”.',
        },
        {
          speaker: 'narrator',
          text: 'O arco do violino repousa parado sobre a madeira escura.',
          choices: [
            {
              id: 'li1_a',
              text: '“Então chega de atuar, Lívia. Me mostra quem você é quando a luz apaga.”',
              sublabel: '+3 Afeto · +1 Mistério',
              effect: { affinity: { livia: 3 }, stats: { mystery: 1 }, flag: 'bond_livia' },
              response: [
                {
                  speaker: 'livia',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'livia', position: 'center', emotion: 'blush' }],
                  text: '…Você realmente não recua um centímetro. Que perigo fascinante você trouxe para o meu último ano.',
                },
              ],
            },
            {
              id: 'li1_b',
              text: '“Acho que o seu talento é enorme, mas seu silêncio agora diz muito mais.”',
              sublabel: '+2 Afeto · +1 Sensibilidade',
              effect: { affinity: { livia: 2 }, stats: { sensitivity: 1 } },
              response: [
                {
                  speaker: 'livia',
                  emotion: 'happy',
                  sfx: 'chime',
                  stage: [{ id: 'livia', position: 'center', emotion: 'happy' }],
                  text: 'Touché. Raro encontrar alguém que enxerga através da máscara com tanta doçura.',
                },
              ],
            },
          ],
        },
      ],
    },
    bond: {
      id: 'char_livia_2',
      title: 'Ato Final',
      location: 'studio',
      mood: 'romance',
      day: 2,
      period: 'Tarde',
      featuredCharacter: 'livia',
      lines: [
        {
          speaker: 'livia',
          emotion: 'happy',
          stage: [{ id: 'livia', position: 'center', emotion: 'happy' }],
          text: 'Decidi deixar o violino no estojo depois da abertura na sexta. Quero ter as mãos livres para segurar as suas quando as lanternas subirem.',
        },
        {
          speaker: 'narrator',
          text: 'Um sorriso autêntico, sem pose nenhuma, transforma completamente o rosto dela.',
          choices: [
            {
              id: 'li2_a',
              text: '“Sem roteiro, só nós dois.”',
              sublabel: '+3 Afeto',
              effect: { affinity: { livia: 3 }, flag: 'promise_livia' },
              response: [
                {
                  speaker: 'livia',
                  emotion: 'blush',
                  sfx: 'heart',
                  stage: [{ id: 'livia', position: 'center', emotion: 'blush' }],
                  text: 'A minha peça favorita finalmente começou.',
                },
              ],
            },
          ],
        },
      ],
    },
  },
};

export const getCharacterEncounterScene = (
  charId: CharacterId,
  day: number,
  location: LocationId,
  alreadyVisited: boolean
): SceneDefinition => {
  const pair = CHARACTER_SCENES[charId];
  const base = alreadyVisited ? pair.bond : pair.first;
  return {
    ...base,
    day,
    location,
    period: 'Tarde',
  };
};
