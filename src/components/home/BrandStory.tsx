import { MapPin, MessageCircle, Truck } from 'lucide-react';
import { Reveal } from '../ui/Section';
import { ButtonLink } from '../ui/Button';
import { Img } from '../ui/Img';
import { BRAND } from '../../lib/config';

export function BrandStory() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="container-lux grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="grid grid-cols-2 gap-4">
            <Img
              src="https://images.pexels.com/photos/6897986/pexels-photo-6897986.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop"
              alt="LUXURY FARID — mode homme"
              className="aspect-[3/4] w-full object-cover"
            />
            <Img
              src="https://images.pexels.com/photos/7596631/pexels-photo-7596631.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop"
              alt="LUXURY FARID — streetwear"
              className="mt-10 aspect-[3/4] w-full object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-gold-dark">La maison</p>
            <h2 className="heading-serif text-3xl leading-tight text-ink md:text-5xl">
              Streetwear &amp; casual chic,
              <br />
              <span className="italic">pour l'homme moderne</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 text-base leading-relaxed text-ink-muted">
              LUXURY FARID réunit mode homme de luxe, streetwear et casual chic. Une seule idée : une tenue qui vous ressemble et qui affirme votre style.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-9 space-y-4">
              {[
                { icon: MapPin, text: BRAND.address },
                { icon: Truck, text: 'Livraison partout au Maroc' },
                { icon: MessageCircle, text: 'Commande simple et directe via WhatsApp' },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-beige-light text-gold-dark">
                    <Icon size={16} />
                  </span>
                  <span className="text-sm font-medium text-ink">{text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink to="/a-propos" variant="dark">
                Découvrir la maison
              </ButtonLink>
              <ButtonLink to="/contact" variant="outline">
                Nous contacter
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
