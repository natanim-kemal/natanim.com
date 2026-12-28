export const profile = {
  name: 'Natanim Kemal',
  location: 'Addis Ababa, Ethiopia',
  timeZone: 'Africa/Addis_Ababa',
  email: 'reachnatanim@gmail.com',
  github: 'https://github.com/natanim-kemal',
  linkedin: 'https://www.linkedin.com/in/natanim-kemal',
  x: 'https://x.com/straydeg',
  telegram: 'https://t.me/phnatanim',
  upwork: 'https://upwork.com/freelancers/~01b6fdbddcdcd43400',
} as const;

export const links = {
  mailto: `mailto:${profile.email}`,
} as const;

export type DetailLink = { label: string; href: string };
export type Detail = string | readonly (string | DetailLink)[];

export type Experience = {
  org: string;
  short?: string;
  mark: string;
  logo?: string;
  role: string;
  shortRole?: string;
  location: string;
  period: string;
  details?: readonly Detail[];
  summary: string;
  url?: string;
};

export const experience: Experience[] = [
  {
    org: 'Freelance & Personal Projects',
    short: 'Freelance',
    mark: 'FP',
    logo: '/ascii.webp',
    role: 'Independent Engineer',
    shortRole: 'Independent',
    location: 'Addis Ababa · Remote',
    period: 'Aug 2026 - Present',
    details: [
      [
        'Built client products end to end, including ',
        { label: 'akllyl', href: 'https://akllyl.vercel.app' },
        ', an editorial photography studio site, and ',
        { label: 'cofiz', href: 'https://cofiz-web.vercel.app' },
        ', a shared business ledger with Telegram sales entry in English and Amharic.',
      ],
      [
        'Shipped personal products across web and mobile: ',
        { label: 'modintel', href: 'https://modintel.natanim.com' },
        ', an ML pipeline augmenting Coraza WAF with a live detection dashboard, ',
        { label: 'rem', href: 'https://rem.natanim.com' },
        ', a read-later vault, and ',
        { label: 'synce', href: 'https://synce.natanim.com' },
        ', cross-platform PDF sync.',
      ],
      [
        'Built ',
        { label: 'polyester-bot', href: 'https://www.npmjs.com/package/polyester-bot' },
        ', a testnet market-making bot with 500+ weekly downloads and Telegram trade alerts, and maintained open-source Coraza WAF testing tools including ',
        { label: 'coraza-audit-suite', href: 'https://github.com/natanim-kemal/coraza-audit-suite' },
        '.',
      ],
    ],
    summary:
      'Independent product work across backend systems, security tooling, and full-stack web and mobile apps, from client sites to self-directed products.',
    url: 'https://github.com/natanim-kemal',
  },
  {
    org: 'Addis Ababa University',
    short: 'AAU',
    mark: 'AAU',
    logo: '/company/aau.jpg',
    role: 'Backend Developer',
    location: 'Addis Ababa · Hybrid',
    period: 'May 2025 — Jul 2026',
    details: [
      'Designed role-based workflows for students, supervisors, committees and administrators, cutting progress report approval time from 3 weeks to 4 days.',
      'Created dashboards that flag at-risk candidates based on missed milestones, helping coordinators intervene a semester earlier.',
      'Integrated university single sign-on and student records, eliminating about 20 hours of manual data entry a week.',
      'Added audit trails and version history for submissions and supervisor feedback, making every approval traceable.',
    ],
    summary:
      'Built and maintained the server side of the PPMoS (PhD Progress Monitoring System) platform, data models, APIs, and the workflows university staff depended on.',
    url: 'https://www.aau.edu.et/',
  },
  {
    org: 'INSA',
    mark: 'INSA',
    logo: '/company/insa.png',
    role: 'Cybersecurity Analyst',
    location: 'Addis Ababa · On-site',
    period: 'Mar 2025 — Jul 2025',
    details: [
      'Deployed and maintained a multi-node Wazuh cluster monitoring 1,500+ endpoints and ingesting about 40M events a day.',
      'Wrote 120+ custom decoders and detection rules mapped to MITRE ATT&CK, cutting false-positive alerts.',
      'Built Python active-response scripts to block malicious IPs and isolate hosts, reducing mean response time from 35 minutes to 4.',
      'Tuned OpenSearch indexing and retention policies, reducing storage costs by 30% and halving dashboard query times.',
    ],
    summary:
      'Worked in security operations with Wazuh and SIEM, log pipelines, alert triage, and hardening across monitored systems.',
    url: 'https://www.insa.gov.et/',
  },
  {
    org: 'RELEX Solutions',
    short: 'Relex',
    mark: 'RELEX',
    logo: '/company/relex.png',
    role: 'Backend System Engineer',
    shortRole: 'Backend Engineer',
    location: 'Helsinki · Remote',
    period: 'Feb 2024 — Mar 2025',
    details: [
      'Built a self-service portal for provisioning test environments, cutting setup time from 2 days to 25 minutes for 200+ engineers.',
      'Parallelized CI test suites and added build caching, shrinking median pipeline time from 48 to 17 minutes.',
      'Automated customer database upgrades with pre-flight checks and rollback, saving about 60 engineering hours per release.',
    ],
    summary:
      'Backend and systems administration, server-side services, deployment, and the day-to-day reliability of production systems.',
    url: 'https://www.relexsolutions.com/',
  },
  {
    org: 'RDX',
    mark: 'RDX',
    logo: '/company/rdx.png',
    role: 'Frontend Developer',
    location: 'Addis Ababa · On-site',
    period: 'Jun 2022 — Nov 2023',
    details: [
      'Redesigned the onboarding flow from wireframes to production, raising completion by almost 30%.',
      'Improved Largest Contentful Paint from 4.1s to 1.8s through code splitting, image optimization and server rendering.',
      'Added visual regression tests in CI covering 300+ component states, catching UI bugs before release.',
      'Ran usability tests with 30+ users and shipped changes that cut support tickets about navigation by 25%.',
    ],
    summary:
      'Implemented responsive interfaces from Figma systems and handled UI handoff for client projects.',
  },
];

