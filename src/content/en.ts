import type { IconName } from '../components/Icons'
import type { MoodId } from '../theme/moods'

/**
 * All user-facing copy lives here, in English. Every string is a plain field
 * so a future `pt-BR.ts` can mirror this file and be swapped in
 * `src/content/index.ts` without touching components.
 */
export const en = {
  meta: {
    title: 'Somnaris — Children’s Sleep Management & Gentle Routines',
    description:
      'Somnaris offers personalized children’s sleep guidance to help families build age-appropriate routines, calmer bedtimes and more restful nights.',
  },

  brand: {
    name: 'Somnaris',
    tagline: 'Children’s sleep management',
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
    { id: 'approach', label: 'Our Approach', mood: 'afternoon' as MoodId },
    { id: 'journey', label: 'Sleep Journey', mood: 'sunset' as MoodId },
    { id: 'testimonials', label: 'Testimonials', mood: 'evening' as MoodId },
    { id: 'contact', label: 'Contact', mood: 'night' as MoodId },
  ],

  header: {
    cta: 'Start Your Journey',
    ctaShort: 'Start',
  },

  dial: {
    ariaLabel: 'The Somnaris day dial. Choose a moment of the day to travel there.',
    photoAlt:
      'A young child sleeping peacefully in soft morning light beside a sunlit window with linen curtains.',
    caption: 'A day, gently balanced',
    stations: [
      { mood: 'morning' as MoodId, label: 'Morning', hint: 'Home', target: 'home', icon: 'sunrise' as IconName },
      { mood: 'daylight' as MoodId, label: 'Daylight', hint: 'About', target: 'about', icon: 'sun' as IconName },
      { mood: 'sunset' as MoodId, label: 'Sunset', hint: 'Sleep Journey', target: 'journey', icon: 'sunset' as IconName },
      { mood: 'night' as MoodId, label: 'Night', hint: 'Contact', target: 'contact', icon: 'moon' as IconName },
    ],
    stationAria: (label: string, hint: string) => `${label} — go to ${hint}`,
  },

  hero: {
    phase: 'Morning',
    eyebrow: 'Children’s sleep management',
    titleLine1: ['Better Sleep for ', 'Little Ones.'],
    titleLine2: ['More Peace for the ', 'Whole Family.'],
    supporting:
      'Personalized sleep guidance to help your child develop healthier sleep habits and help your family find more restful nights.',
    primaryCta: 'Start Your Sleep Journey',
    secondaryCta: 'Discover Our Approach',
    scrollHint: 'Scroll to follow the day',
    watermark: 'Somnaris',
  },

  about: {
    phase: 'Daylight',
    phaseIndex: '02',
    eyebrow: 'About Somnaris',
    titleLead: 'Every Child Has Their ',
    titleEm: 'Own Rhythm.',
    paragraphs: [
      'Somnaris was created around a simple belief: sleep is not a rule to enforce, but a rhythm to discover. Every child brings their own temperament, pace and way of settling — and every family has its own real, busy, wonderful life.',
      'We help parents understand what is shaping their child’s sleep and translate it into a clear, age-appropriate plan: consistent routines, a calmer sleep environment and gentle bedtime habits the whole family can keep.',
    ],
    values: [
      {
        icon: 'compass' as IconName,
        title: 'Personalized, never prescriptive',
        text: 'Guidance shaped around your child’s age, stage, temperament and your family’s daily rhythm.',
      },
      {
        icon: 'family' as IconName,
        title: 'Family-centered by design',
        text: 'Parents and caregivers are part of the plan, so the routine holds whoever is tucking in tonight.',
      },
      {
        icon: 'sprout' as IconName,
        title: 'Built to last',
        text: 'We aim for habits that stay useful as your child grows — not quick fixes that fade in a week.',
      },
    ],
    imageMainAlt:
      'A parent and child reading a picture book together on a window seat in soft daylight.',
    imageDetailAlt:
      'A calm nursery corner with a wooden crib, a sage knitted blanket and a cloud mobile.',
    badgeText: 'Gentle · Steady · Yours · Gentle · Steady · Yours · ',
    badgeCenter: 'rhythm',
    detailCaption: 'For every age and stage',
  },

  approach: {
    phase: 'Afternoon',
    phaseIndex: '03',
    eyebrow: 'Our Approach',
    titleLead: 'Support Shaped Around Your Family’s ',
    titleEm: 'Days — and Nights.',
    intro:
      'Every family begins in a different place. These are the ways we can work together, each one shaped around your child’s age, your routines and what feels right for your home.',
    services: [
      {
        id: 'consultations',
        icon: 'chat' as IconName,
        title: 'Personalized Sleep Consultations',
        summary:
          'A thoughtful conversation about your child, your current routines and your goals, followed by recommendations shaped around your family.',
        includesTitle: 'What this can include',
        includes: [
          'A gentle review of your child’s sleep patterns and daily rhythm',
          'A written summary of observations and suggested next steps',
          'Time for your questions and for the details that matter to you',
        ],
      },
      {
        id: 'routines',
        icon: 'sun' as IconName,
        title: 'Healthy Sleep Routines',
        summary:
          'Age-appropriate rhythms for naps, meals, play and bedtime that fit your child’s stage and your household’s real days.',
        includesTitle: 'What this can include',
        includes: [
          'A simple daily rhythm built around your child’s age',
          'Practical ways to make transitions, like naps, feel easier',
          'Ideas that flex on busy or unusual days',
        ],
      },
      {
        id: 'habits',
        icon: 'sparkles' as IconName,
        title: 'Bedtime Habit Guidance',
        summary:
          'Calm, repeatable cues that help your child feel safe, understood and ready for sleep.',
        includesTitle: 'What this can include',
        includes: [
          'A short, soothing wind-down sequence',
          'Ways to make the sleep space feel secure and restful',
          'Gentle responses to common bedtime protests or stalling',
        ],
      },
      {
        id: 'family',
        icon: 'family' as IconName,
        title: 'Family Sleep Support',
        summary:
          'Practical, judgment-free guidance for parents and caregivers, so everyone responds to sleep in the same warm, consistent way.',
        includesTitle: 'What this can include',
        includes: [
          'Clear routines everyone at home can follow',
          'Ways to share the load of nights and bedtimes',
          'Grounding for grandparents, sitters and other caregivers',
        ],
      },
      {
        id: 'followup',
        icon: 'chart' as IconName,
        title: 'Follow-up & Progress Monitoring',
        summary:
          'Check-ins as your new routine finds its feet, with thoughtful adjustments as your child grows and life changes.',
        includesTitle: 'What this can include',
        includes: [
          'Regular touchpoints to see what is working',
          'Small, timely adjustments to the plan',
          'Encouragement and problem-solving when things wobble',
        ],
      },
    ],
    explore: 'Explore details',
    hide: 'Hide details',
    note: 'Service details are confirmed together during your first conversation — nothing here is a prescription or a promise of a particular outcome.',
  },

  journey: {
    phase: 'Sunset',
    phaseIndex: '04',
    eyebrow: 'The Sleep Journey',
    titleLead: 'From Busy Days to ',
    titleEm: 'Calm Nights.',
    intro:
      'Rest doesn’t begin at bedtime — it is shaped by the whole day. Here is how we walk alongside your family, one gentle step at a time.',
    photoAlt:
      'A parent gently tucking a child into bed while warm sunset light glows through sheer curtains.',
    photoCaption: 'The day softens. The routine begins.',
    arcAriaLabel: 'Four stages of the Somnaris sleep journey, moving from left to right',
    stepWord: 'Step',
    steps: [
      {
        title: 'Understanding current sleep patterns',
        text: 'We begin by listening — your child’s age, days, naps, bedtime and what happens when everyone is tired. No judgment, just a clear picture of where you are.',
      },
      {
        title: 'Creating an age-appropriate routine',
        text: 'Together we shape a rhythm that fits your child’s stage and your family’s real life — simple enough to keep, flexible enough to live with.',
      },
      {
        title: 'Establishing calming bedtime habits',
        text: 'A short, repeatable wind-down that signals to your child that sleep is on its way: the same gentle steps, in the same reassuring order.',
      },
      {
        title: 'Supporting the family as the routine develops',
        text: 'We stay alongside you while the routine settles in — adjusting gently as your child grows, and celebrating the quieter nights along the way.',
      },
    ],
    note: 'Progress is rarely a straight line — and that is expected.',
  },

  why: {
    phase: 'Twilight',
    phaseIndex: '05',
    eyebrow: 'Why Somnaris',
    titleLead: 'Thoughtful Support, ',
    titleEm: 'Made to Last.',
    intro:
      'Sleep is woven into the whole day. We connect daytime rhythm with evening calm — always with your family’s real life at the center.',
    items: [
      {
        icon: 'compass' as IconName,
        title: 'Personalized guidance',
        text: 'Recommendations are shaped around your child’s age, temperament and your family’s daily rhythm — never copied from a generic template.',
      },
      {
        icon: 'family' as IconName,
        title: 'A family-centered approach',
        text: 'Parents and caregivers are partners in the plan, so everyone feels confident and involved.',
      },
      {
        icon: 'feather' as IconName,
        title: 'Practical and realistic routines',
        text: 'Simple routines that fit real mornings, real naps and real evenings — not perfect ones.',
      },
      {
        icon: 'sliders' as IconName,
        title: 'Support adapted to each family’s needs',
        text: 'Some families need a full routine reset; others simply want a calm second opinion. Support flexes to what you need.',
      },
      {
        icon: 'sprout' as IconName,
        title: 'A focus on sustainable sleep habits',
        text: 'We build habits your child can carry as they grow — gentle, consistent and made to last.',
      },
    ],
  },

  testimonials: {
    phase: 'Early Night',
    phaseIndex: '06',
    eyebrow: 'Testimonials',
    titleLead: 'Family Stories, ',
    titleEm: 'Shared With Care.',
    intro:
      'We are gathering stories from the families we support. Until those arrive — with permission — the cards below stay clearly marked as placeholders.',
    badge: 'Placeholder content',
    placeholderNote: 'Reserved for a Somnaris family',
    slides: [
      {
        id: 'placeholder-1',
        index: '01',
        quote:
          'Placeholder testimonial — a real family’s story will appear here once it has been shared with permission.',
        attribution: 'Parent name · Child’s age — placeholder',
      },
      {
        id: 'placeholder-2',
        index: '02',
        quote:
          'Placeholder testimonial — this space is reserved for authentic feedback about calmer bedtimes and daily routines.',
        attribution: 'Caregiver name · Child’s age — placeholder',
      },
      {
        id: 'placeholder-3',
        index: '03',
        quote:
          'Placeholder testimonial — awaiting a real, permissioned quote from a family we have supported.',
        attribution: 'Family name — placeholder',
      },
    ],
    disclosure:
      'No reviews, names, statistics or endorsements are shown until real, permissioned feedback is provided.',
    prev: 'Previous testimonial',
    next: 'Next testimonial',
    goTo: (index: string) => `Show testimonial ${index}`,
    carouselLabel: 'Family stories — placeholder testimonials',
    slideLabel: (current: number, total: number) => `${current} of ${total}`,
  },

  contact: {
    phase: 'Night',
    phaseIndex: '07',
    eyebrow: 'Get in Touch',
    titleLead: 'Let the Whole Family ',
    titleEm: 'Rest a Little Easier.',
    supporting:
      'Take the first step toward a calmer bedtime routine and more peaceful nights.',
    cta: 'Get in Touch',
    hint: 'Opens a short contact form — a placeholder until Somnaris’ contact details are connected.',
  },

  footer: {
    description:
      'Somnaris helps families understand their child’s sleep and build gentle, age-appropriate routines for calmer bedtimes and more restful nights.',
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
      { label: 'Pinterest', tag: 'Soon' },
      { label: 'Facebook', tag: 'Soon' },
    ],
    socialAria: (label: string) => `${label} — link coming soon`,
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    copyright: (year: number) => `© ${year} Somnaris. All rights reserved.`,
    madeWith: 'Made with care for restful nights.',
  },

  contactDialog: {
    title: 'Start your sleep journey',
    intro:
      'Tell us a little about your family and what you would like help with. This is a placeholder form — no messages are sent yet.',
    nameLabel: 'Your name',
    namePlaceholder: 'First and last name',
    emailLabel: 'Email address',
    emailPlaceholder: 'you@example.com',
    ageLabel: 'Child’s age range',
    ageOptions: [
      'Select an age range (optional)',
      'Under 1',
      '1–3 years',
      '3–5 years',
      '5–8 years',
      '8+ years',
      'Prefer not to say',
    ],
    messageLabel: 'What would you like help with?',
    messagePlaceholder:
      'A few lines about your child’s sleep, your routines and your goals…',
    submit: 'Send message',
    close: 'Close',
    errors: {
      name: 'Please tell us your name.',
      email: 'Please enter a valid email address.',
      message: 'Please add a short message (at least 10 characters).',
    },
    demoNotice:
      'Placeholder form: messages are not transmitted yet. Once Somnaris’ contact details are connected, enquiries will reach the team’s inbox.',
    successTitle: 'Thank you for reaching out.',
    successBody:
      'This demonstration form is not connected to a live inbox yet, so your message was not sent. Once contact details are connected here, messages will reach the Somnaris team.',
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
          body: 'Placeholder — this section will describe what information a future contact form or booking would collect and why.',
        },
        {
          heading: 'How information would be used',
          body: 'Placeholder — this section will explain how family information would be handled and kept confidential.',
        },
        {
          heading: 'Your choices',
          body: 'Placeholder — this section will explain how families could access, correct or request deletion of their information.',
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
          body: 'Placeholder — this section will clarify that general sleep information is not a substitute for personalized or medical advice.',
        },
        {
          heading: 'Intellectual property',
          body: 'Placeholder — this section will describe ownership of text, imagery and branding on this site.',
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
