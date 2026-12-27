'use client';

export function ThemeToggle({ className = '' }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    try {
      localStorage.theme = theme;
    } catch {
      // storage can be blocked, the switch still works for this page
    }
  }
  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark" className={`cursor-pointer py-2 hover:underline hover:underline-offset-4 ${className}`}>
      Light/dark
    </button>
  );
}
