import { profile } from '../data/content';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-champagne/20 bg-ink py-12 text-ivory/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row lg:px-8">
        <p className="font-display text-lg text-champagne">{profile.name}</p>
        <p className="font-mono text-xs">
          <span className="text-champagne/60">{'</>'}</span> Built with React &amp; Tailwind · {year}
        </p>
      </div>
    </footer>
  );
}
