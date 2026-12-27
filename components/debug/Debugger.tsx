'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Code } from './Code';
import { breakpointKey, resume, start, step, stepInto, stepOut, type Program, type Stack, type Value, type Vars } from './engine';

type Thread = 'story' | 'club';
interface State {
  story: Stack;
  club: Stack;
}
type Command = 'step' | 'into' | 'out' | 'continue' | 'back' | 'restart';

/** First line of the while loop in goodminton() (see program.ts). */
const CLUB_LOOP_START = 4;

const COMMANDS: { id: Command; label: string; key: string }[] = [
  { id: 'step', label: 'Step', key: 'n' },
  { id: 'into', label: 'Step into', key: 's' },
  { id: 'out', label: 'Step out', key: 'o' },
  { id: 'continue', label: 'Continue', key: 'c' },
  { id: 'back', label: 'Back', key: 'b' },
  { id: 'restart', label: 'Restart', key: 'r' },
];

const initial = (program: Program): State => ({ story: start(program, 'story'), club: start(program, 'goodminton') });

/** The club thread loops forever, so it jumps back instead of returning. */
function tick(program: Program, club: Stack): Stack {
  const next = step(program, club);
  return next.length ? next : [{ fn: 'goodminton', line: CLUB_LOOP_START }];
}

export function Debugger({ program }: { program: Program }) {
  const [history, setHistory] = useState<State[]>(() => [initial(program)]);
  const [thread, setThread] = useState<Thread>('story');
  const [selected, setSelected] = useState<number | null>(null);
  const [breakpoints, setBreakpoints] = useState<ReadonlySet<string>>(
    () => new Set(Object.values(program).flatMap((f) => f.lines.flatMap((l, i) => (l.breakpoint ? [breakpointKey(f.id, i)] : []))))
  );
  const editor = useRef<HTMLOListElement>(null);

  const state = history[history.length - 1];
  const stack = state[thread];
  const exited = stack.length === 0;
  const viewed = Math.min(selected ?? stack.length - 1, stack.length - 1);
  const frame = exited ? { fn: 'story', line: -1 } : stack[viewed];
  const fn = program[frame.fn];
  const line = fn.lines[frame.line];

  const push = useCallback((change: (s: State) => State) => {
    setSelected(null);
    setHistory((h) => {
      const now = h[h.length - 1];
      const next = change(now);
      return next === now ? h : [...h, next];
    });
  }, []);

  const command = useCallback(
    (id: Command) => {
      if (id === 'back') {
        setSelected(null);
        setHistory((h) => (h.length > 1 ? h.slice(0, -1) : h));
      } else if (id === 'restart') {
        setSelected(null);
        setThread('story');
        setHistory([initial(program)]);
      } else if (thread === 'club') {
        push((s) => ({ ...s, club: tick(program, s.club) }));
      } else {
        push((s) => {
          if (!s.story.length) return s;
          const story =
            id === 'step' ? step(program, s.story)
            : id === 'into' ? stepInto(program, s.story)
            : id === 'out' ? stepOut(program, s.story)
            : resume(program, s.story, breakpoints);
          return { story, club: tick(program, s.club) };
        });
      }
    },
    [breakpoints, program, push, thread]
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const c = COMMANDS.find((x) => x.key === e.key.toLowerCase());
      if (c) command(c.id);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [command]);

  // /debug#webserv opens paused inside that project.
  useEffect(() => {
    const slug = decodeURIComponent(location.hash.slice(1));
    const caller = program.story.lines.findIndex((l) => l.into === slug);
    if (!slug || caller === -1) return;
    push((s) => ({ ...s, story: [{ fn: 'story', line: caller }, ...start(program, slug)] }));
  }, [program, push]);

  // Keep the current line in view, scrolling the editor only and never the page.
  useEffect(() => {
    const box = editor.current;
    const row = box?.children[frame.line] as HTMLElement | undefined;
    if (!box) return;
    if (!row) box.scrollTop = 0;
    else if (row.offsetTop < box.scrollTop + 40 || row.offsetTop + row.offsetHeight > box.scrollTop + box.clientHeight - 60) {
      box.scrollTop = row.offsetTop - box.clientHeight / 3;
    }
  }, [frame.fn, frame.line]);

  function toggleBreakpoint(key: string) {
    setBreakpoints((old) => {
      const next = new Set(old);
      if (!next.delete(key)) next.add(key);
      return next;
    });
  }

  function jump(target: number) {
    if (exited || !fn.lines[target].run) return;
    push((s) => ({ ...s, [thread]: [...s[thread].slice(0, viewed), { fn: fn.id, line: target }] }));
  }

  const before = useMemo(() => {
    const old = history[history.length - 2]?.[thread];
    const top = old?.[old.length - 1];
    return top ? program[top.fn].lines[top.line].vars : undefined;
  }, [history, program, thread]);

  const disabled = (id: Command) =>
    id === 'back' ? history.length === 1 : id === 'restart' ? false : exited || (thread === 'club' && id !== 'step') || (id === 'into' && !line?.into) || (id === 'out' && stack.length < 2);

  const clubFrame = state.club[0];

  return (
    <div className="dbg max-lg:pb-32">
      <h1 className="sr-only">Zobair Najdaoui, full-stack developer: debug mode</h1>

      <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-rule px-4 py-2 lg:col-span-3">
        <Link href="/" className="font-bold hover:underline hover:underline-offset-4">
          ilorez
        </Link>
        <div
          role="toolbar"
          aria-label="Debugger"
          className="flex flex-wrap gap-2 max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-10 max-lg:grid max-lg:grid-cols-3 max-lg:border-t max-lg:border-rule max-lg:bg-bg max-lg:p-2"
        >
          {COMMANDS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => command(c.id)}
              disabled={disabled(c.id)}
              aria-keyshortcuts={c.key}
              className={`btn justify-center max-lg:min-h-12 max-lg:px-1 max-lg:text-sm ${c.id === (exited ? 'restart' : 'step') ? 'btn-main' : ''}`}
            >
              {c.label}
              <kbd className="font-mono text-sm font-normal opacity-70 max-[87rem]:hidden">{c.key}</kbd>
            </button>
          ))}
        </div>
        <nav aria-label="Main" className="flex flex-wrap gap-x-5 max-sm:gap-x-3.5 max-sm:text-sm">
          {[['Projects', '/projects'], ['Blog', '/blog'], ['Resume', '/resume'], ['Contact', '/contact']].map(([label, href]) => (
            <Link key={href} href={href} className="py-2 hover:underline hover:underline-offset-4">
              {label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </header>

      <div className="flex min-h-0 flex-col border-rule max-lg:order-3 max-lg:border-t lg:overflow-y-auto lg:border-r">
        <Panel title="Call stack">
          {exited ? (
            <p className="px-4 text-muted">Empty. The story has ended.</p>
          ) : (
            <ol>
              {stack
                .map((f, i) => (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => setSelected(i)}
                      aria-current={i === viewed}
                      className="flex w-full cursor-pointer flex-wrap justify-between gap-x-3 px-4 py-1.5 text-left hover:underline hover:underline-offset-4 aria-[current=true]:bg-now aria-[current=true]:text-now-ink"
                    >
                      <span className="font-semibold">{program[f.fn].name}()</span>
                      <span className="opacity-75">
                        {program[f.fn].file}:{f.line + 1}
                      </span>
                    </button>
                  </li>
                ))
                .reverse()}
            </ol>
          )}
        </Panel>
        <Panel title="Threads">
          {(
            [
              ['story', '1 story', state.story.length ? 'paused' : 'exited'],
              ['club', '2 goodminton', 'running'],
            ] as const
          ).map(([id, name, status]) => (
            <button
              key={id}
              type="button"
              aria-pressed={thread === id}
              onClick={() => {
                setThread(id);
                setSelected(null);
              }}
              className="flex w-full cursor-pointer justify-between gap-3 px-4 py-1.5 text-left hover:underline hover:underline-offset-4 aria-pressed:font-bold"
            >
              <span>
                {thread === id ? '> ' : '  '}
                {name}
              </span>
              <span className="font-normal text-muted">{thread === id && id === 'club' ? 'paused' : status}</span>
            </button>
          ))}
        </Panel>
      </div>

      <div className="flex min-h-0 min-w-0 flex-col max-lg:order-1">
        <p className="border-b border-rule px-4 py-2 font-semibold">{fn.file}</p>
        <ol ref={editor} aria-label={`Source of ${fn.file}`} className="src relative min-h-0 flex-1 overflow-y-auto py-2 max-lg:h-[42dvh] max-lg:flex-none max-lg:text-sm">
          {fn.lines.map((l, i) => {
            const key = breakpointKey(fn.id, i);
            const current = i === frame.line;
            const onTop = viewed === stack.length - 1;
            return (
              <li
                key={i}
                aria-current={current ? 'step' : undefined}
                onClick={() => jump(i)}
                className={`${current ? (onTop ? 'bg-now text-now-ink' : 'bg-panel') : ''} ${l.run ? 'cursor-pointer' : ''}`}
                style={{ '--c-comment': current ? 'inherit' : 'var(--muted)', '--c-string': current ? 'inherit' : 'var(--string)' } as React.CSSProperties}
              >
                {l.run ? (
                  <button
                    type="button"
                    aria-label={`Breakpoint on line ${i + 1}`}
                    aria-pressed={breakpoints.has(key)}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleBreakpoint(key);
                    }}
                    className="group flex cursor-pointer items-start justify-center pt-[0.5em]"
                  >
                    <span className="size-3 rounded-full border border-transparent group-hover:border-stop group-aria-pressed:bg-stop" />
                  </button>
                ) : (
                  <span />
                )}
                <span aria-hidden className={`pr-1 text-right tabular-nums select-none ${current ? '' : 'text-muted'}`}>
                  {i + 1}
                </span>
                <code style={{ '--indent': l.code.search(/\S|$/) } as React.CSSProperties}>
                  <Code>{l.code.trimStart() || ' '}</Code>
                </code>
              </li>
            );
          })}
        </ol>
        <section aria-label="Output" aria-live="polite" className="border-t border-rule lg:max-h-[44%] lg:min-h-64 lg:overflow-y-auto">
          <h2 className="px-4 pt-3 text-sm text-muted">Output</h2>
          {exited ? (
            <div className="px-4 pt-1 pb-5">
              <p>Process finished with exit code 0. Thanks for stepping through my story.</p>
              <LinkRow links={[{ text: 'Send me a message', href: '/contact' }, { text: 'Read the blog', href: '/blog' }, { text: 'See the resume', href: '/resume' }]} />
            </div>
          ) : (
            <div className="flex gap-6 px-4 pt-1 pb-5 max-sm:flex-col">
              <div className="min-w-0 flex-1">
                {history.length === 1 && thread === 'story' && (
                  <p className="mb-3 font-semibold">
                    Paused on line {frame.line + 1}. Press Step to go line by line, Step into to open a project, Continue to run to the next red breakpoint.
                  </p>
                )}
                <p className="max-w-prose">{line.say}</p>
                {line.links && <LinkRow links={line.links} />}
                {line.confirm?.map((q) => (
                    <p key={q} className="mt-3 max-w-prose border border-dashed border-stop px-3 py-1.5 text-sm">
                      <strong>To confirm:</strong> {q}
                    </p>
                  ))}
              </div>
              {line.image && (
                // eslint-disable-next-line @next/next/no-img-element -- small local webp, swapped on every step
                <img key={line.image.src} src={line.image.src} alt={line.image.alt} className="max-h-52 w-auto max-w-full self-start bg-white object-contain sm:max-w-[45%]" />
              )}
            </div>
          )}
        </section>
      </div>

      <div className="flex min-h-0 flex-col border-rule max-lg:order-2 max-lg:border-t lg:border-l">
        <div className="min-h-0 flex-1 lg:overflow-y-auto">
          <Panel title="Variables">{line?.vars ? <Variables vars={line.vars} before={before} /> : <p className="px-4 text-muted">Nothing in scope.</p>}</Panel>
        </div>
        <section aria-label="Thread 2, goodminton" className="border-t border-rule pb-3">
          <h2 className="px-4 pt-3 pb-1 text-sm text-muted">Thread 2, running on the side</h2>
          <ol className="text-sm">
            {program.goodminton.lines.slice(1).map((l, i) => {
              const current = i + 1 === clubFrame.line;
              return (
                <li
                  key={i}
                  className={`px-4 whitespace-pre-wrap ${current ? 'bg-now text-now-ink' : ''}`}
                  style={{ '--c-comment': 'var(--muted)', '--c-string': current ? 'inherit' : 'var(--string)' } as React.CSSProperties}
                >
                  <Code>{l.code}</Code>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section aria-label={title} className="border-b border-rule pb-4 last:border-b-0">
      <h2 className="px-4 pt-3 pb-1 text-sm text-muted">{title}</h2>
      {children}
    </section>
  );
}

function Variables({ vars, before }: { vars: Vars; before?: Vars }) {
  return (
    <dl>
      {Object.entries(vars).map(([name, value]) => {
        const changed = before && JSON.stringify(before[name]) !== JSON.stringify(value);
        return (
          <div key={name} className="grid grid-cols-[minmax(5.5rem,auto)_minmax(0,1fr)] gap-x-3 px-4 py-1">
            <dt className={changed ? 'font-bold' : ''}>{name}</dt>
            <dd className="wrap-anywhere">
              <Show value={value} />
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

function Show({ value }: { value: Value }) {
  if (value === null) return <span className="text-muted">undefined</span>;
  if (typeof value === 'number') return <>{value}</>;
  if (typeof value === 'string') return <span className="text-string">&quot;{value}&quot;</span>;
  if (Array.isArray(value)) {
    return (
      <ol start={0}>
        {value.map((v, i) => (
          <li key={i} className="grid grid-cols-[3ch_minmax(0,1fr)]">
            <span className="text-muted">{i}</span>
            <span>
              <Show value={v} />
            </span>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <SmartLink href={value.href}>{value.text}</SmartLink>
  );
}

function SmartLink({ href, children }: { href: string; children: React.ReactNode }) {
  return href.startsWith('/') ? (
    <Link href={href} className="textlink">{children}</Link>
  ) : (
    <a href={href} className="textlink">{children}</a>
  );
}

function LinkRow({ links }: { links: { text: string; href: string }[] }) {
  return (
    <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
      {links.map((l) => (
        <SmartLink key={l.href} href={l.href}>{l.text}</SmartLink>
      ))}
    </p>
  );
}
