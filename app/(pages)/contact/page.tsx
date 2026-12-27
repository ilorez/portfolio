import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { services, site } from '@/data/site';

export const metadata: Metadata = { title: 'Contact', description: `Write to ${site.name}.`, alternates: { canonical: '/contact' } };

export default function Contact() {
  return (
    <div className="wrap grid gap-12 py-12 md:py-16 lg:grid-cols-2">
      <div>
        <h1 className="display text-3xl md:text-4xl">Contact</h1>
        <p className="mt-4 max-w-prose">
          Have a project in mind, a collaboration idea, or just want to say hello? Write to me here or at{' '}
          <a href={`mailto:${site.email}`} className="textlink wrap-anywhere">
            {site.email}
          </a>
          .
        </p>
        <dl className="mt-8 grid gap-5">
          {services.map((s) => (
            <div key={s.title}>
              <dt className="font-bold">{s.title}</dt>
              <dd className="mt-1 text-muted">{s.text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <ContactForm />
    </div>
  );
}
