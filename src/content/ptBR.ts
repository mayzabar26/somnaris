import type { IconName } from '../components/Icons'
import type { SiteContent } from './en'
import type { MoodId } from '../theme/moods'

/**
 * Brazilian Portuguese copy. Mirrors `en.ts` field by field; swap the export in
 * `src/content/index.ts` to switch the whole site between languages.
 */
export const ptBR: SiteContent = {
  meta: {
    title: 'Somnaris — O App para Consultores de Sono',
    description:
      'Somnaris é o app que organiza a rotina da consultoria de sono: famílias, registros, planos, agenda, mensagens e financeiro em um só lugar.',
  },

  brand: {
    name: 'Somnaris',
    tagline: 'O app do consultor de sono',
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
    { id: 'why', label: 'Por que a Somnaris', mood: 'afternoon' as MoodId },
    { id: 'journey', label: 'Como Funciona', mood: 'sunset' as MoodId },
    { id: 'contact', label: 'Contato', mood: 'night' as MoodId },
  ],

  header: {
    cta: 'Quero conhecer',
    ctaShort: 'Conhecer',
  },

  dial: {
    ariaLabel: 'O relógio do dia da Somnaris. Escolha um momento do dia para ir até lá.',
    photoAlt:
      'Uma criança pequena dormindo tranquila em luz suave da manhã, ao lado de uma janela iluminada pelo sol com cortinas de linho.',
    caption: 'O dia da sua consultoria',
    stations: [
      { mood: 'morning' as MoodId, label: 'Manhã', hint: 'Início', target: 'home', icon: 'sunrise' as IconName },
      { mood: 'daylight' as MoodId, label: 'Luz do Dia', hint: 'Sobre', target: 'about', icon: 'sun' as IconName },
      { mood: 'sunset' as MoodId, label: 'Pôr do Sol', hint: 'Como Funciona', target: 'journey', icon: 'sunset' as IconName },
      { mood: 'night' as MoodId, label: 'Noite', hint: 'Contato', target: 'contact', icon: 'moon' as IconName },
    ],
    stationAria: (label: string, hint: string) => `${label} — ir para ${hint}`,
  },

  hero: {
    phase: 'Manhã',
    eyebrow: 'Para consultores do sono',
    titleLine1: ['O app feito para ', 'consultores do sono.'],
    titleLine2: ['Menos rotina manual. ', 'Mais cuidado.'],
    supporting: 'Famílias, registros, planos, agenda, mensagens e financeiro em um só app.',
    primaryCta: 'Quero conhecer o app',
    secondaryCta: 'Por que a Somnaris',
    scrollHint: 'Role para acompanhar o dia',
    watermark: 'Somnaris',
  },

  about: {
    phase: 'Luz do Dia',
    phaseIndex: '02',
    eyebrow: 'Sobre a Somnaris',
    titleLead: 'A sua consultoria merece uma rotina ',
    titleEm: 'mais leve.',
    paragraphs: [
      'A Somnaris nasceu da rotina real de quem consulta o sono.',
      'Famílias, registros, planos e mensagens organizados em um só lugar.',
    ],
    values: [
      {
        icon: 'compass' as IconName,
        title: 'Pensado para a sua rotina',
        text: 'Poucos toques, informação clara e nada de burocracia.',
      },
      {
        icon: 'family' as IconName,
        title: 'Cada família por inteiro',
        text: 'Histórico, registros, planos e conversas em um só lugar.',
      },
      {
        icon: 'chart' as IconName,
        title: 'Evolução que dá para ver',
        text: 'Acompanhe o progresso e ajuste o plano com clareza.',
      },
    ],
    imageMainAlt:
      'Uma pessoa adulta e uma criança lendo um livro ilustrado juntos, sentados em um banco junto à janela, sob a luz suave do dia.',
    imageDetailAlt:
      'Um cantinho de quarto de bebê tranquilo, com berço de madeira, manta de tricô verde-sálvia e móbile de nuvem.',
    badgeText: 'Cuidado · Prática · Presença · Cuidado · Prática · Presença · ',
    badgeCenter: 'sono',
    detailCaption: 'Para quem cuida do sono',
  },

  journey: {
    phase: 'Pôr do Sol',
    phaseIndex: '04',
    eyebrow: 'Como Funciona',
    titleLead: 'Um dia de acompanhamento, ',
    titleEm: 'passo a passo.',
    intro: 'O app acompanha o ritmo real da sua consultoria, do começo ao fim do dia.',
    photoAlt:
      'Uma pessoa adulta cobrindo uma criança com cuidado na cama, enquanto a luz quente do pôr do sol brilha através de cortinas translúcidas.',
    photoCaption: 'O dia rende mais.',
    arcAriaLabel: 'Quatro etapas de um dia de acompanhamento com o Somnaris, da esquerda para a direita',
    stepWord: 'Etapa',
    steps: [
      {
        title: 'Comece o dia pelo painel',
        text: 'Famílias, compromissos de hoje e mensagens em uma única visão.',
      },
      {
        title: 'Acompanhe cada família',
        text: 'Histórico, registros e conversas no mesmo lugar.',
      },
      {
        title: 'Ajuste planos e rotinas',
        text: 'Revise planos e rotinas com os registros de sono em mãos.',
      },
      {
        title: 'Feche o dia em ordem',
        text: 'Registre pagamentos e organize os próximos compromissos.',
      },
    ],
    note: 'O Somnaris está em desenvolvimento — cada etapa faz parte do protótipo do app.',
  },

  why: {
    phase: 'Tarde',
    phaseIndex: '03',
    eyebrow: 'Por que a Somnaris',
    titleLead: 'Feito para quem cuida ',
    titleEm: 'do sono.',
    intro: 'Mais do que um caderno digital: um app desenhado para quem consulta o sono.',
    items: [
      {
        icon: 'compass' as IconName,
        title: 'Tudo em um só lugar',
        text: 'Famílias, registros, planos, agenda, mensagens e financeiro juntos.',
      },
      {
        icon: 'family' as IconName,
        title: 'Cada família de perto',
        text: 'A história completa de cada família, fácil de consultar.',
      },
      {
        icon: 'feather' as IconName,
        title: 'Menos trabalho repetitivo',
        text: 'Mais tempo para escutar, orientar e cuidar.',
      },
      {
        icon: 'sliders' as IconName,
        title: 'Do seu jeito de consultar',
        text: 'O app se adapta à sua rotina, sem engessar.',
      },
      {
        icon: 'chart' as IconName,
        title: 'Decisões com mais clareza',
        text: 'Registros organizados mostram a evolução e guiam cada ajuste.',
      },
    ],
  },

  contact: {
    phase: 'Noite',
    phaseIndex: '05',
    eyebrow: 'Fale com a gente',
    titleLead: 'Vamos deixar a sua consultoria ',
    titleEm: 'mais leve.',
    supporting: 'Conte o que você gostaria de ver no app. Sua opinião ajuda a moldar o que vem por aí.',
    cta: 'Quero conhecer o app',
    hint: 'Abre um formulário curto — exemplo até conectarmos os canais de contato.',
  },

  footer: {
    contactTitle: 'Contato',
    contact: [
      { label: 'E-mail', value: '[E-mail de exemplo]' },
      { label: 'Telefone', value: '[Telefone de exemplo]' },
    ],
    socialTitle: 'Redes',
    socials: [
      { label: 'Instagram', tag: 'Em breve' },
      { label: 'LinkedIn', tag: 'Em breve' },
      { label: 'YouTube', tag: 'Em breve' },
    ],
    socialAria: (label: string) => `${label} — link em breve`,
    privacy: 'Política de Privacidade',
    terms: 'Termos de Uso',
    copyright: (year: number) => `© ${year} Somnaris. Todos os direitos reservados.`,
  },

  contactDialog: {
    title: 'Quero conhecer o Somnaris',
    intro:
      'Conte um pouco da sua rotina de consultoria. Este é um formulário de exemplo — nenhuma mensagem é enviada.',
    nameLabel: 'Seu nome',
    namePlaceholder: 'Nome e sobrenome',
    emailLabel: 'Endereço de e-mail',
    emailPlaceholder: 'voce@exemplo.com',
    ageLabel: 'Como você trabalha hoje?',
    ageOptions: [
      'Selecione uma opção (opcional)',
      'Consultoria autônoma',
      'Equipe ou clínica de sono',
      'Estou começando na área',
      'Outro',
      'Prefiro não informar',
    ],
    messageLabel: 'O que você gostaria de ver no app?',
    messagePlaceholder: 'Algumas linhas sobre a sua rotina e o que ajudaria no dia a dia…',
    submit: 'Enviar mensagem',
    close: 'Fechar',
    errors: {
      name: 'Por favor, conte seu nome.',
      email: 'Por favor, insira um endereço de e-mail válido.',
      message: 'Por favor, escreva uma breve mensagem (pelo menos 10 caracteres).',
    },
    demoNotice: 'Formulário de exemplo: as mensagens ainda não são transmitidas.',
    successTitle: 'Obrigado por compartilhar.',
    successBody:
      'Este formulário de demonstração ainda não está conectado a uma caixa de entrada. Quando o contato for conectado, as mensagens chegarão até a equipe Somnaris.',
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
          body: 'Exemplo — esta seção descreverá quais informações um futuro formulário de contato ou cadastro no app coletaria e por quê.',
        },
        {
          heading: 'Como as informações seriam usadas',
          body: 'Exemplo — esta seção explicará como as informações de consultores e famílias seriam tratadas e mantidas em sigilo.',
        },
        {
          heading: 'Suas escolhas',
          body: 'Exemplo — esta seção explicará como você poderia acessar, corrigir ou solicitar a exclusão das suas informações.',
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
          body: 'Exemplo — esta seção deixará claro que as informações gerais sobre sono e sobre o app não substituem orientações personalizadas ou médicas.',
        },
        {
          heading: 'Propriedade intelectual',
          body: 'Exemplo — esta seção descreverá a titularidade dos textos, imagens, da marca e do app neste site.',
        },
        {
          heading: 'Contato',
          body: 'Exemplo — os dados de contato para dúvidas sobre estes termos serão adicionados antes do lançamento.',
        },
      ],
    },
  },
}
