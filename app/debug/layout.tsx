import { Red_Hat_Mono } from 'next/font/google';

const code = Red_Hat_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-code' });

export default function DebugLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${code.variable} font-mono`}>{children}</div>;
}
