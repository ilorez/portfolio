import type { Metadata } from 'next';
import Link from 'next/link';
import { ProjectCard } from '@/components/ProjectCard';
import { projects } from '@/data/projects';

export const metadata: Metadata = { title: 'Projects', description: 'My projects, strongest first.', alternates: { canonical: '/projects' } };

export default function Projects() {
  return (
    <div className="wrap max-w-3xl py-12 md:py-16">
      <h1 className="display text-3xl md:text-4xl">Projects</h1>
      <ul className="mt-8">
        {projects.filter((p) => p.featured).map((p) => (
          <ProjectCard key={p.slug} project={p} as="h2" />
        ))}
      </ul>
      <h2 className="display mt-10 text-xl">Earlier work</h2>
      <ul className="mt-4">
        {projects.filter((p) => !p.featured).map((p) => (
          <li key={p.slug} className="border-t border-rule py-4">
            <Link href={`/projects/${p.slug}`} className="textlink font-bold">
              {p.title}
            </Link>
            <span className="text-muted">
              , {p.role}
              {p.year && `, ${p.year}`}
            </span>
            <p className="mt-1">{p.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
