import { certifications } from '../data/content';
import Reveal from './Reveal';
import { ExternalLinkIcon } from './icons';

export default function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-24 bg-parchment/40 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal className="mb-12">
          <p className="section-label mb-2">Certifications</p>
          <h2 className="font-display text-4xl font-semibold text-ink lg:text-5xl">
            Credentials &amp; achievements
          </h2>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          {certifications.map((cert) => (
            <Reveal key={cert.title} className="bento-card p-8 lg:col-span-12 lg:p-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1">
                  <span className="mb-3 inline-block rounded-full bg-gold/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-gold">
                    Certified
                  </span>
                  <p className="font-mono text-sm text-gold">{cert.period}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-ink lg:text-3xl">
                    {cert.title}
                  </h3>
                  {cert.issuer && (
                    <p className="mt-1 text-lg text-bronze">{cert.issuer}</p>
                  )}
                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate lg:text-base">
                    {cert.description}
                  </p>
                </div>
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-gold/40 px-6 py-3 text-sm font-medium text-ink transition-all hover:border-gold hover:bg-gold/10"
                  >
                    View certificate
                    <ExternalLinkIcon />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
