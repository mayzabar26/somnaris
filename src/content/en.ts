import type { IconName } from '../components/Icons'
import type { MoodId } from '../theme/moods'

/**
 * All user-facing copy lives here, in English. Every string is a plain field
 * so a future `pt-BR.ts` can mirror this file and be swapped in
 * `src/content/index.ts` without touching components.
 */
export const en = {
  meta: {
    title: 'Somnaris — The App for Sleep Consultants',
    description:
      'Somnaris is the app that organises a sleep consultant’s routine: families, sleep logs, plans, calendar, messages and finances in one place.',
  },

  brand: {
    name: 'Somnaris',
    tagline: 'The sleep consultant’s app',
  },

  moods: {
    morning: 'Morning',
    daylight: 'Daylight',
    afternoon: 'Afternoon',
    golden: 'Golden Hour',
    sunset: 'Sunset',
    twilight: 'Twilight',
    evening: 'Early Night',
    night: 'Night',
  },

  a11y: {
    skipToContent: 'Skip to main content',
    primaryNav: 'Primary',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mobileMenu: 'Site menu',
    backToTop: 'Somnaris — back to top',
  },

  nav: [
    { id: 'home', label: 'Home', mood: 'morning' as MoodId },
    { id: 'about', label: 'About', mood: 'daylight' as MoodId },
    { id: 'approach', label: 'The App', mood: 'afternoon' as MoodId },
    { id: 'journey', label: 'How It Works', mood: 'sunset' as MoodId },
    { id: 'contact', label: 'Contact', mood: 'night' as MoodId },
  ],

  header: {
    cta: 'I want to know more',
    ctaShort: 'Learn more',
  },

  dial: {
    ariaLabel: 'The Somnaris day dial. Choose a moment of the day to travel there.',
    photoAlt:
      'A young child sleeping peacefully in soft morning light beside a sunlit window with linen curtains.',
    caption: 'A consultant’s day',
    stations: [
      { mood: 'morning' as MoodId, label: 'Morning', hint: 'Home', target: 'home', icon: 'sunrise' as IconName },
      { mood: 'daylight' as MoodId, label: 'Daylight', hint: 'About', target: 'about', icon: 'sun' as IconName },
      { mood: 'sunset' as MoodId, label: 'Sunset', hint: 'How It Works', target: 'journey', icon: 'sunset' as IconName },
      { mood: 'night' as MoodId, label: 'Night', hint: 'Contact', target: 'contact', icon: 'moon' as IconName },
    ],
    stationAria: (label: string, hint: string) => `${label} — go to ${hint}`,
  },

  hero: {
    phase: 'Morning',
    eyebrow: 'For sleep consultants',
    titleLine1: ['The app built for ', 'sleep consultants.'],
    titleLine2: ['Less busywork. ', 'More care.'],
    supporting: 'Families, sleep logs, plans, calendar, messages and finances in one app.',
    primaryCta: 'I want to see the app',
    secondaryCta: 'See what’s inside',
    scrollHint: 'Scroll to follow the day',
    watermark: 'Somnaris',
  },

  about: {
    phase: 'Daylight',
    phaseIndex: '02',
    eyebrow: 'About Somnaris',
    titleLead: 'Your practice deserves a lighter ',
    titleEm: 'routine.',
    paragraphs: [
      'Somnaris was born from the real routine of sleep consultants.',
      'Families, logs, plans and messages organised in one place.',
    ],
    values: [
      {
        icon: 'compass' as IconName,
        title: 'Designed for your routine',
        text: 'Few taps, clear information and no busywork.',
      },
      {
        icon: 'family' as IconName,
        title: 'Every family, in full',
        text: 'History, logs, plans and conversations in one place.',
      },
      {
        icon: 'chart' as IconName,
        title: 'Progress you can see',
        text: 'Follow progress and adjust the plan with clarity.',
      },
    ],
    imageMainAlt:
      'A parent and child reading a picture book together on a window seat in soft daylight.',
    imageDetailAlt:
      'A calm nursery corner with a wooden crib, a sage knitted blanket and a cloud mobile.',
    badgeText: 'Care · Practice · Presence · Care · Practice · Presence · ',
    badgeCenter: 'sleep',
    detailCaption: 'For those who care for sleep',
  },

  approach: {
    phase: 'Afternoon',
    phaseIndex: '03',
    eyebrow: 'The App',
    titleLead: 'Everything your practice needs, in ',
    titleEm: 'one app.',
    intro: 'Every feature is designed to take the weight off manual work.',
    services: [
      {
        id: 'painel',
        icon: 'compass' as IconName,
        title: 'Daily dashboard',
        summary: 'What needs attention today, on one screen.',
        includesTitle: 'Includes',
        includes: [
          'Families and ongoing follow-ups',
          'Today’s appointments and messages',
          'Shortcuts to log, reply and plan',
        ],
      },
      {
        id: 'familias',
        icon: 'family' as IconName,
        title: 'Families',
        summary: 'Each family with its full story.',
        includesTitle: 'Includes',
        includes: [
          'List with search and filters',
          'New family in a few steps',
          'History and follow-up together',
        ],
      },
      {
        id: 'agenda',
        icon: 'calendar' as IconName,
        title: 'Calendar',
        summary: 'Consultations and follow-ups in a clear weekly calendar.',
        includesTitle: 'Includes',
        includes: [
          'Weekly view of appointments',
          'New appointments in a few steps',
          'Upcoming appointments highlighted',
        ],
      },
      {
        id: 'registros',
        icon: 'moon' as IconName,
        title: 'Sleep logs',
        summary: 'A sleep diary for each family, day by day.',
        includesTitle: 'Includes',
        includes: [
          'Sleep entries per family',
          'History across the weeks',
          'Concrete base for each adjustment',
        ],
      },
      {
        id: 'planos',
        icon: 'sparkles' as IconName,
        title: 'Sleep plans',
        summary: 'Clear plans and routines for each family.',
        includesTitle: 'Includes',
        includes: [
          'Plans organised by family',
          'Routines for everyday life at home',
          'Guidance and next steps',
        ],
      },
      {
        id: 'mensagens',
        icon: 'chat' as IconName,
        title: 'Messages & content',
        summary: 'Conversations and supportive content in one place.',
        includesTitle: 'Includes',
        includes: [
          'Conversations organised by family',
          'Supportive content shared in the app',
          'History always at hand',
        ],
      },
      {
        id: 'financeiro',
        icon: 'wallet' as IconName,
        title: 'Finances',
        summary: 'Payments and income organised.',
        includesTitle: 'Includes',
        includes: [
          'Amounts due and already received',
          'Recording payments in a few steps',
          'A clearer monthly close',
        ],
      },
    ],
    explore: 'Explore features',
    hide: 'Hide features',
    note: 'Prototype features in development — names and screens may change before launch.',
  },

  journey: {
    phase: 'Sunset',
    phaseIndex: '04',
    eyebrow: 'How It Works',
    titleLead: 'A day of follow-up, ',
    titleEm: 'step by step.',
    intro: 'The app follows the real rhythm of your practice, from the start to the end of the day.',
    photoAlt:
      'A parent gently tucking a child into bed while warm sunset light glows through sheer curtains.',
    photoCaption: 'The day goes further.',
    arcAriaLabel: 'Four stages of a day of follow-up with Somnaris, moving from left to right',
    stepWord: 'Step',
    steps: [
      {
        title: 'Start the day on the dashboard',
        text: 'Families, today’s appointments and messages in a single view.',
      },
      {
        title: 'Stay close to each family',
        text: 'History, logs and conversations in one place.',
      },
      {
        title: 'Adjust plans and routines',
        text: 'Review plans and routines with sleep logs at hand.',
      },
      {
        title: 'Close the day in order',
        text: 'Record payments and organise upcoming appointments.',
      },
    ],
    note: 'Somnaris is in development — each stage is part of the app prototype.',
  },

  why: {
    phase: 'Twilight',
    phaseIndex: '05',
    eyebrow: 'Why Somnaris',
    titleLead: 'Built for those who care ',
    titleEm: 'for sleep.',
    intro: 'More than a digital notebook: an app designed for those who consult on sleep.',
    items: [
      {
        icon: 'compass' as IconName,
        title: 'Everything in one place',
        text: 'Families, logs, plans, calendar, messages and finances together.',
      },
      {
        icon: 'family' as IconName,
        title: 'Close to every family',
        text: 'Each family’s full story, easy to review.',
      },
      {
        icon: 'feather' as IconName,
        title: 'Less repetitive work',
        text: 'More time to listen, guide and care.',
      },
      {
        icon: 'sliders' as IconName,
        title: 'Your own way of consulting',
        text: 'The app adapts to your routine, without rigid moulds.',
      },
      {
        icon: 'chart' as IconName,
        title: 'Clearer decisions',
        text: 'Organised logs show progress and guide each adjustment.',
      },
    ],
  },

  contact: {
    phase: 'Night',
    phaseIndex: '06',
    eyebrow: 'Get in Touch',
    titleLead: 'Let’s make your practice ',
    titleEm: 'lighter.',
    supporting: 'Tell us what you would like to see in the app. Your input helps shape what comes next.',
    cta: 'I want to see the app',
    hint: 'Opens a short form — placeholder until contact channels are connected.',
  },

  footer: {
    contactTitle: 'Contact',
    contact: [
      { label: 'Email', value: '[Email placeholder]' },
      { label: 'Phone', value: '[Phone placeholder]' },
    ],
    socialTitle: 'Follow',
    socials: [
      { label: 'Instagram', tag: 'Soon' },
      { label: 'LinkedIn', tag: 'Soon' },
      { label: 'YouTube', tag: 'Soon' },
    ],
    socialAria: (label: string) => `${label} — link coming soon`,
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    copyright: (year: number) => `© ${year} Somnaris. All rights reserved.`,
  },

  contactDialog: {
    title: 'I want to see Somnaris',
    intro:
      'Tell us a little about your consulting routine. This is a placeholder form — no messages are sent yet.',
    nameLabel: 'Your name',
    namePlaceholder: 'First and last name',
    emailLabel: 'Email address',
    emailPlaceholder: 'you@example.com',
    ageLabel: 'How do you work today?',
    ageOptions: [
      'Select an option (optional)',
      'Independent consultant',
      'Sleep team or clinic',
      'I’m just starting out',
      'Other',
      'Prefer not to say',
    ],
    messageLabel: 'What would you like to see in the app?',
    messagePlaceholder: 'A few lines about your routine and what would help day to day…',
    submit: 'Send message',
    close: 'Close',
    errors: {
      name: 'Please tell us your name.',
      email: 'Please enter a valid email address.',
      message: 'Please add a short message (at least 10 characters).',
    },
    demoNotice: 'Placeholder form: messages are not transmitted yet.',
    successTitle: 'Thank you for sharing.',
    successBody:
      'This demonstration form is not connected to a live inbox yet. Once contact is connected, messages will reach the Somnaris team.',
    successClose: 'Back to the page',
  },

  legal: {
    badge: 'Placeholder document',
    close: 'Close',
    privacy: {
      title: 'Privacy Policy',
      intro:
        'Placeholder document — the final Privacy Policy will be provided before launch.',
      sections: [
        {
          heading: 'Information we would collect',
          body: 'Placeholder — this section will describe what information a future contact form or app sign-up would collect and why.',
        },
        {
          heading: 'How information would be used',
          body: 'Placeholder — this section will explain how consultant and family information would be handled and kept confidential.',
        },
        {
          heading: 'Your choices',
          body: 'Placeholder — this section will explain how you could access, correct or request deletion of your information.',
        },
        {
          heading: 'Contact',
          body: 'Placeholder — contact details for privacy questions will be added before launch.',
        },
      ],
    },
    terms: {
      title: 'Terms of Use',
      intro: 'Placeholder document — the final Terms of Use will be provided before launch.',
      sections: [
        {
          heading: 'Use of this website',
          body: 'Placeholder — this section will describe the permitted use of Somnaris’ website and its content.',
        },
        {
          heading: 'Nature of the content',
          body: 'Placeholder — this section will clarify that general information about sleep and the app is not a substitute for personalized or medical advice.',
        },
        {
          heading: 'Intellectual property',
          body: 'Placeholder — this section will describe ownership of text, imagery, branding and the app on this site.',
        },
        {
          heading: 'Contact',
          body: 'Placeholder — contact details for questions about these terms will be added before launch.',
        },
      ],
    },
  },
}

export type SiteContent = typeof en
