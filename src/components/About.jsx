import { about, profile } from '../data/content';
import Reveal from './Reveal';

export default function About() {
  const initials = profile.name
    .split(' ')
    .map((n) => n[0])
    .join('');

  return (
    <section id="about" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal className="mb-12">
          <p className="section-label mb-2">About</p>
          <h2 className="font-display text-4xl font-semibold text-ink lg:text-5xl">
            {about.headline}
          </h2>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="bento-card p-8 lg:col-span-5 lg:p-10">
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-xl bg-gradient-to-br from-parchment via-champagne/30 to-gold/20"
              role="img"
              aria-label={`Portrait placeholder for ${profile.name}`}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-gold/40 bg-white/40">
                    <span className="font-display text-4xl text-gold/70">{initials}</span>
                  </div>
                  <p className="font-mono text-xs uppercase tracking-widest text-mist">
                    Photo placeholder
                  </p>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-ink/80 px-4 py-3 backdrop-blur-sm">
                <p className="font-mono text-xs text-champagne">{profile.location}</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="bento-card flex flex-col justify-center p-8 lg:col-span-7 lg:p-12">
            <div className="mb-6 font-mono text-sm text-mist">
              <span className="text-gold">{'// '}</span>
              about.md
            </div>
            {about.bio.map((paragraph, i) => (
              <p
                key={i}
                className={`font-sans text-base leading-relaxed text-slate lg:text-lg ${
                  i > 0 ? 'mt-4' : ''
                }`}
              >
                {paragraph}
              </p>
            ))}
            <div className="mt-8 flex flex-wrap gap-3 border-t border-champagne/20 pt-8">
              {about.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-champagne/30 px-4 py-1.5 text-xs font-medium text-bronze"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
