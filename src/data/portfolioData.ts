export type ProjectCategory =
  | 'Corporate Websites'
  | 'Client Web Apps'
  | 'Enterprise Systems';

export interface Project {
  id: string;
  keyword: string;
  title: string;
  subtitle: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  liveUrl?: string;
  liveLabel?: string;
  secondaryLiveUrl?: string;
  secondaryLiveLabel?: string;
  deploymentNote?: string;
  githubUrl: string;
  backendGithubUrl?: string;
  featured: boolean;
  year: string;
  image: string;
  accentColor: string;
  badge: string;
  metrics: string[];
  problem: string;
  solution: string;
  highlights: string[];
  architecture: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: { name: string; level: 'Primary' | 'Proficient' | 'Working'; context?: string }[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  type: string;
  description: string;
  bullets: string[];
  tags: string[];
}

export const PROJECT_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Enterprise Systems',
  'Client Web Apps',
  'Corporate Websites',
];

export const PERSONAL_INFO = {
  name: 'Fikerte Kiflu',
  preferredName: 'Fikir',
  title: 'Full-Stack Developer & Software Engineer',
  tagline: 'Building for scale.',
  subtagline:
    'Full-Stack Developer building enterprise ERP systems, live client web apps, and fast corporate websites with Next.js, TypeScript, NestJS, Go, and PostgreSQL.',
  status: 'AVAILABLE FOR HIRE / 2026',
  email: 'casssiopfiker@gmail.com',
  github: 'https://github.com/fikertekiflu',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio-mauve-alpha-79.vercel.app',
  avatarUrl: 'https://avatars.githubusercontent.com/u/135379684?v=4',
  location: 'Addis Ababa, Ethiopia · Remote Worldwide',
  bio: 'Full-Stack Software Engineer at Matrix Technology (B.Sc. Software Engineering, Bahir Dar University; ALX Backend Graduate) shipping multi-module enterprise ERP systems, live client web applications, and high-concurrency backend services.',
  stats: [
    { label: 'Curated Projects', value: '7' },
    { label: 'Live Websites & Apps', value: '4' },
    { label: 'Projects on GitHub', value: '40+' },
    { label: 'Coding Since', value: '2022' },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'super-erp',
    keyword: 'SuperERP',
    title: 'SuperERP Enterprise',
    subtitle: 'Multi-Module Business & Operations ERP System',
    description:
      'Designed and built across 2 repositories (Next.js frontend + NestJS/TypeORM/PostgreSQL backend) to unify staff permissions, order pipelines, and daily company operations in one role-guarded workspace.',
    category: 'Enterprise Systems',
    tags: ['TypeScript', 'NestJS', 'PostgreSQL', 'Next.js', 'TypeORM'],
    deploymentNote:
      'Self-hosted enterprise architecture — not publicly deployed online. Both the Next.js frontend and NestJS/PostgreSQL backend repositories are open on GitHub.',
    githubUrl: 'https://github.com/fikertekiflu/SuperERp',
    backendGithubUrl: 'https://github.com/fikertekiflu/superErp_backend',
    featured: true,
    year: '2026',
    image: '/projects/super-erp.jpg',
    accentColor: '#1E1B18',
    badge: 'Flagship ERP · GitHub',
    metrics: ['2-Repo Architecture', 'RBAC + JWT Guards', 'PostgreSQL + TypeORM'],
    problem:
      'Operational teams were tracking multi-stage orders, staff permissions, and inventory updates across disconnected spreadsheets, leading to inconsistent state and unauthorized edits.',
    solution:
      'Enforced relational integrity with normalized TypeORM/PostgreSQL schemas and transactional mutations, guarded every NestJS endpoint with JWT + role-based guards (RBAC), and kept frontend Kanban state synchronized via typed API contracts.',
    highlights: [
      'Built modular NestJS services and normalized PostgreSQL schemas with TypeORM for orders, staff, and audit trails',
      'Implemented role-based access control (RBAC) so admins, managers, and operators only see authorized workflows',
      'Shipped an interactive Kanban operations board in Next.js so teams can move tasks from intake to completion without spreadsheets',
    ],
    architecture: 'NestJS Backend (PostgreSQL / TypeORM) + Next.js TypeScript Frontend',
  },
  {
    id: 'rome-restaurant',
    keyword: 'Rome',
    title: 'Rome Restaurant & Delivery',
    subtitle: 'Live Online Food Ordering & Delivery Web App',
    description:
      'Sole developer for a live restaurant ordering app deployed on Render. Built category menu browsing, real-time cart totals, and a streamlined mobile checkout flow so customers can place delivery orders in seconds.',
    category: 'Client Web Apps',
    tags: ['TypeScript', 'Next.js', 'Cart & Checkout', 'Responsive UI', 'Render'],
    liveUrl: 'https://rome-resturant.onrender.com/',
    liveLabel: 'Live Site',
    githubUrl: 'https://github.com/fikertekiflu/rome_resturant',
    featured: true,
    year: '2026',
    image: '/projects/rome-delivery.jpg?v=2',
    accentColor: '#3A4A3E',
    badge: 'Live on Render',
    metrics: ['Live on Render', 'Dynamic Cart State', 'Mobile-First Checkout'],
    problem:
      'Customers ordering food on mobile faced slow multi-page menus and cart totals that drifted when quantities or item options changed mid-session.',
    solution:
      'Centralized cart line-items and pricing derivation in deterministic TypeScript state so additions, removals, and totals stay consistent without redundant recalculations, paired with a single-flow mobile checkout deployed on Render.',
    highlights: [
      'Engineered fast category filtering, item quantity controls, and instant cart calculations in TypeScript',
      'Designed a mobile-first ordering flow tuned for quick thumb navigation and clear delivery summaries',
      'Configured production build and live hosting on Render for immediate customer ordering',
    ],
    architecture: 'TypeScript Web App + Ordering & Cart State + Live Render Deployment',
  },
  {
    id: 'habesha-restaurant',
    keyword: 'Habesha',
    title: 'Habesha Restaurant',
    subtitle: 'Full-Stack Dining Menu & Table Reservation Platform',
    description:
      'Built end-to-end across a Next.js + GSAP frontend and a dedicated Node.js REST backend. Replaced manual phone bookings with structured online table reservations and live menu management.',
    category: 'Client Web Apps',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Node.js'],
    liveUrl: 'https://habesha-restaurant-frontend.vercel.app',
    liveLabel: 'Live Site',
    githubUrl: 'https://github.com/fikertekiflu/habesha_restaurant_frontend',
    backendGithubUrl: 'https://github.com/fikertekiflu/habesha_restaurant_backend',
    featured: true,
    year: '2026',
    image: '/projects/habesha-restaurant.jpg',
    accentColor: '#C85A32',
    badge: 'Live Full-Stack',
    metrics: ['Live on Vercel', 'Frontend + Node API', 'Online Table Bookings'],
    problem:
      'Restaurant staff handled table reservations manually by phone while menu prices and dish availability changed frequently, causing booking mix-ups during peak hours.',
    solution:
      'Separated the Next.js + GSAP storefront from a dedicated Node.js REST API with schema-validated reservation payloads, ensuring menu updates reflect immediately and bookings are persisted reliably.',
    highlights: [
      'Decoupled Next.js frontend and dedicated Node.js REST API for dynamic menu items and reservation requests',
      'Structured traditional Ethiopian dish categories with clear pricing and fast mobile browsing',
      'Choreographed responsive GSAP page transitions without sacrificing load speed',
    ],
    architecture: 'Next.js + Tailwind CSS + GSAP Frontend + Node.js REST Backend',
  },
  {
    id: 'construction-platforms',
    keyword: 'Construction',
    title: 'Admas & Zema Construction PLC',
    subtitle: 'Two Live Corporate Engineering Websites',
    description:
      'Delivered two production corporate web platforms for Ethiopian civil engineering firms — Admas Construction PLC and Zema Construction PLC. Built with Next.js, TypeScript, GSAP, and Lenis to showcase commercial towers, road works, and direct client inquiries.',
    category: 'Corporate Websites',
    tags: ['Next.js', 'TypeScript', 'GSAP', 'Lenis', 'Vercel'],
    liveUrl: 'https://admas-construction-plc.vercel.app',
    liveLabel: 'Admas Live',
    secondaryLiveUrl: 'https://zema-construction-plc.vercel.app/',
    secondaryLiveLabel: 'Zema Live',
    githubUrl: 'https://github.com/fikertekiflu/Admas_constructionPLC',
    backendGithubUrl: 'https://github.com/fikertekiflu/zema_constructionPLC',
    featured: true,
    year: '2026',
    image: '/projects/admas-construction.jpg',
    accentColor: '#C85A32',
    badge: '2 Live Websites',
    metrics: ['2 Live Vercel Sites', 'GSAP + Lenis Motion', 'Server-Rendered Next.js'],
    problem:
      'Heavy architectural photography and scroll animations on construction sites often cause layout shift, janky mobile scrolling, and slow first paint.',
    solution:
      'Built both Admas and Zema on server-rendered Next.js App Router with GPU-composited GSAP timelines, scoped Lenis inertia scroll cleanup, and structured inquiry flows tuned for fast mobile rendering on Vercel.',
    highlights: [
      'Shipped Admas Construction PLC (commercial buildings & civil roads) and Zema Construction PLC (structural & architectural builds) live on Vercel',
      'Paired Lenis smooth inertia scrolling with GSAP scroll-triggered timelines while keeping mobile performance responsive',
      'Organized project portfolios, service capabilities, and direct business inquiry pathways for prospective contractors',
    ],
    architecture: 'Next.js App Router + TypeScript + GSAP + Lenis Smooth Scroll',
  },
  {
    id: 'advanced-workforce',
    keyword: 'Workforce',
    title: 'Advanced Workforce',
    subtitle: 'Multi-Service Go & Python Shift Scheduling System',
    description:
      'Architected a 3-repository scheduling platform combining a concurrent Go validation engine, Python attendance analytics, and a TypeScript dashboard to detect overlapping shifts and automate team rosters.',
    category: 'Enterprise Systems',
    tags: ['Go (Golang)', 'Python', 'TypeScript', 'Concurrency', 'Microservices'],
    deploymentNote:
      'Distributed 3-repo backend system — not publicly hosted yet. Source code for the Go engine, Python backend, and TypeScript client is available on GitHub.',
    githubUrl: 'https://github.com/fikertekiflu/Advanced_workforce',
    backendGithubUrl: 'https://github.com/fikertekiflu/Advanced_workforce_backend',
    featured: true,
    year: '2026',
    image: '/projects/advanced-workforce.jpg',
    accentColor: '#C85A32',
    badge: '3-Repo System · GitHub',
    metrics: ['Go Core Engine', 'Python Analytics', 'Conflict Validation'],
    problem:
      'Validating overlapping shift windows, rest rules, and attendance logs across large staff rosters creates bottlenecks and race conditions under concurrent schedule edits.',
    solution:
      'Isolated shift conflict validation inside a concurrent Go service using worker goroutines for predictable low-latency checks, offloaded attendance aggregation to Python workers, and kept the TypeScript UI stateless against validated backend responses.',
    highlights: [
      'Built a concurrent Go shift validator to check overlapping assignments and scheduling rules with low latency',
      'Wrote Python backend services to aggregate attendance logs and generate structured workforce summaries',
      'Connected both services to a TypeScript operations frontend for reviewing and updating daily rosters',
    ],
    architecture: 'Go Core Service + Python Backend + TypeScript Web Frontend',
  },
  {
    id: 'ecommerce-fullstack',
    keyword: 'Commerce',
    title: 'Full-Stack E-Commerce',
    subtitle: 'Online Storefront & Admin Inventory System',
    description:
      'Built a complete online retail platform with customer product search, persistent cart and checkout flows, JWT authentication, and an admin panel to manage catalog items, stock counts, and incoming orders.',
    category: 'Enterprise Systems',
    tags: ['JavaScript', 'React', 'Node.js', 'Express', 'MongoDB'],
    deploymentNote:
      'Self-hosted store project — not deployed online yet. Full frontend storefront and Node.js/Express backend code is available on GitHub.',
    githubUrl: 'https://github.com/fikertekiflu/ecommerce_fullstack',
    featured: true,
    year: '2025',
    image: '/projects/ecommerce-store.jpg?v=2',
    accentColor: '#C85A32',
    badge: 'Full-Stack · GitHub',
    metrics: ['Storefront + Admin', 'JWT Auth & Cart', 'MongoDB Catalog'],
    problem:
      'Online stores need consistent inventory counts, authenticated checkout sessions, and immediate catalog updates between customer browsing and admin stock edits.',
    solution:
      'Structured Express REST endpoints with JWT route protection, validated stock availability during order creation in MongoDB, and kept customer cart state decoupled from admin inventory mutations.',
    highlights: [
      'Built category browsing, search filtering, product detail views, and shopping cart state in React',
      'Implemented Express REST endpoints with JWT authentication for customer accounts and order checkout',
      'Added admin inventory controls to create products, adjust pricing, and update order fulfillment status',
    ],
    architecture: 'React Storefront + Node.js / Express REST API + MongoDB',
  },
  {
    id: 'hospital-management',
    keyword: 'Hospital',
    title: 'Hospital Management System',
    subtitle: 'Patient Records & Clinic Appointment Platform',
    description:
      'Developed across 2 repositories (web dashboard + Node.js REST API) to digitize clinic front-desk workflows: patient registration, doctor appointment booking, and searchable visit history.',
    category: 'Enterprise Systems',
    tags: ['JavaScript', 'React', 'Node.js', 'REST API', 'Database'],
    deploymentNote:
      'Not deployed online yet — both the clinic web dashboard and backend API repositories are available on GitHub.',
    githubUrl: 'https://github.com/fikertekiflu/hospital_mangement',
    backendGithubUrl: 'https://github.com/fikertekiflu/hosptial_manegment_backend',
    featured: false,
    year: '2025',
    image: '/projects/hospital-management.jpg',
    accentColor: '#1E1B18',
    badge: '2-Repo System · GitHub',
    metrics: ['Patient Profiles', 'Appointment Booking', '2-Repo Full-Stack'],
    problem:
      'Front-desk clinic workflows relying on paper logs make it difficult to prevent double-booked doctor slots or look up patient visit history quickly.',
    solution:
      'Built a decoupled Node.js REST API backing a clean React dashboard so patient records, visit histories, and doctor time slots validate against a single source of truth before confirming appointments.',
    highlights: [
      'Replaced paper intake logs with structured patient profiles and searchable clinic visit history',
      'Built doctor appointment booking endpoints that keep daily clinic timetables clear and conflict-free',
      'Separated frontend dashboard and Node.js backend repositories for clean deployment and maintenance',
    ],
    architecture: 'JavaScript Web Dashboard + Dedicated Node.js Backend API',
  },
];

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend Engineering',
    icon: 'Layout',
    skills: [
      { name: 'Next.js (App Router / SSR)', level: 'Primary', context: 'Daily at Matrix Tech & live client builds' },
      { name: 'React.js', level: 'Primary', context: 'Production ERP & SaaS UIs' },
      { name: 'TypeScript', level: 'Primary', context: 'End-to-end typed contracts' },
      { name: 'Tailwind CSS & Modern CSS', level: 'Proficient', context: 'Responsive design systems' },
      { name: 'GSAP & Lenis Motion', level: 'Proficient', context: 'Admas, Zema & portfolio motion' },
      { name: 'JavaScript (ES6+)', level: 'Primary', context: 'Full-stack browser & Node' },
    ],
  },
  {
    title: 'Backend & Systems',
    icon: 'Server',
    skills: [
      { name: 'Node.js & Express.js', level: 'Primary', context: 'Daily production REST APIs' },
      { name: 'NestJS & TypeORM', level: 'Primary', context: 'Matrix ERP & SuperERP modules' },
      { name: 'JWT, RBAC & Auth Security', level: 'Primary', context: 'Role-guarded enterprise workflows' },
      { name: 'Go (Golang)', level: 'Proficient', context: 'Advanced Workforce concurrency engine' },
      { name: 'Python', level: 'Working', context: 'ALX backend & analytics workers' },
      { name: 'Microservices & API Design', level: 'Proficient', context: 'Decoupled multi-repo systems' },
    ],
  },
  {
    title: 'Databases & Storage',
    icon: 'Database',
    skills: [
      { name: 'PostgreSQL', level: 'Primary', context: 'Matrix ERP & SuperERP relational schemas' },
      { name: 'Database Schema & Query Tuning', level: 'Primary', context: 'Indexed joins & data integrity' },
      { name: 'MongoDB & Mongoose', level: 'Proficient', context: 'E-Commerce & ALX file services' },
      { name: 'Redis (Cache & Pub/Sub)', level: 'Proficient', context: 'ALX caching & session pipelines' },
      { name: 'MySQL', level: 'Working', context: 'University & relational coursework' },
    ],
  },
  {
    title: 'DevOps & Tooling',
    icon: 'Terminal',
    skills: [
      { name: 'Git & GitHub Workflow', level: 'Primary', context: 'PR reviews & multi-repo delivery' },
      { name: 'Vercel & Render Deployments', level: 'Primary', context: '4 live production websites & apps' },
      { name: 'Linux & Bash Shell', level: 'Proficient', context: 'ALX systems specialization' },
      { name: 'Bull Queues & Background Jobs', level: 'Proficient', context: 'ALX async worker architecture' },
      { name: 'Docker & CI/CD Basics', level: 'Working', context: 'Containerized local & staging setups' },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2025 — Present',
    role: 'Full-Stack Developer',
    organization: 'Matrix Technology',
    type: 'Full-Time',
    description:
      'Building multi-module enterprise ERP systems and production client web platforms from database schema to live UI — owning Next.js frontends, NestJS/Node.js APIs, role-based access control, and PostgreSQL workflows.',
    bullets: [
      'Shipped core enterprise ERP modules (inventory, order pipelines, staff permissions, and reporting views) used in daily business operations.',
      'Designed normalized PostgreSQL schemas and NestJS/Node.js REST APIs with JWT authentication and strict role-based guards (RBAC).',
      'Built responsive, type-safe Next.js + TypeScript client platforms and internal admin dashboards alongside product and QA teammates.',
      'Improved query responsiveness and form reliability across high-traffic operational screens through indexed queries and clean state management.',
    ],
    tags: ['Enterprise ERP', 'Client Projects', 'Next.js', 'TypeScript', 'NestJS', 'PostgreSQL'],
  },
  {
    period: '2025 — Present',
    role: 'Freelance Full-Stack Developer',
    organization: 'Independent Client Work',
    type: 'Freelance',
    description:
      'Partnering directly with business owners to scope, design, and deploy live corporate websites, restaurant ordering & reservation apps, and custom full-stack systems.',
    bullets: [
      'Shipped 4 live client websites & apps: Admas Construction PLC, Zema Construction PLC, Habesha Restaurant (with Node.js API), and Rome Delivery.',
      'Built full-stack system prototypes including SuperERP, E-Commerce, Hospital Management, and Go-backed Workforce Scheduling.',
      'Handled complete delivery from UI layout and GSAP motion to backend APIs, cloud deployment (Vercel & Render), and post-launch updates.',
    ],
    tags: ['Next.js', 'GSAP', 'TypeScript', 'NestJS', 'Go', 'PostgreSQL'],
  },
  {
    period: '2023 — 2024',
    role: 'Software Engineering Graduate',
    organization: 'ALX Software Engineering Program',
    type: 'Certification · Backend',
    description:
      'Graduated from the intensive ALX Software Engineering program with hands-on training in backend servers, caching, background jobs, databases, and Linux systems.',
    bullets: [
      'Built distributed file management services using Redis caching, MongoDB storage, and Bull background worker queues.',
      'Implemented secure authentication pipelines using bcrypt password hashing, session tokens, and JWT validation.',
      'Completed systems programming, algorithms, and REST API sprints in Node.js, Python, and C under strict peer code reviews.',
    ],
    tags: ['Backend Systems', 'Node.js', 'Redis', 'MongoDB', 'Python', 'Linux'],
  },
  {
    period: '2022 — 2026',
    role: 'B.Sc. in Software Engineering',
    organization: 'Bahir Dar University',
    type: 'University Degree',
    description:
      'Graduated in Software Engineering from Bahir Dar University, building a strong foundation in algorithms, software architecture, databases, and full-stack development.',
    bullets: [
      'Mastered core computer science fundamentals: data structures, algorithms, operating systems, and relational database design.',
      'Led and contributed to team engineering projects from UML architecture and requirements analysis to working full-stack software.',
      'Balanced university coursework with ALX backend specialization and live production engineering at Matrix Technology.',
    ],
    tags: ['Software Engineering', 'Algorithms', 'System Design', 'Databases', 'Full-Stack'],
  },
];

