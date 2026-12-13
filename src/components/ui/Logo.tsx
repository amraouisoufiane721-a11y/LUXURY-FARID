import { Link } from 'react-router-dom';

/** Logo typographique : « LUXURY FARID » (aucun logo officiel n'existe). */
export function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const main = tone === 'light' ? 'text-ivory' : 'text-ink-deep';
  return (
    <Link to="/" aria-label="LUXURY FARID — Accueil" className="group inline-flex flex-col leading-none">
      <span className={`font-display text-[15px] font-black tracking-[0.32em] md:text-[17px] ${main}`}>
        LUXURY <span className="text-gold transition-colors group-hover:text-gold-light">FARID</span>
      </span>
      <span className="mt-1.5 h-px w-full origin-left scale-x-50 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
      <span className="mt-1.5 text-[8px] font-semibold uppercase tracking-[0.42em] text-ivory/55 md:text-[9px]">
        Streetwear &amp; Casual Chic
      </span>
    </Link>
  );
}
