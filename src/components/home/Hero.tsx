import { ArrowRight } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
const Hero3D = lazy(() =>
  import('../three/Hero3D').then((m) => ({ default: m.Hero3D }))
);
import { ButtonLink } from '../ui/Button';

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-ink-deep text-ivory">
      <div className="absolute inset-0" aria-hidden="true">
        <Suspense fallback={<div className="h-full w-full bg-gradient-to-br from-ink-soft to-ink-deep" />}>
          <Hero3D />
        </Suspense>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink-deep via-ink-deep/80 to-ink-deep/10" aria-hidden="true" />

      <div className="container-lux relative flex min-h-[85vh] items-center py-24 md:min-h-[92vh]">
        <div className="max-w-2xl">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mb-7 flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-gold"
          >
            <span className="h-px w-12 bg-gold" />
            Mode homme de luxe · Béni Mellal
          </motion.p>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28 }}
            className="heading-serif text-5xl leading-[1.02] text-balance md:text-7xl lg:text-8xl"
          >
            Soyez différent,
            <br />
            <span className="italic text-gold">soyez Luxury Farid.</span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.42 }}
            className="mt-8 max-w-md text-base leading-relaxed text-ivory/65 md:text-lg"
          >
            Streetwear et casual chic pour l'homme qui affirme son style. Livraison partout au Maroc.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55 }}
            className="mt-11 flex flex-wrap gap-4"
          >
            <ButtonLink to="/boutique" variant="gold" size="lg">
              Découvrir la collection
              <ArrowRight size={16} />
            </ButtonLink>
            <ButtonLink to="/a-propos" variant="outline" size="lg" className="!border-ivory/30 !text-ivory hover:!bg-ivory hover:!text-ink">
              La maison
            </ButtonLink>
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-8 right-8 hidden flex-col items-center gap-3 md:flex" aria-hidden="true">
        <span className="text-[10px] uppercase tracking-[0.35em] text-ivory/40 [writing-mode:vertical-lr]">Défilez</span>
        <motion.span
          animate={reduce ? {} : { scaleY: [1, 0.4, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="block h-14 w-px origin-top bg-gold"
        />
      </div>
    </section>
  );
}
