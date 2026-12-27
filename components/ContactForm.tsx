'use client';

import { useState } from 'react';
import { site } from '@/data/site';

const field = 'mt-1 block w-full border border-rule bg-panel px-3 py-2.5 text-ink';

export function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setState('sent');
    } catch {
      setState('failed');
    }
  }

  return (
    <form onSubmit={send} className="grid gap-5 sm:grid-cols-2">
      <label className="font-semibold">
        Name
        <input name="name" required maxLength={100} autoComplete="name" className={field} />
      </label>
      <label className="font-semibold">
        Email
        <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
      </label>
      <label className="font-semibold sm:col-span-2">
        Subject
        <input name="subject" maxLength={150} className={field} />
      </label>
      <label className="font-semibold sm:col-span-2">
        Message
        <textarea name="message" required maxLength={5000} rows={5} className={field} />
      </label>
      {/* bots fill this in, people never see it */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button disabled={state === 'sending'} className="btn btn-main">
          {state === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p role="status">
          {state === 'sent' && 'Message sent. I will get back to you as soon as possible.'}
          {state === 'failed' && (
            <>
              The message was not sent. Please write to{' '}
              <a className="textlink" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              .
            </>
          )}
        </p>
      </div>
    </form>
  );
}
