import Link from 'next/link';
import { Cat } from '@/components/Cat';
import { CrashPath } from '@/components/CrashPath';

export const metadata = { title: 'Segmentation fault: page not found' };

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[85dvh] max-w-3xl flex-col justify-center py-12 font-mono">
      <p className="wrap-anywhere text-muted">
        $ ./ilorez <CrashPath />
      </p>
      <Cat mood="sad" className="mt-8 size-36 md:size-44" />
      <h1 className="mt-6 text-2xl font-bold md:text-4xl">Segmentation fault: page not found</h1>
      <p className="mt-2 text-stop">(core dumped)</p>
      <div className="mt-8 border border-rule bg-panel p-4 text-sm">
        <p>Program received signal SIGSEGV, error 404.</p>
        <p className="mt-2 wrap-anywhere">
          #0 find_page(&quot;<CrashPath />&quot;) at site.ts:404
        </p>
        <p>#1 visit() at you.ts:1</p>
      </div>
      <p className="mt-6">There is no page at this address. The cat is sorry.</p>
      <p className="mt-6 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-main">
          Back home
        </Link>
        <Link href="/debug" className="btn">
          Open the debugger
        </Link>
      </p>
    </div>
  );
}
