export interface Project {
  slug: string;
  title: string;
  year?: string;
  /** One line for lists. */
  summary: string;
  /** What I personally did, short. */
  role: string;
  about: string;
  did?: string[];
  features?: string[];
  stack: string[];
  repo?: string;
  demo?: string;
  team?: { name: string; role?: string; url?: string }[];
  image?: { src: string; alt: string; width: number; height: number };
  post?: { slug: string; title: string };
  /** Questions for Zobair. Shown in dev and preview only. */
  confirm?: string[];
}

/** Strongest first. Both versions of the site follow this order. */
export const projects: Project[] = [
  {
    slug: 'webserv',
    title: 'webserv',
    year: '2026',
    summary: 'An HTTP/1.0 server in C++98, written from raw sockets up. One thread, one epoll loop.',
    role: 'I/O multiplexing',
    about:
      'A web server with no networking library and no framework. It takes raw bytes from a TCP socket, parses the request, routes it through an Nginx-style config file, runs CGI scripts when needed and sends the response back.',
    did: [
      'Built the non-blocking I/O multiplexing with epoll, so a single thread can hold up to 900 connections.',
      'Wired CGI pipes into the same event loop, so a slow script never blocks other clients.',
    ],
    features: [
      'Virtual hosting: several named servers on one port, chosen by the Host header',
      'GET, POST and DELETE, with file uploads and directory listing',
      'Asynchronous CGI through fork, execve and two non-blocking pipes',
      'Cookie-based sessions held in memory',
      'Nginx-style configuration and custom error pages',
    ],
    stack: ['C++98', 'epoll', 'TCP sockets', 'CGI', 'Linux'],
    repo: 'https://github.com/ilorez/webserv',
    team: [{ name: 'aezghari' }, { name: 'mohalaou' }],
    confirm: ['The "900 connections" figure comes from the README. Is it measured?'],
  },
  {
    slug: 'ft-transcendence',
    title: 'ft_transcendence',
    summary: 'The last big team project of the 42 common core: a full web application, from the database to deployment.',
    role: 'DevOps and backend',
    about:
      'ft_transcendence closes the 42 common core. A team designs, builds and ships a complete web application together. I took the infrastructure and part of the backend.',
    did: [
      'Built the club backend.',
      'Built session handling.',
      'Built the admin side.',
      'Set up and ran the infrastructure.',
    ],
    stack: [],
    confirm: [
      'What does your version of the app do, in one sentence?',
      'Which stack did you use (framework, database, proxy, monitoring)?',
      'Who was on the team, and is there a repo or demo I can link? I found none on your public GitHub.',
      'Is it finished and validated? What year?',
    ],
  },
  {
    slug: 'inception',
    title: 'Inception',
    year: '2026',
    summary: 'A small self-hosted infrastructure where every container is built by hand from bare Debian.',
    role: 'Everything, solo project',
    about:
      'A complete web infrastructure in Docker Compose, running inside a virtual machine. NGINX with TLS is the only way in. Behind it, WordPress and MariaDB talk over a private network. Every image starts from plain Debian, with no ready-made images.',
    did: [
      'Wrote every Dockerfile and startup script by hand.',
      'Split the networks so the database and cache stay out of reach from outside.',
      'Added five extra services: Redis, FTP, Adminer, Uptime Kuma and a static site.',
      'Served that static site with a custom C++ web server.',
    ],
    stack: ['Docker', 'Docker Compose', 'NGINX', 'MariaDB', 'WordPress', 'PHP-FPM', 'Redis', 'Bash', 'Linux'],
    image: { src: '/blog/inception-the-complete-guide/1.webp', alt: 'Diagram of the Inception infrastructure: NGINX, WordPress and MariaDB in one Docker network with two volumes', width: 891, height: 739 },
    post: { slug: 'inception-the-complete-guide', title: 'Inception, the complete guide' },
    confirm: ['The repo link is left out for now. Add it here when you are ready.'],
  },
  {
    slug: 'jelba-vaccine-reminder-platform',
    title: 'Jelba.ma',
    year: '2026',
    summary: "Calls Moroccan parents, in Arabic, when their child's next vaccine is due. Built in 3 days.",
    role: 'Full-stack and AI integration',
    about:
      "Jelba.ma is a full-stack web application built in 3 days during the Cursor x MiniMax x Healthcare Hackathon. It helps Moroccan parents track their children's vaccination schedules with automated AI voice reminders in Arabic, French, and English. Health officials get an admin dashboard to monitor regional vaccination coverage across Morocco.",
    did: [
      'Used an LLM API (MiniMax) and ElevenLabs to produce natural Arabic voice reminders.',
      'Connected Twilio for automated phone calls and SMS notifications.',
      'Built the full-stack application with React 19, TypeScript, FastAPI and PostgreSQL.',
      'Created the admin dashboard with an interactive Morocco map and regional analytics.',
      'Deployed the frontend on Vercel and the backend on Render.',
    ],
    features: [
      'Multi-lingual support with Arabic RTL, French, and English',
      'Vaccination coverage monitoring with Recharts visualizations',
      "Parent portal for managing children's vaccination schedules",
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'MiniMax', 'ElevenLabs', 'Twilio', 'Leaflet', 'Recharts', 'i18next'],
    repo: 'https://github.com/vaccin-ma/app',
    demo: 'https://jelba.vercel.app',
    team: [
      { name: 'Rim Lahlali', role: 'Healthcare student' },
      { name: 'Mohamed Rayan Chaquiq El Badre', role: 'Healthcare student' },
      { name: 'Bahraoui Yassir', role: 'IT student' },
    ],
    image: { src: '/blog/jelba-ma-healthcare-hackathon/3.webp', alt: 'All participants of the Cursor x MiniMax x Healthcare Hackathon on stage', width: 1600, height: 1066 },
    post: { slug: 'jelba-ma-healthcare-hackathon', title: 'Building Jelba.ma: a 3-day healthcare hackathon journey' },
  },
  {
    slug: 'um6p-rackets',
    title: 'UM6P Rackets',
    summary: 'A web platform for racket sports at UM6P.',
    role: 'Full-stack',
    about: 'A web platform for racket sports at UM6P, with a Next.js frontend and a NestJS backend.',
    stack: ['Next.js', 'NestJS', 'TypeScript'],
    confirm: [
      'I only know the name and the stack. What can players do with it (book courts, find partners, tournaments)?',
      'Is it live, and is it tied to Goodminton? Any link, screenshots or teammates?',
    ],
  },
  {
    slug: 'herbs-shorts-studio',
    title: 'Herbs Shorts Studio',
    year: '2026',
    summary: 'Type an idea, get a finished vertical video: research, script, voice, clips and render.',
    role: 'Everything, side project',
    about:
      'An automation studio for short videos about herbs, in Arabic and English. It turns one idea into a finished vertical video, and stops for my approval after the script and after the final cut. Every step can be edited, commented on and redone.',
    features: [
      'Research with sources, and a fact check of each sentence in the script',
      'Comments and edits become rules for the next videos',
      'Changing one step marks later steps out of date and redoes only those',
      'Nothing is published without a click',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Next.js', 'FFmpeg', 'Docker'],
    confirm: ['It has no public repo. Are you happy to show it, and do you want to link the channels once they are live?'],
  },
  {
    slug: 'scrapy-web-scraping-platform',
    title: 'Scrapy',
    year: '2024',
    summary: 'A web scraping platform that automates data extraction from multiple sources.',
    role: 'Internship at AlloBaba',
    about:
      'Scrapy is a comprehensive web scraping platform developed during my internship at AlloBaba. It automates data extraction from multiple sources including Pages Jaunes, Orange 118712, and Autoscout24. The platform features a modern web client for managing scraping tasks, a cross-platform desktop application built with Electron, and Python-based microservices backend for efficient and scalable data collection.',
    features: [
      'Web client for managing and monitoring scraping tasks',
      'Cross-platform desktop application (Windows, macOS, Linux)',
      'Python microservices architecture for scalability',
      'Real-time data processing and export capabilities',
      'User-friendly interface for non-technical users',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Electron', 'Python', 'FastAPI', 'REST APIs'],
    repo: 'https://github.com/Allobaba-WebScrapy',
    demo: 'https://scrapyab.vercel.app',
    team: [
      { name: 'Hamza Wahmane', url: 'https://github.com/Wahmane-Hamza' },
      { name: 'Abdellah Nsila', url: 'https://github.com/Abdellah-Nsila' },
      { name: 'Mohammed Amine Elghbari' },
    ],
  },
  {
    slug: 'kouralink',
    title: 'Kouralink',
    year: '2024',
    summary: 'Connects football players and teams to organize matches and tournaments.',
    role: 'Full-stack',
    about:
      'KouraLink is a platform for football enthusiasts. It connects players and teams from all over the world, allowing them to form teams, organize matches, and participate in tournaments.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    repo: 'https://github.com/kouralink',
    demo: 'https://kouralink.vercel.app',
    team: [
      { name: 'Hamza Wahmane', url: 'https://github.com/Wahmane-Hamza' },
      { name: 'Meriem Maatouqui' },
      { name: 'Abdellah Nsila', url: 'https://github.com/Abdellah-Nsila' },
    ],
  },
  {
    slug: 'handyscript',
    title: 'HandyScript',
    year: '2023',
    summary: 'JavaScript modules that extend the core language.',
    role: 'Contributor',
    about: 'A set of useful JavaScript modules that extends the JavaScript core context.',
    stack: ['JavaScript', 'TypeScript'],
    repo: 'https://github.com/handyscript/handyscript',
    team: [
      { name: 'Yassine Bouba', url: 'https://github.com/vvhybe' },
      { name: 'Abdessamad Zalmadi', url: 'https://github.com/tchisama' },
    ],
    confirm: ['handyscript.tech no longer answers, so I dropped that link. Is "Contributor" and the year 2023 right?'],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
