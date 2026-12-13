import type { Category, Product } from './types';

const P = (id: string, w = 900, h = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;

/**
 * Catégories de départ — aucune image ni produit fictif.
 * Le catalogue est vide et se remplit depuis le tableau de bord administrateur.
 */
export const SEED_CATEGORIES: Category[] = [
  { id: 'cat_winter', name: 'Winter Collection', slug: 'winter-collection' },
  { id: 'cat_jeans', name: 'Jeans', slug: 'jeans' },
  { id: 'cat_sneakers', name: 'Sneakers', slug: 'sneakers' },
  { id: 'cat_tracksuits', name: 'Tracksuits', slug: 'tracksuits' },
  { id: 'cat_accessoires', name: 'Accessoires', slug: 'accessoires' },
];

export const SEED_PRODUCTS: Product[] = [];

export const GALLERY_IMAGES = [
  { src: P('17086263'), alt: 'Style urbain — LUXURY FARID' },
  { src: P('18758192'), alt: 'Look casual chic' },
  { src: P('7596631'), alt: 'Mode au Maroc' },
  { src: P('5274322'), alt: 'Détails et accessoires' },
  { src: P('15126705'), alt: 'Silhouette moderne' },
  { src: P('19213521'), alt: 'Streetwear premium' },
];
