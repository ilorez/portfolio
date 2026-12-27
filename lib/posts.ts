import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { cache } from 'react';

const DIR = path.join(process.cwd(), 'content/blog');

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  publishAt: Date;
  category?: string;
  tags: string[];
  cover?: string;
  gallery: { src: string; caption?: string }[];
  links: { title: string; url: string }[];
  math: boolean;
  format: 'md' | 'mdx';
  body: string;
  minutes: number;
  scheduled: boolean;
}

async function readPost(file: string): Promise<Post> {
  const { data, content } = matter(await fs.readFile(path.join(DIR, file), 'utf8'));
  const publishAt = new Date(data.publishAt);
  if (!data.title || !data.publishAt || Number.isNaN(publishAt.getTime())) {
    throw new Error(`content/blog/${file}: "title" and a valid "publishAt" date are required`);
  }
  return {
    slug: file.replace(/\.mdx?$/, ''),
    title: data.title,
    excerpt: data.excerpt ?? '',
    publishAt,
    category: data.category,
    tags: data.tags ?? [],
    cover: data.cover,
    gallery: data.gallery ?? [],
    links: data.links ?? [],
    math: data.math === true,
    format: file.endsWith('.mdx') ? 'mdx' : 'md',
    body: content,
    minutes: Math.max(1, Math.round(content.split(/\s+/).length / 220)),
    scheduled: publishAt.getTime() > Date.now(),
  };
}

/**
 * Every post visitors may see, newest first.
 * A post whose publishAt is in the future only shows up under `npm run dev`.
 */
export const getPosts = cache(async (): Promise<Post[]> => {
  const files = (await fs.readdir(DIR)).filter((f) => /\.mdx?$/.test(f));
  const posts = await Promise.all(files.map(readPost));
  return posts
    .filter((p) => !p.scheduled || process.env.NODE_ENV === 'development')
    .sort((a, b) => b.publishAt.getTime() - a.publishAt.getTime());
});

export async function getPost(slug: string) {
  return (await getPosts()).find((p) => p.slug === slug);
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Africa/Casablanca',
  });
}
