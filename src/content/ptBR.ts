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
      'Somnaris é o app que organiza o dia a dia da consultoria de sono: famílias, registros, planos, agenda, mensagens e financeiro em um só lugar.',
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
    { id: 'approach', label: 'O App', mood: 'afternoon' as MoodId },
    { id: 'journey', label: 'Como Funciona', mood: 'sunset' as MoodId },
    { id: 'testimonials', label: 'Depoimentos', mood: 'evening' as MoodId },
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
    caption: 'O dia inteiro da sua consultoria',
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
    supporting:
      'Famílias, registros de sono, planos, agenda, mensagens e financeiro em um só app — para você acompanhar cada família de perto e cuidar do que realmente importa: o sono.',
    primaryCta: 'Quero conhecer o app',
    secondaryCta: 'Ver o que tem no app',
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
      'A Somnaris nasceu de dentro da rotina de quem consulta o sono: agendas espalhadas, registros em cadernos e planilhas, mensagens que se acumulam e famílias que merecem atenção de verdade. O app reúne tudo isso em um lugar pensado para o dia a dia do consultor.',
      'Do primeiro contato ao acompanhamento contínuo, cada família ganha uma história completa e organizada — e você ganha tempo para o que faz diferença: escutar, orientar e acompanhar a evolução de perto.',
    ],
    values: [
      {
        icon: 'compass' as IconName,
        title: 'Pensado para a sua rotina',
        text: 'Cada tela parte do jeito como o consultor realmente trabalha: poucos toques, informação clara e nada de burocracia.',
      },
      {
        icon: 'family' as IconName,
        title: 'Cada família por inteiro',
        text: 'Histórico, registros, planos e conversas de cada família organizados em um só lugar, fáceis de encontrar quando você precisa.',
      },
      {
        icon: 'chart' as IconName,
        title: 'Evolução que dá para ver',
        text: 'Registros de sono e acompanhamento ao longo das semanas ajudam você a mostrar o progresso e ajustar o plano com segurança.',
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

  approach: {
    phase: 'Tarde',
    phaseIndex: '03',
    eyebrow: 'O App',
    titleLead: 'Tudo o que a sua consultoria precisa, em ',
    titleEm: 'um só app.',
    intro:
      'Conheça os recursos do Somnaris: cada parte do app foi pensada para tirar o peso da rotina manual e deixar mais espaço para o acompanhamento das famílias.',
    services: [
      {
        id: 'painel',
        icon: 'compass' as IconName,
        title: 'Painel do dia',
        summary:
          'Ao abrir o app, você vê o que precisa de atenção hoje: famílias acompanhadas, compromissos, mensagens e pendências em uma visão só.',
        includesTitle: 'O que você encontra aqui',
        includes: [
          'Visão geral das famílias e dos acompanhamentos em andamento',
          'Compromissos e mensagens do dia em destaque',
          'Atalhos para registrar, responder e planejar sem perder tempo',
        ],
      },
      {
        id: 'familias',
        icon: 'family' as IconName,
        title: 'Famílias',
        summary:
          'Cada família com a sua história completa: dados, contatos, registros, planos e conversas organizados juntos.',
        includesTitle: 'O que você encontra aqui',
        includes: [
          'Lista de famílias com busca e filtros',
          'Cadastro de uma nova família em poucos passos',
          'Página da família reunindo histórico e acompanhamento',
        ],
      },
      {
        id: 'agenda',
        icon: 'calendar' as IconName,
        title: 'Agenda',
        summary:
          'Consultas, retornos e lembretes organizados em uma agenda semanal clara, para nenhum compromisso passar batido.',
        includesTitle: 'O que você encontra aqui',
        includes: [
          'Visão semanal dos atendimentos e retornos',
          'Cadastro rápido de novos compromissos',
          'Próximos atendimentos em destaque no painel do dia',
        ],
      },
      {
        id: 'registros',
        icon: 'moon' as IconName,
        title: 'Registros de sono',
        summary:
          'Um diário de sono por família, com registros organizados ao longo dos dias para acompanhar a rotina real de cada criança.',
        includesTitle: 'O que você encontra aqui',
        includes: [
          'Registros de sono adicionados e consultados por família',
          'Histórico organizado ao longo das semanas',
          'Uma base concreta para orientar cada conversa e ajuste',
        ],
      },
      {
        id: 'planos',
        icon: 'sparkles' as IconName,
        title: 'Planos de sono',
        summary:
          'Planos e rotinas sugeridas para cada família, estruturados de forma clara e fáceis de revisar com os responsáveis.',
        includesTitle: 'O que você encontra aqui',
        includes: [
          'Planos de sono organizados por família',
          'Rotinas sugeridas para apoiar o dia a dia em casa',
          'Espaço para registrar orientações e próximos passos',
        ],
      },
      {
        id: 'mensagens',
        icon: 'chat' as IconName,
        title: 'Mensagens e conteúdos',
        summary:
          'Converse com cada família em um só lugar e compartilhe conteúdos de apoio sem alternar entre vários aplicativos.',
        includesTitle: 'O que você encontra aqui',
        includes: [
          'Conversas organizadas por família',
          'Conteúdos de apoio compartilhados direto pelo app',
          'Histórico das conversas sempre à mão',
        ],
      },
      {
        id: 'financeiro',
        icon: 'wallet' as IconName,
        title: 'Financeiro',
        summary:
          'Pagamentos e recebimentos da consultoria organizados no mesmo lugar em que você acompanha as famílias.',
        includesTitle: 'O que você encontra aqui',
        includes: [
          'Visão dos valores a receber e já recebidos',
          'Registro de pagamentos em poucos passos',
          'Fechamento do dia e do mês mais transparente',
        ],
      },
    ],
    explore: 'Ver recursos',
    hide: 'Ocultar recursos',
    note: 'Os recursos apresentados refletem o protótipo do app em desenvolvimento — nomes, telas e funcionalidades podem mudar até o lançamento.',
  },

  journey: {
    phase: 'Pôr do Sol',
    phaseIndex: '04',
    eyebrow: 'Como Funciona',
    titleLead: 'Um dia de acompanhamento, ',
    titleEm: 'passo a passo.',
    intro:
      'O Somnaris acompanha o ritmo real da consultoria, do começo ao fim do dia. Veja como o app se encaixa na sua rotina.',
    photoAlt:
      'Uma pessoa adulta cobrindo uma criança com cuidado na cama, enquanto a luz quente do pôr do sol brilha através de cortinas translúcidas.',
    photoCaption: 'O dia rende mais.',
    arcAriaLabel: 'Quatro etapas de um dia de acompanhamento com o Somnaris, da esquerda para a direita',
    stepWord: 'Etapa',
    steps: [
      {
        title: 'Comece o dia pelo painel',
        text: 'Ao abrir o app, você vê as famílias acompanhadas, os compromissos de hoje e as mensagens que esperam resposta — tudo em uma única visão.',
      },
      {
        title: 'Acompanhe de perto cada família',
        text: 'Consulte o histórico, registre o que aconteceu e converse com os responsáveis no mesmo lugar, sem procurar informações em vários apps.',
      },
      {
        title: 'Ajuste planos e rotinas',
        text: 'Com os registros de sono em mãos, revise planos e rotinas sugeridas e faça ajustes com mais clareza para cada família.',
      },
      {
        title: 'Feche o dia com tudo em ordem',
        text: 'Registre pagamentos, organize os próximos compromissos e deixe o dia pronto para recomeçar leve, com cada família bem acompanhada.',
      },
    ],
    note: 'O Somnaris está sendo construído em diálogo com a rotina real de consultoria — cada etapa acima faz parte do protótipo do app.',
  },

  why: {
    phase: 'Crepúsculo',
    phaseIndex: '05',
    eyebrow: 'Por que a Somnaris',
    titleLead: 'Feito para quem cuida ',
    titleEm: 'do sono.',
    intro:
      'Mais do que um caderno digital, o Somnaris foi desenhado para o trabalho de quem consulta o sono — com clareza, praticidade e cuidado em cada detalhe.',
    items: [
      {
        icon: 'compass' as IconName,
        title: 'Tudo em um só lugar',
        text: 'Famílias, registros, planos, agenda, mensagens e financeiro deixam de viver em abas, cadernos e aplicativos diferentes.',
      },
      {
        icon: 'family' as IconName,
        title: 'Cada família, um acompanhamento de perto',
        text: 'A história completa de cada família fica organizada e fácil de consultar, do primeiro contato ao acompanhamento contínuo.',
      },
      {
        icon: 'feather' as IconName,
        title: 'Menos trabalho repetitivo',
        text: 'Tarefas manuais do dia a dia ganham espaço para o que importa: escutar, orientar e cuidar.',
      },
      {
        icon: 'sliders' as IconName,
        title: 'Do seu jeito de consultar',
        text: 'O app se adapta a diferentes formas de trabalhar e de acompanhar famílias, sem engessar a sua rotina.',
      },
      {
        icon: 'chart' as IconName,
        title: 'Decisões com mais clareza',
        text: 'Registros e histórico bem organizados ajudam você a enxergar a evolução de cada família e ajustar o plano no momento certo.',
      },
    ],
  },

  testimonials: {
    phase: 'Início da Noite',
    phaseIndex: '06',
    eyebrow: 'Depoimentos',
    titleLead: 'A voz de quem ',
    titleEm: 'consulta o sono.',
    intro:
      'Estamos reunindo histórias de consultoras e consultores que acompanham a rotina de perto. Até que elas cheguem — com permissão — os cartões abaixo permanecem claramente marcados como exemplos.',
    badge: 'Conteúdo de exemplo',
    placeholderNote: 'Reservado para quem consulta o sono',
    slides: [
      {
        id: 'placeholder-1',
        index: '01',
        quote:
          'Depoimento de exemplo — a história real de uma consultora ou consultor aparecerá aqui assim que for compartilhada com permissão.',
        attribution: 'Nome · área de atuação — exemplo',
      },
      {
        id: 'placeholder-2',
        index: '02',
        quote:
          'Depoimento de exemplo — este espaço está reservado para um relato autêntico sobre a rotina de consultoria com o Somnaris.',
        attribution: 'Nome · tempo de atuação — exemplo',
      },
      {
        id: 'placeholder-3',
        index: '03',
        quote:
          'Depoimento de exemplo — aguardando um relato real e autorizado de uma pessoa que acompanha famílias pelo app.',
        attribution: 'Nome — exemplo',
      },
    ],
    disclosure:
      'Nenhuma avaliação, nome, estatística ou endosso é exibido até que relatos reais e autorizados sejam fornecidos.',
    prev: 'Depoimento anterior',
    next: 'Próximo depoimento',
    goTo: (index: string) => `Mostrar depoimento ${index}`,
    carouselLabel: 'Histórias de consultoria — depoimentos de exemplo',
    slideLabel: (current: number, total: number) => `${current} de ${total}`,
  },

  contact: {
    phase: 'Noite',
    phaseIndex: '07',
    eyebrow: 'Fale com a gente',
    titleLead: 'Vamos deixar a sua consultoria ',
    titleEm: 'mais leve.',
    supporting:
      'O Somnaris está sendo construído para a rotina real de quem consulta o sono. Conte o que você gostaria de ver no app — a sua opinião ajuda a moldar o que vem por aí.',
    cta: 'Quero conhecer o app',
    hint: 'Abre um formulário curto — um exemplo até que os canais de contato da Somnaris sejam conectados.',
  },

  footer: {
    description:
      'A Somnaris é o app pensado para consultores de sono: famílias, registros, planos, agenda, mensagens e financeiro organizados em um só lugar, para mais tempo com quem importa.',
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
      { label: 'LinkedIn', tag: 'Em breve' },
      { label: 'YouTube', tag: 'Em breve' },
    ],
    socialAria: (label: string) => `${label} — link em breve`,
    privacy: 'Política de Privacidade',
    terms: 'Termos de Uso',
    copyright: (year: number) => `© ${year} Somnaris. Todos os direitos reservados.`,
    madeWith: 'Feito com cuidado para quem cuida das noites.',
  },

  contactDialog: {
    title: 'Quero conhecer o Somnaris',
    intro:
      'Conte um pouco sobre a sua rotina de consultoria e sobre o que você gostaria de ver no app. Este é um formulário de exemplo — nenhuma mensagem é enviada ainda.',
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
    messagePlaceholder:
      'Algumas linhas sobre a sua rotina de consultoria e o que ajudaria no seu dia a dia…',
    submit: 'Enviar mensagem',
    close: 'Fechar',
    errors: {
      name: 'Por favor, conte seu nome.',
      email: 'Por favor, insira um endereço de e-mail válido.',
      message: 'Por favor, escreva uma breve mensagem (pelo menos 10 caracteres).',
    },
    demoNotice:
      'Formulário de exemplo: as mensagens ainda não são transmitidas. Quando os canais de contato da Somnaris forem conectados, as mensagens chegarão até a equipe.',
    successTitle: 'Obrigado por compartilhar.',
    successBody:
      'Este formulário de demonstração ainda não está conectado a uma caixa de entrada real, então sua mensagem não foi enviada. Quando o contato for conectado aqui, as mensagens chegarão até a equipe Somnaris.',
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
