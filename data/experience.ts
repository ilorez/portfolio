export interface Experience {
  slug: string;
  title: string;
  company: string;
  location?: string;
  dates: string;
  description: string;
  /** Without it, the entry has no page of its own. */
  did?: string[];
  skills?: string[];
  logo?: string;
  links?: { title: string; url: string }[];
  project?: string;
}

export const experience: Experience[] = [
  {
    slug: 'mcsp-human-capital-division',
    title: 'Intern, Human Capital Division',
    company: 'MCSP',
    dates: 'Current',
    description: 'My current internship, in the Human Capital Division, a department of MCSP.',
  },
  {
    slug: 'allobaba-software-developer-intern',
    title: 'Software Developer Intern',
    company: 'AlloBaba',
    location: 'Marrakesh-Safi, Morocco',
    dates: 'Jun 2024 to Jul 2024',
    description:
      'AlloBaba is a startup focused on building digital solutions and scalable applications. Contributed to development, testing, and improvement of web-based features while collaborating with the technical team.',
    did: [
      'Assisted in developing and maintaining application features using modern web technologies.',
      'Collaborated with team members to debug issues and improve code quality.',
      'Participated in code reviews and followed best practices.',
      'Supported testing and optimization for better performance and usability.',
      'Gained hands-on experience in an agile startup workflow.',
    ],
    skills: ['Web development', 'Problem solving', 'Agile development'],
    logo: '/logos/allobaba.png',
    links: [
      { title: 'Website', url: 'https://allobaba.co' },
      { title: 'LinkedIn', url: 'https://www.linkedin.com/company/allobaba' },
      { title: 'Instagram', url: 'https://www.instagram.com/allobaba.co/' },
    ],
    project: 'scrapy-web-scraping-platform',
  },
  {
    slug: 'wilaya-marrakech-safi-internship',
    title: 'Internship',
    company: 'Wilaya of Marrakech-Safi Region',
    location: 'Marrakesh, Morocco',
    dates: 'Sep 2023 to Nov 2023',
    description:
      'Contributed to humanitarian response efforts following the Al Haouz earthquake during my internship at Wilaya Marrakech Safi.',
    did: [
      'Assisted in collecting and documenting critical data for affected individuals and processing emergency-related requests.',
      'Collaborated with local authorities and internal teams to support coordinated regional recovery and relief operations.',
    ],
    skills: ['Public administration', 'Data collection', 'Emergency response', 'Interdepartmental coordination'],
    logo: '/logos/wilaya.png',
    links: [
      { title: 'Website', url: 'https://www.regionmarrakech-safi.ma/' },
      { title: 'LinkedIn', url: 'https://www.linkedin.com/company/r%C3%A9gion-marrakech-safi-%D8%AC%D9%87%D8%A9-%D9%85%D8%B1%D8%A7%D9%83%D8%B4-%D8%A2%D8%B3%D9%81%D9%8A/' },
    ],
  },
];

/** Entries with enough to tell on a page of their own. */
export const experiencePages = experience.filter((e) => e.did);

/** Open question for Zobair, shown on the resume outside production. */
export const educationConfirm = 'The old site said "Oct 2026, in progress" for 1337 and UM6P. Are these end dates right?';

export const education = [
  {
    school: '1337 Coding School',
    degree: 'Software Engineering / Full-Stack Development, common core completed',
    dates: 'Nov 2024 to Oct 2026',
    text: 'I finished the common core of the 42 network in two years: C, C++, systems, networks, Docker and web, all through peer projects and hackathons.',
  },
  {
    school: 'UM6P',
    degree: 'Computer Software Engineering',
    dates: 'Sep 2024 to Oct 2026',
    text: 'Innovation research, collaboration solutions and software architecture principles.',
  },
  {
    school: 'OFPPT',
    degree: 'Full-Stack Web Development, graduated',
    dates: 'Jan 2022 to Dec 2024',
    text: 'JavaScript, Node.js, React.js, PHP and Laravel, with coding competitions and group projects.',
  },
];

export const certifications = [
  {
    title: 'Introduction to AI for Work',
    issuer: 'DataCamp',
    date: 'Jan 2026',
    id: '7,475',
    url: 'https://www.datacamp.com/completed/statement-of-accomplishment/course/05fd353a1ea8dc0e3e1ab484863fcfabfaa02578',
    logo: '/logos/datacamp.png',
  },
  {
    title: 'Docker for Developers',
    issuer: 'Educative',
    date: 'Jan 2026',
    id: 'nZp3lEC3kDJM8O0jzIPv7l5qnnzoFQ',
    url: 'https://www.educative.io/verify-certificate/nZp3lEC3kDJM8O0jzIPv7l5qnnzoFQ',
    logo: '/logos/educative.jpeg',
  },
];
