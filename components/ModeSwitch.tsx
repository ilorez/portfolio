import Link from 'next/link';

const modes = [
  ['simple', 'Simple', '/'],
  ['debug', 'Debug mode', '/debug'],
] as const;

/** Switches between the two versions of the site. */
export function ModeSwitch({ current }: { current: 'simple' | 'debug' }) {
  return (
    <nav aria-label="Site version" className="inline-flex border border-ink text-sm font-semibold">
      {modes.map(([id, label, href]) => (
        <Link
          key={id}
          href={href}
          aria-current={id === current ? 'true' : undefined}
          className="px-3 py-2 whitespace-nowrap hover:underline hover:underline-offset-4 aria-[current=true]:bg-ink aria-[current=true]:text-bg"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
