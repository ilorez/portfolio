import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CatLogo } from '@/components/Cat';
import { ModeSwitch } from '@/components/ModeSwitch';
import { ProjectCard } from '@/components/ProjectCard';
import { SocialIcons } from '@/components/SocialIcons';
import { ThemeToggle } from '@/components/ThemeToggle';
import { experience } from '@/data/experience';
import { offTheClock } from '@/data/life';
import { projects } from '@/data/projects';
import { discord, site } from '@/data/site';
import { formatDate, getPosts } from '@/lib/posts';

export const revalidate = 300;
export const metadata: Metadata = { alternates: { canonical: '/' } };

function Section({ title, more, children }: { title: string; more?: { text: string; href: string }; children: React.ReactNode }) {
  return (
    <section>
      <div className="mb-4 flex items-baseline justify-between gap-6">
        <h2 className="display text-2xl">{title}</h2>
        {more && (
          <Link href={more.href} className="textlink">
            {more.text}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

/** The simple version. The same content, as a story to step through, is at /debug. */
export default async function Home() {
  const posts = (await getPosts()).slice(0, 3);
  return (
    <div className="mx-auto grid max-w-6xl gap-x-20 px-5 sm:px-8 lg:grid-cols-[19rem_minmax(0,1fr)]">
      <a href="#main" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <header className="flex flex-col justify-center gap-5 pt-10 lg:sticky lg:top-0 lg:h-dvh lg:min-h-176 lg:self-start lg:py-8">
        <div className="flex items-center gap-2">
          <CatLogo />
          <span className="font-bold">{site.handle}</span>
        </div>
        <Image src="/photos/portrait.webp" alt="Zobair Najdaoui speaking into a microphone" width={480} height={480} sizes="160px" preload className="size-32 rounded-full grayscale lg:size-40" />
        <div>
          <h1 className="display text-3xl">{site.name}</h1>
          <p className="mt-3 max-w-prose">{site.intro}</p>
        </div>
        <SocialIcons />
        <div className="flex flex-wrap gap-3">
          <Link href="/resume" className="btn btn-main">
            Resume
          </Link>
          <Link href="/contact" className="btn">
            Contact me
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <ModeSwitch current="simple" />
          <ThemeToggle className="text-sm" />
        </div>
      </header>

      <main id="main" className="grid min-w-0 gap-16 py-14 lg:py-20">
        <Section title="Projects" more={{ text: 'All projects', href: '/projects' }}>
          <ul>
            {projects.filter((p) => p.featured).map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </ul>
        </Section>

        <Section title="Blog" more={{ text: 'All posts', href: '/blog' }}>
          <ul>
            {posts.map((p) => (
              <li key={p.slug} className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-rule py-4">
                <Link href={`/blog/${p.slug}`} className="textlink font-bold">
                  {p.title}
                </Link>
                <span className="text-muted">
                  {formatDate(p.publishAt)}
                  {p.scheduled && ', scheduled'}
                </span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Resume" more={{ text: 'Full resume', href: '/resume' }}>
          <ul>
            {experience.map((e) => (
              <li key={e.slug} className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-rule py-4">
                {e.did ? (
                  <Link href={`/experience/${e.slug}`} className="textlink font-bold">
                    {e.title}, {e.company}
                  </Link>
                ) : (
                  <span className="font-bold">
                    {e.title}, {e.company}
                  </span>
                )}
                <span className="text-muted">{e.dates}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Contact">
          <p className="border-t border-rule pt-4">
            Write to me at{' '}
            <a href={`mailto:${site.email}`} className="textlink wrap-anywhere">
              {site.email}
            </a>
            , on Discord ({discord}), or with the{' '}
            <Link href="/contact" className="textlink">
              contact form
            </Link>
            .
          </p>
        </Section>

        <p className="text-sm text-muted">
          {offTheClock.text}{' '}
          <a href={offTheClock.url} className="textlink">
            {offTheClock.group}
          </a>
        </p>
      </main>
    </div>
  );
}
