export const slides = [
  { href: "/", label: "Intro", shortLabel: "01" },
  { href: "/historia", label: "História", shortLabel: "02" },
  { href: "/definicao", label: "Definição", shortLabel: "03" },
  { href: "/ia", label: "IA", shortLabel: "04" },
  { href: "/ciencia", label: "Ciência", shortLabel: "05" },
  { href: "/acao", label: "Ação", shortLabel: "06" },
  { href: "/final", label: "Final", shortLabel: "07" },
] as const;

export const introMessages = [
  {
    author: "conta anônima",
    text: "Ninguém gosta de você aqui.",
    side: "left" as const,
  },
  {
    author: "grupo da turma",
    text: "Apaga isso. Que vergonha.",
    side: "right" as const,
  },
  {
    author: "perfil privado",
    text: "Todo mundo já viu o vídeo. É só brincadeira, relaxa.",
    side: "left" as const,
  },
  {
    author: "mensagem reenviada",
    text: "Melhor nem aparecer amanhã.",
    side: "right" as const,
  },
];

export const storyBeats = [
  {
    marker: "07:12",
    title: "A primeira notificação",
    body: "Lucas abre o celular antes da aula. O grupo da turma está cheio de risos, prints e comentários sobre ele.",
  },
  {
    marker: "08:05",
    title: "O corredor percebe",
    body: "Alguns colegas olham, outros disfarçam. Ninguém precisa dizer em voz alta. O constrangimento já está no ar.",
  },
  {
    marker: "13:40",
    title: "O conteúdo não para",
    body: "Mesmo em casa, chegam novos comentários, montagens e perfis falsos. O ataque continua fora da escola.",
  },
  {
    marker: "22:18",
    title: "O silêncio cresce",
    body: "Lucas começa a responder menos, dorme pior e pensa duas vezes antes de abrir qualquer aplicativo.",
  },
];

export const definitionCards = [
  {
    id: "bullying",
    kicker: "Conceito",
    title: "Bullying",
    description:
      "É a agressão repetida, intencional e desigual. Pode acontecer com palavras, exclusão, humilhação pública, apelidos e ameaças.",
    points: [
      "Acontece mais de uma vez ou deixa medo de acontecer outra vez.",
      "Existe desequilíbrio de poder: popularidade, idade, grupo ou força.",
    ],
  },
  {
    id: "cyberbullying",
    kicker: "No digital",
    title: "Cyberbullying",
    description:
      "Usa redes sociais, grupos, jogos, mensagens, vídeos e perfis falsos para expor, ridicularizar ou perseguir alguém.",
    points: [
      "Pode circular 24 horas por dia e atingir muita gente muito rápido.",
      "Um print ou compartilhamento mantém a violência viva por mais tempo.",
    ],
  },
  {
    id: "sinais",
    kicker: "Sinais de alerta",
    title: "Como pode aparecer",
    description:
      "Mudança de humor, medo de ir para a escola, isolamento, queda no rendimento, ansiedade ao pegar no celular e vergonha constante.",
    points: [
      "A vítima pode dizer pouco, mas o corpo e a rotina começam a falar.",
      "Silêncio não significa que está tudo bem.",
    ],
  },
  {
    id: "repeticao",
    kicker: "Ponto central",
    title: "Por que machuca tanto",
    description:
      "Porque mistura humilhação, público, repetição e sensação de impotência. A pessoa sente que não consegue parar aquilo sozinha.",
    points: [
      "Não depende de dor física para ser violência.",
      "O impacto emocional pode durar muito depois da publicação sumir.",
    ],
  },
];

export const chatStarters = [
  "Como você se sente quando as mensagens chegam?",
  "O que mudou na sua rotina?",
  "Você já pensou em pedir ajuda?",
  "O que um colega poderia fazer por você?",
];

export const scienceNodes = [
  {
    id: "alerta",
    title: "Alerta",
    description: "O corpo espera a próxima notificação ou exposição.",
  },
  {
    id: "autoestima",
    title: "Autoestima",
    description: "A pessoa começa a duvidar do próprio valor.",
  },
  {
    id: "sono",
    title: "Sono",
    description: "A mente demora a desligar e o descanso piora.",
  },
  {
    id: "escola",
    title: "Escola",
    description: "Foco, memória e participação podem cair.",
  },
];

export const actionGroups = [
  {
    id: "aluno",
    kicker: "Para estudantes",
    title: "Aluno",
    steps: [
      "Não responda no impulso nem entre na lógica da humilhação pública.",
      "Guarda provas: print, perfil, data, hora e links.",
      "Fale com um adulto de confiança e não enfrente isso sozinho.",
      "Se você for testemunha, não compartilhe e ofereça apoio concreto.",
    ],
  },
  {
    id: "familia",
    kicker: "Para casa",
    title: "Pais e responsáveis",
    steps: [
      "Escute sem minimizar. Evite frases como 'ignora' ou 'isso passa'.",
      "Ajude a organizar provas e a registrar o que aconteceu.",
      "Procure a escola rapidamente e acompanhe o plano de proteção.",
      "Observa sinais de ansiedade, isolamento, sono ruim ou medo constante.",
    ],
  },
  {
    id: "escola",
    kicker: "Para a comunidade",
    title: "Professores e escola",
    steps: [
      "Interrompa a humilhação assim que ela aparecer, online ou presencialmente.",
      "Proteja a vítima, acompanhe a turma e investigue o contexto sem expor ainda mais.",
      "Registre os fatos, comunique a família e acione os protocolos da escola.",
      "Trabalhe cultura de respeito, não só punição depois do dano feito.",
    ],
  },
];
