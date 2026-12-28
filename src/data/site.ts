// Content for the frontend.layer site. Rules this file follows:
// - First person ("I"), never "we".
// - No invented clients, testimonials, numbers or results.
// - The bank client is never named; the parts marketplace's car brand is never named.
//   The marketplace case study doesn't name its employer either (it appears only in TEAMS).

export const SITE = {
  name: 'frontend.layer',
  url: 'https://frontendlayer.com',
  owner: 'Ajith',
  /** Full name, for structured data and legal notices. */
  fullName: 'Ajithkumar Ravichandhiran',
  /** Business location for legal notices and contact context. */
  location: 'Chennai, Tamil Nadu, India',
  policyUpdated: 'December 20, 2026',
  email: 'ajith@frontendlayer.com',
  whatsappUrl: `https://wa.me/916382493969?text=${encodeURIComponent(
    'Hi Ajith, I found frontend.layer and would like to talk about a project.',
  )}`,
  linkedInUrl: 'https://www.linkedin.com/in/ajithkumar-ravichandhiran-6080b8152',
  gitHubUrl: 'https://github.com/ajithrak',
  /** Plain Calendly link: no embedded widget or script, so pages stay fast. */
  bookCallUrl: 'https://calendly.com/frontendlayer/30min',
  youTubeUrl: 'https://www.youtube.com/@frontend-layer',
  xUrl: 'https://x.com/frontendlayer',
  instagramUrl: 'https://www.instagram.com/frontend.layer/',
  threadsUrl: 'https://www.threads.com/@frontend.layer',
  experience: '8 years in tech, 6 in frontend',
} as const;

export const NAV_LINKS = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#services' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
] as const;

/** "Teams I've built for" row under the hero. Text and a plain sector icon, no logos. */
export const TEAMS: { name: string; sector: string; work: string }[] = [
  { name: 'CareMe Health', sector: 'Healthcare', work: 'Frontend developer on the therapy app, health records and CRM' },
  { name: 'Tamil Nadu Food Safety Department', sector: 'Government', work: 'Built two mobile apps and the public website' },
  { name: 'Trawelmart', sector: 'Travel', work: 'Built the complete website: search, itineraries and blog' },
  { name: 'A large global bank (via Photon)', sector: 'Banking', work: 'Built customer-facing banking portals' },
  { name: 'Photon Interactive', sector: 'IT services', work: 'Senior software engineer, frontend, 2025 to 2026' },
  { name: 'OnTrac AI', sector: 'AI', work: 'Senior frontend developer, building web apps in React since 2026' },
];

export interface Service {
  title: string;
  description: string;
  tags: string[];
}

export const SERVICES: Service[] = [
  {
    title: 'Web apps',
    description: 'Dashboards, portals and customer-facing products in React and Next.js.',
    tags: ['React', 'Next.js'],
  },
  {
    title: 'Mobile apps',
    description: 'React Native apps for iOS and Android, through to store release.',
    tags: ['React Native', 'iOS', 'Android'],
  },
  {
    title: 'Figma to code',
    description: 'Your designs, built as responsive, reusable components.',
    tags: ['Responsive', 'Components'],
  },
  {
    title: 'Performance fixes',
    description: "Find what's slowing your site down, then fix it.",
    tags: ['Audit', 'Fix'],
  },
];

/** Small fixed-price jobs, cheapest first, shown in the Pricing section. Prices are starting points; edit them here. */
export interface FixedPriceJob {
  title: string;
  price: string;
  description: string;
}

export const FIXED_PRICE_JOBS: FixedPriceJob[] = [
  { title: 'Bug fix (React / Next.js)', price: '$49', description: 'One bug, fixed and tested, within 48h.' },
  {
    title: 'React Native bug fix',
    price: '$59',
    description: 'One iOS/Android app bug, fixed and tested on both platforms.',
  },
  {
    title: 'Figma to React component',
    price: '$69',
    description: 'One complex component, responsive, with its variants.',
  },
  { title: 'UI fix / polish', price: '$79', description: 'One screen or component, pixel-matched.' },
  {
    title: 'Performance audit + fixes',
    price: '$199',
    description: 'Lighthouse/Core Web Vitals audit, top fixes, before/after report.',
  },
  { title: 'Landing page', price: '$349', description: 'Figma to Next.js, up to 7 sections, responsive.' },
];

