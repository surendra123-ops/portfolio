import { skills, skillTags, skillCategories } from '../data/content';
import Reveal from './Reveal';

const aiMlTags = new Set([
  'AI/ML', 'LangChain', 'RAG', 'LLM', 'Groq', 'OpenAI', 'OCR', 'Embeddings', 'Multi-Agent', 'Streamlit', 'Qdrant',
]);

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 bg-parchment/40 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal className="mb-12">
          <p className="section-label mb-2">Skills &amp; Tools</p>
          <h2 className="font-display text-4xl font-semibold text-ink lg:text-5xl">
            Technical competencies
          </h2>
          <p className="mt-3 max-w-xl text-sm text-slate">
            Full-stack development with applied AI/ML — RAG pipelines, LLM integrations, OCR, and multi-agent systems.
          </p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="bento-card p-8 lg:col-span-7 lg:p-10">
            <h3 className="mb-8 font-display text-xl text-ink">Proficiency</h3>
            <ul className="space-y-6">
              {skills.map((skill) => (
                <li key={skill.name}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-medium text-charcoal">{skill.name}</span>
                    <span className="font-mono text-mist">{skill.level}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-parchment">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-champagne to-gold transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                      role="progressbar"
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${skill.name} proficiency`}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="bento-card flex flex-col p-8 lg:col-span-5 lg:p-10">
            <h3 className="mb-6 font-display text-xl text-ink">Stack overview</h3>
            <div className="space-y-5">
              {skillCategories.map((cat) => (
                <div key={cat.label}>
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-mist">
                    {cat.label}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] ${
                          cat.label.startsWith('AI')
                            ? 'border-violet-200/60 bg-violet-50/80 text-violet-900'
                            : 'border-champagne/25 bg-ivory/80 text-slate'
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="bento-card col-span-12 p-8 lg:p-10">
            <h3 className="mb-4 font-display text-lg text-ink">Quick reference</h3>
            <div className="flex flex-wrap gap-2">
              {skillTags.map((tag) => (
                <span
                  key={tag}
                  className={`rounded-full border px-3 py-1.5 font-mono text-xs transition-colors hover:border-gold hover:text-ink ${
                    aiMlTags.has(tag)
                      ? 'border-violet-200/70 bg-violet-50/90 text-violet-900'
                      : 'border-champagne/30 text-slate'
                  }`}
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
