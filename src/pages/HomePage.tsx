import { Hero } from '../components/home/Hero';
import { CategoryStrip } from '../components/home/CategoryStrip';
import { ProductShowcase } from '../components/home/ProductShowcase';
import { BrandStory } from '../components/home/BrandStory';
import { ContactCta } from '../components/home/ContactCta';
import { useEffect } from 'react';
import { BRAND } from '@/lib/config';

export function HomePage() {
  useEffect(() => {
    document.title = `${BRAND.name} — Mode homme de luxe | Béni Mellal`;
  }, []);

  return (
    <main>
      <Hero />
      <CategoryStrip />
      <ProductShowcase eyebrow="Nouveautés" title="Dernières arrivées" filter={(p) => p.newArrival} limit={4} />
      <ProductShowcase eyebrow="Sélection" title="Pièces phares" filter={(p) => p.featured} limit={4} dark />
      <BrandStory />
      <ContactCta />
    </main>
  );
}
