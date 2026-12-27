'use client';

import { useLayoutEffect, useState } from 'react';

/** The address that failed. The 404 page is built once for all of them, so it is read in the browser. */
export function CrashPath() {
  const [path, setPath] = useState('/404');
  useLayoutEffect(() => {
    setPath(window.location.pathname);
    // For a missing post, Next.js draws the page in the browser and the theme script of app/layout.tsx never runs.
    const root = document.documentElement;
    if (root.dataset.theme) return;
    let saved: string | undefined;
    try {
      saved = localStorage.theme;
    } catch {
      // storage can be blocked, the system setting is used
    }
    root.dataset.theme = saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }, []);
  return <>{path}</>;
}
