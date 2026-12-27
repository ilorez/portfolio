import { site, socials } from '@/data/site';

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const icons: Record<string, React.ReactNode> = {
  GitHub: (
    <path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  ),
  LinkedIn: (
    <g {...line}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="2" />
      <path d="M7 10.5V17M7 7v.01M11 17v-6.500M11 13.500c0-1.8 1.2-3 3-3s3 1.2 3 3V17" />
    </g>
  ),
  Instagram: (
    <g {...line}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.3" />
      <path d="M17.3 6.700v.01" />
    </g>
  ),
  Monkeytype: (
    <g {...line}>
      <rect x="1.5" y="5" width="21" height="14" rx="2" />
      <path d="M5.5 9v.01M9.8 9v.01M14.2 9v.01M18.5 9v.01M5.5 12v.01M9.8 12v.01M14.2 12v.01M18.5 12v.01M7.5 15.500h9" />
    </g>
  ),
  Email: (
    <g {...line}>
      <rect x="2" y="4.5" width="20" height="15" rx="2" />
      <path d="m2.5 6.5 9.5 7 9.5-7" />
    </g>
  ),
};

export function SocialIcons() {
  return (
    <ul className="flex flex-wrap gap-2">
      {[...socials, { name: 'Email', url: `mailto:${site.email}` }].map((s) => (
        <li key={s.name}>
          <a href={s.url} aria-label={s.name} title={s.name} className="grid size-11 place-items-center rounded-lg border border-rule hover:border-ink">
            <svg viewBox="0 0 24 24" aria-hidden className="size-5">
              {icons[s.name]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
