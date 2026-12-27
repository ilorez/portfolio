'use client';

import { useEffect, useRef, useState } from 'react';

type Mood = 'happy' | 'sad';

/** Drawn as a mask, so the cat takes the text color in light and dark. */
export function Cat({ mood, className = 'size-11' }: { mood: Mood; className?: string }) {
  return (
    <span aria-hidden className={`relative block shrink-0 ${className}`}>
      {/* Both moods are always there, so a change never waits for a download. */}
      <span className={`cat cat-happy ${mood === 'happy' ? '' : 'opacity-0'}`} />
      <span className={`cat cat-sad ${mood === 'sad' ? '' : 'opacity-0'}`} />
    </span>
  );
}

/** Scroll distance in px that counts as a move. */
const MOVE = 12;

/**
 * The logo. Happy when you go on, sad when you go back, and a click changes its mood.
 * Going on means scrolling down, or a growing `progress` in the debugger.
 */
export function CatLogo({ progress }: { progress?: number }) {
  const [mood, setMood] = useState<Mood>('sad');
  const last = useRef(progress ?? 0);

  useEffect(() => {
    if (progress === undefined || progress === last.current) return;
    setMood(progress > last.current ? 'happy' : 'sad');
    last.current = progress;
  }, [progress]);

  useEffect(() => {
    if (progress !== undefined) return;
    last.current = window.scrollY;
    function onScroll() {
      const move = window.scrollY - last.current;
      if (Math.abs(move) < MOVE) return;
      last.current = window.scrollY;
      setMood(move > 0 ? 'happy' : 'sad');
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [progress]);

  return (
    <button
      type="button"
      onClick={() => setMood((m) => (m === 'happy' ? 'sad' : 'happy'))}
      aria-label={`Cat logo, ${mood}. Change its mood`}
      className="cursor-pointer"
    >
      <Cat mood={mood} />
    </button>
  );
}
