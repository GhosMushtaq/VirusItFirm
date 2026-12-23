export const portfolioProjects = [
  {
    id: 'ledgerflow-portal',
    title: 'LedgerFlow Client Billing & Invoice Portal',
    client: 'LedgerFlow UK',
    category: 'Web',
    year: '2026',
    summary:
      'Replaced a slow spreadsheet-and-email billing workflow with a clean React portal where UK accounting clients view, filter, and pay invoices.',
    challenge:
      'Accountants were spending hours every Friday exporting CSVs and chasing missing PDFs over email.',
    solution:
      'We built a modular React dashboard with instant invoice search, role-based client logins, and automated PDF receipts.',
    metrics: ['3x faster billing', 'Zero missed invoices', '1,400+ active accounts'],
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    image: '/images/portfolio-fintech.jpg',
  },
  {
    id: 'carebridge-mobile',
    title: 'CareBridge Patient Booking & Lab App',
    client: 'CareBridge Clinics',
    category: 'Mobile',
    year: '2026',
    summary:
      'iOS and Android app allowing clinic patients in Lahore and Islamabad to book slots, view lab PDFs, and get appointment reminders.',
    challenge:
      'Front-desk phone lines were overloaded every morning with patients asking if their lab reports were ready.',
    solution:
      'Shipped a React Native app with OTP login, instant lab-report notifications, and a simple Urdu/English toggle.',
    metrics: ['28K+ downloads', '4.8★ Play Store', '55% fewer support calls'],
    tech: ['React Native', 'Express', 'PostgreSQL', 'Firebase'],
    image: '/images/portfolio-mobile.jpg',
  },
  {
    id: 'kissanmart-ops',
    title: 'KissanMart Warehouse & Order Engine',
    client: 'KissanMart',
    category: 'Cloud',
    year: '2025',
    summary:
      'Centralized inventory and dispatch backend handling daily wholesale orders across 14 regional distribution hubs.',
    challenge:
      'Stock counts frequently went out of sync during morning rush hours, causing delayed dispatches.',
    solution:
      'Moved their legacy PHP scripts to containerized Node services on AWS with Redis caching and daily automated backups.',
    metrics: ['99.9% uptime', '40% lower server cost', 'Live stock sync'],
    tech: ['Docker', 'AWS', 'Node.js', 'Redis'],
    image: '/images/bg-desk.jpg',
  },
  {
    id: 'dastavez-search',
    title: 'Dastavez Contract & Policy Search',
    client: 'Haq & Associates',
    category: 'AI',
    year: '2026',
    summary:
      'Private internal search tool helping legal associates find exact clauses across 18,000 scanned PDF contracts in seconds.',
    challenge:
      'Junior associates were manually opening dozens of folders just to check standard indemnity wording.',
    solution:
      'Built an OCR + semantic search web app hosted on the firm’s own private server with page-number citations.',
    metrics: ['~6 hrs saved/week', 'Private on-prem', 'Page-level citations'],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'React'],
    image: '/images/hero-studio.jpg',
  },
  {
    id: 'campusdesk-lms',
    title: 'CampusDesk Student & Fee Portal',
    client: 'Beaconhouse Tech Institute',
    category: 'Web',
    year: '2025',
    summary:
      'Mobile-friendly student portal for course registration, attendance tracking, and online fee challan generation.',
    challenge:
      'The previous portal broke on mobile browsers and crashed every semester during course enrollment week.',
    solution:
      'Redesigned the UI for mobile-first clarity and added lightweight API pagination so enrollment stays smooth.',
    metrics: ['6,500+ students', '96 Lighthouse score', 'Mobile-first UI'],
    tech: ['React', 'Next.js', 'PostgreSQL', 'CSS Grid'],
    image: '/images/about-team.jpg',
  },
  {
    id: 'swiftpay-checkout',
    title: 'SwiftPay Merchant Webhook Monitor',
    client: 'SwiftPay Local',
    category: 'Cloud',
    year: '2025',
    summary:
      'Developer dashboard and retry queue for local e-commerce merchants to track payment webhooks in real time.',
    challenge:
      'Merchants had no visibility when a payment callback failed due to temporary store downtime.',
    solution:
      'Built a clean event log UI with one-click webhook replay, signature verification, and Slack/email alerts.',
    metrics: ['100% event visibility', 'Auto-retry queue', '<120ms dashboard load'],
    tech: ['Node.js', 'PostgreSQL', 'React', 'Docker'],
    image: '/images/bg-coffee.jpg',
  },
];

export const portfolioCategories = ['All', 'Web', 'Mobile', 'AI', 'Cloud'];
