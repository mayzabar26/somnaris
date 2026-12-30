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
      'Somnaris is the app that organises a sleep consultant’s day-to-day work: families, sleep logs, plans, calendar, messages and finances in one place.',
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
    { id: 'testimonials', label: 'Testimonials', mood: 'evening' as MoodId },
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
    caption: 'A consultant’s whole day',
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
    supporting:
      'Families, sleep logs, plans, calendar, messages and finances in one app — so you can stay close to every family and focus on what matters most: sleep.',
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
      'Somnaris was born inside the real routine of sleep consultants: scattered calendars, notes and spreadsheets, messages piling up and families who deserve genuine attention. The app brings it all together in one place designed around a consultant’s day.',
      'From first contact to ongoing follow-up, every family gets a complete, organised story — and you get time back for what makes the difference: listening, guiding and following progress closely.',
    ],
    values: [
      {
        icon: 'compass' as IconName,
        title: 'Designed for your routine',
        text: 'Every screen starts from how consultants actually work: few taps, clear information and no busywork.',
      },
      {
        icon: 'family' as IconName,
        title: 'Every family, in full',
        text: 'Each family’s history, logs, plans and conversations in one place, easy to find when you need them.',
      },
      {
        icon: 'chart' as IconName,
        title: 'Progress you can see',
        text: 'Sleep logs and week-by-week follow-up help you show progress and adjust the plan with confidence.',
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
    intro:
      'Meet the Somnaris features: every part of the app is designed to take the weight off manual work and leave more room for following up with families.',
    services: [
      {
        id: 'painel',
        icon: 'compass' as IconName,
        title: 'Daily dashboard',
        summary:
          'Open the app and see what needs attention today: families in follow-up, appointments, messages and pending items in a single view.',
        includesTitle: 'What you’ll find here',
        includes: [
          'An overview of families and ongoing follow-ups',
          'Today’s appointments and messages highlighted',
          'Shortcuts to log, reply and plan without losing time',
        ],
      },
      {
        id: 'familias',
        icon: 'family' as IconName,
        title: 'Families',
        summary:
          'Every family with its full story: details, contacts, logs, plans and conversations organised together.',
        includesTitle: 'What you’ll find here',
        includes: [
          'Family list with search and filters',
          'Adding a new family in a few steps',
          'A family page bringing history and follow-up together',
        ],
      },
      {
        id: 'agenda',
        icon: 'calendar' as IconName,
        title: 'Calendar',
        summary:
          'Consultations, follow-ups and reminders in a clear weekly calendar, so no appointment slips through.',
        includesTitle: 'What you’ll find here',
        includes: [
          'Weekly view of consultations and follow-ups',
          'Quick creation of new appointments',
          'Upcoming appointments highlighted on the daily dashboard',
        ],
      },
      {
        id: 'registros',
        icon: 'moon' as IconName,
        title: 'Sleep logs',
        summary:
          'A sleep diary for each family, with entries organised day by day to follow each child’s real routine.',
        includesTitle: 'What you’ll find here',
        includes: [
          'Sleep entries added and reviewed per family',
          'History organised across the weeks',
          'Concrete groundwork for every conversation and adjustment',
        ],
      },
      {
        id: 'planos',
        icon: 'sparkles' as IconName,
        title: 'Sleep plans',
        summary:
          'Plans and suggested routines for each family, clearly structured and easy to review with caregivers.',
        includesTitle: 'What you’ll find here',
        includes: [
          'Sleep plans organised by family',
          'Suggested routines to support everyday life at home',
          'Room to record guidance and next steps',
        ],
      },
      {
        id: 'mensagens',
        icon: 'chat' as IconName,
        title: 'Messages & content',
        summary:
          'Talk to each family in one place and share supportive content without switching between several apps.',
        includesTitle: 'What you’ll find here',
        includes: [
          'Conversations organised by family',
          'Supportive content shared straight from the app',
          'Conversation history always at hand',
        ],
      },
      {
        id: 'financeiro',
        icon: 'wallet' as IconName,
        title: 'Finances',
        summary:
          'Payments and income from your practice organised in the same place where you follow your families.',
        includesTitle: 'What you’ll find here',
        includes: [
          'A view of amounts due and already received',
          'Recording payments in a few steps',
          'A clearer close to the day and the month',
        ],
      },
    ],
    explore: 'Explore features',
    hide: 'Hide features',
    note: 'The features shown reflect the app prototype in development — names, screens and functionality may change before launch.',
  },

  journey: {
    phase: 'Sunset',
    phaseIndex: '04',
    eyebrow: 'How It Works',
    titleLead: 'A day of follow-up, ',
    titleEm: 'step by step.',
    intro:
      'Somnaris follows the real rhythm of a sleep practice, from the start of the day to the end. Here is how the app fits into your routine.',
    photoAlt:
      'A parent gently tucking a child into bed while warm sunset light glows through sheer curtains.',
    photoCaption: 'The day goes further.',
    arcAriaLabel: 'Four stages of a day of follow-up with Somnaris, moving from left to right',
    stepWord: 'Step',
    steps: [
      {
        title: 'Start the day on the dashboard',
        text: 'Open the app to see the families in follow-up, today’s appointments and the messages waiting for a reply — all in one view.',
      },
      {
        title: 'Stay close to every family',
        text: 'Review history, log what happened and talk to caregivers in the same place, without hunting for information across apps.',
      },
      {
        title: 'Adjust plans and routines',
        text: 'With sleep logs at hand, review plans and suggested routines and make clearer adjustments for each family.',
      },
      {
        title: 'Close the day with everything in order',
        text: 'Record payments, organise upcoming appointments and leave the day ready to start light again, with every family well looked after.',
      },
    ],
    note: 'Somnaris is being built in dialogue with real consulting routines — each stage above is part of the app prototype.',
  },

  why: {
    phase: 'Twilight',
    phaseIndex: '05',
    eyebrow: 'Why Somnaris',
    titleLead: 'Built for those who care ',
    titleEm: 'for sleep.',
    intro:
      'More than a digital notebook, Somnaris is designed for the work of sleep consultants — with clarity, practicality and care in every detail.',
    items: [
      {
        icon: 'compass' as IconName,
        title: 'Everything in one place',
        text: 'Families, logs, plans, calendar, messages and finances stop living across tabs, notebooks and different apps.',
      },
      {
        icon: 'family' as IconName,
        title: 'Close follow-up for every family',
        text: 'Each family’s complete story stays organised and easy to review, from first contact to ongoing follow-up.',
      },
      {
        icon: 'feather' as IconName,
        title: 'Less repetitive work',
        text: 'Manual day-to-day tasks give way to what matters: listening, guiding and caring.',
      },
      {
        icon: 'sliders' as IconName,
        title: 'Your own way of consulting',
        text: 'The app adapts to different ways of working and supporting families, without forcing your routine into a rigid mould.',
      },
      {
        icon: 'chart' as IconName,
        title: 'Clearer decisions',
        text: 'Well-organised logs and history help you see each family’s progress and adjust the plan at the right moment.',
      },
    ],
  },

  testimonials: {
    phase: 'Early Night',
    phaseIndex: '06',
    eyebrow: 'Testimonials',
    titleLead: 'Voices from those who ',
    titleEm: 'consult on sleep.',
    intro:
      'We are gathering stories from consultants who follow families closely. Until those arrive — with permission — the cards below stay clearly marked as placeholders.',
    badge: 'Placeholder content',
    placeholderNote: 'Reserved for a Somnaris consultant',
    slides: [
      {
        id: 'placeholder-1',
        index: '01',
        quote:
          'Placeholder testimonial — a real consultant’s story will appear here once it has been shared with permission.',
        attribution: 'Name · area of practice — placeholder',
      },
      {
        id: 'placeholder-2',
        index: '02',
        quote:
          'Placeholder testimonial — this space is reserved for authentic feedback about running a sleep practice with Somnaris.',
        attribution: 'Name · years in practice — placeholder',
      },
      {
        id: 'placeholder-3',
        index: '03',
        quote:
          'Placeholder testimonial — awaiting a real, permissioned quote from someone who supports families through the app.',
        attribution: 'Name — placeholder',
      },
    ],
    disclosure:
      'No reviews, names, statistics or endorsements are shown until real, permissioned feedback is provided.',
    prev: 'Previous testimonial',
    next: 'Next testimonial',
    goTo: (index: string) => `Show testimonial ${index}`,
    carouselLabel: 'Consulting stories — placeholder testimonials',
    slideLabel: (current: number, total: number) => `${current} of ${total}`,
  },

  contact: {
    phase: 'Night',
    phaseIndex: '07',
    eyebrow: 'Get in Touch',
    titleLead: 'Let’s make your practice ',
    titleEm: 'lighter.',
    supporting:
      'Somnaris is being built for the real routine of sleep consultants. Tell us what you would like to see in the app — your input helps shape what comes next.',
    cta: 'I want to see the app',
    hint: 'Opens a short form — a placeholder until Somnaris’ contact channels are connected.',
  },

  footer: {
    description:
      'Somnaris is the app built for sleep consultants: families, logs, plans, calendar, messages and finances organised in one place, for more time with what matters.',
    exploreTitle: 'Explore',
    contactTitle: 'Contact',
    contact: [
      { label: 'Email', value: '[Email placeholder]' },
      { label: 'Phone', value: '[Phone placeholder]' },
      { label: 'Location', value: '[City, country placeholder]' },
      { label: 'Hours', value: '[Response hours placeholder]' },
    ],
    contactNote: 'Placeholder contact details — to be confirmed before launch.',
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
    madeWith: 'Made with care for those who care for the night.',
  },

  contactDialog: {
    title: 'I want to see Somnaris',
    intro:
      'Tell us a little about your consulting routine and what you would like to see in the app. This is a placeholder form — no messages are sent yet.',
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
    messagePlaceholder:
      'A few lines about your consulting routine and what would help in your day-to-day…',
    submit: 'Send message',
    close: 'Close',
    errors: {
      name: 'Please tell us your name.',
      email: 'Please enter a valid email address.',
      message: 'Please add a short message (at least 10 characters).',
    },
    demoNotice:
      'Placeholder form: messages are not transmitted yet. Once Somnaris’ contact channels are connected, messages will reach the team.',
    successTitle: 'Thank you for sharing.',
    successBody:
      'This demonstration form is not connected to a live inbox yet, so your message was not sent. Once contact is connected here, messages will reach the Somnaris team.',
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
