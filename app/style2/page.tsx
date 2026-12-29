import type { Metadata } from 'next';
import { Red_Hat_Display } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import { SocialIcons } from '@/components/SocialIcons';
import { site } from '@/data/site';
import './style2.css';

const display = Red_Hat_Display({ subsets: ['latin'], weight: '900' });

// Hidden on purpose: no page links here, it is not in the sitemap, and search engines are told to skip it.
export const metadata: Metadata = {
  title: `${site.name}, full-stack developer`,
  robots: { index: false, follow: false },
};

const nav = [
  ['Home', '/'],
  ['About', '/resume'],
  ['Projects', '/projects'],
  ['Blog', '/blog'],
  ['Contact', '/contact'],
];

const strip = ['Next.js', 'NestJS', 'C++', 'Docker', 'PostgreSQL', 'TypeScript', 'React.js', 'Python', 'Linux', 'Prisma'];

const buttons = [
  { label: 'Contact me', href: '/contact', icon: 'M3 6.500h18v11H3zM3.500 7l8.500 6.500L20.500 7' },
  { label: 'About me', href: '/resume', icon: 'M12 11.500a3.800 3.800 0 1 0 0-7.600 3.800 3.800 0 0 0 0 7.600M4.500 20c.8-3.700 3.800-5.500 7.500-5.500s6.700 1.800 7.500 5.500' },
  { label: 'See my projects', href: '/projects', icon: 'M6.500 17.500l11-11M8.500 6.500h9v9', main: true },
];

function Skills({ copy }: { copy?: true }) {
  return (
    <ul aria-hidden={copy} className="flex shrink-0 items-center">
      {strip.map((s) => (
        <li key={s} className="flex items-center font-semibold whitespace-nowrap">
          {s}
          <span aria-hidden className="mx-6 size-2 rounded-full bg-(--wine)" />
        </li>
      ))}
    </ul>
  );
}

export default function Style2() {
  return (
    <div className="style2 flex min-h-dvh flex-col bg-bg text-ink">
      <header className="mx-auto flex w-full max-w-[100rem] flex-wrap items-center justify-between gap-x-8 px-5 py-4 sm:px-10">
        <p className={`${display.className} text-2xl`}>{site.handle}</p>
        <nav aria-label="Main" className="flex flex-wrap gap-x-6 font-medium max-sm:gap-x-4 max-sm:text-sm">
          {nav.map(([label, href]) => (
            <Link key={label} href={href} className="py-2 underline-offset-4 hover:underline">
              {label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="mx-auto grid w-full max-w-[100rem] grow items-center gap-8 px-5 pt-6 sm:px-10 lg:grid-cols-[minmax(0,1fr)_min(39vw,46rem)] lg:gap-0 lg:py-6">
        <div>
          <h1 className={`${display.className} leading-[0.95] tracking-tight`}>
            <span className="outlined block text-[clamp(3rem,13.5vw,7.25rem)] whitespace-nowrap lg:text-[min(6.75rem,calc((57vw-5rem)/6.6))]">FULL-STACK</span>{' '}
            <span className="block text-[clamp(2.5rem,10vw,5.5rem)] lg:text-[clamp(3rem,5.6vw,6rem)]">Developer</span>
          </h1>
          <p className="mt-6 mb-8 max-w-[34rem] text-lg lg:mr-[5vw]">{site.intro.split(/(?<=\.) /)[1]}</p>
          <SocialIcons />
        </div>

        {/* The drawing brings its own green panel, whose right edge is at 90% of the width. */}
        <div className="relative max-lg:-mx-3 lg:-translate-x-[2.5vw] sm:max-lg:mx-auto sm:max-lg:w-full sm:max-lg:max-w-2xl">
          {/* About 39% of the width, with air above and below. When the window is low, the legs are cut off. */}
          <div className="portrait overflow-hidden lg:max-h-[max(26rem,calc(100dvh-13rem))]">
            <Image src="/style2/portrait.webp" alt={`Drawing of ${site.name} in a burgundy sweater, a jacket over the arm`} width={720} height={960} preload sizes="(min-width: 1024px) 39vw, 100vw" className="-mt-[14%] h-auto w-full" />
          </div>
          <ul className="absolute top-1/2 left-[90%] grid -translate-x-1/2 -translate-y-1/2 gap-4">
            {buttons.map((b) => (
              <li key={b.label}>
                <Link href={b.href} aria-label={b.label} title={b.label} className={`round grid size-14 place-items-center rounded-full border-4 border-bg ${b.main ? 'bg-(--wine) text-white' : 'bg-white'}`}>
                  <svg viewBox="0 0 24 24" aria-hidden className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={b.icon} />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>

      <section aria-label="Skills" className="mx-auto w-full max-w-[100rem] px-5 pb-6 sm:px-10">
        <div className="strip overflow-hidden rounded-full border-2 border-ink py-3">
          <div className="roll flex w-max">
            <Skills />
            <Skills copy />
            <Skills copy />
          </div>
        </div>
      </section>
    </div>
  );
}