export const education = {
  org: 'Addis Ababa University',
  logo: '/company/aau.jpg',
  degree: 'Bachelor of Science in Software Engineering',
  detail: 'Cybersecurity major',
  url: 'https://www.aau.edu.et/',
  honors: [
    {
      label: 'Google Security Certified',
      url: 'https://www.credly.com/badges/8193a2e2-8cbd-4886-be1f-617719db6b74/public_url',
    },
    { label: 'Most Outstanding CICT Student', url: undefined },
  ] as const,
} as const;

export const skillGroups = [
  {
    label: 'Languages',
    items: ['TypeScript', 'Python', 'Go', 'JavaScript', 'Dart', 'bash'],
  },
  {
    label: 'Backend',
    items: [
      'Node.js',
      'Express',
      'NestJS',
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'Redis',
      'gRPC',
      'GraphQL',
      'Firebase',
      'Convex',
      'Docker',
      'Kubernetes',
      'Linux',
      'Git',
      'GCP',
      'AWS',
      'Cloudflare',
      'Vercel',
      'Railway',
    ],
  },
  {
    label: 'Security',
    items: ['Wireshark', 'Metasploit', 'ModSecurity', 'OWASP CRS', 'Coraza WAF', 'Wazuh'],
  },
  {
    label: 'Product',
    items: ['Flutter', 'React', 'Next.js', 'Tailwind CSS', 'SQLite'],
  },
  {
    label: 'Harnesses',
    items: ['OpenCode', 'T3 Code', 'Claude'],
  },
] as const;

export type Project = {
  name: string;
  description: string;
  tags: string[];
  image: string;
  darkImage?: string;
  href?: string;
  source?: string;
};

