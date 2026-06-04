import { profile, heroStats } from '../data/content';
import { GitHubIcon } from './icons';

const stackPills = ['React', 'Node.js', 'Python', 'AI/ML', 'RAG', 'AWS'];

export default function Hero() {
  const nameParts = profile.name.split(' ');

  return (
    <section id="hero" className="relative min-h-[92vh] overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0 bg-mesh" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(201,184,150,0.25),transparent)]" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-[420px] w-[420px] rounded-full bg-champagne/15 blur-[100px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-gold/10 blur-[80px]" />

      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-12 lg:px-8 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7 animate-fade-up">
            <p className="section-label mb-5">Portfolio · 2026</p>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 font-mono text-xs font-medium tracking-wide text-bronze">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
              {profile.role}
            </span>
            <h1 className="font-display text-5xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]">
              {nameParts[0]}
              <br />
              <span className="text-gradient italic">{nameParts.slice(1).join(' ')}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate lg:text-xl">
              {profile.tagline}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#projects" className="btn-primary">
                View projects
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub profile
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bento-card relative overflow-hidden p-8 lg:p-10">
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-champagne/30 blur-2xl" />
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-mist">Focus areas</p>
              <ul className="mt-6 space-y-4">
                {[
                  { label: 'Full-stack web', detail: 'React · Node · REST · JWT/OAuth' },
                  { label: 'AI / ML systems', detail: 'RAG · LangChain · LLMs · OCR · Multi-agent' },
                  { label: 'Cloud & DevOps', detail: 'AWS · Docker · Kubernetes · Render' },
                ].map((item) => (
                  <li
                    key={item.label}
                    className="rounded-xl border border-champagne/20 bg-ivory/50 px-4 py-3 transition-colors hover:border-gold/40"
                  >
                    <p className="font-display text-lg text-ink">{item.label}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-mist">{item.detail}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-2">
                {stackPills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-md bg-parchment/80 px-2.5 py-1 font-mono text-[11px] text-slate"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {heroStats.map((stat) => (
            <div key={stat.label} className="bento-card flex flex-col justify-center px-6 py-5">
              <span className="font-display text-4xl font-semibold text-gold">{stat.value}</span>
              <span className="mt-1 text-sm text-slate">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
