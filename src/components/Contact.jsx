import { useState } from 'react';
import { profile } from '../data/content';
import Reveal from './Reveal';
import { GitHubIcon, LinkedInIcon, MailIcon } from './icons';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
  };

  const socials = [
    { href: profile.github, label: 'GitHub', icon: GitHubIcon },
    { href: profile.linkedin, label: 'LinkedIn', icon: LinkedInIcon },
  ];

  return (
    <section id="contact" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal className="mb-12">
          <p className="section-label mb-2">Contact</p>
          <h2 className="font-display text-4xl font-semibold text-ink lg:text-5xl">
            Let&apos;s build something together
          </h2>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="bento-card p-8 lg:col-span-5 lg:p-10">
            <h3 className="font-display text-2xl text-ink">Get in touch</h3>
            <p className="mt-4 text-sm leading-relaxed text-slate">
              Open to full-time software engineering roles and internships.
              Reach out via email or connect on LinkedIn and GitHub.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-flex items-center gap-3 font-mono text-base text-gold transition-colors hover:text-bronze lg:text-lg"
            >
              <MailIcon className="h-5 w-5 shrink-0" />
              {profile.email}
            </a>
            {profile.phone && (
              <a
                href={`tel:+91${profile.phone}`}
                className="mt-4 block font-mono text-sm text-slate transition-colors hover:text-gold"
              >
                +91 {profile.phone}
              </a>
            )}
            <div className="mt-10 flex gap-4">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-champagne/30 text-slate transition-all hover:border-gold hover:bg-gold/10 hover:text-ink"
                  aria-label={label}
                >
                  <Icon />
                </a>
              ))}
            </div>
            <p className="mt-8 font-mono text-xs text-mist">{profile.location}</p>
          </Reveal>

          <Reveal as="form" onSubmit={handleSubmit} className="bento-card p-8 lg:col-span-7 lg:p-10">
            {submitted ? (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
                <p className="font-display text-2xl text-ink">Message sent</p>
                <p className="mt-2 text-sm text-slate">
                  Thank you — this is a demo form. Wire it to your backend or Formspree.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm text-gold hover:text-bronze"
                >
                  Send another
                </button>
              </div>
            ) : (
              <>
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-mist">
                      Name
                    </span>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                      className="w-full rounded-lg border border-champagne/30 bg-ivory/50 px-4 py-3 text-sm outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold/30"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-mist">
                      Email
                    </span>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                      className="w-full rounded-lg border border-champagne/30 bg-ivory/50 px-4 py-3 text-sm outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold/30"
                      placeholder="you@email.com"
                    />
                  </label>
                </div>
                <label className="mt-6 block">
                  <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-mist">
                    Message
                  </span>
                  <textarea
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    className="w-full resize-none rounded-lg border border-champagne/30 bg-ivory/50 px-4 py-3 text-sm outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold/30"
                    placeholder="Tell me about your opportunity..."
                  />
                </label>
                <button
                  type="submit"
                  className="mt-8 w-full rounded-full bg-ink py-3.5 text-sm font-medium text-ivory transition-all hover:bg-charcoal sm:w-auto sm:px-10"
                >
                  Send message
                </button>
              </>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
