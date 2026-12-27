import type { Metadata } from 'next';
import { Confirm } from '@/components/ui';
import { certifications, education, educationConfirm, experience } from '@/data/experience';
import { clubs } from '@/data/life';
import { projects } from '@/data/projects';
import { languages, site, skills, socials } from '@/data/site';

export const metadata: Metadata = {
  title: 'Resume',
  description: `Resume of ${site.name}, full-stack developer.`,
  alternates: { canonical: '/resume' },
};

const h2 = 'display mb-4 border-b border-rule pb-2 text-xl';

export default function Resume() {
  return (
    <div className="wrap max-w-5xl py-12 md:py-20 print:p-0">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="display text-3xl md:text-5xl print:text-5xl">{site.name}</h1>
          <p className="mt-3 text-xl">Full-stack developer, {site.location}</p>
          <p className="flex flex-wrap gap-x-5">
            <a href={`mailto:${site.email}`} className="textlink">{site.email}</a>
            {socials.slice(0, 2).map((s) => (
              <a key={s.name} href={s.url} className="textlink">{s.name}</a>
            ))}
          </p>
        </div>
        <a href={site.cv} className="btn btn-main no-print">Download the PDF</a>
      </div>
      <p className="mt-8 max-w-prose">{site.bio}</p>

      <div className="mt-12 grid gap-x-14 gap-y-12 md:grid-cols-[1.7fr_1fr] print:grid-cols-[1.7fr_1fr]">
        <div className="grid content-start gap-12">
          <section>
            <h2 className={h2}>Experience</h2>
            {experience.map((e) => (
              <div key={e.slug} className="mb-6 break-inside-avoid">
                <h3 className="font-bold">{e.title}, {e.company}</h3>
                <p className="text-muted">{[e.dates, e.location].filter(Boolean).join(', ')}</p>
                {e.did ? (
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {e.did.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                ) : (
                  <p className="mt-2">{e.description}</p>
                )}
              </div>
            ))}
          </section>
          <section>
            <h2 className={h2}>Projects</h2>
            {projects.map((p) => (
              <div key={p.slug} className="mb-5 break-inside-avoid">
                <h3 className="font-bold">{p.title}</h3>
                <p>{p.summary}</p>
                <p className="text-muted">{[p.role, ...p.stack.slice(0, 5)].join(', ')}</p>
              </div>
            ))}
          </section>
        </div>
        <div className="grid content-start gap-12">
          <section>
            <h2 className={h2}>Education</h2>
            {education.map((e) => (
              <div key={e.school} className="mb-5">
                <h3 className="font-bold">{e.school}</h3>
                <p>{e.degree}</p>
                <p className="text-muted">{e.dates}</p>
              </div>
            ))}
            <Confirm>{educationConfirm}</Confirm>
          </section>
          <section>
            <h2 className={h2}>Skills</h2>
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="mb-4">
                <h3 className="font-bold">{group}</h3>
                <p>{items.join(', ')}</p>
              </div>
            ))}
          </section>
          <section>
            <h2 className={h2}>Languages</h2>
            {languages.map(([name, level]) => (
              <p key={name} className="flex justify-between">{name} <span className="text-muted">{level}</span></p>
            ))}
          </section>
          <section>
            <h2 className={h2}>Certifications</h2>
            {certifications.map((c) => (
              <p key={c.id} className="mb-3"><a href={c.url} className="textlink">{c.title}</a><br />{c.issuer}, {c.date}</p>
            ))}
          </section>
          <section>
            <h2 className={h2}>Clubs</h2>
            {Object.values(clubs).map((c) => (
              <p key={c.name}>{c.name}, {c.what}: {c.role}</p>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}
