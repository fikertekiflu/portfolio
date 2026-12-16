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
  deploymentNote?: string;
  githubUrl: string;
  backendGithubUrl?: string;
  featured: boolean;
  year: string;
  image: string;
  accentColor: string;
  badge: string;
  metrics: string[];
  highlights: string[];
  architecture: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: { name: string; level: string; icon?: string }[];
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
  'Corporate Websites',
  'Client Web Apps',
  'Enterprise Systems',
];

export const PERSONAL_INFO = {
  name: 'Fikerte Kiflu',
  preferredName: 'Fikir',
  title: 'Full-Stack Developer & Software Engineer',
  tagline: 'Building for scale.',
  subtagline:
    'Full-Stack Developer building fast websites, practical client web apps, and reliable business systems with Next.js, React, TypeScript, Node.js, and Go.',
  status: 'AVAILABLE FOR HIRE / 2026',
  email: 'casssiopfiker@gmail.com',
  phone: '+251993817650',
  github: 'https://github.com/fikertekiflu',
  avatarUrl: 'https://avatars.githubusercontent.com/u/135379684?v=4',
  location: 'Ethiopia / Remote Worldwide',
  bio: 'Full-Stack Software Engineer with professional experience at Matrix Technology and independent delivery of corporate websites, restaurant & delivery apps, e-commerce stores, and business systems.',
  stats: [
    { label: 'Flagship Projects', value: '8' },
    { label: 'Live Websites & Apps', value: '4' },
    { label: 'GitHub Repositories', value: '96+' },
    { label: 'Client & Work Quality', value: '100%' },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'admas-construction',
    keyword: 'Admas',
    title: 'Admas Construction PLC',
    subtitle: 'Construction Company & Projects Website',
    description:
      'A clean, modern company website for Admas Construction PLC built with Next.js, TypeScript, GSAP, and Lenis smooth scrolling. Visitors can explore major buildings, road projects, and company services smoothly on any device.',
    category: 'Corporate Websites',
    tags: ['Next.js', 'TypeScript', 'GSAP', 'Lenis', 'Vercel'],
    liveUrl: 'https://admas-construction-plc.vercel.app',
    githubUrl: 'https://github.com/fikertekiflu/Admas_constructionPLC',
    featured: true,
    year: '2026',
    image: '/projects/admas-construction.jpg',
    accentColor: '#C85A32',
    badge: 'Live Website',
    metrics: ['Live on Vercel', 'Smooth GSAP Motion', 'Mobile Friendly'],
    highlights: [
      'Smooth scrolling and clean page animations powered by Lenis and GSAP',
      'Clear showcase for commercial buildings, road works, and completed milestones',
      'Fast Next.js pages designed for easy mobile browsing and quick client contact',
    ],
    architecture: 'Next.js App Router + TypeScript + GSAP + Lenis Smooth Scroll',
  },
  {
    id: 'habesha-restaurant',
    keyword: 'Habesha',
    title: 'Habesha Restaurant',
    subtitle: 'Full-Stack Restaurant Menu & Table Booking App',
    description:
      'A full-stack restaurant website that connects a smooth Next.js frontend with its own Node.js backend API. Guests can browse traditional Ethiopian dishes, view prices clearly, and book tables online.',
    category: 'Client Web Apps',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Node.js'],
    liveUrl: 'https://habesha-restaurant-frontend.vercel.app',
    githubUrl: 'https://github.com/fikertekiflu/habesha_restaurant_frontend',
    backendGithubUrl: 'https://github.com/fikertekiflu/habesha_restaurant_backend',
    featured: true,
    year: '2026',
    image: '/projects/habesha-restaurant.jpg',
    accentColor: '#C85A32',
    badge: 'Live Full-Stack',
    metrics: ['Live on Vercel', 'Frontend + Node API', 'Online Bookings'],
    highlights: [
      'Separate Next.js frontend and Node.js backend API handling menus and reservations',
      'Clean food gallery showing traditional dishes with clear categories and pricing',
      'Smooth GSAP motion built for warm hospitality and quick phone reservations',
    ],
    architecture: 'Next.js + Tailwind CSS + GSAP Frontend + Node.js REST Backend',
  },
  {
    id: 'zema-construction',
    keyword: 'Zema',
    title: 'Zema Construction PLC',
    subtitle: 'Architecture & Construction Company Website',
    description:
      'A modern corporate website for Zema Construction PLC built with Next.js, TypeScript, GSAP, and Lenis. It clearly presents active building projects, engineering services, and direct ways for clients to reach the team.',
    category: 'Corporate Websites',
    tags: ['Next.js', 'TypeScript', 'GSAP', 'Lenis', 'Vercel'],
    liveUrl: 'https://zema-construction-plc.vercel.app/',
    githubUrl: 'https://github.com/fikertekiflu/zema_constructionPLC',
    featured: true,
    year: '2026',
    image: '/projects/zema-construction.jpg',
    accentColor: '#C85A32',
    badge: 'Live Website',
    metrics: ['Live on Vercel', 'GSAP + Lenis Motion', 'Fast Corporate UI'],
    highlights: [
      'Clean layout built to showcase commercial and residential construction projects',
      'Smooth scrolling and section transitions using Lenis and GSAP',
      'Simple overview of company services and clear contact options for new clients',
    ],
    architecture: 'Next.js + TypeScript + GSAP + Lenis Architecture',
  },
  {
    id: 'rome-restaurant',
    keyword: 'Rome',
    title: 'Rome Restaurant & Delivery',
    subtitle: 'Live Food Menu & Online Delivery Web App',
    description:
      'A live restaurant and food delivery web app where customers can browse fresh dishes, build their cart, and place delivery orders in just a few clicks. Built with TypeScript for fast, easy ordering on phone and desktop.',
    category: 'Client Web Apps',
    tags: ['TypeScript', 'Next.js', 'Food Delivery', 'Responsive UI', 'Render'],
    liveUrl: 'https://rome-resturant.onrender.com/',
    githubUrl: 'https://github.com/fikertekiflu/rome_resturant',
    featured: true,
    year: '2026',
    image: '/projects/rome-delivery.jpg?v=2',
    accentColor: '#C85A32',
    badge: 'Live Delivery App',
    metrics: ['Live on Render', 'Online Food Ordering', 'Mobile-First Menu'],
    highlights: [
      'Simple menu browsing with clear food photos, prices, and quick add-to-cart flow',
      'Smooth online delivery checkout designed to work easily on mobile phones',
      'Deployed live on Render so customers can open and order right away',
    ],
    architecture: 'TypeScript Web App + Ordering & Cart Flow + Live Render Deployment',
  },
  {
    id: 'super-erp',
    keyword: 'SuperERP',
    title: 'SuperERP Enterprise',
    subtitle: 'All-in-One Business Management System',
    description:
      'A complete business management system that helps companies handle staff, orders, and daily tasks in one place. Different roles get their own access levels, with a simple board to track work from start to finish.',
    category: 'Enterprise Systems',
    tags: ['TypeScript', 'NestJS', 'PostgreSQL', 'Next.js', 'TypeORM'],
    deploymentNote:
      'Not deployed online yet — built to run on a private company server. Both the frontend and backend code are available on GitHub.',
    githubUrl: 'https://github.com/fikertekiflu/SuperERp',
    backendGithubUrl: 'https://github.com/fikertekiflu/superErp_backend',
    featured: true,
    year: '2026',
    image: '/projects/super-erp.jpg',
    accentColor: '#1E1B18',
    badge: 'Not Deployed · GitHub',
    metrics: ['Role-Based Login', 'Order & Task Boards', 'Frontend + Backend'],
    highlights: [
      'NestJS backend with PostgreSQL database to keep company records safe and organized',
      'Different user roles so managers and team members only see what they need',
      'Simple visual task board to move orders and daily work step by step',
    ],
    architecture: 'NestJS Backend (PostgreSQL / TypeORM) + Next.js TypeScript Frontend',
  },
  {
    id: 'ecommerce-fullstack',
    keyword: 'Commerce',
    title: 'Full-Stack E-Commerce',
    subtitle: 'Online Store & Order Management System',
    description:
      'A full-stack online shopping system where customers can search products, add items to their cart, and place orders easily. It also includes an admin side to add new items, update stock, and track customer orders.',
    category: 'Enterprise Systems',
    tags: ['JavaScript', 'React', 'Node.js', 'Express', 'MongoDB'],
    deploymentNote:
      'Not deployed online yet — full online store frontend and backend code is available to inspect on GitHub.',
    githubUrl: 'https://github.com/fikertekiflu/ecommerce_fullstack',
    featured: true,
    year: '2025',
    image: '/projects/ecommerce-store.jpg?v=2',
    accentColor: '#C85A32',
    badge: 'Not Deployed · GitHub',
    metrics: ['Product Catalog & Cart', 'Admin Store Control', 'Full-Stack Code'],
    highlights: [
      'Clean store pages where shoppers can browse categories, view details, and manage their cart',
      'User sign-up, login, and simple checkout flow connected to a Node.js backend',
      'Admin tools to add products, update prices, and follow incoming orders',
    ],
    architecture: 'React Storefront + Node.js / Express REST API + Database Storage',
  },
  {
    id: 'hospital-management',
    keyword: 'Hospital',
    title: 'Hospital Management System',
    subtitle: 'Patient Records & Doctor Appointment System',
    description:
      'A full-stack clinic and hospital system that helps medical staff register patients, schedule doctor appointments, and keep treatment records organized in one clean dashboard.',
    category: 'Enterprise Systems',
    tags: ['JavaScript', 'React', 'Node.js', 'REST API', 'Database'],
    deploymentNote:
      'Not deployed online yet — both the web dashboard and backend server repositories are available on GitHub.',
    githubUrl: 'https://github.com/fikertekiflu/hospital_mangement',
    backendGithubUrl: 'https://github.com/fikertekiflu/hosptial_manegment_backend',
    featured: false,
    year: '2025',
    image: '/projects/hospital-management.jpg',
    accentColor: '#1E1B18',
    badge: 'Not Deployed · GitHub',
    metrics: ['Patient Profiles', 'Appointment Booking', '2-Repo Full-Stack'],
    highlights: [
      'Easy patient registration and searchable visit history for front-desk staff',
      'Doctor appointment scheduling that keeps daily clinic timetables clear',
      'Separated frontend dashboard and backend API built for clean team maintenance',
    ],
    architecture: 'JavaScript Web Dashboard + Dedicated Node.js Backend API',
  },
  {
    id: 'advanced-workforce',
    keyword: 'Workforce',
    title: 'Advanced Workforce',
    subtitle: 'Employee Shift & Schedule System',
    description:
      'A fast staff scheduling system that helps managers assign work shifts, check attendance, and avoid double bookings. Powered by a fast Go backend, Python helper tools, and a clean TypeScript web app.',
    category: 'Enterprise Systems',
    tags: ['Go (Golang)', 'Python', 'TypeScript', 'Backend API', 'Scheduling'],
    deploymentNote:
      'Not deployed online yet — source code for the Go backend, Python service, and web app is available on GitHub.',
    githubUrl: 'https://github.com/fikertekiflu/Advanced_workforce',
    backendGithubUrl: 'https://github.com/fikertekiflu/Advanced_workforce_backend',
    featured: true,
    year: '2026',
    image: '/projects/advanced-workforce.jpg',
    accentColor: '#C85A32',
    badge: 'Not Deployed · GitHub',
    metrics: ['Fast Go Backend', 'Shift Conflict Check', '3-Repo System'],
    highlights: [
      'Fast Go service that checks shift rules quickly and prevents overlapping schedules',
      'Python backend helper that organizes attendance summaries and staff reports',
      'Clean TypeScript frontend where managers can review and assign daily shifts',
    ],
    architecture: 'Go Core Service + Python Backend + TypeScript Web Frontend',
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
      { name: 'React.js', level: 'Core' },
      { name: 'Next.js (App Router / SSR)', level: 'Core' },
      { name: 'TypeScript', level: 'Core' },
      { name: 'JavaScript (ES6+)', level: 'Core' },
      { name: 'Tailwind CSS & Modern CSS', level: 'Core' },
      { name: 'GSAP & Lenis Smooth Scroll', level: 'Core' },
      { name: 'Responsive & Accessible UX', level: 'Core' },
    ],
  },
  {
    title: 'Backend & Systems',
    icon: 'Server',
    skills: [
      { name: 'Node.js & Express.js', level: 'Core' },
      { name: 'Go (Golang)', level: 'Core' },
      { name: 'NestJS & TypeORM', level: 'Core' },
      { name: 'Python', level: 'Core' },
      { name: 'RESTful API Architecture', level: 'Core' },
      { name: 'Microservices & API Gateways', level: 'Core' },
      { name: 'JWT, OAuth & Auth Security', level: 'Core' },
    ],
  },
  {
    title: 'Databases & Storage',
    icon: 'Database',
    skills: [
      { name: 'PostgreSQL', level: 'Core' },
      { name: 'MongoDB & Mongoose', level: 'Core' },
      { name: 'MySQL', level: 'Core' },
      { name: 'Redis (Cache & Pub/Sub)', level: 'Core' },
      { name: 'Database Schema Design', level: 'Core' },
      { name: 'TypeORM & ORMs', level: 'Core' },
    ],
  },
  {
    title: 'DevOps & Tooling',
    icon: 'Terminal',
    skills: [
      { name: 'Git & GitHub Workflow', level: 'Core' },
      { name: 'Linux & Bash Shell', level: 'Core' },
      { name: 'Vercel, Render & Cloud Deployment', level: 'Core' },
      { name: 'Bull Queues & Background Jobs', level: 'Core' },
      { name: 'Postman & API Testing', level: 'Core' },
      { name: 'CI/CD Foundations', level: 'Core' },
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
      'Building real-world client projects and full-scale enterprise ERP systems from end to end — covering clean Next.js interfaces, scalable Node.js & NestJS backends, and PostgreSQL databases.',
    bullets: [
      'Developing production client web applications and multi-module enterprise ERP systems with Next.js and TypeScript.',
      'Designing and shipping secure REST APIs with role-based permissions, business workflows, and real-time updates.',
      'Structuring and optimizing PostgreSQL databases for reliable enterprise reporting and daily operations.',
      'Collaborating closely across product and engineering teams to deliver clean, maintainable software.',
    ],
    tags: ['Enterprise ERP', 'Client Projects', 'Next.js', 'TypeScript', 'NestJS', 'PostgreSQL'],
  },
  {
    period: '2025 — Present',
    role: 'Freelance Full-Stack Developer',
    organization: 'Independent Client Work',
    type: 'Freelance',
    description:
      'Designing and shipping live corporate websites, restaurant & delivery web apps, online stores, and full-stack business systems directly for clients.',
    bullets: [
      'Delivered Admas Construction PLC, Zema Construction PLC, and Habesha Restaurant with Next.js, GSAP, and Node.js.',
      'Built and deployed Rome Restaurant & Delivery live on Render for smooth online food ordering.',
      'Created full-stack business systems including SuperERP, E-Commerce, Hospital Management, and Workforce Scheduling.',
      'Worked directly with business owners to turn ideas into clear, easy-to-use web products.',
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
      'Built file management backend services using Redis caching and Bull background queues.',
      'Implemented secure login and user sessions using password hashing and JWT authentication.',
      'Built data structures, algorithms, and backend APIs using Node.js, Python, and C.',
      'Collaborated in peer programming teams following strict Git reviews and testing standards.',
    ],
    tags: ['Backend Systems', 'Node.js', 'Redis', 'MongoDB', 'Python', 'Linux'],
  },
  {
    period: '2022 — 2026',
    role: 'B.Sc. in Software Engineering',
    organization: 'Bahir Dar University',
    type: 'University Degree',
    description:
      'Graduated in Software Engineering from Bahir Dar University, building a strong foundation in algorithms, software design, databases, and full-stack engineering.',
    bullets: [
      'Studied core computer science, data structures, algorithms, and object-oriented software design.',
      'Built academic and practical web, database, and management software projects across multiple stacks.',
      'Collaborated on team engineering capstones from system analysis and UML design to working software.',
    ],
    tags: ['Software Engineering', 'Algorithms', 'System Design', 'Databases', 'Full-Stack'],
  },
];

