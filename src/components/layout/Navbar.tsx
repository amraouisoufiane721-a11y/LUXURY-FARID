import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { useCart } from '../../context/CartContext';
import { simpleWhatsAppLink } from '../../lib/format';
import { Logo } from '../ui/Logo';

const NAV_LINKS = [
  { to: '/', label: 'Accueil' },
  { to: '/boutique', label: 'Boutique' },
  { to: '/a-propos', label: 'Maison' },
  { to: '/contact', label: 'Contact' },
];

export function AnnouncementBar() {
  const { settings } = useSettings();
  return (
    <div className="relative overflow-hidden bg-beige-light py-2 text-ink-deep">
      <div className="flex whitespace-nowrap">
        <div className="animate-marquee flex shrink-0">
          {[0, 1].map((copy) => (
            <span key={copy} className="flex items-center gap-14 px-8 text-[10px] font-semibold uppercase tracking-[0.3em]">
              <span>{settings.announcementText}</span>
              <span className="text-gold-dark">◆</span>
              <span>{settings.deliveryInfo}</span>
              <span className="text-gold-dark">◆</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { settings } = useSettings();
  const { count, openCart } = useCart();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const whatsapp = simpleWhatsAppLink(settings.whatsappNumber, 'Bonjour LUXURY FARID !');

  return (
    <header
      className={`sticky top-0 z-50 bg-ink-deep text-ivory transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_1px_0_0_rgba(201,169,106,0.25)]' : ''
      }`}
    >
      <div className="container-lux flex h-20 items-center justify-between gap-4 md:h-24">
        <Logo />

        <nav className="hidden items-center gap-10 md:flex" aria-label="Navigation principale">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors after:absolute after:-bottom-2 after:left-0 after:h-px after:bg-gold after:transition-all hover:text-gold ${
                  isActive ? 'text-gold after:w-full' : 'text-ivory/75 after:w-0'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Commander sur WhatsApp"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-ivory transition hover:bg-ivory/10 hover:text-gold sm:flex"
          >
            <Phone size={17} />
          </a>
          {settings.instagramUrl && (
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-ivory transition hover:bg-ivory/10 hover:text-gold sm:flex"
            >
              <Instagram size={17} />
            </a>
          )}
          <button
            onClick={openCart}
            aria-label={`Panier (${count} articles)`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-ivory transition hover:bg-ivory/10 hover:text-gold"
          >
            <ShoppingBag size={18} />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-ink-deep">
                {count}
              </span>
            )}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ivory transition hover:bg-ivory/10 md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-ivory/10 bg-ink-deep md:hidden"
            aria-label="Navigation mobile"
          >
            <div className="container-lux flex flex-col gap-1 py-5">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `block px-4 py-3.5 font-display text-base font-semibold uppercase tracking-[0.25em] ${
                        isActive ? 'text-gold' : 'text-ivory/80'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <div className="mt-4 flex gap-3 px-4 pb-2">
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 border border-gold/60 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold"
                >
                  <Phone size={15} /> WhatsApp
                </a>
                {settings.instagramUrl && (
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-11 w-11 items-center justify-center border border-ivory/20 text-ivory"
                  >
                    <Instagram size={17} />
                  </a>
                )}
              </div>
              <Link to="/boutique" className="mt-4 px-4 text-[11px] uppercase tracking-[0.25em] text-ivory/50">
                Voir la collection →
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
