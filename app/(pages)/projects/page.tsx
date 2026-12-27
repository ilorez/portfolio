import type { Metadata } from 'next';
import Link from 'next/link';
import { projects } from '@/data/projects';

export const metadata: Metadata = { title: 'Projects', description: 'My projects, strongest first.', alternates: { canonical: '/projects' } };

export default function Projects() {
  return (
    <div className="wrap py-12 md:py-16">
      <h1 className="display text-3xl md:text-4xl">Projects</h1>
      <p className="mt-3 text-muted">Strongest first.</p>
      <ul className="mt-8 border-t border-rule">
        {projects.map((p) => (
          <li key={p.slug} className="grid gap-x-8 gap-y-1 border-b border-rule py-5 md:grid-cols-[1fr_2fr]">
            <Link href={`/projects/${p.slug}`} className="textlink justify-self-start text-xl font-bold">
              {p.title}
            </Link>
            <div>
              <p className="max-w-prose">{p.summary}</p>
              <p className="mt-1 text-muted">
                {p.role}
                {p.year && `, ${p.year}`}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
