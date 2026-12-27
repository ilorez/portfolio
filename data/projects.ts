export interface Project {
  slug: string;
  title: string;
  year?: string;
  /** Lead project. The others are listed as earlier work. */
  featured?: true;
  /** One line for lists and the debugger. */
  summary: string;
  /** Lead projects: 2 or 3 lines with the problem, what I decided, and the outcome. */
  card?: string;
  /** What I personally did, short. */
  role: string;
  about?: string;
  /** Lead projects: why it mattered. */
  problem?: string;
  /** My decisions and why, not a list of features. */
  did?: string[];
  outcome?: string;
  /** Architecture and tradeoffs, for the project page only. */
  process?: { title: string; text: string }[];
  features?: string[];
  stack: string[];
  repo?: string;
  demo?: string;
  team?: { name: string; role?: string; url?: string }[];
  image?: { src: string; alt: string; width: number; height: number };
  post?: { slug: string; title: string };
  /** Function name in the debugger, when the title is not a good one. */
  fn?: string;
  /** Open questions for Zobair. Never shown in production. */
  confirm?: string[];
}

/** Strongest first. Both versions of the site follow this order. */
export const projects: Project[] = [
  {
    slug: 'ft-transcendence',
    title: 'UM6P Rackets (ft_transcendence)',
    fn: 'ft_transcendence',
    year: '2026',
    summary: 'One platform for the racket-sport clubs of UM6P: join a club, book training, play ranked matches.',
    role: 'Club backend, sessions, admin and infrastructure',
    featured: true,
    card: "UM6P's racket clubs train every week with limited spots, and plans change. I designed the club backend so a new plan never rewrites past sessions and two players never get the same last spot. It was our last project of the 42 common core.",
    problem: 'Racket clubs train every week at fixed times, with a limited number of spots. Members need to see the week and book. Leaders need to set the schedule once and still change a single day, without losing the history.',
    outcome: 'Members of five sports can join a club, book training, play refereed matches and climb a leaderboard. It was our ft_transcendence, the last project of the 42 common core: we claimed 24 points of modules where 14 are required.',
    process: [
      { title: 'Architecture', text: 'nginx is the only public door. It sends pages to Next.js and API calls to a gateway, which reaches the auth, club and notification services through RabbitMQ. Each service has its own PostgreSQL schema and its own database role.' },
      { title: "Services that cannot read each other's tables", text: 'One part can change without breaking the others. The price: the name of a member comes from another service by message, and every service error has to be mapped back to the right HTTP code.' },
      { title: 'Sessions created on demand', text: "Next week's sessions are created when someone first opens that week, with no scheduled job to run. A unique constraint keeps it safe when two people open it together. The cost: reading a week can write rows, and a week nobody opens stays empty." },
      { title: 'Time', text: 'All week and day math uses one time zone, and sessions are stored as exact instants. When Morocco moved to UTC+0 in September 2026, the change was one constant. The price: that constant has to be changed by hand.' },
    ],
    confirm: ['Do real clubs use it today, and what was the final grade? Either one would be the best outcome line.'],
    did: [
      'Separated the weekly plan from the real session of each date, so changing the plan never rewrites past bookings.',
      'Locked the session row while a booking is saved, so two players who click together never both get the last spot.',
      'Checked the rights of admins, coaches, leaders and members on the server for every request, not only in the interface.',
      'Gave admins one place to manage clubs and members, with charts of sign-ups, matches and attendance.',
      'Shared the infrastructure with Abdellah Nsila: only nginx is public, and one command starts everything.',
      'Planned the stages and deadlines as project manager of a team of four.',
    ],
    features: [
      'Ranked matches with a referee, and a leaderboard per club',
      'Live notifications over WebSockets',
      'Email and Google sign-in',
      'Achievements, levels and match history',
    ],
    stack: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'RabbitMQ', 'Socket.IO', 'Docker', 'nginx', 'Tailwind CSS'],
    repo: 'https://github.com/um6p-rackets/monorepo',
    team: [
      { name: 'Hamza Wahmane', role: 'product owner, frontend', url: 'https://github.com/Wahmane-Hamza' },
      { name: 'Abdellah Nsila', role: 'tech lead', url: 'https://github.com/Abdellah-Nsila' },
      { name: 'ablabib', role: 'real time and notifications' },
    ],
  },
  {
    slug: 'jelba-vaccine-reminder-platform',
    title: 'Jelba.ma',
    year: '2026',
    summary: "Reminds Moroccan parents of their child's next vaccine with a phone call in Arabic. Made in 3 days.",
    role: 'Full-stack and AI integration',
    featured: true,
    card: "Paper vaccination records get lost, and reminders rarely come in the parents' language. In a 3-day hackathon I linked an LLM, an Arabic voice and phone calls. The demo made real calls, and the site is still online.",
    problem: "In Morocco, many families keep vaccination records on paper. Papers get lost, reminders are irregular, and digital tools are often not in the parents' language.",
    outcome: 'After three days, the demo made real phone calls in Arabic. The site is still online, with a parent portal in Arabic, French and English.',
    process: [
      { title: 'Architecture', text: 'A React app talks to a FastAPI backend. The reminder service finds the vaccines that are due, asks the LLM for a short text, turns it into a voice file, and Twilio plays it during the call.' },
      { title: 'A fallback for the AI', text: 'A vaccine reminder cannot depend on an LLM being up. If MiniMax fails, a fixed text in the same language is used and the call still goes out.' },
      { title: 'What we left out', text: 'Three days forced choices. Reminders start by request, not on a daily schedule. The Twilio trial only calls verified numbers, and the regional map runs on demo data. Those three come first before real use.' },
    ],
    confirm: ['Did the team win or place at the hackathon?'],
    did: [
      'Chose phone calls and SMS with the team, because a call also reaches parents who do not use apps.',
      'Let MiniMax write each reminder and ElevenLabs speak it, with fixed texts ready if the LLM fails.',
      'Connected Twilio so that a normal phone call plays the generated voice.',
      'Gave health officials a map of Morocco with coverage by region, so they can see where it is low.',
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
    slug: 'webserv',
    title: 'webserv',
    year: '2026',
    summary: 'An HTTP/1.0 server in C++98, written from raw sockets up. One thread, one epoll loop.',
    role: 'I/O multiplexing',
    featured: true,
    card: 'Frameworks hide how a server copes with many clients at once. I designed the event loop: one thread, epoll, and scripts that never block other visitors. It now serves the static site inside my Inception project.',
    problem: 'A web server has to serve many clients at once, and a slow one must never hold up the rest. Frameworks hide how that works. We started from raw sockets instead: C++98, the Linux API and nothing else.',
    outcome: 'It handles uploads, downloads, CGI scripts and several sites on one port. It also has a real job: it serves the static site inside my Inception project.',
    process: [
      { title: 'Architecture', text: 'Every socket and every CGI pipe is registered in one epoll instance. Each client moves through a few states, from reading headers to done, and each event carries a pointer to its client, so there is nothing to look up.' },
      { title: 'One thread, no locks', text: 'One thread means no shared state to protect. The price is that a single blocking call would stop everyone, so sockets and pipes are non-blocking and scripts run in a child process.' },
      { title: 'HTTP/1.0, one request per connection', text: 'Closing after each response costs a new connection every time. It also removes a whole class of bugs around reusing connections, which was the better deal for this scope.' },
    ],
    confirm: ['Did you measure it under load? A real siege result would make the outcome stronger.'],
    did: [
      'Ran every client from one epoll loop in one thread, so there are no locks and no race conditions between clients.',
      'Put the CGI pipes in the same loop, so a slow script is one more event and never a wait.',
      'Closed any client that stays silent for 10 seconds, so dead connections cannot pile up.',
      'Hunted down a use-after-free in the switch from client to CGI, and a file descriptor leak in responses.',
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
  },
  {
    slug: 'inception',
    title: 'Inception',
    year: '2026',
    summary: 'A small self-hosted infrastructure where every container is built by hand from bare Debian.',
    role: 'Solo project',
    featured: true,
    card: 'Ready-made Docker images hide what a service needs to run. I wrote every container from bare Debian and put one TLS entrance in front of a closed network. Eight services start with one command, and I wrote the guide.',
    problem: 'Ready-made Docker images work until something breaks, and then nobody knows what is inside. This project takes them away: every service has to start from plain Debian.',
    outcome: 'Eight services start with one command. I turned what I learned into a step-by-step guide for other 42 students.',
    process: [
      { title: 'Architecture', text: 'NGINX ends TLS and is the only entrance for web traffic. It passes PHP to WordPress, which talks to MariaDB and Redis. Adminer, Uptime Kuma and the static site sit behind the same entrance.' },
      { title: 'Two networks', text: 'The internal network has no route outside. FTP needs public ports of its own, so it stays off that network and shares only the volume with the website files.' },
      { title: 'Bare Debian over official images', text: 'Builds are slower and images are bigger. In return, every package and every line of startup is one I chose and can explain.' },
    ],
    confirm: ['The repo link is still left out. Add `repo` here when it is ready to be public.'],
    did: [
      'Wrote each Dockerfile and startup script by hand, so I know why every service starts and what it waits for.',
      'Kept the database, the cache and the admin tools on an internal network with no route outside.',
      'Made FTP wait until WordPress is healthy, so it never opens on an empty site.',
      'Compiled my own C++ web server, webserv, in a container to serve the static site.',
    ],
    stack: ['Docker', 'Docker Compose', 'NGINX', 'MariaDB', 'WordPress', 'PHP-FPM', 'Redis', 'Bash', 'Linux'],
    image: { src: '/blog/inception-the-complete-guide/1.webp', alt: 'Diagram of the Inception infrastructure: NGINX, WordPress and MariaDB in one Docker network with two volumes', width: 891, height: 739 },
    post: { slug: 'inception-the-complete-guide', title: 'Inception, the complete guide' },
  },
  {
    slug: 'scrapy-web-scraping-platform',
    title: 'WebScrapy',
    year: '2024',
    summary: 'Collects business contacts from three listing sites in one interface, ready to export.',
    role: 'AutoScout24 scraper and web client, internship at AlloBaba',
    featured: true,
    card: 'Business contacts are spread over listing sites, and copying them by hand takes one page at a time. I wrote the AutoScout24 scraper and much of the web client. One interface now covers three sites and exports to CSV or JSON.',
    problem: 'The contacts a business needs sit on sites like Pages Jaunes, Orange 118712 and AutoScout24, one page at a time. Copying them by hand is slow, and the same number easily ends up in the list twice.',
    outcome: 'One interface covers three sources, as a web app and as an Electron desktop app. Each source has its own table, with export to CSV or JSON. Repeated phone numbers are flagged for AutoScout24 and Orange.',
    process: [
      { title: 'Architecture', text: 'Each site has its own Python service in its own Docker container, behind nginx. The React client calls them and keeps the results of each site in its own part of a Redux store.' },
      { title: 'One service per site', text: 'When a site changes its layout, only its scraper breaks and the other two keep working. The price is three images to build, each with its own browser.' },
      { title: 'A real browser over plain requests', text: 'On AutoScout24 the phone number only appears after a click, so I used Selenium with headless Chrome. It is slower and heavier than plain HTTP requests, but it sees what a visitor sees.' },
      { title: 'When a site blocks the scraper', text: 'Scrapers break often. In 2026 I added a fallback: if nothing comes back in 10 seconds, the API returns sample offers and says so. The online demo can therefore show sample data.' },
    ],
    confirm: [
      'Did AlloBaba use it for real, and for how many contacts? That would be the best outcome line.',
      'The code dates from March and April 2024, but the resume puts the AlloBaba internship in June and July 2024. Which is right?',
    ],
    did: [
      'Wrote the AutoScout24 service alone, from page navigation to the phone number behind the call button.',
      'Filtered professional from private sellers by phone prefix, so the list holds only the contacts asked for.',
      'Streamed progress and results while scraping, so a long run never looks frozen.',
      'Gave every request its own scraper, so one user no longer blocks another.',
      'Limited retries to three and skipped the offer after that, so one bad page never stops the run.',
    ],
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'Vite', 'Electron', 'Python', 'Flask', 'Selenium', 'Docker', 'nginx'],
    repo: 'https://github.com/Allobaba-WebScrapy',
    demo: 'https://scrapyab.vercel.app',
    team: [
      { name: 'Hamza Wahmane', url: 'https://github.com/Wahmane-Hamza' },
      { name: 'Abdellah Nsila', url: 'https://github.com/Abdellah-Nsila' },
      { name: 'Mohammed Amine Elghbari' },
    ],
  },
  {
    slug: 'minishell',
    title: 'minishell',
    year: '2025',
    summary: 'A small Unix shell in C, with pipes, redirections, variables, wildcards and && / ||.',
    role: 'Executor, expansion, built-ins and heredoc',
    problem: 'Everyone types commands in a shell, but few people know what happens after Enter. The goal was to write one in C with only basic system calls, and to behave like bash where it matters.',
    outcome: 'It runs real command lines: pipes, redirections, heredocs, variables, wildcards, and && and || with parentheses. A wrong command gets a clear error and the same kind of exit code as in bash.',
    did: [
      'Ran commands by walking a tree, so pipes, redirections and && / || combine in any order.',
      'Marked every character as quoted or not, so "$VAR" keeps its spaces and a plain $VAR is split, like in bash.',
      'Wrote the built-in commands: cd, echo, env, exit, export, pwd and unset.',
      'Read heredocs in a child process, so Ctrl+C cancels the heredoc and never kills the shell.',
      'Matched wildcards such as *.txt against the current folder.',
    ],
    process: [
      { title: 'Architecture', text: 'A line goes through four steps: split into tokens, check the grammar, build a tree, run the tree. A syntax error stops at step two, before anything runs.' },
      { title: 'A tree over a flat list', text: 'Priority comes from the shape of the tree, so the executor needs no special cases for it. The price is more memory to manage, and in C every branch has to be freed by hand.' },
      { title: 'Parentheses only group', text: 'Bash runs parentheses in a separate process. Ours only uses them for priority, which is simpler. The cost: (cd /tmp) also moves the main shell.' },
    ],
    stack: ['C', 'Unix processes', 'Pipes', 'Signals', 'readline', 'Makefile'],
    repo: 'https://github.com/ilorez/minishell',
    team: [{ name: 'Abdellatif Nasser-Allah', role: 'parser and grammar', url: 'https://github.com/AbdellatifNASSER-ALLAH' }],
  },
  {
    slug: 'cub3d',
    title: 'cub3D',
    year: '2025',
    summary: 'A first-person 3D maze in C, drawn from a flat map with raycasting, like Wolfenstein 3D.',
    role: 'Raycasting, textures, movement and doors',
    problem: 'A 3D engine hides all the geometry. Here there is none: only a library that opens a window and colors pixels. The 3D view has to come from a flat map and trigonometry, fast enough to walk around in.',
    outcome: 'You walk through a textured maze with keyboard and mouse, open doors, jump, and follow a minimap. Broken map files are refused with an error.',
    did: [
      'Cast one ray for each of the 1600 columns of the window, and drew the wall slice it hits.',
      'Corrected the fish-eye effect, so straight walls look straight.',
      'Drew what is behind a door first and the door on top, so you can see through its gaps.',
      'Moved the player in small steps, one axis at a time, so you slide along walls and never pass through them.',
      'Tied walking speed to the time between frames, so a slow computer does not mean a slow player.',
    ],
    process: [
      { title: 'Architecture', text: 'The parser checks the map file and turns it into a grid. Then a loop runs for every frame: move the player, draw floor and ceiling, cast the rays, draw the minimap.' },
      { title: 'Jump from line to line', text: 'A ray does not move forward pixel by pixel. It jumps to the next grid line, once for horizontal lines and once for vertical ones, and keeps the closest wall. That is exact and needs few steps. The price: walls can only sit on a grid.' },
      { title: 'Two parts, joined late', text: 'I built the 3D part on a fake map while my teammate wrote the parser. We dropped an early merge for this, so nobody had to wait. The price: the two parts only met near the end.' },
    ],
    stack: ['C', 'MiniLibX', 'X11', 'Raycasting', 'Trigonometry', 'Makefile'],
    repo: 'https://github.com/ilorez/cub3d',
    team: [{ name: 'Abdelkarim Labib', role: 'map parsing and validation', url: 'https://github.com/AKL001' }],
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
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