/** "Watch how I work" videos, newest first. Thumbnails are saved in /public/images/videos/<id>.webp. */
export interface Video {
  id: string;
  title: string;
}

export const VIDEOS: Video[] = [
  { id: 'BXdjGW8-hD0', title: 'Fix Your Clinic Website: Where Patients Leave, Page by Page' },
  { id: 'OzJ6FPuQ5WA', title: 'I Made a Slow React Dashboard 8× Faster (API + UI fixes, measured)' },
];

export const FAQ: { question: string; answer: string }[] = [
  {
    question: 'What time zone are you in?',
    answer: 'India (IST, UTC+5:30). That overlaps with US mornings and UK/EU afternoons.',
  },
  { question: 'How do I pay?', answer: 'PayPal or Wise. You get a deposit invoice before work starts.' },
  { question: 'Who owns the code?', answer: 'You do. All of the code is yours.' },
  { question: 'Will you sign an NDA?', answer: 'Yes, happy to.' },
  { question: 'How quickly do you reply?', answer: 'Within 24 hours.' },
  {
    question: 'Can you work on my existing app?',
    answer:
      'Yes. I fix bugs, polish screens and speed up existing React, Next.js and React Native apps. I can also build from your Figma file.',
  },
];

/**
 * Real client quotes only, each with permission and a source. While this list is empty
 * the Testimonials section renders nothing. Never add invented or paraphrased quotes.
 */
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company?: string;
  /** Where the quote can be checked, e.g. a LinkedIn recommendation. */
  sourceUrl?: string;
}

export const TESTIMONIALS: Testimonial[] = [];

export interface ProcessStep {
  title: string;
  description: string;
  /** What the client has in hand after this step. */
  gets: string;
}

export const PROCESS: ProcessStep[] = [
  { title: 'Scope', description: 'We agree what to build, the price and the timeline in writing.', gets: 'a written quote and timeline' },
  { title: 'Design', description: 'You see and approve the screens in Figma first.', gets: 'a Figma link to approve' },
  { title: 'Build', description: 'You get regular updates and a preview link.', gets: 'a preview link and regular updates' },
  { title: 'Launch', description: 'I release it, test it and hand everything over.', gets: 'release, testing and handover' },
];

export interface StackGroup {
  label: string;
  note?: string;
  items: string[];
}

export interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Smaller copy for srcset: 640px wide for browser shots, 300px for phone shots. */
  small?: string;
  /** Short caption under the screen in a gallery. */
  caption?: string;
}

/** A picture with a version for each site theme. Both have the same size. */
export interface ThemedPicture {
  dark: { src: string; small: string };
  light: { src: string; small: string };
  /** Pixel width of the `small` files, for srcset. */
  smallWidth: number;
  width: number;
  height: number;
  alt: string;
}

/** Width of a case study's illustration under its title, also shared with its preload. */
export const STUDY_PICTURE_SIZES = '(min-width: 1152px) 1088px, calc(100vw - 2rem)';

export interface MediaSet {
  frame: 'phone' | 'browser';
  /** Domain shown in the browser frame's address bar. */
  url?: string;
  shots: Shot[];
  /** On work cards, show only the first N shots so they can be larger. */
  cardShots?: number;
}

