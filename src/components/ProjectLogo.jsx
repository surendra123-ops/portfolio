const logos = {
  'ai-notes': (
    <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" aria-hidden="true">
      <rect x="10" y="8" width="28" height="32" rx="4" stroke="currentColor" strokeWidth="2" />
      <path d="M16 18h16M16 24h12M16 30h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M32 12l4 4-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  trademilaan: (
    <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" aria-hidden="true">
      <path d="M8 36L18 22l8 10 14-18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="36" cy="14" r="3" fill="currentColor" opacity="0.6" />
    </svg>
  ),
  nextdirect: (
    <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" aria-hidden="true">
      <path d="M12 24h16M28 24l-6-6M28 24l-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="36" cy="24" r="6" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  ragapplication: (
    <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" aria-hidden="true">
      <ellipse cx="24" cy="28" rx="14" ry="8" stroke="currentColor" strokeWidth="2" />
      <path d="M14 20c4-6 16-6 20 0M24 12v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="14" r="3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  'invoice-reader': (
    <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" aria-hidden="true">
      <path d="M14 8h14l8 8v24a2 2 0 01-2 2H14a2 2 0 01-2-2V10a2 2 0 012-2z" stroke="currentColor" strokeWidth="2" />
      <path d="M28 8v8h8M18 22h12M18 28h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  'research-mind': (
    <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" aria-hidden="true">
      <circle cx="24" cy="14" r="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="34" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="36" cy="34" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M21 18l-6 12M27 18l6 12M20 32h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  stockflow: (
    <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" aria-hidden="true">
      <rect x="8" y="14" width="12" height="22" rx="2" stroke="currentColor" strokeWidth="2" />
      <rect x="28" y="20" width="12" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M14 22v8M32 26v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  'realtime-chat': (
    <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" aria-hidden="true">
      <path d="M10 12h20a4 4 0 014 4v10a4 4 0 01-4 4H22l-8 8v-8h-4a4 4 0 01-4-4V16a4 4 0 014-4z" stroke="currentColor" strokeWidth="2" />
      <path d="M16 20h12M16 26h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
};

const accentColors = {
  'ai-notes': 'text-violet-700 bg-violet-50 border-violet-200/60',
  trademilaan: 'text-emerald-800 bg-emerald-50 border-emerald-200/60',
  nextdirect: 'text-sky-800 bg-sky-50 border-sky-200/60',
  ragapplication: 'text-amber-900 bg-amber-50 border-amber-200/60',
  'invoice-reader': 'text-rose-800 bg-rose-50 border-rose-200/60',
  'research-mind': 'text-indigo-800 bg-indigo-50 border-indigo-200/60',
  stockflow: 'text-teal-800 bg-teal-50 border-teal-200/60',
  'realtime-chat': 'text-bronze bg-parchment border-champagne/40',
};

export default function ProjectLogo({ id }) {
  const styles = accentColors[id] || accentColors['realtime-chat'];
  return (
    <div
      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border p-3 transition-transform duration-300 group-hover:scale-105 ${styles}`}
    >
      {logos[id]}
    </div>
  );
}
