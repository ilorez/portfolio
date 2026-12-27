import type { Metadata } from 'next';
import { Debugger } from '@/components/debug/Debugger';
import { buildProgram } from '@/components/debug/program';
import { showNotes, site } from '@/data/site';
import { getPosts } from '@/lib/posts';

export const revalidate = 300;
export const metadata: Metadata = {
  title: { absolute: `${site.name}, debug mode` },
  description: `Step through the story of ${site.name}, full-stack developer, line by line.`,
  alternates: { canonical: '/debug' },
};

export default async function DebugPage() {
  const posts = await getPosts();
  return <Debugger program={buildProgram(posts.map(({ slug, title }) => ({ slug, title })), showNotes)} />;
}
