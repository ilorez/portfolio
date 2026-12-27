import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypeHighlight from 'rehype-highlight';
import rehypeKatex from 'rehype-katex';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import 'katex/dist/katex.min.css';
import { ExternalLinks } from '@/components/ui';
import { formatDate, getPost, getPosts } from '@/lib/posts';

// Re-checked every 5 minutes: that is how a scheduled post goes live without a new deploy.
export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: 'Segmentation fault: page not found' };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishAt.toISOString(),
      tags: post.tags,
      ...(post.cover && { images: [post.cover] }),
    },
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <article className="wrap py-12 md:py-16">
      <header className="grid items-end gap-10 border-b border-rule pb-10 md:grid-cols-[1.6fr_1fr]">
        <div>
          <Link href="/blog" className="textlink">
            Blog
          </Link>
          <h1 className="display mt-5 text-3xl md:text-4xl">{post.title}</h1>
          <p className="mt-5 max-w-prose">{post.excerpt}</p>
          <p className="mt-4 text-muted">
            {formatDate(post.publishAt)}, {post.minutes} min read
            {post.category && `, in ${post.category}`}
          </p>
          {post.scheduled && <p className="mt-3 w-fit bg-now px-2 font-bold text-now-ink">Scheduled, only you see this</p>}
        </div>
        {post.cover && (
          <Image src={post.cover} alt="" width={800} height={1000} priority sizes="(min-width: 768px) 38vw, 100vw" className="max-h-[32rem] w-full bg-white object-contain" />
        )}
      </header>

      <div className="mx-auto max-w-[44rem] pt-12">
        <div className="prose">
          <MDXRemote
            source={post.body}
            options={{
              mdxOptions: {
                format: post.format,
                remarkPlugins: post.math ? [remarkGfm, remarkMath] : [remarkGfm],
                rehypePlugins: [rehypeSlug, rehypeHighlight, ...(post.math ? [rehypeKatex] : [])],
              },
            }}
          />
        </div>
        {post.links.length > 0 && (
          <section className="mt-14 border-t border-rule pt-6">
            <h2 className="display mb-3 text-xl">Links</h2>
            <ExternalLinks links={post.links} />
          </section>
        )}
        {post.tags.length > 0 && <p className="mt-8 text-muted">Tags: {post.tags.join(', ')}</p>}
      </div>

      {post.gallery.length > 0 && (
        <section className="mt-14 border-t border-rule pt-8">
          <h2 className="display text-xl">Photos and figures</h2>
          <div className="mt-6 gap-6 sm:columns-2 lg:columns-3">
            {post.gallery.map((g, i) => (
              <figure key={g.src} className="mb-6 break-inside-avoid">
                <a href={g.src}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- natural size is unknown here and files are already small webp */}
                  <img src={g.src} alt={g.caption ?? `${post.title}, photo ${i + 1}`} loading="lazy" className="w-full bg-white" />
                </a>
                {g.caption && <figcaption className="mt-2 text-base text-muted">{g.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
