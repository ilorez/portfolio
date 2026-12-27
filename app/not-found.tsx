import Link from 'next/link';
import { Cat } from '@/components/Cat';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="wrap py-24">
      <Cat mood="sad" className="mb-4 size-24" />
      <h1 className="display text-3xl md:text-4xl">undefined</h1>
      <p className="mt-5 ">There is no page at this address (404).</p>
      <p className="mt-6 flex gap-6">
        <Link href="/" className="textlink">Home</Link>
        <Link href="/blog" className="textlink">Blog</Link>
      </p>
    </div>
  );
}
