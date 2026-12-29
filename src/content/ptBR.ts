import type { IconName } from '../components/Icons'
import type { SiteContent } from './en'
import type { MoodId } from '../theme/moods'

/**
 * Brazilian Portuguese copy. Mirrors `en.ts` field by field; swap the export in
 * `src/content/index.ts` to switch the whole site between languages.
 */
export const ptBR: SiteContent = {
  meta: {
    title: 'Somnaris — Sono Infantil e Rotinas Gentis para Toda a Família',
    description:
      'A Somnaris oferece orientação personalizada de sono infantil para ajudar famílias a construir rotinas adequadas a cada idade, horas de dormir mais tranquilas e noites mais restauradoras.',
  },

  brand: {
    name: 'Somnaris',
    tagline: 'Cuidado com o sono infantil',
  },

  moods: {
    morning: 'Manhã',
    daylight: 'Luz do Dia',
    afternoon: 'Tarde',
    golden: 'Hora Dourada',
    sunset: 'Pôr do Sol',
    twilight: 'Crepúsculo',
    evening: 'Início da Noite',
    night: 'Noite',
  },

  a11y: {
    skipToContent: 'Pular para o conteúdo principal',
    primaryNav: 'Navegação principal',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    mobileMenu: 'Menu do site',
    backToTop: 'Somnaris — voltar ao topo',
  },

  nav: [
    { id: 'home', label: 'Início', mood: 'morning' as MoodId },
    { id: 'about', label: 'Sobre', mood: 'daylight' as MoodId },
    { id: 'approach', label: 'Nossa Abordagem', mood: 'afternoon' as MoodId },
    { id: 'journey', label: 'Jornada do Sono', mood: 'sunset' as MoodId },
    { id: 'testimonials', label: 'Depoimentos', mood: 'evening' as MoodId },
    { id: 'contact', label: 'Contato', mood: 'night' as MoodId },
  ],

  header: {
    cta: 'Comece Sua Jornada',
    ctaShort: 'Começar',
  },

  dial: {
    ariaLabel: 'O relógio do dia da Somnaris. Escolha um momento do dia para ir até lá.',
    photoAlt:
      'Uma criança pequena dormindo tranquila em luz suave da manhã, ao lado de uma janela iluminada pelo sol com cortinas de linho.',
    caption: 'Um dia, em equilíbrio gentil',
    stations: [
      { mood: 'morning' as MoodId, label: 'Manhã', hint: 'Início', target: 'home', icon: 'sunrise' as IconName },
      { mood: 'daylight' as MoodId, label: 'Luz do Dia', hint: 'Sobre', target: 'about', icon: 'sun' as IconName },
      { mood: 'sunset' as MoodId, label: 'Pôr do Sol', hint: 'Jornada do Sono', target: 'journey', icon: 'sunset' as IconName },
      { mood: 'night' as MoodId, label: 'Noite', hint: 'Contato', target: 'contact', icon: 'moon' as IconName },
    ],
    stationAria: (label: string, hint: string) => `${label} — ir para ${hint}`,
  },

  hero: {
    phase: 'Manhã',
    eyebrow: 'Cuidado com o sono infantil',
    titleLine1: ['Sono Melhor para os ', 'Pequenos.'],
    titleLine2: ['Mais Paz para Toda a ', 'Família.'],
    supporting:
      'Orientação personalizada de sono para ajudar seu filho a desenvolver hábitos mais saudáveis e sua família a encontrar noites mais tranquilas.',
    primaryCta: 'Comece Sua Jornada de Sono',
    secondaryCta: 'Conheça Nossa Abordagem',
    scrollHint: 'Role para acompanhar o dia',
    watermark: 'Somnaris',
  },

  about: {
    phase: 'Luz do Dia',
    phaseIndex: '02',
    eyebrow: 'Sobre a Somnaris',
    titleLead: 'Cada Criança Tem o Seu ',
    titleEm: 'Próprio Ritmo.',
    paragraphs: [
      'A Somnaris nasceu de uma crença simples: o sono não é uma regra a impor, mas um ritmo a descobrir. Cada criança traz o seu próprio temperamento, o seu ritmo e a sua forma de se acalmar — e cada família tem a sua própria vida real, ocupada e maravilhosa.',
      'Ajudamos pais e mães a entender o que está moldando o sono do seu filho e a transformar isso em um plano claro e adequado à idade: rotinas consistentes, um ambiente de sono mais calmo e hábitos gentis de hora de dormir que toda a família consegue manter.',
    ],
    values: [
      {
        icon: 'compass' as IconName,
        title: 'Personalizado, nunca prescritivo',
        text: 'Orientação construída em torno da idade, da fase e do temperamento do seu filho, e do ritmo diário da sua família.',
      },
      {
        icon: 'family' as IconName,
        title: 'Centrado na família por essência',
        text: 'Pais, mães e cuidadores fazem parte do plano, para que a rotina se sustente seja quem for que estiver acompanhando a hora de dormir hoje.',
      },
      {
        icon: 'sprout' as IconName,
        title: 'Feito para durar',
        text: 'Buscamos hábitos que continuem úteis conforme seu filho cresce — não soluções rápidas que desaparecem em uma semana.',
      },
    ],
    imageMainAlt:
      'Uma pessoa adulta e uma criança lendo um livro ilustrado juntos, sentados em um banco junto à janela, sob a luz suave do dia.',
    imageDetailAlt:
      'Um cantinho de quarto de bebê tranquilo, com berço de madeira, manta de tricô verde-sálvia e móbile de nuvem.',
    badgeText: 'Gentil · Constante · Seu · Gentil · Constante · Seu · ',
    badgeCenter: 'ritmo',
    detailCaption: 'Para cada idade e fase',
  },

  approach: {
    phase: 'Tarde',
    phaseIndex: '03',
    eyebrow: 'Nossa Abordagem',
    titleLead: 'Um Apoio Pensado para os ',
    titleEm: 'Dias — e Noites — da Sua Família.',
    intro:
      'Cada família começa de um lugar diferente. Estas são as formas como podemos trabalhar juntas, cada uma pensada em torno da idade do seu filho, das suas rotinas e do que faz sentido para a sua casa.',
    services: [
      {
        id: 'consultations',
        icon: 'chat' as IconName,
        title: 'Consultoria de Sono Personalizada',
        summary:
          'Uma conversa cuidadosa sobre o seu filho, as suas rotinas atuais e os seus objetivos, seguida de recomendações pensadas para a sua família.',
        includesTitle: 'O que pode incluir',
        includes: [
          'Uma análise gentil dos padrões de sono e do ritmo diário do seu filho',
          'Um resumo escrito das observações e dos próximos passos sugeridos',
          'Tempo para as suas dúvidas e para os detalhes que importam para você',
        ],
      },
      {
        id: 'routines',
        icon: 'sun' as IconName,
        title: 'Rotinas de Sono Saudáveis',
        summary:
          'Ritmos adequados à idade para sonecas, refeições, brincadeiras e hora de dormir, que combinam com a fase do seu filho e com os dias reais da sua casa.',
        includesTitle: 'O que pode incluir',
        includes: [
          'Um ritmo diário simples, construído a partir da idade do seu filho',
          'Formas práticas de tornar transições, como as sonecas, mais tranquilas',
          'Ideias que se adaptam em dias corridos ou fora da rotina',
        ],
      },
      {
        id: 'habits',
        icon: 'sparkles' as IconName,
        title: 'Orientação para Hábitos de Hora de Dormir',
        summary:
          'Sinais calmos e repetíveis que ajudam seu filho a se sentir seguro, acolhido e pronto para dormir.',
        includesTitle: 'O que pode incluir',
        includes: [
          'Uma sequência curta e tranquila de relaxamento',
          'Formas de tornar o ambiente de sono mais seguro e repousante',
          'Respostas gentis para as resistências e protelações comuns na hora de dormir',
        ],
      },
      {
        id: 'family',
        icon: 'family' as IconName,
        title: 'Apoio ao Sono da Família',
        summary:
          'Orientação prática e sem julgamentos para pais, mães e cuidadores, para que todos respondam ao sono da mesma forma calorosa e consistente.',
        includesTitle: 'O que pode incluir',
        includes: [
          'Rotinas claras que todos em casa podem seguir',
          'Formas de dividir a responsabilidade das noites e da hora de dormir',
          'Base e segurança para avós, babás e outros cuidadores',
        ],
      },
      {
        id: 'followup',
        icon: 'chart' as IconName,
        title: 'Acompanhamento e Monitoramento do Progresso',
        summary:
          'Encontros de acompanhamento enquanto a nova rotina se firma, com ajustes cuidadosos conforme seu filho cresce e a vida muda.',
        includesTitle: 'O que pode incluir',
        includes: [
          'Contatos regulares para ver o que está funcionando',
          'Pequenos ajustes no momento certo do plano',
          'Incentivo e busca conjunta de soluções quando as coisas oscilam',
        ],
      },
    ],
    explore: 'Ver detalhes',
    hide: 'Ocultar detalhes',
    note: 'Os detalhes dos serviços são confirmados juntos na primeira conversa — nada aqui é uma prescrição ou promessa de um resultado específico.',
  },

  journey: {
    phase: 'Pôr do Sol',
    phaseIndex: '04',
    eyebrow: 'A Jornada do Sono',
    titleLead: 'De Dias Corridos a ',
    titleEm: 'Noites Tranquilas.',
    intro:
      'O descanso não começa na hora de dormir — ele é construído ao longo de todo o dia. É assim que caminhamos ao lado da sua família, um passo gentil de cada vez.',
    photoAlt:
      'Uma pessoa adulta cobrindo uma criança com cuidado na cama, enquanto a luz quente do pôr do sol brilha através de cortinas translúcidas.',
    photoCaption: 'O dia suaviza. A rotina começa.',
    arcAriaLabel: 'Quatro etapas da jornada do sono Somnaris, da esquerda para a direita',
    stepWord: 'Etapa',
    steps: [
      {
        title: 'Entender os padrões de sono atuais',
        text: 'Começamos ouvindo — a idade do seu filho, os dias, as sonecas, a hora de dormir e o que acontece quando todos estão cansados. Sem julgamento, apenas um retrato claro de onde vocês estão.',
      },
      {
        title: 'Criar uma rotina adequada à idade',
        text: 'Juntos, moldamos um ritmo que combina com a fase do seu filho e com a vida real da sua família — simples o bastante para manter, flexível o bastante para conviver.',
      },
      {
        title: 'Estabelecer hábitos calmantes para a hora de dormir',
        text: 'Uma sequência curta e repetível que sinaliza ao seu filho que o sono está chegando: os mesmos passos gentis, na mesma ordem tranquilizadora.',
      },
      {
        title: 'Acompanhar a família enquanto a rotina se desenvolve',
        text: 'Ficamos ao seu lado enquanto a rotina se ajusta — fazendo mudanças gentis conforme seu filho cresce e celebrando as noites mais tranquilas ao longo do caminho.',
      },
    ],
    note: 'O progresso raramente é uma linha reta — e isso é esperado.',
  },

  why: {
    phase: 'Crepúsculo',
    phaseIndex: '05',
    eyebrow: 'Por que a Somnaris',
    titleLead: 'Cuidado Atento, ',
    titleEm: 'Feito para Durar.',
    intro:
      'O sono está entrelaçado ao dia inteiro. Conectamos o ritmo do dia à calma da noite — sempre com a vida real da sua família no centro.',
    items: [
      {
        icon: 'compass' as IconName,
        title: 'Orientação personalizada',
        text: 'As recomendações são construídas a partir da idade e do temperamento do seu filho e do ritmo diário da sua família — nunca copiadas de um modelo genérico.',
      },
      {
        icon: 'family' as IconName,
        title: 'Uma abordagem centrada na família',
        text: 'Pais, mães e cuidadores são parceiros do plano, para que todos se sintam confiantes e envolvidos.',
      },
      {
        icon: 'feather' as IconName,
        title: 'Rotinas práticas e realistas',
        text: 'Rotinas simples que cabem em manhãs reais, sonecas reais e noites reais — não em rotinas perfeitas.',
      },
      {
        icon: 'sliders' as IconName,
        title: 'Suporte adaptado às necessidades de cada família',
        text: 'Algumas famílias precisam reestruturar toda a rotina; outras só querem uma segunda opinião tranquila. O suporte se ajusta ao que você precisa.',
      },
      {
        icon: 'sprout' as IconName,
        title: 'Foco em hábitos de sono sustentáveis',
        text: 'Construímos hábitos que seu filho pode levar consigo enquanto cresce — gentis, consistentes e feitos para durar.',
      },
    ],
  },

  testimonials: {
    phase: 'Início da Noite',
    phaseIndex: '06',
    eyebrow: 'Depoimentos',
    titleLead: 'Histórias de Famílias, ',
    titleEm: 'Compartilhadas com Cuidado.',
    intro:
      'Estamos reunindo histórias das famílias que acompanhamos. Até que elas cheguem — com permissão — os cartões abaixo permanecem claramente marcados como exemplos.',
    badge: 'Conteúdo de exemplo',
    placeholderNote: 'Reservado para uma família Somnaris',
    slides: [
      {
        id: 'placeholder-1',
        index: '01',
        quote:
          'Depoimento de exemplo — a história de uma família real aparecerá aqui assim que for compartilhada com permissão.',
        attribution: 'Nome do responsável · Idade da criança — exemplo',
      },
      {
        id: 'placeholder-2',
        index: '02',
        quote:
          'Depoimento de exemplo — este espaço está reservado para um relato autêntico sobre horas de dormir mais tranquilas e rotinas diárias.',
        attribution: 'Nome do cuidador · Idade da criança — exemplo',
      },
      {
        id: 'placeholder-3',
        index: '03',
        quote:
          'Depoimento de exemplo — aguardando um relato real e autorizado de uma família que acompanhamos.',
        attribution: 'Nome da família — exemplo',
      },
    ],
    disclosure:
      'Nenhuma avaliação, nome, estatística ou endosso é exibido até que relatos reais e autorizados sejam fornecidos.',
    prev: 'Depoimento anterior',
    next: 'Próximo depoimento',
    goTo: (index: string) => `Mostrar depoimento ${index}`,
    carouselLabel: 'Histórias de famílias — depoimentos de exemplo',
    slideLabel: (current: number, total: number) => `${current} de ${total}`,
  },

  contact: {
    phase: 'Noite',
    phaseIndex: '07',
    eyebrow: 'Fale Conosco',
    titleLead: 'Deixe a Família Toda ',
    titleEm: 'Descansar com Mais Leveza.',
    supporting:
      'Dê o primeiro passo rumo a uma rotina de dormir mais calma e noites mais tranquilas.',
    cta: 'Entre em Contato',
    hint: 'Abre um formulário de contato curto — um exemplo até que os dados de contato da Somnaris sejam conectados.',
  },

  footer: {
    description:
      'A Somnaris ajuda famílias a entender o sono do seu filho e a construir rotinas gentis e adequadas à idade para horas de dormir mais calmas e noites mais tranquilas.',
    exploreTitle: 'Navegue',
    contactTitle: 'Contato',
    contact: [
      { label: 'E-mail', value: '[E-mail de exemplo]' },
      { label: 'Telefone', value: '[Telefone de exemplo]' },
      { label: 'Localização', value: '[Cidade, país — exemplo]' },
      { label: 'Horário', value: '[Horário de resposta — exemplo]' },
    ],
    contactNote: 'Dados de contato de exemplo — a serem confirmados antes do lançamento.',
    socialTitle: 'Redes',
    socials: [
      { label: 'Instagram', tag: 'Em breve' },
      { label: 'Pinterest', tag: 'Em breve' },
      { label: 'Facebook', tag: 'Em breve' },
    ],
    socialAria: (label: string) => `${label} — link em breve`,
    privacy: 'Política de Privacidade',
    terms: 'Termos de Uso',
    copyright: (year: number) => `© ${year} Somnaris. Todos os direitos reservados.`,
    madeWith: 'Feito com cuidado para noites mais tranquilas.',
  },

  contactDialog: {
    title: 'Comece sua jornada de sono',
    intro:
      'Conte um pouco sobre a sua família e sobre o que você gostaria de ajuda. Este é um formulário de exemplo — nenhuma mensagem é enviada ainda.',
    nameLabel: 'Seu nome',
    namePlaceholder: 'Nome e sobrenome',
    emailLabel: 'Endereço de e-mail',
    emailPlaceholder: 'voce@exemplo.com',
    ageLabel: 'Faixa de idade da criança',
    ageOptions: [
      'Selecione uma faixa de idade (opcional)',
      'Menos de 1 ano',
      '1–3 anos',
      '3–5 anos',
      '5–8 anos',
      '8+ anos',
      'Prefiro não informar',
    ],
    messageLabel: 'Com o que você gostaria de ajuda?',
    messagePlaceholder:
      'Algumas linhas sobre o sono do seu filho, as suas rotinas e os seus objetivos…',
    submit: 'Enviar mensagem',
    close: 'Fechar',
    errors: {
      name: 'Por favor, conte seu nome.',
      email: 'Por favor, insira um endereço de e-mail válido.',
      message: 'Por favor, escreva uma breve mensagem (pelo menos 10 caracteres).',
    },
    demoNotice:
      'Formulário de exemplo: as mensagens ainda não são transmitidas. Quando os dados de contato da Somnaris forem conectados, as mensagens chegarão à caixa de entrada da equipe.',
    successTitle: 'Obrigado por entrar em contato.',
    successBody:
      'Este formulário de demonstração ainda não está conectado a uma caixa de entrada real, então sua mensagem não foi enviada. Quando o contato for conectado aqui, as mensagens chegarão à equipe Somnaris.',
    successClose: 'Voltar para a página',
  },

  legal: {
    badge: 'Documento de exemplo',
    close: 'Fechar',
    privacy: {
      title: 'Política de Privacidade',
      intro:
        'Documento de exemplo — a Política de Privacidade final será fornecida antes do lançamento.',
      sections: [
        {
          heading: 'Informações que coletaríamos',
          body: 'Exemplo — esta seção descreverá quais informações um futuro formulário de contato ou agendamento coletaria e por quê.',
        },
        {
          heading: 'Como as informações seriam usadas',
          body: 'Exemplo — esta seção explicará como as informações da família seriam tratadas e mantidas em sigilo.',
        },
        {
          heading: 'Suas escolhas',
          body: 'Exemplo — esta seção explicará como as famílias poderiam acessar, corrigir ou solicitar a exclusão de suas informações.',
        },
        {
          heading: 'Contato',
          body: 'Exemplo — os dados de contato para dúvidas sobre privacidade serão adicionados antes do lançamento.',
        },
      ],
    },
    terms: {
      title: 'Termos de Uso',
      intro: 'Documento de exemplo — os Termos de Uso finais serão fornecidos antes do lançamento.',
      sections: [
        {
          heading: 'Uso deste site',
          body: 'Exemplo — esta seção descreverá o uso permitido do site da Somnaris e do seu conteúdo.',
        },
        {
          heading: 'Natureza do conteúdo',
          body: 'Exemplo — esta seção deixará claro que as informações gerais sobre sono não substituem orientações personalizadas ou médicas.',
        },
        {
          heading: 'Propriedade intelectual',
          body: 'Exemplo — esta seção descreverá a titularidade dos textos, imagens e da marca neste site.',
        },
        {
          heading: 'Contato',
          body: 'Exemplo — os dados de contato para dúvidas sobre estes termos serão adicionados antes do lançamento.',
        },
      ],
    },
  },
}
