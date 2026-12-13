import { Instagram, MapPin, Phone, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { useCatalog } from '../../context/CatalogContext';
import { simpleWhatsAppLink } from '../../lib/format';
import { BRAND } from '../../lib/config';
import { Logo } from '../ui/Logo';

export function Footer() {
  const { settings } = useSettings();
  const { categories } = useCatalog();
  const year = new Date().getFullYear();
  const whatsapp = simpleWhatsAppLink(settings.whatsappNumber, 'Bonjour LUXURY FARID !');

  return (
    <footer className="bg-ink-deep text-ivory">
      <div className="container-lux grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/55">
            Mode homme de luxe, streetwear et casual chic. Soyez différent, soyez Luxury Farid.
          </p>
          {settings.instagramUrl && (
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="mt-6 inline-flex h-10 w-10 items-center justify-center border border-ivory/20 transition hover:border-gold hover:text-gold"
            >
              <Instagram size={16} />
            </a>
          )}
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-gold">Collections</h3>
          <ul className="mt-5 space-y-3">
            {categories.slice(0, 6).map((cat) => (
              <li key={cat.id}>
                <Link to={`/boutique?categorie=${cat.slug}`} className="text-sm text-ivory/65 transition hover:text-gold">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-gold">Navigation</h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link to="/" className="text-ivory/65 transition hover:text-gold">Accueil</Link></li>
            <li><Link to="/boutique" className="text-ivory/65 transition hover:text-gold">Boutique</Link></li>
            <li><Link to="/a-propos" className="text-ivory/65 transition hover:text-gold">La maison</Link></li>
            <li><Link to="/contact" className="text-ivory/65 transition hover:text-gold">Contact</Link></li>
            <li><Link to="/admin" className="text-ivory/35 transition hover:text-gold">Espace administrateur</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-gold">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex items-start gap-3 text-ivory/65">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
              <span>{settings.address}</span>
            </li>
            <li className="flex items-start gap-3 text-ivory/65">
              <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="transition hover:text-gold">
                {BRAND.whatsappDisplay}
              </a>
            </li>
            <li className="flex items-start gap-3 text-ivory/65">
              <CreditCard size={16} className="mt-0.5 shrink-0 text-gold" />
              <span>Livraison partout au Maroc</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-lux flex flex-col items-center justify-between gap-3 py-6 text-[10px] uppercase tracking-[0.25em] text-ivory/40 sm:flex-row">
          <p>© {year} LUXURY FARID — Tous droits réservés</p>
          <p>{settings.instagramHandle} · Béni Mellal, Maroc</p>
        </div>
      </div>
    </footer>
  );
}
