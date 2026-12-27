export const site = {
  url: 'https://www.ilorez.dev',
  handle: 'ilorez',
  name: 'Zobair Najdaoui',
  email: 'zobirnajdaoui@gmail.com',
  location: 'Marrakech, Morocco',
  /** Short version, for the front page. */
  intro:
    'Full-stack developer in Morocco. I finished the common core of 1337, the 42 network school, and I am now an intern in the Human Capital Division of UM6P. I am also the president of Goodminton, the badminton club at UM6P.',
  bio: "Full-stack developer with over 3 years of experience in creating impactful web solutions. Skilled in MERN stack, TypeScript/JavaScript, Python, and PHP. Finished the 1337 common core in two years and now an intern in the Human Capital Division of UM6P. Focuses on building user-friendly applications and is dedicated to continuous learning.",
  cv: 'https://drive.google.com/file/d/1gw9zmTMhIsf5XD0FwyxCb9eHSDMlcTd-/view?usp=drive_link',
};

export const socials = [
  { name: 'GitHub', url: 'https://github.com/ilorez' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/ilorez/' },
  { name: 'Instagram', url: 'https://www.instagram.com/ilorze/' },
  { name: 'Monkeytype', url: 'https://monkeytype.com/profile/ilorez' },
];
export const discord = '@ilorz';

export const services = [
  {
    title: 'Web development',
    text: 'I can build you a website from scratch or help you with your existing website. I have experience with HTML, CSS, JavaScript, React, Node.js, Express, and MongoDB.',
  },
  {
    title: 'Web optimization',
    text: 'I can help you optimize your website for speed and SEO. I have experience with performance optimization, image optimization, and SEO best practices.',
  },
  {
    title: 'Design',
    text: 'I can help you with your design needs. I have experience with Adobe Photoshop, Adobe Illustrator, and Figma.',
  },
  {
    title: 'Consulting',
    text: 'I can help you with your tech-related problems. I have experience with web development, design, and more.',
  },
];

export const skills: Record<string, string[]> = {
  'Languages and frameworks': ['C', 'C++', 'Python', 'JavaScript', 'TypeScript', 'MERN stack', 'Node.js', 'React.js', 'Next.js', 'NestJS', 'FastAPI', 'Laravel', 'PHP', 'REST APIs'],
  'DevOps and systems': ['Linux', 'Bash', 'Shell scripting', 'Networking', 'VM', 'Docker', 'Git', 'GitFlow'],
  'Tools and data': ['PostgreSQL', 'Prisma', 'RabbitMQ', 'MongoDB', 'MySQL', 'Firebase', 'Redux.js', 'Tailwind CSS', 'Selenium', 'Tkinter', 'JSON', 'Microsoft Excel', 'Authorization', 'Secure network architecture', 'Agile development'],
  'Working with people': ['Problem solving', 'Team collaboration', 'Critical thinking', 'Communication', 'Lifelong learning', 'Innovation research', 'UX'],
};

export const languages = [
  ['Arabic', '90%'],
  ['English', '90%'],
  ['French', '60%'],
  ['Tamazight', '10%'],
  ['German', '10%'],
];

/** Open questions show in dev and preview, never on the production site. */
export const showNotes = process.env.VERCEL_ENV !== 'production';