export const TERMINAL_COMMANDS: Record<string, string | { type: string; content: unknown }> = {
  help: `Available commands:
  • about      - Learn about Fikerte Kiflu
  • experience - View professional background (Matrix Technology & Freelance)
  • skills     - View core technology competencies
  • projects   - List curated flagship projects
  • contact    - Get email and contact coordinates
  • stack      - View current primary tech stack
  • sudo hire  - Direct channel to hire Fikerte
  • clear      - Clear the terminal screen`,
  about: `Fikerte Kiflu (Fikir)
Full-Stack Developer & Software Engineer.`,
  experience: `PROFESSIONAL & ACADEMIC JOURNEY:
  [1] Matrix Technology | Full-Stack Developer (2025 - Present)
  [2] Freelance Developer | Websites, Delivery Apps & Systems (2025 - Present)
  [3] ALX Software Engineering | Software Engineering Graduate (2023 - 2024)
  [4] Bahir Dar University | B.Sc. in Software Engineering (2022 - 2026)`,
  skills: `FRONTEND: Next.js, React, TypeScript, Tailwind CSS, GSAP, Lenis
BACKEND:  Node.js, Go (Golang), NestJS, Python, RESTful APIs
DATABASE: PostgreSQL, MongoDB, Redis, MySQL, TypeORM`,
  projects: `FLAGSHIP PROJECTS (96+ REPOS ON GITHUB):
  [1] Admas Construction PLC (LIVE) -> https://admas-construction-plc.vercel.app
  [2] Zema Construction PLC (LIVE) -> https://zema-construction-plc.vercel.app
  [3] Habesha Restaurant (LIVE) -> https://habesha-restaurant-frontend.vercel.app
  [4] Rome Restaurant & Delivery (LIVE) -> https://rome-resturant.onrender.com/
  [5] SuperERP Enterprise (Not Deployed / GitHub) -> github.com/fikertekiflu/SuperERp
  [6] Full-Stack E-Commerce (Not Deployed / GitHub) -> github.com/fikertekiflu/ecommerce_fullstack
  [7] Hospital Management System (Not Deployed / GitHub) -> github.com/fikertekiflu/hospital_mangement
  [8] Advanced Workforce (Not Deployed / GitHub) -> github.com/fikertekiflu/Advanced_workforce`,
  contact: `CONTACT COORDINATES:
  Email:    casssiopfiker@gmail.com
  Phone:    +251993817650
  GitHub:   https://github.com/fikertekiflu`,
  stack: `PRIMARY TECH STACK:
  • Frontend: Next.js + TypeScript + GSAP + Tailwind CSS
  • Backend:  Node.js (Express/NestJS) & Go (Golang)
  • Database: PostgreSQL & MongoDB & Redis`,
  'sudo hire': `>>> ACCESS GRANTED <<<
Email: casssiopfiker@gmail.com | Phone: +251993817650`,
};