export interface Gallery extends MediaSet {
  label: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  /** Short category line, e.g. "Mental health platform". */
  kind: string;
  platforms: string;
  status?: string;
  /** One sentence for cards and meta descriptions. */
  summary: string;
  problem: string;
  role: string;
  /** A string, or a line with its own sub-list. */
  built: (string | { text: string; items: string[] })[];
  /** A process shown as numbered steps under "What I built". */
  steps?: { title: string; items: string[] };
  /** Slugs of connected case studies, linked under "What I built". */
  related?: string[];
  stack: StackGroup[];
  outcome: string;
  /**
   * Real screenshots only, supplied by Ajith from G:/05_Work/Work Projects/Apps (never _private_originals),
   * converted to WebP in public/images/work/<slug>/. Never generated or mocked screens. NDA projects have none.
   */
  hero?: MediaSet;
  /** Used instead of `hero` when real screenshots can't be shown (NDA work). */
  illustration?: ThemedPicture;
  galleries?: Gallery[];
  /** Verified, sourced figures only. */
  proof?: { label: string; source: string }[];
  links?: { label: string; href: string }[];
  /** The product's own colour. Tints the opening of its case study. */
  band?: string;
  /** Shown on the homepage "Selected work" list. */
  featured: boolean;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'careme-health',
    title: 'CareMe Health',
    kind: 'Mental health platform',
    platforms: 'iOS, Android and web',
    summary:
      'A mental health app for booking therapy, paying, and talking to a provider over video and chat, on iOS, Android and the web.',
    problem:
      'People looking for mental health care needed to find the right provider, pay, and talk to them privately, with as little friction as possible, on whatever device they had.',
    role:
      'Front-end developer at CareMe Health, Sep 2020 to Mar 2025.',
    built: [
      {
        text: 'The app',
        items: [
          'Built the React Native app from scratch and released it on the App Store and Google Play.',
          'Patient dashboards, appointment booking and clinical assessment flows, including multi-step forms.',
          'Daily goals, tests and exercises that patients can check in the app.',
          'Payments with Cashfree, on the web (React) and in the mobile app (React Native).',
          'Plans for businesses and colleges, with bulk user upload and credits by plan.',
        ],
      },
      {
        text: 'Video and chat',
        items: [
          'Video sessions, first built with Agora and later moved to the Dyte SDK. The video and community modules are separate React apps connected to CareMe.',
          'Chat with image sharing, using the Dyte SDK and our own database.',
          'Push notifications with Firebase.',
        ],
      },
      {
        text: 'Privacy and security',
        items: [
          'App lock with PIN or fingerprint, and sign-in with OAuth SSO.',
          'An encrypted on-device database, with no sensitive data in plain storage.',
          'PII sanitization, and encrypted data for third-party SDKs (Dyte, Agora, Firebase, Sentry).',
          'Role-based access in the UI.',
          'Contributed to Electronic Health Records (EHR) integrations, in line with healthcare regulatory requirements.',
        ],
      },
      {
        text: 'Release and quality',
        items: [
          'Fixed App Store rejections: privacy details, payment and logo concerns, and terms plus report actions for community posts.',
          'Releases with Expo EAS Build, Submit and Update.',
          'Error monitoring with Sentry and unit tests with Jest.',
        ],
      },
    ],
    related: ['careme-health-records', 'careme-crm'],
    stack: [
      {
        label: 'Stack',
        items: [
          'React',
          'React Native',
          'Next.js',
          'Redux',
          'Tailwind CSS',
          'Firebase',
          'Cashfree',
          'Dyte SDK',
          'Agora',
          'Expo EAS',
          'OAuth SSO',
          'Sentry',
          'Jest',
        ],
      },
    ],
    outcome: 'Released on the App Store and Google Play.',
    hero: {
      frame: "phone",
      cardShots: 3,
      shots: [
        {
          src: "/images/work/careme-health/app-home.webp",
          alt: "CareMe app home screen with a mood check-in and ways to get support",
          caption: "Home",
          width: 480,
          small: "/images/work/careme-health/app-home-300.webp",
          height: 1042
        },
        {
          src: "/images/work/careme-health/app-therapy.webp",
          alt: "CareMe therapy screen with options for individuals, couples, psychiatric care and coaching",
          caption: "Therapy",
          width: 480,
          small: "/images/work/careme-health/app-therapy-300.webp",
          height: 1042
        },
        {
          src: "/images/work/careme-health/app-payment.webp",
          alt: "CareMe payment screen with the session price, savings and a Proceed to pay button",
          caption: "Payment",
          width: 480,
          small: "/images/work/careme-health/app-payment-300.webp",
          height: 1042
        },
        {
          src: "/images/work/careme-health/app-chat.webp",
          alt: "CareMe chat history screen listing past conversations with the care team",
          caption: "Chat",
          width: 480,
          small: "/images/work/careme-health/app-chat-300.webp",
          height: 1042
        },
        {
          src: "/images/work/careme-health/app-wellbeing.webp",
          alt: "CareMe wellbeing screen with a date strip and clinical questionnaires such as PHQ-9 and GAD-7",
          caption: "Wellbeing",
          width: 480,
          small: "/images/work/careme-health/app-wellbeing-300.webp",
          height: 1042
        }
      ]
    },
    galleries: [
      {
        label: "More app screens",
        frame: "phone",
        shots: [
          {
            src: "/images/work/careme-health/app-login.webp",
            alt: "CareMe sign-in screen asking for a phone number to receive a verification code",
            caption: "Sign-in",
            width: 480,
            small: "/images/work/careme-health/app-login-300.webp",
            height: 1042
          },
          {
            src: "/images/work/careme-health/app-otp.webp",
            alt: "CareMe verification screen with a six-digit code entry",
            caption: "Verification code",
            width: 480,
            small: "/images/work/careme-health/app-otp-300.webp",
            height: 1042
          },
          {
            src: "/images/work/careme-health/app-sidebar.webp",
            alt: "CareMe side menu with assessments, goals, billing, prescriptions and account links",
            caption: "Menu",
            width: 480,
            small: "/images/work/careme-health/app-sidebar-300.webp",
            height: 1042
          },
          {
            src: "/images/work/careme-health/app-moods.webp",
            alt: "CareMe mood tracking screen with a weekly mood analysis and suggested content",
            caption: "Mood tracking",
            width: 480,
            small: "/images/work/careme-health/app-moods-300.webp",
            height: 1042
          },
          {
            src: "/images/work/careme-health/app-selfcare.webp",
            alt: "CareMe self-care library with articles grouped by topic",
            caption: "Self-care library",
            width: 480,
            small: "/images/work/careme-health/app-selfcare-300.webp",
            height: 1042
          },
          {
            src: "/images/work/careme-health/app-wellbeing-log.webp",
            alt: "CareMe wellbeing score screen showing scores by life area, with values blurred",
            caption: "Wellbeing scores",
            width: 480,
            small: "/images/work/careme-health/app-wellbeing-log-300.webp",
            height: 1042
          }
        ]
      },
      {
        label: "Website",
        frame: "browser",
        url: "careme.health",
        shots: [
          {
            src: "/images/work/careme-health/web-home.webp",
            small: "/images/work/careme-health/web-home-640.webp",
            alt: "CareMe Health website homepage with therapy, couples, psychiatry and coaching options",
            caption: "Homepage",
            width: 1280,
            height: 590
          },
          {
            src: "/images/work/careme-health/web-blog.webp",
            small: "/images/work/careme-health/web-blog-640.webp",
            alt: "CareMe Health blog listing mental health articles by topic",
            caption: "Blog",
            width: 1280,
            height: 596
          },
          {
            src: "/images/work/careme-health/web-reviews.webp",
            small: "/images/work/careme-health/web-reviews-640.webp",
            alt: "CareMe Health reviews page introduction",
            caption: "Reviews",
            width: 1280,
            height: 588
          },
          {
            src: "/images/work/careme-health/web-community.webp",
            small: "/images/work/careme-health/web-community-640.webp",
            alt: "CareMe Community page where people share and support each other anonymously",
            caption: "Community",
            width: 1280,
            height: 592
          },
          {
            src: "/images/work/careme-health/web-community-2.webp",
            small: "/images/work/careme-health/web-community-2-640.webp",
            alt: "CareMe Community feed with anonymous posts and reply actions",
            caption: "Community feed",
            width: 1280,
            height: 594
          },
          {
            src: "/images/work/careme-health/web-search.webp",
            small: "/images/work/careme-health/web-search-640.webp",
            alt: "CareMe provider search with filters and matching therapists, with names blurred",
            caption: "Provider search",
            width: 1280,
            height: 432
          }
        ]
      }
    ],
    proof: [
      { label: '4.3★ on Google Play', source: '105 reviews, checked Dec 2026' },
      { label: '5K+ downloads', source: 'Google Play, checked Dec 2026' },
    ],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.careme' },
      { label: 'App Store', href: 'https://apps.apple.com/in/app/careme-health/id1553777469' },
      { label: 'careme.health', href: 'https://careme.health' },
    ],
    band: '#8f78ea',
    featured: true,
  },
  {
    slug: 'careme-health-records',
    title: 'CareMe health records platform',
    kind: 'Healthcare platform',
    platforms: 'Web',
    summary: "The web platform CareMe's admins, care team and therapists used to run appointments and patient care.",
    problem:
      'Admins, the care team and therapists needed one place to manage appointments, patients and therapist profiles.',
    role: 'Front-end developer at CareMe Health, September 2020 to March 2025.',
    built: [
      "Patient records: staff could open a patient's history, past sessions and reports.",
      'An appointment calendar to add and edit video, audio and chat appointments, search patients, and share a payment link.',
      "Two views. Admins and the care team saw all of the day's appointments, marked new or follow-up, and could change the therapist if one was unavailable. Therapists saw only their own.",
      'Exercises, tasks and goals that therapists set for patients.',
      'Onboarding for therapists and the care team: documents, degrees, certificates, services and profile photo.',
      'Therapist availability, pricing by therapy type (individual, couple, group) and by session mode, and discounts.',
      'A dashboard with total appointments, earnings, and the number of video and audio calls.',
    ],
    stack: [{ label: 'Stack', items: ['Vue.js'] }],
    outcome: "It was used by CareMe's internal team.",
    featured: false,
  },
  {
    slug: 'careme-crm',
    title: 'CareMe follow-up CRM',
    kind: 'Internal CRM',
    platforms: 'Web',
    summary: "The tool CareMe's team used daily to follow up with patients.",
    problem: 'The team needed to see who to contact each day and keep a record of every follow-up.',
    role: 'Front-end developer at CareMe Health, September 2020 to March 2025.',
    built: [
      'A daily list of records assigned to each team member.',
      'Follow-up status and notes on each record.',
      'Scheduled call-backs at the time the patient asked for.',
      'Direct chat with patients from the CRM, for the team and admins.',
    ],
    stack: [{ label: 'Stack', items: ['Next.js', 'React', 'Tailwind CSS'] }],
    outcome: 'Used daily by the team.',
    featured: false,
  },
  {
    slug: 'tn-food-safety',
    title: 'TN Food Safety',
    kind: 'Government complaint system',
    platforms: 'Website, plus two apps for Android and iOS',
    summary:
      "The website and two React Native apps for Tamil Nadu's Food Safety Department: one for the public to report food safety problems, one for officials.",
    problem:
      'The public needed a simple way to report food safety violations. Officials needed a way to review those complaints, act on them and keep records up to date, under government data integrity and protection standards.',
    role: 'I built the website, foodsafety.tn.gov.in, and both apps from scratch.',
    built: [
      'TN Foodsafety Consumer, the public app: complaint submission with photo evidence, location tagging and status tracking.',
      'TNFSD, the officials app: case queues for reviewing incoming complaints, acting on them and updating the official record.',
      'A shared data model, so complaints filed in the public app reach the officials app in real time.',
      'The public website, foodsafety.tn.gov.in.',
      'Role-based access, so each official sees only the cases and actions their role allows.',
      'Careful handling of location and media permissions: asked for only when needed, with a clear fallback when refused.',
      "Protection of citizens' personal data across a public app and an officials app.",
      'Both apps built to government data integrity and protection standards.',
    ],
    steps: {
      title: 'How a complaint moves, from report to close',
      items: [
        'A consumer finds the restaurant or place on the map and files a complaint, on web or mobile.',
        'It goes to the district officer, who assigns a field officer.',
        'The field officer inspects and submits photos, findings and the action taken.',
        'The district officer closes the complaint.',
        'The consumer sees the update in the app and gets an SMS.',
      ],
    },
    stack: [{ label: 'Stack', items: ['React Native', 'React', 'Redux', 'Bootstrap', 'Firebase'] }],
    outcome: 'The website is live, and both apps were released on the App Store and Google Play.',
    links: [
      { label: 'foodsafety.tn.gov.in', href: 'https://foodsafety.tn.gov.in' },
      { label: 'Public app on Google Play', href: 'https://play.google.com/store/apps/details?id=com.fsoconsumerapp' },
      { label: 'Officials app on Google Play', href: 'https://play.google.com/store/apps/details?id=com.fsdofficersapp' },
    ],
    hero: {
      frame: "phone",
      shots: [
        {
          src: "/images/work/tn-food-safety/app-1.webp",
          alt: "TN Food Safety app language selector with Tamil and English",
          caption: "Language",
          width: 480,
          small: "/images/work/tn-food-safety/app-1-300.webp",
          height: 1014
        },
        {
          src: "/images/work/tn-food-safety/app-2.webp",
          alt: "TN Food Safety app sign-in with a one-time code sent by SMS, with the number blurred",
          caption: "Sign-in",
          width: 480,
          small: "/images/work/tn-food-safety/app-2-300.webp",
          height: 1014
        }
      ]
    },
    galleries: [
      {
        label: "More app screens",
        frame: "phone",
        shots: [
          {
            src: "/images/work/tn-food-safety/app-3.webp",
            alt: "Public app dashboard with Raise your complaint, Track your complaint and food safety blogs",
            caption: "Public app dashboard",
            width: 480,
            small: "/images/work/tn-food-safety/app-3-300.webp",
            height: 1010
          },
          {
            src: "/images/work/tn-food-safety/app-4.webp",
            alt: "New complaint form with the shop details, address and location, with personal details blurred",
            caption: "New complaint",
            width: 480,
            small: "/images/work/tn-food-safety/app-4-300.webp",
            height: 1010
          },
          {
            src: "/images/work/tn-food-safety/app-5.webp",
            alt: "Complaint form step with purchase dates, bill number, photo evidence and a voice note recorder",
            caption: "Photo and voice evidence",
            width: 480,
            small: "/images/work/tn-food-safety/app-5-300.webp",
            height: 1008
          },
          {
            src: "/images/work/tn-food-safety/app-6.webp",
            alt: "Officials app dashboard with open and closed complaint counts",
            caption: "Officials app",
            width: 256,
            height: 540
          }
        ]
      },
      {
        label: "Website",
        frame: "browser",
        url: "foodsafety.tn.gov.in",
        shots: [
          {
            src: "/images/work/tn-food-safety/web-home.webp",
            small: "/images/work/tn-food-safety/web-home-640.webp",
            alt: "Tamil Nadu Food Safety Department website homepage with news and alerts",
            caption: "Homepage",
            width: 1280,
            height: 594
          },
          {
            src: "/images/work/tn-food-safety/web-home-2.webp",
            small: "/images/work/tn-food-safety/web-home-2-640.webp",
            alt: "Food Safety Department homepage banner with the latest news and events",
            caption: "Homepage banner",
            width: 1280,
            height: 596
          },
          {
            src: "/images/work/tn-food-safety/web-blog.webp",
            small: "/images/work/tn-food-safety/web-blog-640.webp",
            alt: "Food Safety Department articles on food labels, adulteration tests and cooking oil reuse",
            caption: "Articles",
            width: 1280,
            height: 586
          }
        ]
      }
    ],
    band: '#45b04f',
    featured: true,
  },
  {
    slug: 'trawelmart',
    title: 'Trawelmart',
    kind: 'Travel and tourism',
    platforms: 'Web',
    summary:
      'The complete website for Trawelmart, a Bengaluru tour company: package search, itineraries, galleries, blog, offers and careers, in Next.js.',
    problem:
      'Trawelmart sells tour packages to destinations around the world. Travellers needed to find the right trip among many packages, by destination, purpose and season, before they enquire.',
    role:
      'Front-end developer at CareMe Health (project from Oct 2024 to Mar 2025).',
    built: [
      'The complete, working website in Next.js, from the homepage to every package page.',
      'A search page with multiple filters to narrow down tour packages.',
      'Detailed, day-by-day itinerary pages for each package, and package enquiries.',
      'A video hero, destination galleries and a blog.',
      'An offers page for current deals and a careers page for hiring.',
      'Responsive layouts with Tailwind CSS.',
      "A tool for the client's team to update content, with changes shown on the site in real time.",
      {
        text: "A dashboard for the client's team that shows:",
        items: [
          'Enquiries by stage: request received, call-back requested, contacted, itinerary shared, payment pending and payment done',
          'New and total itineraries',
          'Number of users and employees',
        ],
      },
    ],
    stack: [{ label: 'Stack', items: ['Next.js', 'React', 'Tailwind CSS'] }],
    outcome: 'The site is live at trawelmart.com.',
    hero: {
      frame: "browser",
      url: "trawelmart.com",
      shots: [
        {
          src: "/images/work/trawelmart/web-home.webp",
          small: "/images/work/trawelmart/web-home-640.webp",
          alt: "Trawelmart homepage with a video hero, trip search and travel benefits",
          caption: "Homepage",
          width: 1280,
          height: 588
        }
      ]
    },
    galleries: [
      {
        label: "Website",
        frame: "browser",
        url: "trawelmart.com",
        shots: [
          {
            src: "/images/work/trawelmart/web-search.webp",
            small: "/images/work/trawelmart/web-search-640.webp",
            alt: "Trawelmart destination search with tags such as Adventure, Luxury and Budget Friendly",
            caption: "Search",
            width: 1280,
            height: 590
          },
          {
            src: "/images/work/trawelmart/web-itinerary.webp",
            small: "/images/work/trawelmart/web-itinerary-640.webp",
            alt: "Trawelmart trip itinerary with a day-by-day plan and an enquiry panel",
            caption: "Itinerary",
            width: 1280,
            height: 588
          },
          {
            src: "/images/work/trawelmart/web-blog.webp",
            small: "/images/work/trawelmart/web-blog-640.webp",
            alt: "Trawelmart blog with a featured travel guide and the latest posts",
            caption: "Blog",
            width: 1280,
            height: 594
          }
        ]
      },
      {
        label: "Mobile",
        frame: "phone",
        shots: [
          {
            src: "/images/work/trawelmart/mobile-home.webp",
            alt: "Trawelmart homepage on a phone, with the hero, trip planner and rating",
            caption: "Homepage on mobile",
            width: 480,
            small: "/images/work/trawelmart/mobile-home-300.webp",
            height: 1162
          }
        ]
      }
    ],
    links: [{ label: 'Visit trawelmart.com', href: 'https://trawelmart.com/' }],
    band: '#3350c4',
    featured: true,
  },
  {
    slug: 'auto-parts-marketplace',
    title: 'Automotive parts marketplace',
    kind: 'E-commerce',
    platforms: 'Web',
    status: 'In progress',
    summary:
      'A customer-facing marketplace for finding the right part in a large automotive parts catalog. I build the frontend.',
    problem:
      'Customers need to find the exact part they need in a large catalog, without digging through categories by hand.',
    role:
      'Senior frontend developer at an AI and e-commerce company, since Jul 2026. I work on the customer-facing frontend.',
    built: [
      'Search, filtering and discovery flows for a large parts catalog.',
      'Responsive, reusable UI components in React.',
      'AI-driven features in customer-facing screens, as the requirements develop.',
      'Business requirements turned into shipped features, working with a cross-functional team.',
    ],
    stack: [
      { label: 'My work', items: ['React', 'Vite'] },
      {
        label: 'Project platform',
        note: 'Built and run by the wider project team.',
        items: ['Python', 'Google Cloud', 'Tekton pipelines', 'Terraform'],
      },
    ],
    outcome: 'Still in development, so there are no results to share yet.',
    illustration: {
      dark: {
        src: '/images/work/auto-parts-marketplace/illustration.webp',
        small: '/images/work/auto-parts-marketplace/illustration-640.webp',
      },
      light: {
        src: '/images/work/auto-parts-marketplace/illustration-light.webp',
        small: '/images/work/auto-parts-marketplace/illustration-light-640.webp',
      },
      smallWidth: 640,
      width: 1280,
      height: 800,
      alt: 'Illustration of an automotive parts marketplace (client work under NDA)',
    },
    featured: true,
  },
  {
    slug: 'banking-platform',
    title: 'Enterprise banking platform',
    kind: 'Fintech',
    platforms: 'Web',
    summary:
      'Customer-facing banking portals for a large global bank, via Photon Interactive (Apr 2025 – Jul 2026). Details under NDA.',
    problem:
      'A large global bank needed banking portals that stay fast and reliable under heavy traffic, for workflows where mistakes have financial consequences.',
    role:
      'Senior software engineer at Photon Interactive, working for a large global bank, Apr 2025 to Jul 2026.',
    built: [
      'Built banking portals for high-traffic financial workflows, with server-side rendering.',
      'Set up data fetching and caching with RTK Query, to cut redundant API calls and keep state predictable.',
    ],
    stack: [
      {
        label: 'Stack',
        items: ['React', 'Next.js', 'RTK Query', 'Redux Toolkit', 'REST APIs', 'TypeScript'],
      },
    ],
    outcome: 'Details under NDA, so there are no screenshots or figures.',
    featured: false,
  },
];

