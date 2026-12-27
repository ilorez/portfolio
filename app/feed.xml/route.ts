import { site } from '@/data/site';
import { getPosts } from '@/lib/posts';

export const revalidate = 300;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET() {
  const items = (await getPosts())
    .map((p) => {
      const url = `${site.url}/blog/${p.slug}`;
      return `<item><title>${esc(p.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${p.publishAt.toUTCString()}</pubDate><description>${esc(p.excerpt)}</description></item>`;
    })
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>${site.handle}</title><link>${site.url}/blog</link><description>Blog of ${site.name}</description>
${items}
</channel></rss>`,
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } }
  );
}
