import Image from 'next/image';
import Link from 'next/link';
import { formatDate, type Post } from '@/lib/posts';

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="mt-10 border-t border-rule">
      {posts.map((p) => (
        <li key={p.slug} className="border-b border-rule">
          <Link href={`/blog/${p.slug}`} className="group flex items-start gap-5 py-6 md:gap-8">
            {p.cover && (
              <Image src={p.cover} alt="" width={240} height={240} sizes="(min-width: 768px) 128px, 88px" className="size-22 shrink-0 bg-white object-cover md:size-32" />
            )}
            <span className="block min-w-0">
              <span className="display block text-lg group-hover:underline group-hover:underline-offset-4 md:text-xl">
                {p.title}
              </span>
              <span className="mt-2 block text-muted">
                {formatDate(p.publishAt)}, {p.minutes} min read
                {p.scheduled && <strong className="ml-2 bg-now px-2 text-now-ink">Scheduled, only you see this</strong>}
              </span>
              <span className="mt-2 max-w-prose max-md:hidden md:block">{p.excerpt}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
