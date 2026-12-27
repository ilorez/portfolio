import { adventures, clubs } from '@/data/life';
import { education, experience } from '@/data/experience';
import { projects, type Project } from '@/data/projects';
import { site, socials } from '@/data/site';
import type { Fn, Line, Program, Vars } from './engine';

/** Writes the shared content as source code. All facts come from data/ and content/. */

type Lang = 'ts' | 'cpp' | 'py' | 'sh';
const LANG: Record<string, Lang> = { webserv: 'cpp', inception: 'sh', 'herbs-shorts-studio': 'py' };

const syntax: Record<Lang, {
  open: (name: string) => string;
  set: (name: string, value: string) => string;
  call: (name: string, value: string) => string;
  comment: string;
  ret: string;
  close: string;
}> = {
  ts: { open: (n) => `function ${n}() {`, set: (n, v) => `const ${n} = ${v}`, call: (n, v) => `${n}(${v})`, comment: '//', ret: 'return shipped', close: '}' },
  cpp: { open: (n) => `int ${n}() {`, set: (n, v) => `std::string ${n} = ${v};`, call: (n, v) => `${n}(${v});`, comment: '//', ret: 'return 0;', close: '}' },
  py: { open: (n) => `def ${n}():`, set: (n, v) => `${n} = ${v}`, call: (n, v) => `${n}(${v})`, comment: '#', ret: 'return shipped', close: '' },
  sh: { open: (n) => `${n}() {`, set: (n, v) => `${n}=${v}`, call: (n, v) => `${n} ${v}`, comment: '#', ret: 'return 0', close: '}' },
};

const str = (s: string) => (s.includes('"') ? `'${s}'` : `"${s}"`);
const link = (href: string) => ({ href, text: href.replace(/^https?:\/\/(www\.)?/, '') });

/** jelba-vaccine-reminder-platform -> jelba */
const fnName = (p: Project) =>
  p.title.toLowerCase().replace(/\.ma$/, '').replace(/[^a-z0-9]+/g, '_');

function projectVars(p: Project): Vars {
  return {
    project: p.title,
    role: p.role,
    ...(p.year && { year: Number(p.year) }),
    stack: p.stack.length ? p.stack : null,
    repo: p.repo ? link(p.repo) : null,
    demo: p.demo ? link(p.demo) : null,
    ...(p.team && { team: p.team.map((t) => t.name) }),
    ...(p.post && { post: { text: p.post.title, href: `/blog/${p.post.slug}` } }),
  };
}

function projectFn(p: Project): Fn {
  const lang = LANG[p.slug] ?? 'ts';
  const x = syntax[lang];
  const name = fnName(p);
  const jobs = [
    ...(p.did ?? []).map((text) => ({ call: 'did', text })),
    ...(p.features ?? []).map((text) => ({ call: 'feature', text })),
  ];
  const vars = projectVars(p);
  const base = { say: p.about, image: p.image && { src: p.image.src, alt: p.image.alt }, confirm: p.confirm };
  const lines: Line[] = [
    { code: `${x.comment} ${p.summary}` },
    { code: x.open(name) },
    { code: '  ' + x.set('role', str(p.role)), run: true, vars, ...base },
    ...jobs.map(({ call, text }, i) => ({
      code: `  ${x.call(call, str(text))}`,
      run: true,
      vars: { ...vars, progress: `${i + 1} of ${jobs.length}` },
      ...base,
    })),
    {
      code: `  ${x.ret}`,
      run: true,
      vars: { ...vars, ...(jobs.length && { progress: 'done' }) },
      ...base,
      links: [{ text: 'Open this project as a page', href: `/projects/${p.slug}` }],
    },
    ...(x.close ? [{ code: x.close }] : []),
  ];
  return { id: p.slug, name, file: `${name}.${lang}`, lines };
}

const buildLine = (p: Project): Line => ({
  code: `  build(${fnName(p)})`,
  run: true,
  into: p.slug,
  breakpoint: true,
  vars: projectVars(p),
  say: p.summary,
  image: p.image && { src: p.image.src, alt: p.image.alt },
  confirm: p.confirm,
});

function schools(): Fn {
  return {
    id: 'join',
    name: 'join',
    file: 'schools.ts',
    lines: [
      { code: 'function join(school) {' },
      ...[...education].reverse().map((e) => ({
        code: `  study("${e.school}", "${e.degree}")`,
        run: true,
        vars: { school: e.school, degree: e.degree, dates: e.dates },
        say: e.text,
        confirm: e.confirm ? [e.confirm] : undefined,
      })),
      { code: '}' },
    ],
  };
}

function internships(): Fn {
  return {
    id: 'work',
    name: 'intern',
    file: 'internships.ts',
    lines: [
      { code: 'function intern() {' },
      ...experience.map((e) => ({
        code: `  workAt("${e.company}")`,
        run: true,
        vars: { company: e.company, title: e.title, dates: e.dates, location: e.location, skills: e.skills },
        say: e.description,
        links: [{ text: 'What I did there', href: `/experience/${e.slug}` }],
      })),
      { code: '}' },
    ],
  };
}

