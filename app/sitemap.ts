import type { MetadataRoute } from 'next';
import { experiencePages } from '@/data/experience';
import { projects } from '@/data/projects';
import { site } from '@/data/site';
import { getPosts } from '@/lib/posts';

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [
    ...['', '/debug', '/projects', '/blog', '/resume', '/contact'].map((p) => ({ url: site.url + p })),
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}` })),
    ...experiencePages.map((e) => ({ url: `${site.url}/experience/${e.slug}` })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.publishAt })),
  ];
}
