import type { Metadata } from 'next';
import { PostList } from '@/components/PostList';
import { getPosts } from '@/lib/posts';

export const revalidate = 300;
export const metadata: Metadata = {
  title: 'Blog',
  description: 'Code, 42 projects, long rides and lessons learned.',
  alternates: { canonical: '/blog' },
};

export default async function Blog() {
  return (
    <div className="wrap py-14 md:py-20">
      <h1 className="display text-3xl md:text-4xl">Blog</h1>
      <p className="mt-4 text-muted">Code, 42 projects, long rides and lessons learned.</p>
      <PostList posts={await getPosts()} />
    </div>
  );
}