export function buildProgram(posts: { slug: string; title: string }[], notes: boolean): Program {
  const { goodminton, ai } = clubs;
  const [ride, run, hike] = adventures;
  const adventure = (code: string, a: (typeof adventures)[number]): Line => ({
    code,
    run: true,
    vars: { ...a.facts, ...(a.slug && a.post && { post: { text: a.post, href: `/blog/${a.slug}` } }) },
    say: a.text,
    image: a.image,
  });

  const clubVars: Vars = { club: goodminton.name, what: goodminton.what, role: goodminton.role };
  const clubLine = (code: string, extra: Vars = {}): Line => ({
    code, run: true, vars: { ...clubVars, ...extra }, say: goodminton.text, confirm: [goodminton.confirm],
  });

  const recent = projects.slice(0, 6);
  const older = projects.slice(6);

  const fns: Fn[] = [
    {
      id: 'story',
      name: 'story',
      file: 'story.ts',
      lines: [
        { code: `// ${site.name}, line by line` },
        { code: 'function story() {' },
        {
          code: `  const me = "${site.name}"`,
          run: true,
          vars: { me: site.name, handle: site.handle, job: 'Full-stack developer', location: site.location },
          say: site.bio,
          image: { src: '/photos/profile.webp', alt: 'Zobair speaking into a microphone at the Cursor x MiniMax Healthcare Hackathon' },
          confirm: ['The 40% figure comes from your old bio. Still right?'],
        },
        {
          code: '  goodminton.start()',
          run: true,
          vars: { thread: 2, ...clubVars },
          say: `${goodminton.text} Look for thread 2.`,
        },
        {
          code: '  join("1337")',
          run: true,
          into: 'join',
          breakpoint: true,
          vars: { school: '1337', network: '42', since: 'Nov 2024' },
          say: 'I joined 1337, the 42 network school in Morocco. No teachers and no lectures: you learn by building projects and defending them in front of other students.',
          image: { src: '/blog/jelba-ma-healthcare-hackathon/2.webp', alt: 'Zobair in a purple hoodie, thinking in front of an iMac at 1337' },
        },
        { code: '' },
        { code: '  // strongest first' },
        ...recent.map(buildLine),
        { code: '' },
        { code: '  // earlier work' },
        {
          code: '  intern()',
          run: true,
          into: 'work',
          vars: { places: experience.map((e) => e.company) },
          say: 'Two internships before 1337: a startup, and the regional administration after the Al Haouz earthquake.',
        },
        ...older.map((p) => ({ ...buildLine(p), breakpoint: false })),
        { code: '' },
        { code: '  // away from the keyboard' },
        {
          code: `  lead("${ai.name}", "logistics")`,
          run: true,
          vars: { club: ai.name, what: ai.what, role: ai.role },
          say: ai.text,
          confirm: [ai.confirm],
        },
        { ...adventure('  ride("Tangier", "Marrakech")', ride), breakpoint: true },
        adventure('  run("half marathon")', run),
        adventure('  hike("80 km")', hike),
        { code: '' },
        {
          code: '  write(blog)',
          run: true,
          vars: { posts: posts.map((p) => ({ text: p.title, href: `/blog/${p.slug}` })) },
          say: 'I write about code, 42 projects, long rides and lessons learned.',
          links: [{ text: 'All posts', href: '/blog' }],
        },
        {
          code: '  return contact(me)',
          run: true,
          breakpoint: true,
          vars: {
            email: { text: site.email, href: `mailto:${site.email}` },
            ...Object.fromEntries(socials.map((s) => [s.name.toLowerCase(), link(s.url)])),
          },
          say: 'Have a project in mind, a collaboration idea, or just want to say hello? Write to me.',
          links: [
            { text: 'Send a message', href: '/contact' },
            { text: 'Resume', href: '/resume' },
          ],
        },
        { code: '}' },
      ],
    },
    {
      id: 'goodminton',
      name: 'goodminton',
      file: 'goodminton.ts',
      lines: [
        { code: '// thread 2, never stops' },
        { code: 'function goodminton() {' },
        clubLine(`  const role = "${goodminton.role}"`),
        { code: '  while (true) {' },
        clubLine('    gather(players)'),
        clubLine('    warmUp()'),
        clubLine('    play()'),
        { code: '  }' },
        { code: '}' },
      ],
    },
    schools(),
    internships(),
    ...projects.map(projectFn),
  ];
  // Without notes the questions must not reach the browser at all, not even in the page data.
  if (!notes) for (const f of fns) for (const l of f.lines) delete l.confirm;
  return Object.fromEntries(fns.map((f) => [f.id, f]));
}
