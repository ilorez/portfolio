import Link from 'next/link';
import type { Project } from '@/data/projects';

/** A lead project in 2 or 3 lines. The full story is on its page. */
export function ProjectCard({ project: p, as: Heading = 'h3' }: { project: Project; as?: 'h2' | 'h3' }) {
  return (
    <li className="border-t border-rule py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <Heading className="text-lg font-bold">
          <Link href={`/projects/${p.slug}`} className="textlink">
            {p.title}
          </Link>
        </Heading>
        <p className="flex gap-x-5">
          {p.repo && (
            <a href={p.repo} aria-label={`${p.title}, code`} className="textlink">
              Code
            </a>
          )}
          {p.demo && (
            <a href={p.demo} aria-label={`${p.title}, demo`} className="textlink">
              Demo
            </a>
          )}
          {!p.repo && !p.demo && p.post && (
            <Link href={`/blog/${p.post.slug}`} aria-label={`${p.title}, guide`} className="textlink">
              Guide
            </Link>
          )}
        </p>
      </div>
      <p className="mt-2">{p.card ?? p.summary}</p>
    </li>
  );
}
