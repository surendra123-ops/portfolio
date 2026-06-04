import { education } from '../data/content';
import Reveal from './Reveal';

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 bg-parchment/40 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal className="mb-12">
          <p className="section-label mb-2">Education</p>
          <h2 className="font-display text-4xl font-semibold text-ink lg:text-5xl">
            Academic background
          </h2>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          {education.map((item) => (
            <Reveal key={item.school} className="bento-card relative p-8 lg:col-span-12 lg:p-12">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1">
                  <p className="font-mono text-sm text-gold">{item.period}</p>
                  {item.location && (
                    <p className="mt-1 font-mono text-xs text-mist">{item.location}</p>
                  )}
                  <h3 className="mt-3 font-display text-3xl font-semibold text-ink lg:text-4xl">
                    {item.degree}
                  </h3>
                  <p className="mt-2 font-sans text-xl text-bronze">{item.school}</p>
                  <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate lg:text-base">
                    {item.details}
                  </p>
                </div>
                {item.cgpa && (
                  <div className="flex shrink-0 flex-col items-center justify-center rounded-2xl border border-champagne/30 bg-parchment/50 px-10 py-8 lg:min-w-[160px]">
                    <span className="font-mono text-xs uppercase tracking-wider text-mist">CGPA</span>
                    <span className="mt-2 font-display text-5xl font-semibold text-gold">
                      {item.cgpa}
                    </span>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
