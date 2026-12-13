/**
 * LUXURY FARID — Configuration centrale
 * ----------------------------------------
 * Identifiants admin du MODE LOCAL uniquement (sans Supabase).
 * Le mot de passe n'est PAS écrit dans le code : il vient de la variable
 * d'environnement VITE_LOCAL_ADMIN_PASSWORD (fichier .env.local en développement).
 * En production (Supabase configuré), cette variable n'est pas utilisée.
 *
 * PERSISTANCE :
 * Avec Supabase, le catalogue et les réglages sont stockés dans la base.
 * En mode local, les données restent dans le navigateur (localStorage / IndexedDB).
 */
export const ADMIN_CONFIG = {
  username: 'admin',
  password: (import.meta.env.VITE_LOCAL_ADMIN_PASSWORD as string | undefined) ?? '',
};

export const BRAND = {
  name: 'LUXURY FARID',
  tagline: 'Soyez différent, soyez Luxury Farid.',
  city: 'Béni Mellal',
  address: 'Hay Safa, Béni Mellal, en face du restaurant Manhattan, Maroc',
  whatsappNumber: '212661729280',
  whatsappDisplay: '+212 6 61 72 92 80',
  instagramHandle: '@luxury_farid',
  instagramUrl: 'https://www.instagram.com/luxury_farid/',
  facebookUrl: '',
  threadsUrl: '',
  mapsUrl: '',
  followersLabel: '',
  deliveryInfo: 'Livraison partout au Maroc — paiement à la livraison.',
  currency: 'MAD',
};

export const DEFAULT_SETTINGS = {
  storeName: BRAND.name,
  whatsappNumber: BRAND.whatsappNumber,
  instagramUrl: BRAND.instagramUrl,
  facebookUrl: BRAND.facebookUrl,
  threadsUrl: BRAND.threadsUrl,
  instagramHandle: BRAND.instagramHandle,
  address: BRAND.address,
  mapsUrl: BRAND.mapsUrl,
  deliveryInfo: BRAND.deliveryInfo,
  announcementText:
    'Livraison partout au Maroc — Commandez directement via WhatsApp',
  followersLabel: BRAND.followersLabel,
};

export const STORAGE_KEYS = {
  settings: 'luxuryfarid.settings.v1',
  products: 'luxuryfarid.products.v1',
  categories: 'luxuryfarid.categories.v1',
  cart: 'luxuryfarid.cart.v1',
  activity: 'luxuryfarid.activity.v1',
  session: 'luxuryfarid.session.v1',
};
