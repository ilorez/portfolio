import Link from 'next/link';
import { discord, showNotes, site, socials } from '@/data/site';
import { CatLogo } from './Cat';
import { ModeSwitch } from './ModeSwitch';
import { ThemeToggle } from './ThemeToggle';

const nav = [
  ['Projects', '/projects'],
  ['Blog', '/blog'],
  ['Resume', '/resume'],
  ['Contact', '/contact'],
];

/** Header and footer of the pages both versions share. */
export function Header() {
  return (
    <header className="no-print border-b border-rule bg-bg md:sticky md:top-0 md:z-10">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-2">
        <div className="flex items-center gap-2">
          <CatLogo />
          <Link href="/" className="py-2 font-bold hover:underline hover:underline-offset-4">
            {site.handle}
          </Link>
        </div>
        <nav aria-label="Main" className="flex flex-wrap items-center gap-x-5 max-sm:gap-x-4 max-sm:text-sm">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="py-2 hover:underline hover:underline-offset-4">
              {label}
            </Link>
          ))}
          <ThemeToggle />
          <ModeSwitch current="simple" />
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="no-print border-t border-rule py-8">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
        <p>
          {site.name}, {site.location}
        </p>
        <ul className="flex flex-wrap gap-x-5">
          {socials.map((s) => (
            <li key={s.name}>
              <a href={s.url} className="inline-block py-2 hover:underline hover:underline-offset-4">
                {s.name}
              </a>
            </li>
          ))}
          <li className="py-2">Discord {discord}</li>
          <li>
            <a href="/feed.xml" className="inline-block py-2 hover:underline hover:underline-offset-4">
              RSS
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export function ExternalLinks({ links }: { links: { title: string; url: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2">
      {links.map((l) => (
        <li key={l.url}>
          <a href={l.url} className="textlink">
            {l.title}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** An open question for Zobair. Shown in dev and preview only. */
export function Confirm({ children }: { children: React.ReactNode }) {
  if (!showNotes) return null;
  return (
    <p className="no-print mt-3 max-w-prose border border-dashed border-stop px-3 py-2 text-sm">
      <strong>Please confirm:</strong> {children}
    </p>
  );
}
