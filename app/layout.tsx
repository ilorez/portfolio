import type { Metadata } from 'next';
import { Red_Hat_Mono } from 'next/font/google';
import { site } from '@/data/site';
import './globals.css';

const code = Red_Hat_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-code' });

const description = `${site.name} (${site.handle}), full-stack developer and 1337 student in Morocco. Projects, blog and resume.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, full-stack developer`, template: `%s | ${site.handle}` },
  description,
  openGraph: { siteName: site.handle, type: 'website', description },
  twitter: { card: 'summary_large_image' },
  alternates: { types: { 'application/rss+xml': '/feed.xml' } },
};

// Runs before first paint, so the page never flashes in the wrong theme.
const themeScript = `document.documentElement.dataset.theme=(()=>{try{return localStorage.theme}catch{}})()||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={code.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-mono leading-relaxed antialiased">{children}</body>
    </html>
  );
}
