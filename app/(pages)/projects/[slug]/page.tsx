import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Confirm, ExternalLinks } from '@/components/ui';
import { getProject, projects } from '@/data/projects';

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/projects/${slug}` } } : {};
}

function List({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <section className="mt-12">
      <h2 className="display text-xl">{title}</h2>
      <ul className="mt-4 border-t border-rule">
        {items.map((x) => (
          <li key={x} className="border-b border-rule py-3">
            {x}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Text({ title, children }: { title: string; children?: string }) {
  if (!children) return null;
  return (
    <section className="mt-12 first:mt-0">
      <h2 className="display text-xl">{title}</h2>
      <p className="mt-3 max-w-prose">{children}</p>
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  return (
    <article>
      <header className="wrap pt-10">
        <Link href="/projects" className="textlink">
          Projects
        </Link>
        <h1 className="display mt-5 text-3xl wrap-anywhere md:text-5xl">{p.title}</h1>
        <p className="mt-4 max-w-prose text-lg">{p.summary}</p>
        <Link href={`/debug#${p.slug}`} className="btn mt-6">
          Step through it in debug mode
        </Link>
      </header>
      <div className="wrap grid gap-x-16 gap-y-10 py-10 lg:grid-cols-[1.7fr_1fr]">
        <div>
          {p.about && <p className="max-w-prose">{p.about}</p>}
          <Text title="The problem">{p.problem}</Text>
          <List title="What I did" items={p.did} />
          <Text title="The outcome">{p.outcome}</Text>
          {p.confirm?.map((q) => <Confirm key={q}>{q}</Confirm>)}
          {p.process && (
            <section className="mt-12">
              <h2 className="display text-xl">Architecture and tradeoffs</h2>
              {p.process.map((x) => (
                <div key={x.title} className="mt-5 max-w-prose">
                  <h3 className="font-bold">{x.title}</h3>
                  <p className="mt-1">{x.text}</p>
                </div>
              ))}
            </section>
          )}
          <List title="What it does" items={p.features} />
          {p.image && <Image src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} sizes="(min-width: 1024px) 60vw, 100vw" className="mt-12 h-auto w-full bg-white" />}
        </div>
        <dl className="grid content-start gap-7 border-t border-rule pt-5 [&_dt]:font-bold">
          <div>
            <dt>My part</dt>
            <dd>{p.role}</dd>
          </div>
          {p.year && (
            <div>
              <dt>Year</dt>
              <dd>{p.year}</dd>
            </div>
          )}
          {p.stack.length > 0 && (
            <div>
              <dt>Built with</dt>
              <dd>{p.stack.join(', ')}</dd>
            </div>
          )}
          {p.team && (
            <div>
              <dt>Team</dt>
              {p.team.map((m) => (
                <dd key={m.name}>
                  {m.url ? (
                    <a href={m.url} className="textlink">
                      {m.name}
                    </a>
                  ) : (
                    m.name
                  )}
                  {m.role && <span className="text-muted">, {m.role}</span>}
                </dd>
              ))}
            </div>
          )}
          {(p.repo || p.demo) && (
            <div>
              <dt>Links</dt>
              <dd>
                <ExternalLinks links={[...(p.repo ? [{ title: 'Code on GitHub', url: p.repo }] : []), ...(p.demo ? [{ title: 'Live demo', url: p.demo }] : [])]} />
              </dd>
            </div>
          )}
          {p.post && (
            <div>
              <dt>I wrote about it</dt>
              <dd>
                <Link href={`/blog/${p.post.slug}`} className="textlink">
                  {p.post.title}
                </Link>
              </dd>
            </div>
          )}
        </dl>
      </div>
      <div className="border-t border-rule">
        <Link href={`/projects/${next.slug}`} className="wrap group block py-10">
          <span className="text-muted">{next === projects[0] ? 'Back to the first project' : 'Next project'}</span>
          <span className="display mt-1 block text-2xl group-hover:underline group-hover:underline-offset-4">{next.title}</span>
        </Link>
      </div>
    </article>
  );
}