export const FEATURED_WORK = CASE_STUDIES.filter((c) => c.featured);

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  points: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Senior Frontend Developer',
    company: 'AI and e-commerce company',
    period: 'Jul 2026 – present',
    points: [
      'Building the customer-facing frontend of an automotive parts marketplace: search, filtering and discovery across a large catalog.',
      'Integrating AI-driven features into customer-facing screens as the requirements develop.',
      'Building responsive, reusable UI components in React.',
      'Turning business requirements into shipped features with a cross-functional team.',
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Photon Interactive, working for a large global bank',
    period: 'Apr 2025 – Jul 2026',
    points: [
      'Built banking portals for high-traffic financial workflows, with server-side rendering.',
      'Set up data fetching and caching with RTK Query, to cut redundant API calls and keep state predictable.',
    ],
  },
  {
    role: 'Front-End Developer',
    company: 'CareMe Health',
    period: 'Sep 2020 – Mar 2025',
    points: [
      'Designed and built appointment-booking screens for web and mobile.',
      'Built the CareMe Health React Native app from scratch and released it on the App Store and Google Play.',
      'Contributed to Electronic Health Records (EHR) integrations, in line with healthcare regulatory requirements.',
      'Built real-time video calling, in-app chat and push notifications across web and mobile.',
    ],
  },
  {
    role: 'Technical Support Trainee',
    company: 'Satvat Infosol',
    period: 'Jul 2018 – May 2020',
    points: [
      'Supported infrastructure for a high-traffic online examination platform during peak load.',
      'Mentored junior support engineers on network diagnostics.',
    ],
  },
];

export const SKILLS: { category: string; skills: string[] }[] = [
  { category: 'Frontend', skills: ['React', 'Next.js', 'React Native', 'Vue.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML', 'CSS'] },
  { category: 'State and data', skills: ['Redux', 'Redux Toolkit', 'RTK Query', 'REST APIs'] },
  { category: 'Styling and UI', skills: ['Tailwind CSS', 'Bootstrap', 'Responsive design', 'Figma'] },
  { category: 'Services and tooling', skills: ['Firebase', 'Sentry', 'Jest', 'Vite'] },
  { category: 'Architecture', skills: ['Performance optimization', 'Server-side rendering', 'Cross-browser compatibility', 'Secure data exchange'] },
];

/** Demo templates shown on /work, by TEMPLATES_DATA slug. */
export const FEATURED_DEMO_SLUGS = ['fintech', 'healthcare', 'ecommerce', 'cleaning'] as const;

/** True when a case study has real screenshots to show (NDA projects have none). */
export const hasWorkVisual = (study: CaseStudy) => Boolean(study.illustration || study.hero?.shots.length);
