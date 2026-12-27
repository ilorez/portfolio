import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExternalLinks } from '@/components/ui';
import { experiencePages } from '@/data/experience';
import { getProject } from '@/data/projects';

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => experiencePages.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = experiencePages.find((x) => x.slug === slug);
  return e ? { title: `${e.title}, ${e.company}`, description: e.description } : {};
}

export default async function ExperiencePage({ params }: Props) {
  const { slug } = await params;
  const e = experiencePages.find((x) => x.slug === slug);
  if (!e) notFound();
  const project = e.project && getProject(e.project);

  return (
    <article className="wrap max-w-4xl py-12 md:py-20">
      <Link href="/resume" className="textlink">
        Resume
      </Link>
      <h1 className="display mt-5 text-3xl md:text-5xl">{e.company}</h1>
      <p className="mt-4 text-xl">{e.title}</p>
      <p className="text-muted">
        {[e.dates, e.location].filter(Boolean).join(', ')}
      </p>
      <p className="mt-8 max-w-prose">{e.description}</p>
      <ul className="mt-8 border-t border-rule">
        {e.did?.map((x) => (
          <li key={x} className="border-b border-rule py-3">
            {x}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-muted">{e.skills?.join(', ')}</p>
      {project && (
        <p className="mt-6">
          Built there:{' '}
          <Link href={`/projects/${project.slug}`} className="textlink">
            {project.title}
          </Link>
        </p>
      )}
      {e.links && (
        <div className="mt-6">
          <ExternalLinks links={e.links} />
        </div>
      )}
    </article>
  );
}