export const projects: Project[] = [
  {
    name: 'modintel',
    description:
      'An ML pipeline that augments Coraza: learns from traffic, surfaces threats, and gives analysts a live dashboard for WAF detections.',
    tags: ['Go', 'Python', 'Docker', 'MongoDB', 'Caddy', 'Coraza', 'Linux'],
    image: '/projects/modintel.webp',
    href: 'https://modintel.natanim.com',
    source: 'https://github.com/modintel',
  },
  {
    name: 'rem',
    description:
      'A read-later vault that turns saved links, videos, and books into a habit, smart reminders, clean organization, and sync across devices.',
    tags: ['Flutter', 'TypeScript', 'Convex', 'Dart', 'Clerk', 'GCP'],
    image: '/projects/rem.webp',
    href: 'https://rem.natanim.com',
    source: 'https://github.com/natanim-kemal/rem',
  },
  {
    name: 'cofiz',
    description:
      'One shared ledger for a coffee business: daily prices, sales, purchases, returns, and transfers. Set prices in the app or record sales from Telegram, in English or Amharic.',
    tags: ['Flutter', 'Firebase', 'Cloudflare', 'Telegram', 'Next.js', 'i18n', 'GCP'],
    image: '/projects/cofiz.webp',
    darkImage: '/projects/cofiz-white.webp',
    href: 'https://cofiz-web.vercel.app',
    source: 'https://github.com/cofiz-org',
  },
  {
    name: 'synce',
    description:
      'Cross-platform PDF sync. Drop a file on one device and pick it up on another, mobile and desktop, without manual imports.',
    tags: ['Flutter', 'NestJS', 'TypeScript', 'PostgreSQL', 'AWS', 'Docker', 'Sentry'],
    image: '/projects/synce.webp',
    href: 'https://synce.natanim.com',
    source: 'https://github.com/natanim-kemal/synce',
  },
  {
    name: 'mento',
    description:
      'A job hunt that runs like a system: scans the market, scores roles against your profile, tailors every resume, fills the forms, and rehearses the interview.',
    tags: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Supabase', 'Vercel'],
    image: '/projects/mento.webp',
    href: 'https://mento.natanim.com',
    source: 'https://github.com/natanim-kemal/mento',
  },
  {
    name: 'akllyl',
    description:
      'A soft, editorial portfolio for a newborn photography studio, built to feel calm, load fast, and book sessions.',
    tags: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Vercel'],
    image: '/projects/akllyl.webp',
    href: 'https://akllyl.vercel.app',
    source: 'https://github.com/natanim-kemal/akllyl',
  },
  {
    name: 'polyester-bot',
    description:
      'A testnet market-making bot that hunts spreads above the live fee bar across every USDT pair, runs one position at a time, and pushes every fill, skip, and milestone to Telegram.',
    tags: ['Python', 'Telegram', 'WebSocket', 'CLI'],
    image: '/projects/polyester-bot.webp',
    href: 'https://www.npmjs.com/package/polyester-bot',
    source: 'https://github.com/natanim-kemal/polyester-bot',
  },
  {
    name: 'hook',
    description:
      'A Chrome extension that scans every page you visit and flags phishing before you click: a Random Forest trained on 100,000+ real URLs, a Flask API behind it, and a dismissible warning banner on bad sites.',
    tags: ['Python', 'Flask', 'JavaScript', 'Chrome Extension', 'Random Forest'],
    image: '/projects/hook.webp',
    source: 'https://github.com/natanim-kemal/hook',
  },
];

export const openSource = [
  {
    name: 'coraza-audit-suite',
    description:
      'Test harness for Coraza WAF: replay attacks, inspect audit logs, and verify OWASP CRS behaviour.',
    href: 'https://github.com/natanim-kemal/coraza-audit-suite',
    language: 'Python',
    stars: 2,
  },
  {
    name: 'paseo',
    description:
      'One self-hosted interface to run and orchestrate Claude Code, Codex, and OpenCode agents from your phone, desktop, or CLI.',
    href: 'https://github.com/natanim-kemal/paseo',
    language: 'TypeScript',
    stars: 0,
  },
  {
    name: 'rem',
    description:
      'Fully open source read-later vault: smart reminders, clean organization, and sync across devices.',
    href: 'https://github.com/natanim-kemal/rem',
    language: 'Dart',
    stars: 0,
  },
  {
    name: 'coraza-caddy',
    description:
      'Upstream contribution: raised the missing container image gap, which led the maintainers to point the README at the OWASP Coraza CRS Docker image.',
    href: 'https://github.com/corazawaf/coraza-caddy/issues/292',
    language: 'Go',
    stars: 0,
  },
  {
    name: 'hook',
    description: 'Machine-learning browser extension that flags phishing sites from URL features.',
    href: 'https://github.com/natanim-kemal/hook',
    language: 'Python',
    stars: 3,
  },
] as const;
