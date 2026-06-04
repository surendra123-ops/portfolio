import { projects, profile } from '../data/content';
import Reveal from './Reveal';
import ProjectLogo from './ProjectLogo';
import { ExternalLinkIcon, GitHubIcon } from './icons';

function ProjectCard({ project }) {
  const showGithub = project.link?.includes('github.com');
  const showLive = project.liveDemo && project.liveDemo !== project.link;

  return (
    <Reveal className="bento-card group flex h-full flex-col p-6 transition-all duration-300 lg:p-7">
      <div className="flex items-start gap-4">
        <ProjectLogo id={project.id} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-xl font-semibold text-ink transition-colors group-hover:text-gold">
              {project.title}
            </h3>
            <span
              className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                project.category === 'ai'
                  ? 'bg-violet-100/80 text-violet-800'
                  : 'bg-parchment text-bronze'
              }`}
            >
              {project.category === 'ai' ? 'AI' : 'Full Stack'}
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate">{project.description}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-md border border-champagne/20 bg-ivory/60 px-2 py-0.5 font-mono text-[10px] text-slate"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-champagne/15 pt-5">
        {showGithub && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-champagne/30 px-3.5 py-2 text-xs font-medium text-charcoal transition-all hover:border-gold hover:bg-parchment/50"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            GitHub
          </a>
        )}
        {project.liveDemo && (
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-xs font-medium text-ivory transition-all hover:bg-charcoal"
          >
            {showGithub && showLive ? 'Live demo' : 'Visit site'}
            <ExternalLinkIcon className="h-3 w-3" />
          </a>
        )}
        {!showGithub && !project.liveDemo && (
          <span className="font-mono text-xs text-mist">Repository only</span>
        )}
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal className="mb-12 text-center lg:text-left">
          <p className="section-label mb-2">Selected Work</p>
          <h2 className="font-display text-4xl font-semibold text-ink lg:text-5xl">
            Projects
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate lg:mx-0">
            Eight production builds — from AI notes and RAG to fintech, inventory SaaS, and real-time chat.
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex"
          >
            <GitHubIcon className="h-4 w-4" />
            More on GitHub
          </a>
        </Reveal>
      </div>
    </section>
  );
}
