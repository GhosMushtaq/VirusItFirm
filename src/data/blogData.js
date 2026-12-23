export const insightsPosts = [
  {
    id: 'clean-react-architecture',
    title: 'Keeping React Codebases Tidy: Separate Your Data, Hooks & UI',
    category: 'Engineering',
    readTime: '4 min read',
    date: 'Dec 12, 2026',
    bgImage: '/images/bg-desk.jpg',
    excerpt:
      'When a React component holds fetch calls, form validation, and 300 lines of JSX all at once, every small change feels risky. Here is how we structure projects at Virus.',
    highlights: [
      'Put static or API-mapped data in src/data/ so copy changes never touch UI files.',
      'Move filtering, validation, and route logic into custom controller hooks in src/controllers/.',
      'Keep page components focused on layout, accessibility, and clean markup.',
    ],
  },
  {
    id: 'seo-for-modern-spas',
    title: 'Practical SEO Checklist Before Launching Any Client Website',
    category: 'SEO & Growth',
    readTime: '5 min read',
    date: 'Dec 04, 2026',
    bgImage: '/images/bg-coffee.jpg',
    excerpt:
      'Pretty animations do not help if Google cannot read your page titles or mobile users wait 5 seconds. This is the exact checklist our QA team runs before go-live.',
    highlights: [
      'Unique <title> and meta description on every single route.',
      'Clean internal links in the header, body cards, and footer.',
      'Working robots.txt, sitemap.xml, and JSON-LD business schema.',
    ],
  },
  {
    id: 'watercolor-ui-contrast',
    title: 'Using Soft Color Washes Without Making Text Hard to Read',
    category: 'UI/UX Design',
    readTime: '4 min read',
    date: 'Nov 22, 2026',
    bgImage: '/images/hero-studio.jpg',
    excerpt:
      'Pastel and watercolor backgrounds look inviting, but they often ruin text contrast. Here is how we pair soft washes with crisp ink colors.',
    highlights: [
      'Keep body copy in deep slate (#0F172A) on bright ivory or frosted white cards.',
      'Place watercolor blobs and background photos behind a semi-opaque surface layer.',
      'Test every button and label on an ordinary laptop screen in daylight.',
    ],
  },
];

export const openPositions = [
  {
    id: 'senior-react-eng',
    title: 'Frontend Developer (React / JavaScript)',
    department: 'Engineering',
    type: 'Full-Time · Gulberg III, Lahore',
    experience: '2–4 Years',
    bgImage: '/images/bg-desk.jpg',
    summary:
      'Build clean, responsive React interfaces, reusable UI components, and fast client portals alongside our design team.',
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Product Designer',
    department: 'Design Studio',
    type: 'Full-Time · Hybrid (Lahore)',
    experience: '2+ Years',
    bgImage: '/images/bg-coffee.jpg',
    summary:
      'Own Figma wireframes, high-contrast web & mobile layouts, and design handoffs for real client products.',
  },
  {
    id: 'cloud-devops-eng',
    title: 'Backend & DevOps Engineer (Node / AWS)',
    department: 'Infrastructure',
    type: 'Full-Time · Hybrid / Remote',
    experience: '2–4 Years',
    bgImage: '/images/portfolio-fintech.jpg',
    summary:
      'Maintain PostgreSQL databases, Dockerized APIs, and straightforward CI/CD pipelines.',
  },
  {
    id: 'qa-automation-eng',
    title: 'QA & Automation Engineer',
    department: 'Quality',
    type: 'Full-Time · On-Site (Lahore)',
    experience: '1–3 Years',
    bgImage: '/images/about-team.jpg',
    summary:
      'Test web & mobile releases across real devices, write Playwright smoke tests, and verify SEO/accessibility basics.',
  },
];
