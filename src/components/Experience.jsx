import { experience } from '../data/content';
import Reveal from './Reveal';

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal className="mb-12">
          <p className="section-label mb-2">Experience</p>
          <h2 className="font-display text-4xl font-semibold text-ink lg:text-5xl">
            Internship experience
          </h2>
          <p className="mt-3 text-sm text-slate">Both roles completed — production shipping &amp; Agile collaboration.</p>
        </Reveal>

        <div className="grid gap-6">
          {experience.map((job) => (
            <Reveal key={job.company + job.period} className="bento-card p-8 lg:p-10">
              <div className="flex flex-col gap-4 border-b border-champagne/15 pb-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-ink">{job.role}</h3>
                  <p className="mt-1 text-lg text-bronze">{job.company}</p>
                  {job.location && (
                    <p className="mt-1 font-mono text-xs text-mist">{job.location}</p>
                  )}
                </div>
                <span className="shrink-0 rounded-full border border-champagne/25 bg-parchment/60 px-4 py-1.5 font-mono text-xs text-slate">
                  {job.period}
                </span>
              </div>
              <ul className="mt-6 space-y-3">
                {job.bullets.map((bullet) => (
                  <li
                    key={bullet.slice(0, 48)}
                    className="flex gap-3 text-sm leading-relaxed text-slate lg:text-base"
                  >
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
