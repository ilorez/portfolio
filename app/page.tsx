import { redirect } from 'next/navigation';

/**
 * Reserved for the simple black and white version (the default later).
 * Build it here from data/ and lib/posts, like /debug does, and drop this redirect.
 */
export default function Home() {
  redirect('/debug');
}