export const TERMINAL_COMMANDS: Record<string, string | { type: string; content: unknown }> = {
  help: `Available commands:
  • about      - Learn about Fikerte Kiflu
  • experience - View professional & academic journey
  • skills     - View core technology competencies
  • projects   - List curated projects
  • contact    - Get contact & GitHub links
  • stack      - View current primary tech stack
  • clear      - Clear the terminal screen`,
  about: `Fikerte Kiflu (Fikir)
Full-Stack Developer — Enterprise ERP, Live Web Apps & Corporate Platforms.`,
  experience: `PROFESSIONAL & ACADEMIC JOURNEY:
  [1] Matrix Technology | Full-Stack Developer (2025 - Present)
  [2] Freelance Developer | Websites, Delivery Apps & Systems (2025 - Present)
  [3] ALX Software Engineering | Software Engineering Graduate (2023 - 2024)
  [4] Bahir Dar University | B.Sc. in Software Engineering (2022 - 2026)`,
  skills: `FRONTEND: Next.js, React, TypeScript, Tailwind CSS, GSAP, Lenis
BACKEND:  Node.js, Go (Golang), NestJS, Python, RESTful APIs
DATABASE: PostgreSQL, MongoDB, Redis, MySQL, TypeORM`,
  projects: `CURATED PROJECTS (7 HIGHLIGHTS · 40+ PROJECTS ON GITHUB):
  [1] SuperERP Enterprise (GitHub / Self-Hosted) -> github.com/fikertekiflu/SuperERp
  [2] Rome Restaurant & Delivery (LIVE) -> https://rome-resturant.onrender.com/
  [3] Habesha Restaurant (LIVE) -> https://habesha-restaurant-frontend.vercel.app
  [4] Admas & Zema Construction PLC (2 LIVE SITES) -> admas-construction-plc.vercel.app
  [5] Advanced Workforce (GitHub / 3-Repo System) -> github.com/fikertekiflu/Advanced_workforce
  [6] Full-Stack E-Commerce (GitHub) -> github.com/fikertekiflu/ecommerce_fullstack
  [7] Hospital Management System (GitHub) -> github.com/fikertekiflu/hospital_mangement`,
  contact: `CONTACT CHANNELS:
  Form:     /#contact
  GitHub:   https://github.com/fikertekiflu`,
  stack: `PRIMARY TECH STACK:
  • Frontend: Next.js + TypeScript + GSAP + Tailwind CSS
  • Backend:  Node.js (Express/NestJS) & Go (Golang)
  • Database: PostgreSQL & MongoDB & Redis`,
};
